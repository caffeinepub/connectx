export interface User {
  id: string;
  name: string;
  email: string;
  college: string;
  branch: string;
  skills: string[];
  interests: string[];
  clubs: string[];
  avatar?: string;
}

export interface StartupIdea {
  id: string;
  title: string;
  domain: string;
  description: string;
  skillsNeeded: string[];
  author: string;
  createdAt: string;
}

export interface Circle {
  id: string;
  name: string;
  description: string;
  members: string[];
  skills: string[];
  createdAt: string;
}

export interface Club {
  id: string;
  name: string;
  description: string;
  category: string;
  members: number;
  projects: ClubProject[];
}

export interface ClubProject {
  id: string;
  name: string;
  description: string;
  clubId: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'other';
  content: string;
  timestamp: string;
}

export interface AISuggestion {
  id: string;
  type: 'teammate' | 'skill' | 'domain';
  title: string;
  description: string;
  relevance: number;
}

export const SKILLS_OPTIONS = [
  'React', 'Node.js', 'Python', 'Java', 'TypeScript', 'JavaScript',
  'Machine Learning', 'Data Science', 'UI/UX Design', 'Product Management',
  'Flutter', 'Swift', 'Kotlin', 'Go', 'Rust', 'C++', 'SQL', 'MongoDB',
  'AWS', 'Docker', 'Kubernetes', 'GraphQL', 'REST API', 'Firebase',
  'TensorFlow', 'PyTorch', 'Figma', 'Adobe XD', 'Blockchain', 'Web3'
];

export const BRANCHES = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
  'Electrical',
  'Chemical',
  'Biotechnology'
];

export const COLLEGES = [
  'MIT',
  'Stanford University',
  'IIT Delhi',
  'IIT Bombay',
  'UC Berkeley',
  'Carnegie Mellon',
  'Georgia Tech',
  'BITS Pilani'
];

export const dummyUsers: User[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    college: 'MIT',
    branch: 'Computer Science',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
    interests: ['Web Development', 'Cloud Computing'],
    clubs: ['Tech Club', 'Coding Society']
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    college: 'Stanford University',
    branch: 'Computer Science',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Science'],
    interests: ['AI', 'Research'],
    clubs: ['AI Club', 'Research Society']
  },
  {
    id: '3',
    name: 'Raj Patel',
    email: 'raj@example.com',
    college: 'IIT Delhi',
    branch: 'Information Technology',
    skills: ['Flutter', 'Firebase', 'UI/UX Design', 'Figma'],
    interests: ['Mobile Development', 'Design'],
    clubs: ['Design Club', 'Mobile Dev Society']
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily@example.com',
    college: 'UC Berkeley',
    branch: 'Computer Science',
    skills: ['Java', 'Spring Boot', 'SQL', 'Kubernetes'],
    interests: ['Backend Development', 'DevOps'],
    clubs: ['Tech Club', 'DevOps Society']
  },
  {
    id: '5',
    name: 'Michael Kim',
    email: 'michael@example.com',
    college: 'Carnegie Mellon',
    branch: 'Computer Science',
    skills: ['Blockchain', 'Web3', 'Solidity', 'React'],
    interests: ['Cryptocurrency', 'Decentralization'],
    clubs: ['Blockchain Club', 'Crypto Society']
  },
  {
    id: '6',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    college: 'IIT Bombay',
    branch: 'Computer Science',
    skills: ['Product Management', 'UI/UX Design', 'Figma', 'Analytics'],
    interests: ['Product Strategy', 'User Research'],
    clubs: ['Product Club', 'Entrepreneurship Cell']
  }
];

export const dummyStartupIdeas: StartupIdea[] = [
  {
    id: '1',
    title: 'EduConnect',
    domain: 'EdTech',
    description: 'A platform connecting students with peer tutors for personalized learning',
    skillsNeeded: ['React', 'Node.js', 'MongoDB', 'UI/UX Design'],
    author: 'Alex Johnson',
    createdAt: '2024-02-10'
  },
  {
    id: '2',
    title: 'GreenRoute',
    domain: 'Sustainability',
    description: 'AI-powered route optimization for reducing carbon footprint in delivery services',
    skillsNeeded: ['Python', 'Machine Learning', 'Google Maps API', 'Flutter'],
    author: 'Sarah Chen',
    createdAt: '2024-02-12'
  },
  {
    id: '3',
    title: 'HealthTrack',
    domain: 'HealthTech',
    description: 'Wearable-integrated health monitoring app with AI-based insights',
    skillsNeeded: ['Flutter', 'Firebase', 'Machine Learning', 'IoT'],
    author: 'Raj Patel',
    createdAt: '2024-02-13'
  },
  {
    id: '4',
    title: 'CodeCollab',
    domain: 'Developer Tools',
    description: 'Real-time collaborative coding platform with AI code suggestions',
    skillsNeeded: ['React', 'WebSockets', 'Node.js', 'AI/ML'],
    author: 'Emily Davis',
    createdAt: '2024-02-14'
  }
];

