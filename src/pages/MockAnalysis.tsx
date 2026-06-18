import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Plus, Trash2, TrendingUp, Target, AlertTriangle, ExternalLink } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { MOCK_TEST_LINKS } from '../data/constants';

export default function MockAnalysis() {
  const { mocks, addMock, deleteMock } = useStore();
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    date: '',
    name: '',
    marks: '',
    rank: '',
    wrongQs: '',
    weakTopics: '',
    actionPlan: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMock({
      id: uuidv4(),
      date: formData.date,
      name: formData.name,
      marks: Number(formData.marks),
      rank: Number(formData.rank),
      wrongQs: Number(formData.wrongQs),
      weakTopics: formData.weakTopics,
      actionPlan: formData.actionPlan
    });
    setShowForm(false);
    setFormData({ date: '', name: '', marks: '', rank: '', wrongQs: '', weakTopics: '', actionPlan: '' });
  };

  const highestMarks = mocks.length > 0 ? Math.max(...mocks.map(m => m.marks)) : 0;
  const averageMarks = mocks.length > 0 ? (mocks.reduce((acc, curr) => acc + curr.marks, 0) / mocks.length).toFixed(1) : 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Mock Analysis Tracker</h1>
          <p className="text-slate-400">Log your mock tests and analyze your performance.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          <Plus size={20} /> Add Mock Result
        </button>
      </header>

      {/* Free Practice Resources */}
      <section>
        <h2 className="text-xl font-bold text-white mb-4">Free Practice Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_TEST_LINKS.map((link, idx) => (
            <div key={idx} className="glass-panel p-5 flex flex-col justify-between hover:border-primary-500/50 transition-colors">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-slate-100">{link.name}</h3>
                <p className="text-sm text-slate-400">{link.type}</p>
                <div className="mt-2"><span className="text-xs font-semibold bg-primary-500/10 text-primary-400 px-2 py-1 rounded border border-primary-500/20">Branch: ECE</span></div>
              </div>
              <a href={link.url} target="_blank" rel="noreferrer" className="w-full btn-secondary justify-center hover:bg-primary-500/20 hover:text-primary-400 hover:border-primary-500/50">
                <ExternalLink size={16} /> Start Test
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="p-3 bg-green-500/20 text-green-400 rounded-lg"><Target size={24} /></div>
          <div><p className="text-sm text-slate-400">Total Mocks</p><p className="text-2xl font-bold text-white">{mocks.length}</p></div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="p-3 bg-primary-500/20 text-primary-400 rounded-lg"><TrendingUp size={24} /></div>
          <div><p className="text-sm text-slate-400">Highest Marks</p><p className="text-2xl font-bold text-white">{highestMarks}</p></div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="p-3 bg-orange-500/20 text-orange-400 rounded-lg"><AlertTriangle size={24} /></div>
          <div><p className="text-sm text-slate-400">Average Marks</p><p className="text-2xl font-bold text-white">{averageMarks}</p></div>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-panel p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <h2 className="text-xl font-bold text-white col-span-full mb-4">Add New Mock Result</h2>
          
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Date</label>
            <input type="date" required className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Mock Name</label>
            <input type="text" required placeholder="e.g. Made Easy Full Mock 1" className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Marks / 100</label>
            <input type="number" required step="0.1" className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.marks} onChange={e => setFormData({...formData, marks: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Rank</label>
            <input type="number" required className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.rank} onChange={e => setFormData({...formData, rank: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Wrong Questions</label>
            <input type="number" required className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.wrongQs} onChange={e => setFormData({...formData, wrongQs: e.target.value})} />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-sm text-slate-400">Weak Topics</label>
            <input type="text" required placeholder="e.g. Nyquist Plot, PN Junction" className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.weakTopics} onChange={e => setFormData({...formData, weakTopics: e.target.value})} />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-sm text-slate-400">Action Plan</label>
            <textarea required rows={3} placeholder="What to improve before next mock?" className="w-full bg-dark-900 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary-500"
              value={formData.actionPlan} onChange={e => setFormData({...formData, actionPlan: e.target.value})} />
          </div>
          
          <div className="col-span-full flex justify-end gap-3 mt-4">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Save Result</button>
          </div>
        </form>
      )}

      {/* Mocks List */}
      <div className="space-y-4">
        {mocks.map(mock => (
          <div key={mock.id} className="glass-panel p-6 relative group">
            <button onClick={() => deleteMock(mock.id)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 size={20} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-slate-700/50 pb-4 md:pb-0 md:pr-6 mb-4 md:mb-0">
                <p className="text-sm text-slate-400 mb-1">{mock.date}</p>
                <h3 className="font-bold text-white text-lg mb-4 leading-tight">{mock.name}</h3>
                <div className="flex gap-4">
                  <div><p className="text-xs text-slate-500">Marks</p><p className="font-bold text-primary-400 text-xl">{mock.marks}</p></div>
                  <div><p className="text-xs text-slate-500">Rank</p><p className="font-bold text-slate-200 text-xl">#{mock.rank}</p></div>
                </div>
              </div>
              <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-slate-400 mb-2 flex items-center gap-2"><AlertTriangle size={16} className="text-orange-400"/> Weak Topics</h4>
                  <p className="text-slate-200 text-sm">{mock.weakTopics}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-400 mb-2 flex items-center gap-2"><Target size={16} className="text-green-400"/> Action Plan</h4>
                  <p className="text-slate-200 text-sm">{mock.actionPlan}</p>
                </div>
                <div className="md:col-span-2">
                  <span className="text-xs font-medium bg-red-500/10 text-red-400 px-3 py-1 rounded-full border border-red-500/20">
                    {mock.wrongQs} Incorrect Questions
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
        {mocks.length === 0 && !showForm && (
          <div className="text-center py-20 glass-panel">
            <p className="text-slate-400">No mock results added yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
