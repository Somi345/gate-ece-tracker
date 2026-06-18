
import { useParams, Navigate } from 'react-router-dom';
import { SUBJECTS } from '../data/constants';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Circle, Video, FileText, Calculator, History } from 'lucide-react';

export default function SubjectTracker() {
  const { subjectId } = useParams();
  const { completedTopics, toggleTopic } = useStore();
  
  const subject = SUBJECTS.find(s => s.id === subjectId);
  
  if (!subject) return <Navigate to="/" />;

  const completedCount = subject.topics.filter(t => completedTopics[t.id]).length;
  const progress = (completedCount / subject.topics.length) * 100;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="glass-panel p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
        <h1 className="text-3xl font-bold text-white mb-2 relative z-10">{subject.name}</h1>
        <div className="flex flex-wrap gap-4 text-slate-300 text-sm relative z-10">
          <span className="bg-dark-900/50 px-3 py-1 rounded-full border border-slate-700">Weightage: {subject.weightage}</span>
          <span className="bg-dark-900/50 px-3 py-1 rounded-full border border-slate-700">Teacher: {subject.teacher}</span>
          <span className="bg-dark-900/50 px-3 py-1 rounded-full border border-slate-700">Progress: {completedCount}/{subject.topics.length}</span>
        </div>
        
        <div className="mt-6 w-full bg-slate-800 rounded-full h-2 relative z-10 overflow-hidden">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </header>

      <div className="space-y-4">
        {subject.topics.map((topic, index) => {
          const isDone = completedTopics[topic.id];
          return (
            <div key={topic.id} className={`glass-panel p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300 ${isDone ? 'border-primary-500/50 bg-primary-900/10' : 'hover:border-slate-600'}`}>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => toggleTopic(topic.id)}
                  className={`flex-shrink-0 transition-colors ${isDone ? 'text-primary-500' : 'text-slate-500 hover:text-primary-400'}`}
                >
                  {isDone ? <CheckCircle2 size={28} /> : <Circle size={28} />}
                </button>
                <div>
                  <h3 className={`font-medium text-lg ${isDone ? 'text-slate-300 line-through' : 'text-slate-100'}`}>
                    {index + 1}. {topic.topic}
                  </h3>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 md:gap-3 md:ml-auto ml-12 mt-2 md:mt-0">
                <a href={topic.lecture} target="_blank" rel="noreferrer" className="btn-secondary flex-1 justify-center py-1.5 text-sm hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 border border-transparent">
                  <Video size={16} /> YT
                </a>
                <a href={topic.notes} target="_blank" rel="noreferrer" className="btn-secondary flex-1 justify-center py-1.5 text-sm hover:bg-blue-500/10 hover:text-blue-400 hover:border-blue-500/20 border border-transparent">
                  <FileText size={16} /> PDF
                </a>
                <a href={topic.formula} className="btn-secondary flex-1 justify-center py-1.5 text-sm hover:bg-purple-500/10 hover:text-purple-400 hover:border-purple-500/20 border border-transparent">
                  <Calculator size={16} /> Form
                </a>
                <a href={topic.pyq} className="btn-secondary flex-1 justify-center py-1.5 text-sm hover:bg-orange-500/10 hover:text-orange-400 hover:border-orange-500/20 border border-transparent">
                  <History size={16} /> PYQ
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
