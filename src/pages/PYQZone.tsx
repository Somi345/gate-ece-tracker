
import { PYQ_DATA } from '../data/constants';
import { FileText, CheckCircle, Play } from 'lucide-react';

export default function PYQZone() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-bold text-white mb-2">PYQ Zone</h1>
        <p className="text-slate-400">Past year papers from 2010 to 2026. Practice makes perfect.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PYQ_DATA.map(pyq => (
          <div key={pyq.year} className="glass-panel p-6 flex flex-col justify-between group hover:border-primary-500/50 transition-colors">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-slate-100 group-hover:text-primary-400 transition-colors">GATE ECE {pyq.year}</h3>
            </div>
            
            <div className="space-y-3">
              {pyq.questionPaper ? (
                <a href={pyq.questionPaper} target="_blank" rel="noreferrer" className="w-full btn-secondary justify-center hover:bg-slate-700">
                  <FileText size={16} /> Question Paper
                </a>
              ) : (
                <button disabled className="w-full btn-secondary justify-center opacity-50 cursor-not-allowed">
                  <FileText size={16} /> Coming Soon
                </button>
              )}
              
              {pyq.solution ? (
                <a href={pyq.solution} target="_blank" rel="noreferrer" className="w-full btn-secondary justify-center hover:bg-slate-700">
                  <CheckCircle size={16} /> Solution
                </a>
              ) : (
                <button disabled className="w-full btn-secondary justify-center opacity-50 cursor-not-allowed">
                  <CheckCircle size={16} /> Coming Soon
                </button>
              )}

              {pyq.attemptTest ? (
                <a href={pyq.attemptTest} target="_blank" rel="noreferrer" className="w-full btn-primary justify-center shadow-lg shadow-primary-500/20">
                  <Play size={16} fill="currentColor" /> Attempt Test
                </a>
              ) : (
                <button disabled className="w-full btn-primary justify-center opacity-50 cursor-not-allowed shadow-lg shadow-primary-500/20">
                  <Play size={16} fill="currentColor" /> Coming Soon
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
