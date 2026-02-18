export default function Projects() {
  const projects = [
    {
      title: 'AI Todo Chatbot (Cloud Native)',
      problem: 'Businesses needed an intelligent task management system that understands natural language and maintains context across conversations.',
      solution: 'Built an agentic AI chatbot with memory, tool-calling capabilities, and natural language processing. Deployed on Kubernetes using Docker and Helm for scalability. Integrated with multiple task management APIs.',
      impact: 'Users can manage tasks conversationally. System handles 1000+ concurrent users with auto-scaling. Reduced task creation time by 60%.',
      tech: 'Python, OpenAI GPT, LangChain, FastAPI, Docker, Kubernetes, Helm, PostgreSQL'
    },
    {
      title: 'Custom AI Customer Support System',
      problem: 'A SaaS company needed 24/7 customer support that could handle complex queries and escalate when necessary.',
      solution: 'Developed a multi-agent AI system with memory persistence, tool-calling for database queries, and intelligent escalation logic. Integrated with existing CRM and ticketing systems.',
      impact: 'Automated 70% of tier-1 support queries. Average response time reduced from 4 hours to under 30 seconds. Support team now focuses on complex issues.',
      tech: 'Python, OpenAI API, LangChain, FastAPI, Redis, WebSockets, React'
    },
    {
      title: 'Real-Time Analytics Dashboard',
      problem: 'A logistics startup needed live tracking and analytics for 10,000+ daily shipments, but their system could not scale.',
      solution: 'Rebuilt backend with event-driven architecture using Node.js and WebSockets. Implemented caching layer with Redis. Created responsive React dashboard with real-time updates.',
      impact: 'Dashboard load time dropped from 8s to under 1s. System now handles 5x traffic without downtime. Client saved $50K annually on infrastructure costs.',
      tech: 'Node.js, React, Next.js, PostgreSQL, Redis, WebSockets, Docker'
    },
    {
      title: 'Workflow Automation Agent',
      problem: 'A marketing agency spent hours daily on repetitive tasks like data entry, report generation, and email follow-ups.',
      solution: 'Created an agentic AI system that automates workflows using tool-calling, API integrations, and scheduled tasks. Built admin dashboard for monitoring and configuration.',
      impact: 'Saved 15+ hours per week. Automated 80% of repetitive tasks. ROI achieved in first month.',
      tech: 'Python, Qwen Models, FastAPI, Celery, Streamlit, Docker'
    }
  ]

  return (
    <section id="projects" className="py-24 px-6 border-t border-gray-800">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Featured Projects</h2>
        <p className="text-center text-gray-400 mb-12 text-lg">Real-world AI systems and applications I have built</p>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="border border-gray-800 p-8 rounded-lg hover:border-blue-500 transition">
              <h3 className="text-2xl font-bold mb-4 text-blue-500">{project.title}</h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Problem</h4>
                  <p className="text-sm">{project.problem}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Solution</h4>
                  <p className="text-sm">{project.solution}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Impact</h4>
                  <p className="text-sm font-medium text-white">{project.impact}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Tech Stack</h4>
                  <p className="font-mono text-xs text-blue-400">{project.tech}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
