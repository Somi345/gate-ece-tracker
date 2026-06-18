

interface ProgressBarProps {
  percentage: number;
  label?: string;
  color?: string;
}

export default function ProgressBar({
  percentage,
  label,
  color = "bg-primary-500"
}: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-1">
        {label && <span className="text-sm font-medium text-slate-300">{label}</span>}
        <span className="text-xs font-bold text-slate-400">{Math.round(percentage)}%</span>
      </div>
      <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
        <div
          className={`${color} h-2.5 rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
