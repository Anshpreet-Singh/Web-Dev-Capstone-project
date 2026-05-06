import React, { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Users, 
  MessageSquare, 
  CheckCircle, 
  AlertTriangle,
  RefreshCcw,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import StatsCard from '../components/dashboard/StatsCard';
import CategoryBreakdownChart from '../components/dashboard/CategoryBreakdownChart';
import SentimentChart from '../components/dashboard/SentimentChart';
import TrendsChart from '../components/dashboard/TrendsChart';

import { getIssues } from '../services/api';
import { setIssues, setLoading } from '../features/issues/issuesSlice';
import { analyzeSentiment } from '../utils/logic';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { items: issues, isLoading } = useSelector(state => state.issues);

  const fetchIssues = async () => {
    dispatch(setLoading(true));
    try {
      const data = await getIssues();
      dispatch(setIssues(data));
    } catch (error) {
      console.error(error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchIssues();
    
    // Real-time simulation: auto-refresh every 30 seconds
    const interval = setInterval(fetchIssues, 30000);
    return () => clearInterval(interval);
  }, []);

  // Compute Stats
  const stats = useMemo(() => {
    const total = issues.length;
    const resolved = issues.filter(i => i.status === 'Resolved').length;
    const pending = issues.filter(i => i.status === 'Open').length;
    const highSeverity = issues.filter(i => i.severity === 'High').length;
    
    return [
      { title: 'Total Complaints', value: total, icon: MessageSquare, color: 'blue', trend: 12 },
      { title: 'Resolved Issues', value: resolved, icon: CheckCircle, color: 'green', trend: 8 },
      { title: 'Pending Reports', value: pending, icon: AlertTriangle, color: 'yellow', trend: -5 },
      { title: 'Critical Issues', value: highSeverity, icon: AlertTriangle, color: 'red', trend: 2 },
    ];
  }, [issues]);

  // Compute Category Data
  const categoryData = useMemo(() => {
    const categories = ['Water', 'Road', 'Electricity', 'Pollution'];
    return categories.map(cat => ({
      name: cat,
      value: issues.filter(i => i.category === cat).length
    }));
  }, [issues]);

  // Compute Sentiment Data
  const sentimentData = useMemo(() => {
    const sentiments = ['Positive', 'Neutral', 'Negative'];
    return sentiments.map(s => ({
      name: s,
      value: issues.filter(i => i.sentiment === s).length
    }));
  }, [issues]);

  // Compute Area Trend (Dummy for now)
  const trendData = [
    { date: 'Apr 20', value: 12 },
    { date: 'Apr 21', value: 19 },
    { date: 'Apr 22', value: 15 },
    { date: 'Apr 23', value: 22 },
    { date: 'Apr 24', value: 30 },
    { date: 'Apr 25', value: 25 },
    { date: 'Apr 26', value: 32 },
  ];

  if (isLoading && issues.length === 0) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">City Overview</h2>
          <p className="text-slate-500 dark:text-slate-400">Monitoring civic health and sentiment in real-time.</p>
        </div>
        <button 
          onClick={fetchIssues}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
        >
          <RefreshCcw size={16} className={isLoading ? "animate-spin" : ""} />
          Refresh Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <StatsCard key={idx} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Complaints by Category</h3>
          </div>
          <CategoryBreakdownChart data={categoryData} />
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Activity Trends</h3>
          </div>
          <TrendsChart data={trendData} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Public Sentiment</h3>
          <SentimentChart data={sentimentData} />
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Urgent Issues</h3>
            <Link to="/issues" className="text-sm text-blue-600 hover:underline flex items-center gap-1 font-medium">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="space-y-4">
            {issues.slice(0, 4).map((issue) => (
              <div key={issue.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-10 rounded-full ${issue.severity === 'High' ? 'bg-red-500' : issue.severity === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`} />
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">{issue.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{issue.location} • {issue.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    issue.status === 'Open' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30' : 'bg-green-100 text-green-700 dark:bg-green-900/30'
                  }`}>
                    {issue.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
