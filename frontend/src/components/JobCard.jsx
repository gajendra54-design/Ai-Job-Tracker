import { motion } from 'framer-motion';
import { Calendar, Trash2, ExternalLink, FileText, ChevronRight, MapPin } from 'lucide-react';
import { useState } from 'react';
import SkillMatchBar from './SkillMatchBar';
import CoverLetterModal from './CoverLetterModal';
import api from '../services/api';

const JobCard = ({ job, index, onUpdate }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [coverLetter, setCoverLetter] = useState(job.coverLetter || '');

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this job application?')) {
      try {
        await api.deleteJob(job.id);
        onUpdate();
      } catch (error) {
        console.error('Error deleting job:', error);
      }
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await api.updateStatus(job.id, newStatus);
      onUpdate();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleGenerateCoverLetter = async () => {
    if (coverLetter) {
      setIsModalOpen(true);
      return;
    }

    setIsGenerating(true);
    try {
      // Mock for UI
      setTimeout(() => {
        const mockLetter = `Dear Hiring Manager,\n\nI am writing to express my strong interest in the ${job.title} position at ${job.company}. With my background in ${job.requiredSkills.slice(0, 3).join(', ')}, I am confident that I can contribute effectively to your team...\n\nSincerely,\nJane Developer`;
        setCoverLetter(mockLetter);
        setIsGenerating(false);
        setIsModalOpen(true);
      }, 2000);

      /* Real API call
      const res = await api.generateCoverLetter(job.id, { 
        applicantName: 'Jane Developer', 
        tone: 'professional',
        userSkills: ['React', 'TypeScript', 'Node.js'] 
      });
      setCoverLetter(res.data.coverLetter);
      setIsGenerating(false);
      setIsModalOpen(true);
      */
    } catch (error) {
      console.error('Error generating cover letter:', error);
      setIsGenerating(false);
    }
  };

  const statusColors = {
    'SAVED': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    'APPLIED': 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    'INTERVIEWING': 'bg-warning/10 text-warning border-warning/20',
    'OFFERED': 'bg-success/10 text-success border-success/20',
    'REJECTED': 'bg-error/10 text-error border-error/20'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className="glass-panel group hover:border-primary/50 transition-all duration-300"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{job.title}</h3>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${statusColors[job.status] || statusColors.SAVED}`}>
                {job.status}
              </span>
            </div>
            <p className="text-textMuted font-medium flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> {job.company}
            </p>
          </div>
          <button 
            onClick={handleDelete}
            className="p-2 text-textMuted hover:text-error hover:bg-error/10 rounded-lg transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="mb-6">
          <SkillMatchBar score={job.matchScore} label="AI Match Score" />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-3 rounded-xl bg-surfaceHover/50 border border-border/50">
            <p className="text-[10px] uppercase tracking-wider text-textMuted font-bold mb-1">Date Saved</p>
            <p className="text-sm text-text flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              {new Date(job.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-surfaceHover/50 border border-border/50">
            <p className="text-[10px] uppercase tracking-wider text-textMuted font-bold mb-1">Required Skills</p>
            <p className="text-sm text-text truncate">
              {job.requiredSkills.join(', ')}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={handleGenerateCoverLetter}
            disabled={isGenerating}
            className="btn-secondary flex-1 flex items-center justify-center gap-2 text-sm py-2"
          >
            {isGenerating ? (
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            ) : (
              <FileText className="w-4 h-4 text-primary" />
            )}
            {coverLetter ? 'View Cover Letter' : 'AI Cover Letter'}
          </button>
          <button className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm py-2 shadow-sm">
            Details <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <CoverLetterModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        coverLetter={coverLetter}
        jobTitle={job.title}
        company={job.company}
      />
    </motion.div>
  );
};

export default JobCard;
