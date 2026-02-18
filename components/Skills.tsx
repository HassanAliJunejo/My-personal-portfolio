export default function Skills() {
  const skills = [
    {
      category: 'AI & Machine Learning',
      items: ['Python', 'OpenAI GPT', 'Qwen Models', 'LangChain', 'RAG Systems', 'Agentic AI', 'Tool-Calling', 'Memory Systems']
    },
    {
      category: 'Full Stack Development',
      items: ['React', 'Next.js', 'TypeScript', 'Node.js', 'FastAPI', 'Streamlit', 'REST APIs', 'WebSockets']
    },
    {
      category: 'Cloud & DevOps',
      items: ['Docker', 'Kubernetes', 'Minikube', 'Helm', 'CI/CD', 'GitHub Actions', 'Cloud Native Apps', 'Microservices']
    },
    {
      category: 'Additional Skills',
      items: ['Technical Teaching', 'Bilingual (English/Urdu)', 'System Architecture', 'API Integration', 'Database Design']
    }
  ]

  return (
    <section id="skills" className="py-24 px-6 border-t border-gray-800">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Tech Stack</h2>
        <p className="text-center text-gray-400 mb-12 text-lg">Technologies I use to build scalable, production-ready systems</p>
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill) => (
            <div key={skill.category} className="border border-gray-800 p-6 rounded-lg hover:border-blue-500 transition">
              <h3 className="text-xl font-semibold mb-4 text-blue-500">{skill.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span key={item} className="px-3 py-1 bg-gray-900 text-gray-300 rounded text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
