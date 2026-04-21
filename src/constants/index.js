export const COLORS = ['#5a9e78', '#8c7ae6', '#c9a84c', '#d94f3d', '#b06cc4', '#4aa8b8'];

export const PRIORITY_COLOR = { high: '#d94f3d', med: '#c9a84c', low: '#5a9e78' };

export const INIT_DATA = {
  projects: [
    { id: 'p1', name: 'website-redesign', color: '#5a9e78' },
    { id: 'p2', name: 'api-v2', color: '#8c7ae6' },
    { id: 'p3', name: 'mobile-app', color: '#c9a84c' },
  ],
  columns: {
    p1: [
      { id: 'c1', name: 'Backlog', color: '#4a4843' },
      { id: 'c2', name: 'In Progress', color: '#8c7ae6' },
      { id: 'c3', name: 'Review', color: '#c9a84c' },
      { id: 'c4', name: 'Done', color: '#5a9e78' },
    ],
    p2: [
      { id: 'c5', name: 'Todo', color: '#4a4843' },
      { id: 'c6', name: 'In Progress', color: '#8c7ae6' },
      { id: 'c7', name: 'Done', color: '#5a9e78' },
    ],
    p3: [
      { id: 'c8', name: 'Design', color: '#b06cc4' },
      { id: 'c9', name: 'Dev', color: '#8c7ae6' },
      { id: 'c10', name: 'QA', color: '#c9a84c' },
      { id: 'c11', name: 'Released', color: '#5a9e78' },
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
