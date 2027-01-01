import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Heart, MessageCircle } from 'lucide-react'
import { resolveImage } from './data'

export const localDateValue = () => {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function Eyebrow({ children, light = false }) {
  return <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{children}</span>
}

export function PageHero({ eyebrow, title, copy, image, align = 'left', compact = false }) {
  return <section className={`page-hero ${compact ? 'page-hero-compact' : ''} hero-${align}`} style={{ backgroundImage: `linear-gradient(90deg, rgba(22,27,20,.63), rgba(22,27,20,.1)), url("${resolveImage(image)}")` }}>
    <div className="page-hero-content"><Eyebrow light>{eyebrow}</Eyebrow><h1>{title}</h1>{copy && <p>{copy}</p>}</div>
  </section>
}

export function SectionHeading({ eyebrow, title, copy, centered = false }) {
  return <div className={`section-heading reveal ${centered ? 'heading-centered' : ''}`}>{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}<h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}

export function PropertyCard({ property, favourites, onToggle, searchParams }) {
  const saved = favourites.includes(property.slug)
  const queryString = searchParams?.toString()
  const propertyPath = `/property/${property.slug}${queryString ? `?${queryString}` : ''}`
  return <article className="property-card">
    <div className="property-photo-wrap">
      <Link to={propertyPath} className="property-photo-link" aria-label={`View ${property.name}`}>
        <img src={property.image} alt={`${property.name}, ${property.location}`} loading="lazy" />
      </Link>
      <button className={`heart-button ${saved ? 'is-saved' : ''}`} onClick={() => onToggle(property.slug)} aria-label={saved ? `Remove ${property.name} from favourites` : `Save ${property.name} to favourites`} aria-pressed={saved}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button>
      <span className="property-rating">★ {property.rating}</span>
    </div>
    <div className="property-card-body">
      <div className="property-card-title"><div><Link to={propertyPath}>{property.name}</Link><span>{property.location}</span></div><span className="price">{property.price}<small> / night</small></span></div>
      <div className="property-meta">{property.type && <><span>{property.type}</span><i>·</i></>}<span>{property.beds} {property.beds === 1 ? 'bedroom' : 'bedrooms'}</span><i>·</i><span>{property.baths} {property.baths === 1 ? 'bath' : 'baths'}</span><i>·</i><span>Up to {property.guests} guests</span></div>
      <Link to={propertyPath} className="text-link">Explore this home <ArrowRight size={15} /></Link>
    </div>
  </article>
}

export function EnquiryForm({ subject = 'Stay enquiry', property, compact = false, staySearch }) {
  const [error, setError] = useState('')
  const [minCheckOut, setMinCheckOut] = useState(staySearch?.checkIn || '')

  function submit(event) {
    event.preventDefault()
    setError('')
    const form = event.currentTarget
    const data = new FormData(form)
    const checkIn = data.get('check_in')
    const checkOut = data.get('check_out')
    if (checkIn && checkOut && checkOut <= checkIn) {
      setError('Please choose a check-out date after your check-in.')
      return
    }
    const whatsappMessage = [
      'New Dream Dwells enquiry',
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone')}`,
      `Subject: ${data.get('subject') || subject}`,
      property ? `Property: ${property.name}` : '',
      checkIn ? `Check-in: ${checkIn}` : '',
      checkOut ? `Check-out: ${checkOut}` : '',
      data.get('guests') ? `Guests: ${data.get('guests')}` : '',
      `Message: ${data.get('message')}`,
    ].filter(Boolean).join('\n')
    window.location.assign(`https://wa.me/919829855053?text=${encodeURIComponent(whatsappMessage)}`)
  }

  return <form id="enquiry-form" className={`enquiry-form ${compact ? 'form-compact' : ''}`} onSubmit={submit}>
    <div className="form-row">
      <label>Your name<input name="name" autoComplete="name" required minLength="2" maxLength="100" placeholder="Full name" /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength="254" placeholder="you@example.com" /></label>
    </div>
    <div className="form-row">
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" required minLength="7" maxLength="30" placeholder="+91 98765 43210" /></label>
      <label>Subject<input name="subject" required minLength="2" maxLength="160" defaultValue={property ? `Stay enquiry — ${property.name}` : subject} /></label>
    </div>
    {property && <div className="form-row">
      <label>Check-in<input name="check_in" type="date" min={localDateValue()} defaultValue={staySearch?.checkIn || ''} onChange={(event) => setMinCheckOut(event.target.value)} /></label>
      <label>Check-out<input name="check_out" type="date" min={minCheckOut || localDateValue()} defaultValue={staySearch?.checkOut || ''} /></label>
      <label>Guests<select name="guests" defaultValue={staySearch?.guests || '2'}>{Array.from({ length: 12 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1} {index ? 'guests' : 'guest'}</option>)}</select></label>
    </div>}
    <label>Your message<textarea name="message" required minLength="10" maxLength="4000" rows={compact ? 4 : 5} placeholder={property ? 'Tell us a little about your stay…' : 'How can we help you?'} /></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="button button-dark form-submit" type="submit"><MessageCircle size={16} /> Send through WhatsApp <ArrowRight size={16} /></button>
    <span className="form-note"><Check size={13} /> Your enquiry will open in WhatsApp with these details prefilled.</span>
  </form>
}

export function ImageBand({ image, children, className = '' }) {
  return <section className={`image-band ${className}`} style={{ backgroundImage: `linear-gradient(rgba(27,34,27,.36),rgba(27,34,27,.48)),url("${resolveImage(image)}")` }}>{children}</section>
}
