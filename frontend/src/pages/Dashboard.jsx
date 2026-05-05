import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FileText, Briefcase, Plus, Activity, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';
import api from '../services/api';

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({ total: 0, applied: 0, interviewing: 0, averageMatchScore: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Temporary mock data for UI visualization before API is connected
      setStats({ total: 12, applied: 8, interviewing: 3, averageMatchScore: 85 });
      setJobs([
        { id: 1, title: 'Senior React Developer', company: 'TechCorp Inc.', matchScore: 92, status: 'INTERVIEWING', createdAt: new Date().toISOString(), requiredSkills: ['React', 'TypeScript'], missingSkills: ['GraphQL'] },
        { id: 2, title: 'Fullstack Engineer', company: 'StartupX', matchScore: 78, status: 'APPLIED', createdAt: new Date(Date.now() - 86400000).toISOString(), requiredSkills: ['Node.js', 'React'], missingSkills: ['AWS', 'Docker'] }
      ]);
      setLoading(false);
      
      // Real API calls (uncomment when backend is running)
      // const [jobsRes, statsRes] = await Promise.all([
      //   api.getJobs(),
      //   api.getStats()
      // ]);
      // setJobs(jobsRes.data);
      // setStats(statsRes.data);
      // setLoading(false);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon: Icon, color, delay }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-panel p-6 relative overflow-hidden group"
    >
      <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full ${color} opacity-10 group-hover:scale-150 transition-transform duration-500`}></div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-textMuted text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-text mt-1">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${color} bg-opacity-20 backdrop-blur-sm`}>
          <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard</h1>
          <p className="text-textMuted mt-1">Track and manage your job applications.</p>
        </div>
        <Link to="/analyze" className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" /> Analyze New Job
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Tracked" value={stats.total} icon={Briefcase} color="bg-primary" delay={0.1} />
        <StatCard title="Applications Sent" value={stats.applied} icon={FileText} color="bg-accent" delay={0.2} />
        <StatCard title="Active Interviews" value={stats.interviewing} icon={Activity} color="bg-warning" delay={0.3} />
        <StatCard title="Avg. Match Score" value={`${stats.averageMatchScore}%`} icon={Sparkles} color="bg-success" delay={0.4} />
      </div>

      <div className="mt-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-primary" /> Recent Opportunities
          </h2>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" />
            <input type="text" placeholder="Search jobs..." className="input-field pl-9 py-2 text-sm max-w-xs" />
          </div>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : jobs.length === 0 ? (
          <div className="glass-panel py-16 text-center">
            <div className="w-16 h-16 bg-surfaceHover rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-textMuted" />
            </div>
            <h3 className="text-lg font-medium text-text mb-2">No jobs tracked yet</h3>
            <p className="text-textMuted mb-6">Start by analyzing a job description to see how well you match.</p>
            <Link to="/analyze" className="btn-primary inline-flex">Analyze First Job</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} onUpdate={fetchDashboardData} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
