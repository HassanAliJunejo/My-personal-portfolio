export default function Services() {
  const services = [
    {
      title: 'AI Chatbot Development',
      description: 'Custom AI chatbots with memory, tool-calling, and natural language understanding. Perfect for customer support, workflow automation, and intelligent assistants.',
      features: ['Agentic AI Systems', 'Memory & Context', 'API Integrations', 'Cloud Deployment']
    },
    {
      title: 'Full Stack Web Applications',
      description: 'Modern, scalable web applications built with React, Next.js, and Node.js. From MVPs to enterprise solutions with clean architecture.',
      features: ['React & Next.js', 'REST APIs', 'Real-time Features', 'Responsive Design']
    },
    {
      title: 'Cloud & DevOps Solutions',
      description: 'Containerization, Kubernetes deployment, CI/CD pipelines, and cloud-native architecture. Make your applications scalable and maintainable.',
      features: ['Docker & Kubernetes', 'CI/CD Pipelines', 'Auto-scaling', 'Infrastructure as Code']
    },
    {
      title: 'AI Integration & Consulting',
      description: 'Integrate AI into your existing products. From LLM implementation to RAG systems and workflow automation. Technical guidance included.',
      features: ['LLM Integration', 'RAG Systems', 'Workflow Automation', 'Technical Training']
    }
  ]

  return (
    <section id="services" className="py-24 px-6 border-t border-gray-800">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Services</h2>
        <p className="text-center text-gray-400 mb-12 text-lg">How I can help your business grow with AI and modern technology</p>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.title} className="border border-gray-800 p-8 rounded-lg hover:border-blue-500 transition">
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="text-sm text-gray-300 flex items-center">
                    <span className="text-blue-500 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a href="#contact" className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition font-medium">
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  )
}
