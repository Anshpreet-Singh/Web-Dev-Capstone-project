import React, { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Search, 
  Filter, 
  Plus, 
  Grid, 
  List as ListIcon,
  X
} from 'lucide-react';
import { setIssues, setFilters, setLoading } from '../features/issues/issuesSlice';
import { getIssues, deleteIssueApi, updateIssueApi } from '../services/api';
import IssueCard from '../components/issues/IssueCard';
import { calculatePriorityScore } from '../utils/logic';
import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';

const Issues = () => {
  const dispatch = useDispatch();
  const { items: issues, filters, isLoading } = useSelector(state => state.issues);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState(filters.search);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setFilters({ search: searchTerm }));
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm, dispatch]);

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
    if (issues.length === 0) fetchIssues();
  }, []);

  const handleResolve = async (id) => {
    await updateIssueApi(id, { status: 'Resolved' });
    const updatedIssues = issues.map(i => i.id === id ? { ...i, status: 'Resolved' } : i);
    dispatch(setIssues(updatedIssues));
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      await deleteIssueApi(id);
      const updatedIssues = issues.filter(i => i.id !== id);
      dispatch(setIssues(updatedIssues));
    }
  };

  const filteredIssues = useMemo(() => {
    let result = [...issues];

    // Search
    if (filters.search) {
      const search = filters.search.toLowerCase();
      result = result.filter(i => 
        i.title.toLowerCase().includes(search) || 
        i.description.toLowerCase().includes(search) ||
        i.location.toLowerCase().includes(search)
      );
    }

    // Category
    if (filters.category !== 'all') {
      result = result.filter(i => i.category === filters.category);
    }

    // Severity
    if (filters.severity !== 'all') {
      result = result.filter(i => i.severity === filters.severity);
    }

    // Sorting
    if (filters.sortBy === 'priority') {
      result.sort((a, b) => {
        const scoreA = calculatePriorityScore(a, issues).score;
        const scoreB = calculatePriorityScore(b, issues).score;
        return scoreB - scoreA;
      });
    } else if (filters.sortBy === 'date') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }, [issues, filters]);

  const categories = ['all', 'Water', 'Road', 'Electricity', 'Pollution'];
  const severities = ['all', 'High', 'Medium', 'Low'];

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Public Issues</h2>
          <p className="text-slate-500 dark:text-slate-400">View and manage reported civic complaints.</p>
        </div>
        <Link 
          to="/report" 
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/25 transition-all active:scale-95"
        >
          <Plus size={20} />
          Report New Issue
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col lg:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by title, location or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <select 
            className="bg-slate-50 dark:bg-slate-800 text-xs font-semibold px-3 py-2 rounded-xl border-none focus:ring-2 focus:ring-blue-500 outline-none"
            value={filters.category}
            onChange={(e) => dispatch(setFilters({ category: e.target.value }))}
          >
            {categories.map(c => <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>)}
          </select>

          <select 
            className="bg-slate-50 dark:bg-slate-800 text-xs font-semibold px-3 py-2 rounded-xl border-none focus:ring-2 focus:ring-blue-500 outline-none"
            value={filters.severity}
            onChange={(e) => dispatch(setFilters({ severity: e.target.value }))}
          >
            {severities.map(s => <option key={s} value={s}>{s === 'all' ? 'All Severities' : `${s} Severity`}</option>)}
          </select>

          <select 
            className="bg-slate-50 dark:bg-slate-800 text-xs font-semibold px-3 py-2 rounded-xl border-none focus:ring-2 focus:ring-blue-500 outline-none"
            value={filters.sortBy}
            onChange={(e) => dispatch(setFilters({ sortBy: e.target.value }))}
          >
            <option value="date">Newest First</option>
            <option value="priority">Highest Priority</option>
          </select>

          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden lg:block mx-1"></div>

          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            <button 
              onClick={() => setViewMode('grid')}
              className={cn("p-1.5 rounded-md transition-all", viewMode === 'grid' ? "bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400" : "text-slate-400")}
            >
              <Grid size={18} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn("p-1.5 rounded-md transition-all", viewMode === 'list' ? "bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400" : "text-slate-400")}
            >
              <ListIcon size={18} />
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="h-64 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : filteredIssues.length > 0 ? (
        <div className={cn(
          "grid gap-6",
          viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
        )}>
          {filteredIssues.map((issue) => (
            <IssueCard 
              key={issue.id} 
              issue={issue} 
              allIssues={issues}
              onResolve={handleResolve}
              onDelete={handleDelete}
              onEdit={(i) => console.log('Edit', i)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-dashed border-slate-300 dark:border-slate-800">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Search size={32} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No issues found</h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto">We couldn't find any issues matching your search or filters. Try adjusting them or report a new issue.</p>
          <button 
            onClick={() => {
              setSearchTerm('');
              dispatch(setFilters({ category: 'all', severity: 'all', search: '' }));
            }}
            className="mt-6 text-blue-600 font-semibold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Issues;
