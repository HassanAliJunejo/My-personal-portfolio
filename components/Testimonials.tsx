export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'CTO, TechFlow Solutions',
      text: 'Hassan built our AI customer support system from scratch. The quality of work and attention to detail was exceptional. Our support team now handles 3x more queries with the same headcount.',
      rating: 5
    },
    {
      name: 'David Chen',
      role: 'Founder, LogiTrack',
      text: 'We needed someone who understood both AI and infrastructure. Hassan delivered a scalable solution that handles our growing traffic effortlessly. Highly recommend for any serious AI project.',
      rating: 5
    },
    {
      name: 'Amina Khalid',
      role: 'Product Manager, CloudBase',
      text: 'Working with Hassan was seamless. He communicates clearly, delivers on time, and his Kubernetes deployment saved us thousands in infrastructure costs. Will definitely work with him again.',
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-24 px-6 border-t border-gray-800">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">What Clients Say</h2>
        <p className="text-center text-gray-400 mb-12 text-lg">Trusted by businesses worldwide</p>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="border border-gray-800 p-6 rounded-lg">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-500">★</span>
                ))}
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
              <div>
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
