import React from 'react';
import { AssessmentReport, UserProfile } from '../types';
import { Button } from './ui/Button';
import { Download, ArrowLeft, CheckCircle, Target, Calendar, Printer } from 'lucide-react';

interface AssessmentReportViewProps {
  user: UserProfile;
  report: AssessmentReport;
  onBack: () => void;
  onHomeClick?: () => void; // New prop
}

export const AssessmentReportView: React.FC<AssessmentReportViewProps> = ({ user, report, onBack, onHomeClick }) => {

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 print:p-0 print:bg-white">
      {/* No-Print Control Bar */}
      <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center print:hidden">
        <Button variant="secondary" onClick={onBack} ageGroup={user.ageGroup}>
          <ArrowLeft size={18} className="mr-2" /> Voltar
        </Button>
        <Button variant="primary" onClick={handlePrint} ageGroup={user.ageGroup}>
          <Printer size={18} className="mr-2" /> Imprimir / Baixar PDF
        </Button>
      </div>

      {/* The Printable Report A4-ish container */}
      <div className="max-w-[210mm] mx-auto bg-white shadow-2xl print:shadow-none p-12 min-h-[297mm] print:w-full print:max-w-none">
        
        {/* Header */}
        <header className="border-b-4 border-educ-primary pb-6 mb-8 flex justify-between items-start">
          <div>
             <h1 className="text-3xl font-bold text-slate-800 uppercase tracking-wider">Relatório Pedagógico</h1>
             <p className="text-slate-500 font-medium">Plano de Ação Bimestral Personalizado</p>
          </div>
          <div className="text-right">
             <div 
               onClick={onHomeClick} 
               className="text-2xl font-bold text-educ-primary cursor-pointer hover:opacity-80"
               title="Voltar para Home"
             >
               EDUC
             </div>
             <p className="text-sm text-slate-400">Espaço Pedagógico Gamificado</p>
             <p className="text-xs text-slate-400 mt-1">Gerado em: {new Date(report.generatedAt).toLocaleDateString()}</p>
          </div>
        </header>

        {/* Student Info */}
        <section className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8 flex gap-6 items-center">
           <img src={user.avatar} alt="Avatar" className="w-20 h-20 rounded-full border-2 border-white shadow-sm" />
           <div>
              <p className="text-xs font-bold uppercase text-slate-400">Estudante</p>
              <h2 className="text-2xl font-bold text-slate-800">{user.name}</h2>
              <div className="flex gap-4 mt-2 text-sm text-slate-600">
                 <span>Idade: <strong>{user.age} anos</strong></span>
                 <span>Grupo: <strong>{user.ageGroup}</strong></span>
                 <span>Nível: <strong>{user.level}</strong></span>
              </div>
           </div>
        </section>

        {/* Diagnosis Results */}
        <section className="mb-10">
           <h3 className="text-lg font-bold text-slate-800 border-l-4 border-indigo-500 pl-3 mb-4 uppercase">
             1. Resultado da Sondagem
           </h3>
           
           <div className="grid grid-cols-2 gap-6">
              <div className="p-4 border border-slate-200 rounded-lg">
                 <p className="text-sm text-slate-500 mb-1">Hipótese de Escrita (Português)</p>
                 <p className="text-xl font-bold text-indigo-700">{report.literacyLevel}</p>
              </div>
              <div className="p-4 border border-slate-200 rounded-lg">
                 <p className="text-sm text-slate-500 mb-1">Nível Matemático</p>
                 <p className="text-xl font-bold text-blue-700">{report.numeracyLevel}</p>
              </div>
           </div>

           <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                 <p className="font-bold text-green-700 flex items-center gap-2 mb-2">
                    <CheckCircle size={16} /> Pontos Fortes Identificados
                 </p>
                 <ul className="list-disc list-inside text-sm text-slate-600 space-y-1 bg-green-50 p-3 rounded-lg">
                    {report.strengths.map((s, i) => <li key={i}>{s}</li>)}
                 </ul>
              </div>
              <div>
                 <p className="font-bold text-orange-700 flex items-center gap-2 mb-2">
                    <Target size={16} /> Foco de Desenvolvimento
                 </p>
                 <ul className="list-disc list-inside text-sm text-slate-600 space-y-1 bg-orange-50 p-3 rounded-lg">
                    {report.areasToImprove.map((s, i) => <li key={i}>{s}</li>)}
                 </ul>
              </div>
           </div>
        </section>

        {/* Action Plan */}
        <section>
           <h3 className="text-lg font-bold text-slate-800 border-l-4 border-emerald-500 pl-3 mb-6 uppercase flex items-center justify-between">
             <span>2. Plano de Ação (10 Aulas)</span>
             <span className="text-xs font-normal bg-emerald-100 text-emerald-800 px-2 py-1 rounded normal-case">Bimestre 1</span>
           </h3>

           <div className="space-y-0 border-l-2 border-slate-200 ml-3">
              {report.actionPlan.map((lesson) => (
                 <div key={lesson.week} className="relative pl-8 pb-8 last:pb-0">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-slate-300"></div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-1">
                       <h4 className="font-bold text-slate-800 text-lg">Semana {lesson.week}: {lesson.theme}</h4>
                    </div>
                    
                    <p className="text-sm text-slate-500 italic mb-2 flex items-center gap-1">
                       <Target size={12} /> Objetivo: {lesson.objective}
                    </p>

                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                       <p className="text-xs font-bold text-slate-400 uppercase mb-1">Atividades Sugeridas:</p>
                       <ul className="space-y-1">
                          {lesson.activities.map((act, idx) => (
                             <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                                <span className="mt-1.5 w-1 h-1 rounded-full bg-indigo-400 shrink-0"></span>
                                {act}
                             </li>
                          ))}
                       </ul>
                    </div>
                 </div>
              ))}
           </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-slate-200 text-center text-xs text-slate-400">
           <p>Este documento é um direcionamento pedagógico baseado em algoritmos de sondagem da plataforma EDUC.</p>
           <p>EDUC © {new Date().getFullYear()} - Espaço Pedagógico Integrado à BNCC.</p>
        </footer>

      </div>
    </div>
  );
};
