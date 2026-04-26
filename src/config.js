// Configuration
export const STAGES = [
  { id: 'classification', name: 'Problem Classification', lens: 'System', icon: '🎯', color: 'cyan' },
  { id: 'firstPrinciples', name: 'First Principles', lens: 'Elon Musk', icon: '🔬', color: 'blue' },
  { id: 'systems', name: 'Systems Thinking', lens: 'Donella Meadows', icon: '🌐', color: 'emerald' },
  { id: 'inversion', name: 'Inversion Analysis', lens: 'Charlie Munger', icon: '🔄', color: 'amber' },
  { id: 'probabilistic', name: 'Probabilistic Thinking', lens: 'Daniel Kahneman', icon: '📊', color: 'purple' },
  { id: 'secondOrder', name: 'Second-Order Effects', lens: 'Nassim Taleb', icon: '🌊', color: 'rose' },
  { id: 'antifragility', name: 'Antifragility Review', lens: 'Nassim Taleb', icon: '🛡️', color: 'amber' },
  { id: 'learningOrg', name: 'Learning Organization', lens: 'Peter Senge', icon: '🔁', color: 'emerald' },
  { id: 'multidisciplinary', name: 'Mental Models', lens: 'Munger + Senge', icon: '🧩', color: 'purple' },
  { id: 'synthesis', name: 'Strategy Synthesis', lens: 'Peter Senge', icon: '⚡', color: 'blue' },
];

export const DOMAINS = [
  { value: 'auto', label: 'Auto-detect' },
  { value: 'strategy', label: 'Business Strategy' },
  { value: 'technical', label: 'Technical / Engineering' },
  { value: 'personal', label: 'Personal / Career' },
  { value: 'operational', label: 'Operations / Process' },
  { value: 'product', label: 'Product / Design' },
  { value: 'financial', label: 'Financial / Investment' },
];
