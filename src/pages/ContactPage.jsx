import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { EnquiryForm, Eyebrow, PageHero } from '../components'
import { photo } from '../data'

export default function ContactPage() {
  return <>
    <PageHero eyebrow="We’d love to hear from you" title={<>Let’s make it<br /><em>a conversation.</em></>} copy="A question about a stay, a home you’d like us to care for, or just a little help finding your somewhere — we’re right here." image={photo('photo-1600566753086-00f18fb6b3ea', 2100)} compact />
    <section className="contact-layout">
      <div className="contact-aside"><Eyebrow>Get in touch</Eyebrow><h2>A real person.<br />A thoughtful reply.</h2><p>We’ll get back to you as soon as we can. We’re glad you’re here.</p>
        <div className="contact-details"><a href="tel:+919829855053"><span><Phone size={17} /></span><div><small>Call us</small><strong>+91 9829855053</strong></div><ArrowUpRight size={15} /></a><a href="https://wa.me/919829855053?text=Hello%20Dream%20Dwells%2C%20I%27d%20love%20to%20know%20more." target="_blank" rel="noreferrer"><span><MessageCircle size={17} /></span><div><small>WhatsApp</small><strong>Start a conversation</strong></div><ArrowUpRight size={15} /></a></div>
        <div className="contact-destinations"><MapPin size={16} /><span>At home in<br /><strong>Goa · Jaipur · Mussoorie</strong></span></div>
      </div>
      <div className="contact-form-card"><Eyebrow>Send us a note</Eyebrow><h2>How can we help?</h2><EnquiryForm subject="General enquiry" /></div>
    </section>
  </>
}
