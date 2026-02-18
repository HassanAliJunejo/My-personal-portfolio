import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hassan Ali Junejo | AI Engineer & Full-Stack Developer',
  description: 'AI Engineer specializing in agentic AI, chatbots, and cloud-native applications. Building production-ready AI systems for businesses worldwide.',
  keywords: 'AI Engineer, Full Stack Developer, Agentic AI, Chatbot Development, Kubernetes, Docker, React, Next.js, Python, FastAPI',
  authors: [{ name: 'Hassan Ali Junejo' }],
  openGraph: {
    title: 'Hassan Ali Junejo | AI Engineer & Full-Stack Developer',
    description: 'Building production-ready AI systems and modern web applications',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
