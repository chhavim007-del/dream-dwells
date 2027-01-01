import { Link } from 'react-router-dom'
import { ArrowRight, BarChart3, Check, Headset, KeyRound, Sparkles } from 'lucide-react'
import { photo } from '../data'
import { EnquiryForm, Eyebrow, PageHero, SectionHeading } from '../components'

const steps = [
  ['01', 'A thoughtful first conversation', 'We get to know you, your home and what matters most — then shape a plan around it.'],
  ['02', 'A considered home launch', 'From photography and listing to pricing and guest-ready details, we prepare every home with care.'],
  ['03', 'Hands-on hosting, always', 'We handle bookings, arrivals, guest support and the details in between — with you kept in the loop.'],
  ['04', 'Clear reporting & better returns', 'Regular updates make performance easy to understand. We keep learning and improving together.'],
]

export default function ManagementPage() {
  return <>
    <PageHero eyebrow="For property owners" title={<>Your property deserves<br /><em>the best care.</em></>} copy="Professional management, personal attention and hospitality that helps your home — and its guests — feel truly looked after." image="/casa-aurelia/casa-aurelia-1.jpeg" />
    <section className="section management-intro"><div className="management-intro-copy reveal"><Eyebrow>More time for what matters</Eyebrow><h2>Your home, in<br />thoughtful hands.</h2><p>Owning a holiday home should feel rewarding, not overwhelming. Dream Dwells brings the care, experience and local attention to make hosting feel effortless — for you and every guest who walks through your door.</p><Link to="/contact" className="text-link">Start a conversation <ArrowRight size={15} /></Link></div><div className="management-intro-image reveal" style={{ backgroundImage: `url("${photo('photo-1600607687920-4e2a09cf159d')}")` }} /></section>
    <section className="section management-services"><SectionHeading eyebrow="End-to-end, with care" title="The details are our business." copy="The right support at every point in the journey — because great stays start long before check-in." centered /><div className="management-service-grid">
      {[{ Icon: KeyRound, title: 'End-to-end care', text: 'From home preparation and guest-ready standards to check-in and checkout, we look after the details.' }, { Icon: BarChart3, title: 'Smarter pricing & marketing', text: 'Thoughtful positioning, considered photography and dynamic pricing help the right guests find your home.' }, { Icon: Headset, title: 'Guest communication', text: 'Warm, responsive support for guests before, during and after each stay.' }, { Icon: Sparkles, title: 'Housekeeping & maintenance', text: 'Reliable local coordination keeps your home cared for, guest-ready and running smoothly.' }].map(({ Icon, title, text }) => <article key={title} className="management-service reveal"><Icon size={24} strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p></article>)}
    </div></section>
    <section className="management-process"><div className="process-heading"><Eyebrow light>A clearer way to host</Eyebrow><h2>Good things happen<br />when it’s a partnership.</h2><p>Transparent, considered and built around the home — and owner — we’re looking after.</p></div><div className="process-list">{steps.map(([number, title, text]) => <article key={number} className="process-step"><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><Check size={18} /></article>)}</div></section>
    <section className="section owner-why"><div><Eyebrow>Why Dream Dwells</Eyebrow><h2>Hospitality, with<br /><em>your home at heart.</em></h2></div><p>We’re a hands-on team, not a listing platform. We know that every home has its own story and every owner their own hopes for it. Our approach is built on local relationships, clear communication and the kind of considered care we’d want for our own homes.</p><Link to="/about" className="text-link">Meet Dream Dwells <ArrowRight size={15} /></Link></section>
    <section className="management-contact"><div className="management-contact-intro"><Eyebrow>Let’s talk about your home</Eyebrow><h2>A little conversation<br />can go a long way.</h2><p>Share a few details and we’ll be in touch for a no-pressure conversation about your property.</p></div><EnquiryForm subject="Property management partnership" compact /></section>
  </>
}
