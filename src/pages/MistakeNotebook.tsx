import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { SUBJECTS } from '../data/constants';
import { Plus, Trash2, BookX } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export default function MistakeNotebook() {
  const { mistakes, addMistake, deleteMistake } = useStore();
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    subject: SUBJECTS[0].name,
    topic: '',
    mistake: '',
    correctConcept: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMistake({
      id: uuidv4(),
      ...formData
    });
    setShowForm(false);
    setFormData({ subject: SUBJECTS[0].name, topic: '', mistake: '', correctConcept: '' });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Mistake Notebook</h1>
          <p className="text-slate-400">Log your mistakes so you never repeat them again.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          <Plus size={20} /> Add Mistake
        </button>
      </header>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-panel p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <h2 className="text-xl font-bold text-white col-span-full mb-4">Log a Mistake</h2>
          
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Subject</label>
            <select required className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})}>
              {SUBJECTS.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Topic</label>
            <input type="text" required placeholder="e.g. Nodal Analysis" className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.topic} onChange={e => setFormData({...formData, topic: e.target.value})} />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-sm text-slate-400">What went wrong? (Mistake)</label>
            <textarea required rows={2} placeholder="e.g. Assumed wrong polarity for voltage source" className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.mistake} onChange={e => setFormData({...formData, mistake: e.target.value})} />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-sm text-slate-400">Correct Concept</label>
            <textarea required rows={3} placeholder="e.g. Current entering the positive terminal is absorbed power (+) ... " className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.correctConcept} onChange={e => setFormData({...formData, correctConcept: e.target.value})} />
          </div>
          
          <div className="col-span-full flex flex-col sm:flex-row justify-end gap-3 mt-4">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary w-full sm:w-auto justify-center">Cancel</button>
            <button type="submit" className="btn-primary w-full sm:w-auto justify-center">Save Mistake</button>
          </div>
        </form>
      )}

      {/* Mistakes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mistakes.map(mistake => (
          <div key={mistake.id} className="glass-panel p-6 relative group border-t-4 border-t-red-500">
            <button onClick={() => deleteMistake(mistake.id)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 size={20} />
            </button>
            
            <div className="mb-4">
              <span className="text-xs font-semibold bg-slate-800 text-slate-300 px-2 py-1 rounded">{mistake.subject}</span>
              <span className="text-xs font-semibold bg-dark-900 text-slate-400 px-2 py-1 rounded ml-2">{mistake.topic}</span>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-red-400 mb-1 flex items-center gap-2"><BookX size={16}/> Mistake</h4>
                <p className="text-slate-200 text-sm bg-red-500/5 p-3 rounded-md border border-red-500/10">{mistake.mistake}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-green-400 mb-1 flex items-center gap-2"><BookX size={16} className="rotate-180"/> Correct Concept</h4>
                <p className="text-slate-200 text-sm bg-green-500/5 p-3 rounded-md border border-green-500/10">{mistake.correctConcept}</p>
              </div>
            </div>
          </div>
        ))}
        {mistakes.length === 0 && !showForm && (
          <div className="col-span-full text-center py-20 glass-panel">
            <p className="text-slate-400">Awesome! No mistakes logged yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
