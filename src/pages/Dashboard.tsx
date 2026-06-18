
import { useStore } from '../context/StoreContext';
import { SUBJECTS, TOTAL_TOPICS } from '../data/constants';
import ProgressRing from '../components/ProgressRing';
import ProgressBar from '../components/ProgressBar';
import { Target, TrendingUp, BookOpen, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { completedTopics } = useStore();
  
  const completedCount = Object.keys(completedTopics).filter(k => completedTopics[k]).length;
  const overallPercentage = TOTAL_TOPICS === 0 ? 0 : (completedCount / TOTAL_TOPICS) * 100;
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back! 🚀</h1>
        <p className="text-slate-400">Track your progress and conquer GATE ECE.</p>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="p-3 bg-primary-500/20 text-primary-400 rounded-lg">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-400">Total Progress</p>
            <p className="text-2xl font-bold text-white">{overallPercentage.toFixed(1)}%</p>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="p-3 bg-green-500/20 text-green-400 rounded-lg">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-400">Topics Done</p>
            <p className="text-2xl font-bold text-white">{completedCount}</p>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="p-3 bg-orange-500/20 text-orange-400 rounded-lg">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-400">Remaining</p>
            <p className="text-2xl font-bold text-white">{TOTAL_TOPICS - completedCount}</p>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="p-3 bg-purple-500/20 text-purple-400 rounded-lg">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-400">Expected Marks</p>
            <p className="text-2xl font-bold text-white">~{(overallPercentage * 0.85).toFixed(0)}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Progress */}
        <div className="glass-panel p-6 lg:col-span-1 flex flex-col items-center justify-center min-h-[300px]">
          <h2 className="text-xl font-semibold mb-6 w-full text-left">Overall Completion</h2>
          <ProgressRing percentage={overallPercentage} size={180} strokeWidth={14} label="Syllabus Covered" />
        </div>

        {/* Subject wise Progress */}
        <div className="glass-panel p-6 lg:col-span-2">
          <h2 className="text-xl font-semibold mb-6">Subject Wise Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {SUBJECTS.map(subject => {
              const subjectCompleted = subject.topics.filter(t => completedTopics[t.id]).length;
              const subjectPercentage = (subjectCompleted / subject.topics.length) * 100;
              return (
                <div key={subject.id}>
                  <ProgressBar 
                    percentage={subjectPercentage} 
                    label={subject.name} 
                    color={subjectPercentage === 100 ? "bg-green-500" : "bg-primary-500"} 
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subject Cards Overview */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Jump to Subject</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SUBJECTS.map(subject => {
            const subjectCompleted = subject.topics.filter(t => completedTopics[t.id]).length;
            const isDone = subjectCompleted === subject.topics.length;
            return (
              <Link to={`/subject/${subject.id}`} key={subject.id} className="glass-panel p-5 hover:bg-dark-800 transition-colors group cursor-pointer block border-l-4 border-l-transparent hover:border-l-primary-500">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors line-clamp-1">{subject.name}</h3>
                  <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded-md font-medium whitespace-nowrap">{subject.weightage}</span>
                </div>
                <p className="text-sm text-slate-400 mb-4 truncate">{subject.teacher}</p>
                <div className="flex justify-between items-center text-sm">
                  <span className={`${isDone ? 'text-green-400' : 'text-slate-300'}`}>{subjectCompleted}/{subject.topics.length}</span>
                  <span className="text-slate-500">{Math.round((subjectCompleted/subject.topics.length)*100)}%</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
