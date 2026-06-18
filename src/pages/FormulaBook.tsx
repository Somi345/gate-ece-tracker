import { useState } from 'react';
import { FORMULA_BOOK } from '../data/constants';
import { useStore } from '../context/StoreContext';
import { BookOpen, CheckCircle2, Circle, ChevronDown, ChevronUp, Save } from 'lucide-react';

export default function FormulaBook() {
  const { formulaRevisions, toggleFormulaRevision, formulaTopicNotes, updateFormulaTopicNote } = useStore();
  const [expandedSubject, setExpandedSubject] = useState<string | null>(FORMULA_BOOK[0]?.subject || null);
  const [localNotes, setLocalNotes] = useState<Record<string, string>>({});
  const [saveStatus, setSaveStatus] = useState<Record<string, boolean>>({});

  const handleNoteChange = (topicId: string, value: string) => {
    setLocalNotes(prev => ({ ...prev, [topicId]: value }));
  };

  const saveNote = (topicId: string) => {
    const noteToSave = localNotes[topicId] !== undefined ? localNotes[topicId] : formulaTopicNotes[topicId] || '';
    updateFormulaTopicNote(topicId, noteToSave);
    
    // Show save indicator
    setSaveStatus(prev => ({ ...prev, [topicId]: true }));
    setTimeout(() => {
      setSaveStatus(prev => ({ ...prev, [topicId]: false }));
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <header>
        <h1 className="text-3xl font-bold text-white mb-2">Formula Handbook</h1>
        <p className="text-slate-400">Complete topic-wise GATE ECE formula book and revision tracker.</p>
      </header>

      <div className="space-y-4">
        {FORMULA_BOOK.map((subjectBlock) => (
          <div key={subjectBlock.subject} className="glass-panel overflow-hidden">
            <button 
              className="w-full p-6 flex justify-between items-center bg-dark-900 hover:bg-slate-800/50 transition-colors"
              onClick={() => setExpandedSubject(expandedSubject === subjectBlock.subject ? null : subjectBlock.subject)}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary-500/20 text-primary-400">
                  <BookOpen size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-100">{subjectBlock.subject}</h2>
              </div>
              <div className="text-slate-400">
                {expandedSubject === subjectBlock.subject ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
              </div>
            </button>

            {expandedSubject === subjectBlock.subject && (
              <div className="p-6 border-t border-slate-800 bg-dark-950 space-y-6">
                {subjectBlock.topics.map(topic => {
                  const isRevised = formulaRevisions[topic.id];
                  const currentNote = localNotes[topic.id] !== undefined ? localNotes[topic.id] : formulaTopicNotes[topic.id] || '';
                  
                  return (
                    <div key={topic.id} className={`p-5 rounded-xl border transition-all duration-300 ${isRevised ? 'border-primary-500/50 bg-primary-900/10' : 'border-slate-800 bg-dark-900'}`}>
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
                        <h3 className="text-lg font-bold text-slate-100">{topic.name}</h3>
                        <button 
                          onClick={() => toggleFormulaRevision(topic.id)}
                          className={`flex items-center justify-center w-full sm:w-auto gap-2 px-3 py-1.5 rounded-lg border transition-colors ${isRevised ? 'border-primary-500 text-primary-400 bg-primary-500/10' : 'border-slate-700 text-slate-400 hover:border-slate-500'}`}
                        >
                          {isRevised ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                          <span className="text-sm font-medium">{isRevised ? 'Revised' : 'Mark Revised'}</span>
                        </button>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Important Formulas</h4>
                        <div className="bg-slate-900/50 rounded-lg p-4 font-mono text-sm text-primary-200 whitespace-pre-wrap overflow-x-auto border border-slate-800">
                          {topic.formulas}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Short Notes</h4>
                        <div className="relative">
                          <textarea
                            className="w-full bg-slate-900/50 border border-slate-800 rounded-lg p-3 text-slate-300 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none resize-y min-h-[80px]"
                            placeholder="Add your personal shortcuts or weak points here..."
                            value={currentNote}
                            onChange={(e) => handleNoteChange(topic.id, e.target.value)}
                            onBlur={() => saveNote(topic.id)}
                          />
                          {saveStatus[topic.id] && (
                            <div className="absolute right-3 bottom-3 text-green-400 flex items-center gap-1 text-xs bg-dark-900 px-2 py-1 rounded-md shadow-sm">
                              <Save size={12} /> Saved
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
