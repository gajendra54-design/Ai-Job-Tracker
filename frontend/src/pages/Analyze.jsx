import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle, XCircle, BrainCircuit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import SkillMatchBar from '../components/SkillMatchBar';

import JobInputForm from '../components/JobInputForm';

const Analyze = () => {
  const navigate = useNavigate();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async (formData) => {
    setIsAnalyzing(true);
    try {
      // Mock result for UI development
      setTimeout(() => {
        setResult({
          title: formData.title || 'Software Engineer',
          company: formData.company || 'Tech Inc.',
          matchScore: 82,
          aiSummary: "Your profile is a strong match for this role. You possess the core React and Node.js skills they're looking for, though you may need to brush up on GraphQL before the interview.",
          requiredSkills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'AWS'],
          matchedSkills: ['React', 'Node.js', 'TypeScript'],
          missingSkills: ['GraphQL', 'AWS']
        });
        setIsAnalyzing(false);
      }, 2500);
    } catch (error) {
      console.error(error);
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Sparkles className="h-8 w-8 text-primary" />
          Analyze Opportunity
        </h1>
        <p className="text-textMuted mt-2">Paste a job description and let Groq AI determine your match score and extract key requirements.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-6 flex flex-col h-full"
        >
          <JobInputForm onSubmit={handleAnalyze} isAnalyzing={isAnalyzing} />
        </motion.div>

        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="glass-panel p-6 border-t-4 border-primary">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{result.title}</h3>
                    <p className="text-primary font-medium">{result.company}</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white tracking-tighter">
                      {result.matchScore}<span className="text-lg text-textMuted font-medium">%</span>
                    </div>
                    <div className="text-xs font-semibold text-success uppercase tracking-wider">Match Score</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-surfaceHover/50 border border-border/50 mb-6">
                  <p className="text-sm text-text leading-relaxed">
                    <strong className="text-white block mb-1">AI Summary:</strong>
                    {result.aiSummary}
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-medium text-textMuted mb-3 uppercase tracking-wider flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" /> Skills You Have
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {result.matchedSkills.map(skill => (
                        <span key={skill} className="px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success border border-success/20">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-textMuted mb-3 uppercase tracking-wider flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-error" /> Skills to Learn
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {result.missingSkills.map(skill => (
                        <span key={skill} className="px-3 py-1 rounded-full text-xs font-medium bg-error/10 text-error border border-error/20">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border flex gap-4">
                  <button onClick={() => navigate('/')} className="btn-secondary flex-1">
                    Save to Dashboard
                  </button>
                  <button className="btn-primary flex-1 bg-gradient-to-r from-accent to-purple-500 shadow-accent/20">
                    Generate Cover Letter
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-panel p-6 flex flex-col items-center justify-center text-center h-full min-h-[400px] border-dashed border-2 border-border/50"
            >
              <div className="w-20 h-20 rounded-full bg-surfaceHover flex items-center justify-center mb-6">
                <BrainCircuit className="w-10 h-10 text-textMuted" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Awaiting Description</h3>
              <p className="text-textMuted max-w-sm">
                Paste a job description on the left and our fine-tuned Llama 3 model will instantly analyze your compatibility.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Analyze;