export const dummyCircles: Circle[] = [
  {
    id: '1',
    name: 'AI Research Group',
    description: 'Exploring cutting-edge AI and machine learning projects',
    members: ['Sarah Chen', 'Alex Johnson', 'Michael Kim'],
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning'],
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Web3 Builders',
    description: 'Building decentralized applications and smart contracts',
    members: ['Michael Kim', 'Emily Davis'],
    skills: ['Blockchain', 'Solidity', 'Web3', 'React'],
    createdAt: '2024-01-20'
  },
  {
    id: '3',
    name: 'Mobile App Innovators',
    description: 'Creating innovative mobile applications for real-world problems',
    members: ['Raj Patel', 'Priya Sharma', 'Alex Johnson'],
    skills: ['Flutter', 'React Native', 'Firebase', 'UI/UX Design'],
    createdAt: '2024-02-01'
  }
];

export const dummyClubs: Club[] = [
  {
    id: '1',
    name: 'Tech Club',
    description: 'Exploring latest technologies and building innovative projects',
    category: 'Technology',
    members: 250,
    projects: [
      { id: '1', name: 'Campus Navigation App', description: 'AR-based campus navigation', clubId: '1' },
      { id: '2', name: 'Event Management System', description: 'Digital event organization platform', clubId: '1' }
    ]
  },
  {
    id: '2',
    name: 'AI Club',
    description: 'Advancing artificial intelligence research and applications',
    category: 'Research',
    members: 180,
    projects: [
      { id: '3', name: 'Chatbot Framework', description: 'Open-source conversational AI', clubId: '2' },
      { id: '4', name: 'Image Recognition Tool', description: 'ML-based image classification', clubId: '2' }
    ]
  },
  {
    id: '3',
    name: 'Entrepreneurship Cell',
    description: 'Fostering startup culture and innovation',
    category: 'Business',
    members: 320,
    projects: [
      { id: '5', name: 'Startup Incubator', description: 'Supporting early-stage startups', clubId: '3' },
      { id: '6', name: 'Pitch Competition', description: 'Annual startup pitch event', clubId: '3' }
    ]
  },
  {
    id: '4',
    name: 'Design Club',
    description: 'Creating beautiful and functional user experiences',
    category: 'Design',
    members: 150,
    projects: [
      { id: '7', name: 'UI Kit Library', description: 'Reusable design components', clubId: '4' },
      { id: '8', name: 'Design Workshop Series', description: 'Monthly design learning sessions', clubId: '4' }
    ]
  }
];

export const dummyChatMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'other',
    content: 'Hey! I\'m looking for someone to collaborate on a web project.',
    timestamp: '10:30 AM'
  },
  {
    id: '2',
    sender: 'user',
    content: 'That sounds interesting! What kind of project?',
    timestamp: '10:31 AM'
  },
  {
    id: '3',
    sender: 'other',
    content: 'A social platform for college students. I need help with the frontend.',
    timestamp: '10:32 AM'
  },
  {
    id: '4',
    sender: 'user',
    content: 'I have experience with React and Tailwind. Would love to help!',
    timestamp: '10:33 AM'
  }
];

export const dummyAISuggestions: AISuggestion[] = [
  {
    id: '1',
    type: 'teammate',
    title: 'Sarah Chen',
    description: 'Machine Learning expert with 3 years of experience. Skills match: Python, TensorFlow',
    relevance: 95
  },
  {
    id: '2',
    type: 'teammate',
    title: 'Michael Kim',
    description: 'Blockchain developer passionate about Web3. Skills match: Solidity, React',
    relevance: 88
  },
  {
    id: '3',
    type: 'skill',
    title: 'Docker & Kubernetes',
    description: 'High demand in your network. Complements your backend skills perfectly',
    relevance: 92
  },
  {
    id: '4',
    type: 'skill',
    title: 'GraphQL',
    description: 'Modern API technology. Many projects in your circles use this',
    relevance: 85
  },
  {
    id: '5',
    type: 'domain',
    title: 'FinTech',
    description: 'Growing sector with high startup activity. Matches your technical skills',
    relevance: 90
  },
  {
    id: '6',
    type: 'domain',
    title: 'HealthTech',
    description: 'Impactful domain with strong funding. Your AI skills are valuable here',
    relevance: 87
  }
];

export const currentUser: User = {
  id: 'current',
  name: 'John Doe',
  email: 'john@example.com',
  college: 'MIT',
  branch: 'Computer Science',
  skills: ['React', 'TypeScript', 'Node.js', 'Python'],
  interests: ['Web Development', 'AI', 'Startups'],
  clubs: ['Tech Club', 'Entrepreneurship Cell']
};
