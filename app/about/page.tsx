import type { Metadata } from 'next'
import TrustPage from '@/components/trust-page'

export const metadata: Metadata = {
  title: 'About Kristian Duda — Full-stack Product Builder',
  description: 'Kristian Duda’s full-stack engineering background and approach to product delivery, software architecture, and system integrations at Extropy.',
  alternates: { canonical: 'https://kd.extropy.sk/about/' },
  openGraph: { title: 'About Kristian Duda — Full-stack Product Builder', url: 'https://kd.extropy.sk/about/' },
}

export default function About() {
  return <TrustPage title="About Kristian Duda">
    <p>I combine hands-on full-stack development, software architecture, and technical leadership. My work spans business-system integrations, data-driven products, and production platforms.</p>
    <p>My current focus is on AI agent orchestration, reusable software architecture, and integrating AI into development workflows.</p>
    <h2>How I work</h2>
    <p>I take ownership from understanding the problem through implementation, review, and production delivery. I combine hands-on development with architecture and technical leadership. I stay responsible for the solution, its integrations, and the details that make it reliable in practice. The selected work and experience on the portfolio describe my contribution; project names do not imply that their products or APIs are available through this website.</p>
  </TrustPage>
}
