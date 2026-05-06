import { analyzeSentiment } from '../utils/logic';

const MOCK_ISSUES = [
  {
    id: '1',
    title: 'Water Leakage in Main St',
    description: 'There is a major water pipe leakage near the post office. It has been leaking for 2 days and the road is getting slippery.',
    category: 'Water',
    location: 'Downtown',
    severity: 'High',
    status: 'Open',
    createdAt: '2026-04-20T10:00:00Z',
    userId: 'user1',
  },
  {
    id: '2',
    title: 'Potholes on 5th Avenue',
    description: 'Several deep potholes have formed on 5th Avenue, making it dangerous for bikes and small cars. Needs urgent repair.',
    category: 'Road',
    location: 'North Side',
    severity: 'Medium',
    status: 'Open',
    createdAt: '2026-04-22T14:30:00Z',
    userId: 'user2',
  },
  {
    id: '3',
    title: 'Frequency Power Outages',
    description: 'The electricity goes off every evening for 2-3 hours. This is affecting studies and business work.',
    category: 'Electricity',
    location: 'West End',
    severity: 'High',
    status: 'Open',
    createdAt: '2026-04-24T09:15:00Z',
    userId: 'user1',
  },
  {
    id: '4',
    title: 'Waste Dump in Park',
    description: 'People are dumping domestic waste in the central park. The smell is terrible and it attracts pests.',
    category: 'Pollution',
    location: 'Downtown',
    severity: 'Medium',
    status: 'Open',
    createdAt: '2026-04-25T16:45:00Z',
    userId: 'citizen1',
  },
  {
    id: '5',
    title: 'Broken Street Light',
    description: 'The street light at the corner of Oak St is not working. It is very dark at night.',
    category: 'Electricity',
    location: 'East Side',
    severity: 'Low',
    status: 'Resolved',
    createdAt: '2026-04-18T20:00:00Z',
    userId: 'user3',
  }
];

// Enriching issues with sentiment
const ENRICHED_ISSUES = MOCK_ISSUES.map(issue => ({
  ...issue,
  sentiment: analyzeSentiment(issue.description)
}));

export const getIssues = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  return [...ENRICHED_ISSUES];
};

export const saveIssue = async (issue) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const newIssue = {
    ...issue,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
    sentiment: analyzeSentiment(issue.description),
    status: 'Open'
  };
  return newIssue;
};

export const updateIssueApi = async (id, updates) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return { id, ...updates };
};

export const deleteIssueApi = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return id;
};
