
import React from 'react';
import { FormInput } from '../types';

interface Props {
  onSubmit: (input: FormInput) => void;
  isLoading: boolean;
}

const LessonPlanForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = React.useState<FormInput>({
    topic: '',
    subject: '',
    grade: '',
    learningModel: 'Project Based Learning (PjBL)',
    additionalContext: '',
    language: 'id'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const inputClasses = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white text-gray-900 placeholder-gray-400";
  const selectStyles = { 
    backgroundImage: 'url("data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3e%3cpath stroke=\'%23374151\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'1.5\' d=\'M6 8l4 4 4-4\'/%3e%3c/svg%3e")', 
    backgroundPosition: 'right 0.75rem center', 
    backgroundRepeat: 'no-repeat', 
    backgroundSize: '1.25rem' 
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-800">Topik Pembelajaran</label>
          <input
            required
            type="text"
            name="topic"
            placeholder="Misal: Apresiasi Film Pendek"
            className={inputClasses}
            value={formData.topic}
            onChange={handleChange}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-800">Mata Pelajaran</label>
          <input
            required
            type="text"
            name="subject"
            placeholder="Misal: Seni Budaya"
            className={inputClasses}
            value={formData.subject}
            onChange={handleChange}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-800">Jenjang / Kelas</label>
          <input
            required
            type="text"
            name="grade"
            placeholder="Misal: SMA Kelas XI"
            className={inputClasses}
            value={formData.grade}
            onChange={handleChange}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-800">Pilihan Bahasa</label>
          <select
            name="language"
            className={`${inputClasses} appearance-none cursor-pointer`}
            value={formData.language}
            onChange={handleChange}
            style={selectStyles}
          >
            <option value="id">Bahasa Indonesia</option>
            <option value="en">English</option>
          </select>
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-bold text-gray-800">Model Pembelajaran</label>
          <select
            name="learningModel"
            className={`${inputClasses} appearance-none cursor-pointer`}
            value={formData.learningModel}
            onChange={handleChange}
            style={selectStyles}
          >
            <option value="Project Based Learning (PjBL)">Project Based Learning (PjBL)</option>
            <option value="Problem Based Learning (PBL)">Problem Based Learning (PBL)</option>
            <option value="Inquiry Learning">Inquiry Learning</option>
            <option value="Discovery Learning">Discovery Learning</option>
            <option value="Direct Instruction">Direct Instruction</option>
            <option value="Collaborative Learning">Collaborative Learning</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-gray-800">Konteks Tambahan (Opsional)</label>
        <textarea
          name="additionalContext"
          rows={3}
          placeholder="Tambahkan catatan khusus..."
          className={inputClasses}
          value={formData.additionalContext}
          onChange={handleChange}
        />
      </div>

      <button
        disabled={isLoading}
        type="submit"
        className={`w-full py-3 px-6 rounded-lg text-white font-black text-lg flex items-center justify-center gap-2 transition-all ${
          isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 shadow-lg'
        }`}
      >
        {isLoading ? (
          <>
            <i className="fas fa-sync fa-spin"></i>
            Menyusun RPP...
          </>
        ) : (
          <>
            <i className="fas fa-sparkles"></i>
            Buat Rencana Pembelajaran
          </>
        )}
      </button>
    </form>
  );
};

export default LessonPlanForm;
