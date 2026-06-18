import { useState } from 'react';
import { SUBJECTS } from '../data/constants';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Circle, Clock, RotateCcw, PenTool, PlayCircle } from 'lucide-react';

export default function RevisionTracker() {
  const { completedTopics, toggleTopic, revisions, toggleRevision, resetRevision, updateRevisionNotes } = useStore();
  const [activeSubject, setActiveSubject] = useState(SUBJECTS[0].id);
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [localNotes, setLocalNotes] = useState<Record<string, string>>({});

  const subject = SUBJECTS.find(s => s.id === activeSubject);
  if (!subject) return null;

  const totalTopics = subject.topics.length;
  const completedCount = subject.topics.filter(t => completedTopics[t.id]).length;
  const pendingCount = totalTopics - completedCount;
  const completionPercentage = totalTopics === 0 ? 0 : Math.round((completedCount / totalTopics) * 100);

  const formatDate = (isoString?: string) => {
    if (!isoString) return 'Not yet';
    return new Date(isoString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleNotesChange = (topicId: string, val: string) => {
    setLocalNotes(prev => ({ ...prev, [topicId]: val }));
  };

  const saveNotes = (topicId: string) => {
    const val = localNotes[topicId] !== undefined ? localNotes[topicId] : (revisions[topicId]?.notes || '');
    updateRevisionNotes(topicId, val);
    alert('Notes saved successfully!');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <header>
        <h1 className="text-3xl font-bold text-white mb-2">Revision Tracker</h1>
        <p className="text-slate-400">Track spaced repetition stages and progress.</p>
      </header>

      {/* Subject Tabs */}
      <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-hide">
        {SUBJECTS.map(s => (
          <button
            key={s.id}
            onClick={() => { setActiveSubject(s.id); setExpandedTopic(null); }}
            className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeSubject === s.id ? 'bg-primary-600 text-white' : 'bg-dark-800 text-slate-400 hover:bg-dark-700 hover:text-slate-200'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* Progress Tracking */}
      <div className="glass-panel p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-100">{subject.name} Progress</h2>
            <p className="text-sm text-slate-400">{completedCount}/{totalTopics} topics completed ({completionPercentage}%)</p>
          </div>
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-xs text-slate-500 uppercase">Completed</p>
              <p className="text-xl font-bold text-green-400">{completedCount}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-slate-500 uppercase">Pending</p>
              <p className="text-xl font-bold text-orange-400">{pendingCount}</p>
            </div>
          </div>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-2">
          <div className="bg-primary-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${completionPercentage}%` }}></div>
        </div>
      </div>

      {/* Revision List */}
      <div className="space-y-4">
        {subject.topics.map((topic, index) => {
          const isCompleted = completedTopics[topic.id];
          const topicRevs = revisions[topic.id] || { rev1: false, rev2: false, rev3: false };
          const isExpanded = expandedTopic === topic.id;
          const currentNotes = localNotes[topic.id] !== undefined ? localNotes[topic.id] : (topicRevs.notes || '');

          return (
            <div key={topic.id} className={`glass-panel overflow-hidden transition-all duration-300 ${isCompleted ? 'border-l-4 border-l-primary-500' : 'border-l-4 border-l-slate-700'}`}>
              
              {/* Topic Header Row */}
              <div className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-dark-900">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => toggleTopic(topic.id)}
                    className="flex items-center gap-2"
                  >
                    {isCompleted ? <CheckCircle2 className="text-primary-500" size={24} /> : <Circle className="text-slate-500 hover:text-slate-400" size={24} />}
                  </button>
                  <div>
                    <h3 className="text-lg font-bold text-slate-200">{index + 1}. {topic.topic}</h3>
                    <div className="flex gap-4 text-xs text-slate-400 mt-1">
                      <span className="flex items-center gap-1"><Clock size={12} /> Last: {formatDate(topicRevs.lastRevisedDate)}</span>
                      <span className="flex items-center gap-1 text-primary-400">Next: {formatDate(topicRevs.nextRevisionDate)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  {!isCompleted && (
                    <button onClick={() => toggleTopic(topic.id)} className="btn-secondary text-xs flex-1 md:flex-none">
                      Mark Complete
                    </button>
                  )}
                  {isCompleted && (
                    <button 
                      onClick={() => setExpandedTopic(isExpanded ? null : topic.id)} 
                      className="btn-primary text-xs flex items-center gap-2 flex-1 md:flex-none"
                    >
                      <PlayCircle size={16} /> {isExpanded ? 'Close' : 'Start Revision'}
                    </button>
                  )}
                </div>
              </div>

              {/* Expanded Revision Details */}
              {isExpanded && isCompleted && (
                <div className="p-6 border-t border-slate-800 bg-dark-950 animate-in slide-in-from-top-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Stages Column */}
                    <div>
                      <h4 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wider">Revision Stages</h4>
                      <div className="space-y-3">
                        <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-800 bg-dark-900 cursor-pointer hover:bg-slate-800 transition-colors">
                          <input type="checkbox" checked={topicRevs.rev1} onChange={() => toggleRevision(topic.id, 1)} className="w-5 h-5 accent-primary-500" />
                          <div className="flex flex-col">
                            <span className="text-slate-200 font-medium">Stage 1: First Revision</span>
                            <span className="text-xs text-slate-500">1 day after completion</span>
                          </div>
                        </label>
                        <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-800 bg-dark-900 cursor-pointer hover:bg-slate-800 transition-colors">
                          <input type="checkbox" checked={topicRevs.rev2} onChange={() => toggleRevision(topic.id, 2)} className="w-5 h-5 accent-primary-500" />
                          <div className="flex flex-col">
                            <span className="text-slate-200 font-medium">Stage 2: Second Revision</span>
                            <span className="text-xs text-slate-500">7 days after Stage 1</span>
                          </div>
                        </label>
                        <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-800 bg-dark-900 cursor-pointer hover:bg-slate-800 transition-colors">
                          <input type="checkbox" checked={topicRevs.rev3} onChange={() => toggleRevision(topic.id, 3)} className="w-5 h-5 accent-primary-500" />
                          <div className="flex flex-col">
                            <span className="text-slate-200 font-medium">Stage 3: Final Revision</span>
                            <span className="text-xs text-slate-500">30 days after Stage 2</span>
                          </div>
                        </label>
                      </div>

                      <button 
                        onClick={() => resetRevision(topic.id)}
                        className="mt-4 flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors"
                      >
                        <RotateCcw size={16} /> Reset Revision Progress
                      </button>
                    </div>

                    {/* Notes Column */}
                    <div>
                      <h4 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wider flex items-center gap-2">
                        <PenTool size={16} /> Topic Notes
                      </h4>
                      <textarea
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-300 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none min-h-[160px] resize-y"
                        placeholder="Add your revision notes, mistakes, or mnemonics here..."
                        value={currentNotes}
                        onChange={(e) => handleNotesChange(topic.id, e.target.value)}
                      />
                      <div className="mt-3 flex justify-end">
                        <button onClick={() => saveNotes(topic.id)} className="btn-secondary text-sm">
                          Save Notes
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
