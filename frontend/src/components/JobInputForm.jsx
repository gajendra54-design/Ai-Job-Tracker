import { useState } from 'react';
import { Sparkles, BrainCircuit } from 'lucide-react';

const JobInputForm = ({ onSubmit, isAnalyzing }) => {
  const [formData, setFormData] = useState({ title: '', company: '', description: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Job Title</label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. Frontend Engineer"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Company</label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. Acme Corp"
            value={formData.company}
            onChange={(e) => setFormData({...formData, company: e.target.value})}
            required
          />
        </div>
      </div>
      
      <div className="flex-1 flex flex-col min-h-[300px]">
        <label className="block text-sm font-medium text-textMuted mb-2">Job Description</label>
        <textarea
          className="input-field flex-1 resize-none font-mono text-sm"
          placeholder="Paste the full job description here..."
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          required
        />
      </div>
      
      <button 
        type="submit" 
        disabled={isAnalyzing || !formData.description}
        className="btn-primary w-full flex items-center justify-center gap-2 py-3"
      >
        {isAnalyzing ? (
          <>
            <BrainCircuit className="w-5 h-5 animate-pulse" />
            Analyzing with AI...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Analyze Match Score
          </>
        )}
      </button>
    </form>
  );
};

export default JobInputForm;
