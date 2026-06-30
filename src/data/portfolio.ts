export interface Project {
  title: string
  description: string
  tech: string[]
  github: string
  live: string
}

export interface PortfolioData {
  name: string
  role: string
  tagline: string
  bio: string
  email: string
  skills: string[]
  projects: Project[]
}

export const portfolio: PortfolioData = {
  name: 'P Chandana',
  role: 'Full-Stack Developer',
  tagline: 'I build clean web apps with React, TypeScript, and Node.',
  bio: 'I am learning vibe coding with Claude and Cursor. I enjoy turning ideas into deployed products, from portfolio sites to full-stack task apps.',
  email: 'chandana.@affine.ai',
  skills: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Git'],
  projects: [
    {
      title: 'FocusFlow',
      description: 'Personal task manager with auth, CRUD, and status filters.',
      tech: ['React', 'Node.js', 'Prisma', 'Express'],
      github: 'https://github.com/AAIN1660/VibeCodeing_Module12_Project1.git',
      live: 'https://your-focusflow.vercel.app',
    },
    {
      title: 'Portfolio Site',
      description: 'Responsive developer portfolio built with Vite and Tailwind.',
      tech: ['React', 'TypeScript', 'Tailwind', 'Vercel'],
      github: 'https://github.com/yourusername/portfolio',
      live: 'https://your-portfolio.vercel.app',
    },
    {
      title: 'Vibe Coding Coursework',
      description: 'Planning docs, specs, and prompt library from an AI-assisted dev course.',
      tech: ['Claude', 'Cursor', 'Markdown'],
      github: 'https://github.com/yourusername/vibe-coding',
      live: '#',
    },
  ],
}
