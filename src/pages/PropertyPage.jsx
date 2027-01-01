import { useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Heart, MapPin, Star } from 'lucide-react'
import { properties } from '../data'
import { EnquiryForm, Eyebrow } from '../components'

export default function PropertyPage({ favourites, toggle }) {
  const { slug } = useParams()
  const [searchParams] = useSearchParams()
  const staySearch = {
    checkIn: searchParams.get('checkIn') || undefined,
    checkOut: searchParams.get('checkOut') || undefined,
    guests: searchParams.get('guests') || undefined,
  }
  const legacySlugMap = { 'villa-solara': 'cosy-casa', 'casa-verde': 'quiet-palm', 'pink-retreat': 'urban-oasis' }
  const isLegacyVillaUrl = Boolean(legacySlugMap[slug])
  const property = properties.find((item) => item.slug === (legacySlugMap[slug] || slug))
  const [activeImage, setActiveImage] = useState(0)
  if (property && isLegacyVillaUrl) return <Navigate to={`/property/${property.slug}${searchParams.size ? `?${searchParams}` : ''}`} replace />
  if (!property) return <section className="not-found"><Eyebrow>A little detour</Eyebrow><h1>We couldn’t find that home.</h1><Link className="button button-dark" to="/stays">Explore our stays <ArrowRight size={16} /></Link></section>
  const saved = favourites.includes(property.slug)
  return <section className="property-detail">
    <div className="detail-breadcrumb"><Link to="/stays"><ArrowLeft size={14} /> All stays</Link><span>{property.destination}</span></div>
    <div className="detail-heading"><div><Eyebrow>{property.destination} · INDIA</Eyebrow><h1>{property.name}</h1><span className="detail-location"><MapPin size={16} /> {property.location}</span></div><div className="detail-rating"><Star size={16} fill="currentColor" /> {property.rating} <span>Exceptional guest rating</span></div></div>
    <div className={`gallery-grid ${property.images.length > 6 ? 'gallery-grid-many' : ''}`}>
      <button className="gallery-main" onClick={() => setActiveImage((activeImage + 1) % property.images.length)} aria-label="Show next property image"><img src={property.images[activeImage]} alt={`${property.name} — view ${activeImage + 1}`} /><span>View gallery <ArrowRight size={14} /></span></button>
      {property.images.slice(1).map((image, index) => <button key={image} className={`gallery-thumb gallery-thumb-${index}`} onClick={() => setActiveImage(index + 1)} aria-label={`View property image ${index + 2}`}><img src={image} alt={`${property.name} interior view ${index + 2}`} /></button>)}
    </div>
    <div className="detail-layout">
      <div className="detail-content">
        <div className="detail-overview"><div><h2>A thoughtful place to call your own.</h2><p>{property.type && <>{property.type} <i>·</i> </>} {property.beds} {property.beds === 1 ? 'bedroom' : 'bedrooms'} <i>·</i> {property.baths} {property.baths === 1 ? 'bathroom' : 'bathrooms'} <i>·</i> Up to {property.guests} guests</p></div><button onClick={() => toggle(property.slug)} className={`button button-outline save-detail ${saved ? 'is-saved' : ''}`}><Heart size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved to favourites' : 'Save this home'}</button></div>
        <p className="property-description">{property.description}</p>
        <hr />
        <div className="detail-section"><Eyebrow>At your home</Eyebrow><h2>Considered comforts</h2><div className="amenity-list">{property.amenities.map((amenity) => <span key={amenity}>{amenity}</span>)}</div></div>
        <hr />
        <div className="detail-section"><Eyebrow>The little things</Eyebrow><h2>Why you’ll love it here</h2><ul className="highlight-list">{property.highlights.map((highlight) => <li key={highlight}><span>✳</span>{highlight}</li>)}</ul></div>
        <hr />
        <div className="detail-section"><Eyebrow>Plan your stay</Eyebrow><h2>Availability & enquiries</h2><p>Tell us a little about your plans. Our team will be in touch to confirm availability and help make your stay just right.</p></div>
        <EnquiryForm property={property} staySearch={staySearch} />
      </div>
      <aside className="detail-aside"><div className="price-card"><Eyebrow>From</Eyebrow><strong>{property.price}</strong><span>per night · taxes may apply</span><button type="button" className="button button-dark" onClick={() => document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>Enquire about this stay <ArrowRight size={15} /></button><small>No payment is needed to enquire.</small></div><div className="detail-help"><h3>Need a hand?</h3><p>We’re happy to help you find the right home.</p><Link to="/contact" className="text-link">Speak with our team <ArrowRight size={14} /></Link></div></aside>
    </div>
  </section>
}
