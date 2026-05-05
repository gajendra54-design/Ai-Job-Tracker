import { motion } from 'framer-motion';

const SkillMatchBar = ({ score, label }) => {
  // Determine color based on score
  const getColor = (s) => {
    if (s >= 80) return 'bg-success';
    if (s >= 50) return 'bg-warning';
    return 'bg-error';
  };

  const colorClass = getColor(score);

  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-2">
        <span className="text-sm font-medium text-textMuted uppercase tracking-wider">{label}</span>
        <span className={`text-lg font-bold ${colorClass.replace('bg-', 'text-')}`}>{score}%</span>
      </div>
      <div className="h-3 w-full bg-surfaceHover rounded-full overflow-hidden border border-border/50">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${colorClass} shadow-[0_0_12px_rgba(0,0,0,0.1)]`}
        />
      </div>
    </div>
  );
};

export default SkillMatchBar;
