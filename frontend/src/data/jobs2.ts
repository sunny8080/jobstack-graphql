export type Job = { id: number; title: string; company: string; logo: string; color: string; location: string; type: string; salary: string; category: string; posted: string; description: string; tags: string[]; employerId: string };
export type User = { name: string; email: string; role: 'candidate' | 'employer' };
export type Application = { jobId: number; name: string; message: string; email: string };

export const seedJobs: Job[] = [
  {
    id: 1,
    title: 'Senior Product Designer',
    company: 'Linear',
    logo: 'L',
    color: 'violet',
    location: 'New York, NY · Remote',
    type: 'Full-time',
    salary: '$140k – $180k',
    category: 'Design',
    posted: '2h ago',
    description: 'We’re looking for a Senior Product Designer to shape the future of how ambitious teams build software. You’ll work across the product, from early exploration through polished launch, partnering closely with product and engineering.',
    tags: ['Product design', 'Figma', 'Design systems'],
    employerId: 'linear@demo.com',
  },
  { id: 2, title: 'Frontend Engineer, Design Systems', company: 'Vercel', logo: '▲', color: 'dark', location: 'Remote · US', type: 'Full-time', salary: '$160k – $210k', category: 'Engineering', posted: '5h ago', description: 'Help us build delightful, high-performance experiences for developers. You’ll contribute to our design system and the core interfaces used by teams around the world.', tags: ['React', 'TypeScript', 'CSS'], employerId: 'vercel@demo.com' },
  { id: 3, title: 'Growth Marketing Manager', company: 'Notion', logo: 'N', color: 'cream', location: 'San Francisco, CA · Hybrid', type: 'Full-time', salary: '$120k – $155k', category: 'Marketing', posted: '1d ago', description: 'Own growth programs that help more people discover and fall in love with Notion. You’ll bring creative campaigns to life and build repeatable growth engines.', tags: ['Growth', 'Lifecycle', 'Analytics'], employerId: 'notion@demo.com' },
  { id: 4, title: 'Product Manager, AI', company: 'Figma', logo: 'F', color: 'rose', location: 'New York, NY · Hybrid', type: 'Full-time', salary: '$150k – $195k', category: 'Product', posted: '1d ago', description: 'Bring new AI-powered creative workflows to life. Partner with design, research, and engineering to turn ambitious ideas into products people love.', tags: ['AI', 'Product strategy', '0→1'], employerId: 'figma@demo.com' },
  { id: 5, title: 'Backend Engineer', company: 'Stripe', logo: 'S', color: 'blue', location: 'Remote · US', type: 'Full-time', salary: '$170k – $230k', category: 'Engineering', posted: '2d ago', description: 'Build reliable infrastructure that powers the internet economy. You’ll solve complex distributed systems problems and help businesses grow.', tags: ['Go', 'Distributed systems', 'APIs'], employerId: 'stripe@demo.com' },
  { id: 6, title: 'Brand Designer', company: 'Headspace', logo: 'H', color: 'orange', location: 'Los Angeles, CA · Hybrid', type: 'Contract', salary: '$80 – $110 / hr', category: 'Design', posted: '2d ago', description: 'Make mental health more approachable through thoughtful, memorable brand experiences across digital and physical touchpoints.', tags: ['Brand', 'Illustration', 'Art direction'], employerId: 'headspace@demo.com' },
  { id: 7, title: 'Customer Success Lead', company: 'Webflow', logo: 'W', color: 'blue', location: 'Remote · US', type: 'Full-time', salary: '$105k – $145k', category: 'Customer success', posted: '3d ago', description: 'Help our customers unlock the full power of visual development. Build trusted relationships and guide teams toward lasting success.', tags: ['SaaS', 'Customer success', 'Strategy'], employerId: 'webflow@demo.com' },
  { id: 8, title: 'Data Analyst', company: 'Airtable', logo: 'A', color: 'rose', location: 'Remote · US', type: 'Full-time', salary: '$115k – $150k', category: 'Data', posted: '4d ago', description: 'Turn data into decisions. Work with teams across the company to uncover insights and build a clearer picture of our customers.', tags: ['SQL', 'Looker', 'Analytics'], employerId: 'airtable@demo.com' },
  { id: 9, title: 'Content Strategist', company: 'Dropbox', logo: 'D', color: 'blue', location: 'Remote · US', type: 'Full-time', salary: '$100k – $135k', category: 'Marketing', posted: '5d ago', description: 'Shape the stories that make creative collaboration feel effortless. Develop clear, human content for products used by millions.', tags: ['Writing', 'Content design', 'Strategy'], employerId: 'dropbox@demo.com' },
];
export const categories = ['All jobs', 'Design', 'Engineering', 'Product', 'Marketing', 'Data', 'Customer success'];
