
import React, { useState } from 'react';
import Header from './components/Header';
import LessonPlanForm from './components/LessonPlanForm';
import LessonPlanPreview from './components/LessonPlanPreview';
import { FormInput, GenerationState } from './types';
import { generateLessonPlan } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    loading: false,
    error: null,
    result: null,
  });

  const handleGenerate = async (input: FormInput) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const result = await generateLessonPlan(input);
      setState({
        loading: false,
        error: null,
        result: result,
      });
      if (window.innerWidth > 768) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err: any) {
      console.error(err);
      setState({
        loading: false,
        error: "Gagal menyusun RPP. Silakan periksa koneksi atau coba lagi.",
        result: null,
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-10 text-center">
          <h1 className="tracking-tight leading-tight">
            <span className="text-emerald-600 text-4xl font-black uppercase tracking-[0.1em]">LESSON PLAN GENERATOR</span>
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4">
            Solusi cerdas menyusun Rencana Pelaksanaan Pembelajaran (RPP) yang profesional, terstruktur, dan efektif.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <LessonPlanForm onSubmit={handleGenerate} isLoading={state.loading} />
            
            {state.error && (
              <div className="bg-red-50 border border-red-200 p-4 rounded-xl flex gap-3 items-center text-red-700">
                <i className="fas fa-exclamation-circle"></i>
                <p className="text-sm font-medium">{state.error}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            {state.result ? (
              <LessonPlanPreview plan={state.result} />
            ) : !state.loading ? (
              <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 h-[500px] flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <i className="fas fa-magic text-gray-300 text-2xl"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-400">Hasil RPP akan muncul di sini</h3>
                <p className="text-gray-400 text-sm max-w-xs mt-2">
                  Gunakan form di samping untuk mulai membuat draf RPP otomatis.
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-200 h-[500px] flex flex-col items-center justify-center text-center p-8 space-y-6">
                <div className="relative">
                  <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-gray-900">Menyusun Draft...</h3>
                  <p className="text-gray-500 text-sm animate-pulse italic">Muf-Ai sedang memproses instruksi Anda.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 mt-12 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-xs">
            &copy; {new Date().getFullYear()} Muf-Ai - Asisten Cerdas Guru Indonesia.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
