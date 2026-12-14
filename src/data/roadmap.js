/**
 * The full-stack path — rendered as the pinned horizontal scroll on Home
 * and the "Now / Next" board on About.
 *
 * status: 'complete' | 'current' | 'next'
 * progress: 0 – 100 (drives the progress meter)
 */
export const roadmap = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    status: 'complete',
    progress: 100,
    period: 'Early 2025 to early 2026',
    summary:
      'Interfaces that feel alive. Semantic HTML, modern CSS, component architecture in React, predictable state and motion that serves the story.',
    tools: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux Toolkit', 'TanStack Query', 'Tailwind CSS', 'GSAP'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend',
    status: 'complete',
    progress: 100,
    period: 'Mar to Jul 2026',
    summary:
      'The engine room. REST APIs, authentication, data modelling and type-safe servers that keep the interface honest.',
    tools: ['Node.js', 'Express', 'REST APIs', 'Auth', 'MongoDB', 'Redis', 'Socket.IO'],
  },
  {
    id: 'genai',
    index: '03',
    title: 'Generative AI',
    status: 'complete',
    progress: 100,
    period: 'Aug to Nov 2026',
    summary:
      'Teaching software to think. LLM APIs, prompt engineering, retrieval-augmented generation and AI-native product experiences.',
    tools: ['LLM APIs', 'Prompt Engineering', 'RAG', 'LangChain', 'LangGraph', 'MCP', 'Agentic AI'],
  },
  {
    id: 'devops',
    index: '04',
    title: 'DevOps',
    status: 'current',
    progress: 10,
    period: 'Right now',
    summary:
      'Shipping at scale. Linux, containers, automated pipelines, cloud infrastructure and the observability to sleep at night.',
    tools: ['Linux', 'Docker', 'Docker Compose', 'GitHub Actions', 'CI/CD', 'Nginx', 'AWS', 'Kubernetes'],
  },
  {
    id: 'system-design',
    index: '05',
    title: 'System Design',
    status: 'next',
    progress: 0,
    period: 'Up next',
    summary:
      'Thinking in systems. Scalability, distributed architecture, caching, queues and the trade-offs behind software that serves millions.',
    tools: ['Scalability', 'Load Balancing', 'Caching', 'Message Queues', 'Microservices', 'Sharding', 'CAP Theorem', 'HLD / LLD'],
  },
]

export const statusLabel = {
  complete: 'Completed',
  current: 'In progress',
  next: 'Up next',
}
