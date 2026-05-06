import React from 'react';
import { 
  Calendar, 
  MapPin, 
  Tag, 
  Clock, 
  MessageSquare, 
  CheckCircle,
  AlertTriangle,
  MoreVertical,
  Bookmark
} from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDate, calculatePriorityScore } from '../../utils/logic';
import { cn } from '../../utils/cn';

const IssueCard = ({ issue, allIssues, onResolve, onEdit, onDelete }) => {
  const priority = calculatePriorityScore(issue, allIssues);
  
  const statusColors = {
    'Open': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'Resolved': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
  };

  const severityColors = {
    'High': 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20',
    'Medium': 'text-yellow-600 bg-yellow-50 dark:text-yellow-400 dark:bg-yellow-900/20',
    'Low': 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20'
  };

  const sentimentIcon = {
    'Positive': '😊',
    'Neutral': '😐',
    'Negative': '😠'
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider", severityColors[issue.severity])}>
              {issue.severity} Severity
            </span>
            <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold", statusColors[issue.status])}>
              {issue.status}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <Bookmark size={18} />
            </button>
            <div className="dropdown relative">
                <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                  <MoreVertical size={18} />
                </button>
            </div>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-1">{issue.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2 h-10">{issue.description}</p>

        <div className="grid grid-cols-2 gap-y-3 mb-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <MapPin size={14} className="text-slate-400" />
            <span className="truncate">{issue.location}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Tag size={14} className="text-slate-400" />
            <span>{issue.category}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Calendar size={14} className="text-slate-400" />
            <span>{formatDate(issue.createdAt)}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Sentiment: {sentimentIcon[issue.sentiment] || '😐'}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Priority Score</span>
              <span className={cn("text-xs font-bold", 
                priority.label === 'High' ? 'text-red-500' : priority.label === 'Medium' ? 'text-yellow-600' : 'text-green-500'
              )}>
                {priority.label} ({priority.score})
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className={cn("h-full transition-all duration-500", 
                  priority.label === 'High' ? 'bg-red-500' : priority.label === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                )} 
                style={{ width: `${Math.min(priority.score * 10, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
        {issue.status !== 'Resolved' && (
          <button 
            onClick={() => onResolve(issue.id)}
            className="text-xs font-bold text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/20 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
          >
            <CheckCircle size={14} /> Resolve
          </button>
        )}
        <button 
          onClick={() => onEdit(issue)}
          className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/20 px-3 py-1.5 rounded-lg transition-colors"
        >
          Edit
        </button>
        <button 
          onClick={() => onDelete(issue.id)}
          className="text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/20 px-3 py-1.5 rounded-lg transition-colors"
        >
          Delete
        </button>
      </div>
    </motion.div>
  );
};

export default IssueCard;
