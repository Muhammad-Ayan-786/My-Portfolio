/**
 * Timeline on the About page — newest entry last.
 * `current: true` highlights the entry you are living right now.
 * Keep the dates in step with `period` in roadmap.js.
 */
export const journey = [
  {
    period: 'Early 2025',
    title: 'The Foundation',
    description:
      'Started from zero with HTML, CSS and JavaScript. Semantic markup, responsive layouts, the DOM and how the browser actually renders a page, practised on small builds every day.',
  },
  {
    period: 'Mid 2025',
    title: 'Thinking in Components',
    description:
      'Moved to React and Tailwind CSS. Components, hooks, props and state, React Router, forms and fetching from real APIs, rebuilding the same ideas until the patterns stuck.',
  },
  {
    period: 'Late 2025',
    title: 'State & Scale',
    description:
      'Went deeper on application state with the Context API, Redux Toolkit and TanStack Query: how to structure, cache and share data as apps grow past a few screens.',
  },
  {
    period: 'Early 2026',
    title: 'Building for Real',
    description:
      'Put it all together in complete projects: Sky-Mart, CareerTrack (built at a Redux Toolkit hackathon) and two vanilla JavaScript apps to sharpen the fundamentals, plus GSAP for motion.',
  },
  {
    period: 'Mar to Jul 2026',
    title: 'Crossing to the Server',
    description:
      'Stepped into the backend with Node.js, Express, TypeScript and MongoDB. REST APIs, JWT auth and validation first, then Redis caching, Socket.IO and payment gateways. Frontend and backend finally met.',
  },
  {
    period: 'Aug to Nov 2026',
    title: 'Teaching Software to Think',
    description:
      'Worked through Generative AI: LLM APIs, prompt engineering, embeddings, retrieval-augmented generation, LangChain and LangGraph agents, LangSmith and MCP.',
  },
  {
    period: 'Oct 2026',
    title: 'Going Freelance: Shipping Stores',
    description:
      'Started freelancing as a Shopify developer. Since then: three live storefronts for real brands (Root & Bloom, Do’s & Donuts and Beverage Bank), with a fully 3D furniture experience, 47Home, on the bench.',
  },
  {
    period: 'Now',
    title: 'Shipping at Scale',
    description:
      'Learning DevOps (Linux, Docker, Compose, CI/CD with GitHub Actions, AWS and Kubernetes) so everything I build can ship and scale on its own. Next stop: System Design.',
    current: true,
  },
]
