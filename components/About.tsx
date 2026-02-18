export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-[900px] mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img 
              src="/profile.jpg" 
              alt="Hassan Ali Junejo" 
              className="w-64 h-64 rounded-lg border-2 border-gray-800 object-cover"
            />
          </div>
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              I'm <span className="text-white font-medium">Hassan Ali Junejo</span>, an AI Engineer and Full Stack Developer specializing in building intelligent systems that solve real business problems.
            </p>
            <p>
              With expertise in <span className="text-blue-500">agentic AI, cloud-native architecture, and modern web development</span>, I help companies automate workflows, deploy scalable applications, and integrate cutting-edge AI into their products.
            </p>
            <p>
              I've worked on production systems ranging from AI chatbots with memory and tool-calling to Kubernetes-deployed microservices. I also teach technical concepts in both English and Urdu.
            </p>
            <p className="text-white font-medium">
              Whether you need an AI solution, a full-stack application, or DevOps expertise — I deliver results.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="border border-gray-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2 text-blue-500">5+ Years</h3>
            <p className="text-gray-400">Building production systems</p>
          </div>
          <div className="border border-gray-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2 text-blue-500">20+ Projects</h3>
            <p className="text-gray-400">Delivered for clients worldwide</p>
          </div>
          <div className="border border-gray-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2 text-blue-500">Remote First</h3>
            <p className="text-gray-400">Available for international teams</p>
          </div>
        </div>
      </div>
    </section>
  )
}
