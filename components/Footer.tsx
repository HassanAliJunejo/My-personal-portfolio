export default function Footer() {
  return (
    <footer id="contact" className="py-24 px-6 border-t border-gray-800">
      <div className="max-w-[900px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Let's Build Something Great</h2>
          <p className="text-gray-400 text-lg mb-8">
            Ready to automate your workflows with AI or build your next product? Let's talk.
          </p>
          <div className="flex gap-4 justify-center flex-wrap mb-8">
            <a href="mailto:hassanalijunejo881@gmail.com" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition font-medium">
              Hire Me
            </a>
            <a href="https://calendly.com/hassanjunejo" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-gray-700 hover:border-blue-500 rounded-lg transition font-medium">
              Book a Call
            </a>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12 text-center md:text-left">
          <div>
            <h3 className="font-semibold mb-3 text-blue-500">Contact</h3>
            <p className="text-gray-400 text-sm">
              <a href="mailto:hassanalijunejo881@gmail.com" className="hover:text-blue-500 transition block mb-2">
                hassanalijunejo881@gmail.com
              </a>
              <a href="tel:+923121217343" className="hover:text-blue-500 transition block">
                +92 312 1217343
              </a>
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-3 text-blue-500">Connect</h3>
            <div className="space-y-2 text-sm">
              <p>
                <a href="https://linkedin.com/in/hassanalijunejo" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition">
                  LinkedIn
                </a>
              </p>
              <p>
                <a href="https://github.com/hassanalijunejo" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition">
                  GitHub
                </a>
              </p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-3 text-blue-500">Location</h3>
            <p className="text-gray-400 text-sm">🌍 Remote Worldwide</p>
            <p className="text-gray-400 text-sm">🕐 Available for international teams</p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>© 2024 Hassan Ali Junejo. All rights reserved.</p>
          <p className="mt-2">AI Engineer • Full Stack Developer • Cloud Native Specialist</p>
        </div>
      </div>
    </footer>
  )
}
