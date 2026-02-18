export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-[900px] text-center">
        <div className="mb-8 flex justify-center">
          <img 
            src="/profile.jpg" 
            alt="Hassan Ali Junejo" 
            className="w-32 h-32 rounded-full border-4 border-blue-500 object-cover"
          />
        </div>
        <div className="mb-6">
          <span className="text-blue-500 text-sm font-medium tracking-wide uppercase">AI Engineer • Full Stack Developer</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          I Build AI Systems That
          <span className="text-blue-500"> Scale</span>
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-[600px] mx-auto">
          From intelligent chatbots to cloud-native platforms — I help businesses automate workflows and ship production-ready AI solutions.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="#contact" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition font-medium">
            Start Your AI Project
          </a>
          <a href="#projects" className="px-8 py-4 border border-gray-700 hover:border-blue-500 rounded-lg transition font-medium">
            View Case Studies
          </a>
        </div>
        <div className="mt-12 flex gap-6 justify-center text-sm text-gray-500">
          <span>🌍 Remote Ready</span>
          <span>🤖 Agentic AI</span>
          <span>☁️ Cloud Native</span>
        </div>
      </div>
    </section>
  )
}
