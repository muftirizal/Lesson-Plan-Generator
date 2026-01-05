
import React from 'react';
import { LessonPlan } from '../types';

interface Props {
  plan: LessonPlan;
}

const LessonPlanPreview: React.FC<Props> = ({ plan }) => {
  const handlePrint = (e: React.MouseEvent) => {
    e.preventDefault();
    window.print();
  };

  const handleExportWord = () => {
    const header = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>RPP</title>
      <style>
        body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
        h1 { text-align: center; color: #059669; text-transform: uppercase; font-size: 18pt; }
        h3 { border-left: 4px solid #10b981; padding-left: 10px; text-transform: uppercase; font-size: 14pt; margin-top: 20pt; font-weight: bold; }
        h4 { text-transform: uppercase; font-size: 11pt; font-weight: bold; margin-top: 10pt; color: #10b981; }
        p, div { margin-bottom: 5pt; font-size: 10pt; }
        .info-box { background: #f0fdf4; padding: 10pt; margin-bottom: 10pt; border: 1pt solid #d1fae5; }
        .no-bullet { list-style: none; padding-left: 0; margin-left: 0; }
        .list-item { margin-bottom: 3pt; display: block; }
      </style>
      </head><body>
    `;
    const footer = "</body></html>";
    
    const contentArea = document.getElementById('rpp-content-area');
    if (!contentArea) return;

    const sourceHTML = header + contentArea.innerHTML + footer;
    
    const blob = new Blob(['\ufeff', sourceHTML], {
      type: 'application/msword'
    });
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${plan.title.replace(/\s+/g, '_')}.doc`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    const text = `
${plan.title}

Karakter: ${plan.characterAssessment}
Jenis Penilaian: ${plan.assessmentType}

Indikator Pembelajaran:
${plan.indicators.join('\n')}

Model Pembelajaran:
${plan.learningModel}

Kegiatan Pembuka:
${plan.openingActivities.join('\n')}

Kegiatan Inti:
${plan.coreActivities.join('\n')}

Kegiatan Penutup:
${plan.closingActivities.join('\n')}

Peralatan:
${plan.equipment.join('\n')}

Sumber Belajar:
${plan.learningResources.join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    alert('RPP berhasil disalin!');
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden print:shadow-none print:border-none print:m-0">
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body * { visibility: hidden; }
          #rpp-content-area, #rpp-content-area * { visibility: visible; }
          #rpp-content-area { 
            position: absolute; 
            left: 0; 
            top: 0; 
            width: 100%; 
            padding: 30px !important;
          }
          .print-hidden { display: none !important; }
        }
      `}} />
      
      <div className="bg-emerald-600 p-6 flex flex-col sm:flex-row justify-between items-center gap-4 print-hidden">
        <h2 className="text-white text-lg font-bold">{plan.title}</h2>
        <div className="flex flex-wrap justify-center gap-2">
          <button 
            onClick={handleCopy}
            className="bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-2"
          >
            <i className="fas fa-copy"></i> Salin
          </button>
          <button 
            onClick={handleExportWord}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-2 shadow-sm"
          >
            <i className="fas fa-file-word"></i> Simpan Word
          </button>
          <button 
            onClick={handlePrint}
            type="button"
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-2 shadow-sm"
          >
            <i className="fas fa-file-pdf"></i> Unduh PDF
          </button>
        </div>
      </div>

      <div id="rpp-content-area" className="p-8 space-y-8 print:p-0 bg-white">
        <h1 className="hidden print:block text-2xl font-bold text-center mb-8 border-b-2 border-gray-200 pb-4 text-emerald-700 uppercase">{plan.title}</h1>
        
        {/* Top Info Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex flex-col">
            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest mb-1">Penilaian Karakter</span>
            <span className="text-emerald-900 font-bold capitalize text-sm">{plan.characterAssessment}</span>
          </div>
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex flex-col">
            <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest mb-1">Jenis Penilaian</span>
            <span className="text-blue-900 font-bold capitalize text-sm">{plan.assessmentType}</span>
          </div>
        </div>

        <section>
          <h3 className="text-base font-bold text-gray-900 border-l-4 border-emerald-600 pl-3 mb-4 uppercase tracking-wider">Indikator Pembelajaran</h3>
          <div className="space-y-2">
            {plan.indicators.map((item, idx) => (
              <div key={idx} className="text-gray-700 text-sm leading-tight">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-base font-bold text-gray-900 border-l-4 border-emerald-600 pl-3 mb-2 uppercase tracking-wider">Model Pembelajaran</h3>
          <p className="text-gray-700 text-sm leading-relaxed px-1">
            {plan.learningModel}
          </p>
        </section>

        <div className="space-y-8">
          <section>
            <h4 className="text-sm font-black text-gray-900 mb-3 uppercase tracking-wider text-blue-600">
              Kegiatan Pembuka
            </h4>
            <div className="space-y-2">
              {plan.openingActivities.map((act, idx) => (
                <div key={idx} className="text-gray-700 text-sm leading-tight">
                  {act}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="text-sm font-black text-gray-900 mb-3 uppercase tracking-wider text-emerald-600">
              Kegiatan Inti
            </h4>
            <div className="space-y-2">
              {plan.coreActivities.map((act, idx) => (
                <div key={idx} className="text-gray-700 text-sm leading-tight">
                  {act}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="text-sm font-black text-gray-900 mb-3 uppercase tracking-wider text-orange-600">
              Kegiatan Penutup
            </h4>
            <div className="space-y-2">
              {plan.closingActivities.map((act, idx) => (
                <div key={idx} className="text-gray-700 text-sm leading-tight">
                  {act}
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-100">
          <section>
            <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Peralatan</h3>
            <div className="space-y-2">
              {plan.equipment.map((e, idx) => (
                <div key={idx} className="text-gray-600 text-sm leading-tight">
                  {e}
                </div>
              ))}
            </div>
          </section>
          <section>
            <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Sumber Belajar</h3>
            <div className="space-y-2">
              {plan.learningResources.map((res, idx) => (
                <div key={idx} className="text-gray-600 text-sm leading-tight">
                  {res}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default LessonPlanPreview;
