/**
 * Simple keyword-based sentiment analysis
 */
export const analyzeSentiment = (text) => {
  if (!text) return 'Neutral';
  
  const positiveWords = ['good', 'great', 'excellent', 'happy', 'resolved', 'improved', 'better', 'thank', 'thanks', 'clean', 'safe'];
  const negativeWords = ['bad', 'poor', 'terrible', 'horrible', 'dangerous', 'broken', 'leaking', 'smell', 'noise', 'dirty', 'unreliable', 'waste', 'pollution', 'hazard', 'urgent', 'disaster', 'faulty', 'stinks'];
  
  const words = text.toLowerCase().split(/\s+/);
  let score = 0;
  
  words.forEach(word => {
    if (positiveWords.includes(word)) score++;
    if (negativeWords.includes(word)) score--;
  });
  
  if (score > 0) return 'Positive';
  if (score < 0) return 'Negative';
  return 'Neutral';
};

/**
 * Priority Score calculation
 * Priority Score = (Severity weight × 2) + (Number of similar complaints in area) + (Negative sentiment weight)
 */
export const calculatePriorityScore = (issue, allIssues = []) => {
  const severityWeights = {
    'low': 1,
    'medium': 2,
    'high': 3
  };
  
  const severityWeight = severityWeights[issue.severity.toLowerCase()] || 1;
  
  // Count similar complaints in the same area (location) and same category
  const similarComplaints = allIssues.filter(item => 
    item.id !== issue.id && 
    item.location === issue.location && 
    item.category === issue.category
  ).length;
  
  const sentimentWeight = issue.sentiment === 'Negative' ? 2 : (issue.sentiment === 'Positive' ? 0 : 1);
  
  const score = (severityWeight * 2) + similarComplaints + sentimentWeight;
  
  let priorityLabel = 'Low';
  if (score >= 10) priorityLabel = 'High';
  else if (score >= 6) priorityLabel = 'Medium';
  
  return {
    score,
    label: priorityLabel,
    color: priorityLabel === 'High' ? 'red' : (priorityLabel === 'Medium' ? 'yellow' : 'green')
  };
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};
