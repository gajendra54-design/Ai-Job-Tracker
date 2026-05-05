import { useState, useEffect } from 'react';
import { User, Save, Code, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock API - replace with real API call
const mockGetProfile = async () => ({
  name: 'Jane Developer',
  experienceYears: 3,
  skills: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Tailwind CSS']
});

const Profile = () => {
  const [profile, setProfile] = useState({ name: '', experienceYears: 0, skills: [] });
  const [skillInput, setSkillInput] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // Load profile on mount
    mockGetProfile().then(setProfile);
  }, []);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (skillInput.trim() && !profile.skills.includes(skillInput.trim())) {
      setProfile({ ...profile, skills: [...profile.skills, skillInput.trim()] });
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setProfile({
      ...profile,
      skills: profile.skills.filter(s => s !== skillToRemove)
    });
  };

  const handleSave = () => {
    // API call to save profile
    console.log('Saving profile:', profile);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <User className="h-8 w-8 text-primary" />
          Your Profile
        </h1>
        <p className="text-textMuted mt-2">Manage your professional details to get better AI job matches.</p>
      </div>

      <div className="glass-panel p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Full Name</label>
          <input
            type="text"
            className="input-field"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            placeholder="e.g. Alex Smith"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Years of Experience</label>
          <input
            type="number"
            className="input-field"
            value={profile.experienceYears}
            onChange={(e) => setProfile({ ...profile, experienceYears: parseInt(e.target.value) || 0 })}
            min="0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-textMuted mb-2">Skills</label>
          <form onSubmit={handleAddSkill} className="flex gap-2 mb-4">
            <input
              type="text"
              className="input-field flex-1"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              placeholder="Add a skill (e.g. Python, AWS, React)"
            />
            <button type="submit" className="btn-secondary px-4">Add</button>
          </form>
          
          <div className="flex flex-wrap gap-2">
            {profile.skills.map(skill => (
              <span 
                key={skill} 
                className="bg-surfaceHover border border-border px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 text-text group"
              >
                <Code className="w-3 h-3 text-primary" />
                {skill}
                <button 
                  onClick={() => handleRemoveSkill(skill)}
                  className="text-textMuted hover:text-error transition-colors ml-1"
                >
                  &times;
                </button>
              </span>
            ))}
            {profile.skills.length === 0 && (
              <span className="text-textMuted text-sm italic">No skills added yet.</span>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-border/50 flex justify-end items-center gap-4">
          {isSaved && (
            <motion.span 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-success flex items-center gap-2 text-sm"
            >
              <CheckCircle className="w-4 h-4" /> Profile saved!
            </motion.span>
          )}
          <button onClick={handleSave} className="btn-primary flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Profile
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
