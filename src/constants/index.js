export const COLORS = ['#5cdb95', '#7c9ef5', '#e5c07b', '#e06c75', '#c678dd', '#56b6c2'];

export const PRIORITY_COLOR = { high: '#e06c75', med: '#e5c07b', low: '#5cdb95' };

export const INIT_DATA = {
  projects: [
    { id: 'p1', name: 'website-redesign', color: '#5cdb95' },
    { id: 'p2', name: 'api-v2', color: '#7c9ef5' },
    { id: 'p3', name: 'mobile-app', color: '#e5c07b' },
  ],
  columns: {
    p1: [
      { id: 'c1', name: 'Backlog', color: '#444' },
      { id: 'c2', name: 'In Progress', color: '#7c9ef5' },
      { id: 'c3', name: 'Review', color: '#e5c07b' },
      { id: 'c4', name: 'Done', color: '#5cdb95' },
    ],
    p2: [
      { id: 'c5', name: 'Todo', color: '#444' },
      { id: 'c6', name: 'In Progress', color: '#7c9ef5' },
      { id: 'c7', name: 'Done', color: '#5cdb95' },
    ],
    p3: [
      { id: 'c8', name: 'Design', color: '#c678dd' },
      { id: 'c9', name: 'Dev', color: '#7c9ef5' },
      { id: 'c10', name: 'QA', color: '#e5c07b' },
      { id: 'c11', name: 'Released', color: '#5cdb95' },
    ],
  },
  tasks: {
    p1: [
      { id: 't1', col: 'c1', title: 'Audit current navigation structure', priority: 'low', assignee: 'mk', due: 'Apr 30' },
      { id: 't2', col: 'c1', title: 'Define new color tokens', priority: 'med', assignee: 'ak', due: 'May 2' },
      { id: 't3', col: 'c2', title: 'Redesign hero section', priority: 'high', assignee: 'mk', due: 'Apr 22' },
      { id: 't4', col: 'c2', title: 'Build component library v2', priority: 'high', assignee: 'rs', due: 'Apr 25' },
      { id: 't5', col: 'c3', title: 'Mobile nav prototype', priority: 'med', assignee: 'ak', due: 'Apr 21' },
      { id: 't6', col: 'c4', title: 'Brand guidelines doc', priority: 'low', assignee: 'mk', due: 'Apr 15' },
    ],
    p2: [
      { id: 't7', col: 'c5', title: 'Design auth endpoints', priority: 'high', assignee: 'rs', due: 'May 1' },
      { id: 't8', col: 'c5', title: 'Rate limiting strategy', priority: 'med', assignee: 'jl', due: 'May 5' },
      { id: 't9', col: 'c6', title: 'Migrate to REST v2', priority: 'high', assignee: 'rs', due: 'Apr 28' },
      { id: 't10', col: 'c7', title: 'Deprecate v1 endpoints', priority: 'low', assignee: 'jl', due: 'Apr 10' },
    ],
    p3: [
      { id: 't11', col: 'c8', title: 'Onboarding flow screens', priority: 'high', assignee: 'ak', due: 'Apr 24' },
      { id: 't12', col: 'c8', title: 'App icon variations', priority: 'med', assignee: 'mk', due: 'Apr 26' },
      { id: 't13', col: 'c9', title: 'Push notification system', priority: 'high', assignee: 'rs', due: 'May 3' },
      { id: 't14', col: 'c10', title: 'Beta regression testing', priority: 'med', assignee: 'jl', due: 'May 8' },
    ],
  },
};
