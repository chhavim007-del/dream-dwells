import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, CalendarDays, Check, ChevronDown, Headset, House, MapPin, Menu, Plus, Minus, Sparkles, Star } from 'lucide-react'
import { destinations, photo, properties } from '../data'
import { Eyebrow, ImageBand, localDateValue, PropertyCard, SectionHeading } from '../components'

function StaySearch() {
  const navigate = useNavigate()
  const [guests, setGuests] = useState(2)
  const [destination, setDestination] = useState('Goa')
  const [checkIn, setCheckIn] = useState('')
  const [error, setError] = useState('')
  function search(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const checkIn = form.get('checkIn')
    const checkOut = form.get('checkOut')
    if (checkIn && checkOut && checkOut <= checkIn) {
      setError('Check-out should be after check-in.')
      return
    }
    const params = new URLSearchParams({ location: destination, guests: String(guests) })
    if (checkIn) params.set('checkIn', checkIn)
    if (checkOut) params.set('checkOut', checkOut)
    navigate(`/stays?${params.toString()}`)
  }
  const today = localDateValue()
  return <form className="stay-search" onSubmit={search}>
    <label className="search-field destination-field"><MapPin size={18} /><span><small>Destination</small><select value={destination} onChange={(event) => setDestination(event.target.value)} aria-label="Destination">{['Goa', 'Jaipur', 'Mussoorie'].map((place) => <option key={place}>{place}</option>)}</select></span><ChevronDown size={14} /></label>
    <label className="search-field"><CalendarDays size={18} /><span><small>Check-in</small><input type="date" name="checkIn" min={today} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} aria-label="Check-in date" /></span></label>
    <label className="search-field"><CalendarDays size={18} /><span><small>Check-out</small><input type="date" name="checkOut" min={checkIn || today} aria-label="Check-out date" /></span></label>
    <div className="search-field guest-field"><Menu size={18} /><span><small>Guests</small><span className="guest-count"><button type="button" aria-label="Remove a guest" onClick={() => setGuests((value) => Math.max(1, value - 1))}><Minus size={12} /></button>{guests} {guests === 1 ? 'guest' : 'guests'}<button type="button" aria-label="Add a guest" onClick={() => setGuests((value) => Math.min(12, value + 1))}><Plus size={12} /></button></span></span></div>
    <button className="button button-dark search-submit" type="submit">Find your stay <ArrowRight size={15} /></button>
    {error && <span className="search-error" role="alert">{error}</span>}
  </form>
}

const services = [
  { icon: House, title: 'Holiday home management', text: 'Considered care for every detail, from the first welcome to the final goodbye.' },
  { icon: CalendarDays, title: 'Seamless stays', text: 'A thoughtful booking journey, tailored recommendations and an effortless arrival.' },
  { icon: Headset, title: 'Here when you need us', text: 'Personal guest support that feels warm, attentive and always close at hand.' },
  { icon: Sparkles, title: 'Better returns', text: 'Smart pricing and thoughtful presentation to help your home reach its potential.' },
]

export default function HomePage({ favourites, toggle }) {
  return <>
    <section className="home-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(24,29,22,.62),rgba(24,29,22,.12) 68%),url("${properties[0].image}")` }}>
      <div className="home-hero-copy"><Eyebrow light>Thoughtfully curated · India</Eyebrow><h1>Curated stays.<br /><em>Exceptional living.</em></h1><p>Beautifully considered holiday homes in Goa, Jaipur and Mussoorie. Stay a little longer. Feel a little more at home.</p><Link className="button button-cream" to="/stays">Explore our stays <ArrowRight size={16} /></Link></div>
      <div className="hero-caption"><span>01 / 03</span><span>CANDOLIM, GOA</span></div>
    </section>
    <div className="search-dock"><StaySearch /></div>

    <section className="section section-properties">
      <SectionHeading eyebrow="A place that feels like yours" title="Our handpicked homes" copy="From slow mornings by the sea to quiet evenings in the hills — find a stay that stays with you." centered />
      <div className="property-grid home-property-grid">{properties.slice(0, 4).map((property) => <PropertyCard key={property.slug} property={property} favourites={favourites} onToggle={toggle} />)}</div>
      <div className="center-action"><Link to="/stays" className="button button-outline">View all stays <ArrowRight size={15} /></Link></div>
    </section>

    <section className="services-section">
      <div className="services-intro reveal"><Eyebrow>More than just a stay</Eyebrow><h2>Thoughtful by<br />nature. Personal<br />by design.</h2><p>Good hospitality lives in the details. We take care of them all.</p><Link className="text-link" to="/about">The Dream Dwells way <ArrowRight size={15} /></Link></div>
      <div className="service-grid">{services.map(({ icon: Icon, title, text }) => <article className="service-item reveal" key={title}><Icon size={25} strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="owner-feature">
      <div className="owner-image reveal" style={{ backgroundImage: `url("${photo('photo-1600607687939-ce8a6c25118c', 1200)}")` }} />
      <div className="owner-copy reveal"><Eyebrow>For property owners</Eyebrow><h2>Your property deserves<br /><em>the best care.</em></h2><p>We bring thoughtful hospitality and hands-on expertise to every home we manage — with your peace of mind at the heart of it all.</p><ul><li><Check size={15} /> End-to-end property care</li><li><Check size={15} /> Dynamic pricing & thoughtful marketing</li><li><Check size={15} /> Clear reporting, always</li></ul><Link to="/management" className="button button-dark">Partner with us <ArrowRight size={15} /></Link></div>
    </section>

    <section className="destination-section">
      <SectionHeading eyebrow="A change of scene" title="Find your somewhere" copy="Three distinct destinations, each with its own way of making you feel at home." centered />
      <div className="destination-grid">{destinations.map((place, index) => <Link className={`destination-card destination-card-${index + 1} reveal`} to={`/stays?location=${place.name}`} key={place.name} style={{ backgroundImage: `linear-gradient(0deg,rgba(22,27,20,.68),rgba(22,27,20,.05) 75%),url("${place.image}")` }}><span>{place.name}</span><h3>{place.title}</h3><span className="destination-link">Explore {place.name} <ArrowRight size={14} /></span></Link>)}</div>
    </section>

    <ImageBand image={photo('photo-1512343879784-a960bf40e7f2', 2000)} className="goa-band"><Eyebrow light>Goa, at your own pace</Eyebrow><h2>Come for the coast.<br /><em>Stay for the feeling.</em></h2><Link to="/experiences" className="button button-cream">Discover Goa <ArrowRight size={15} /></Link></ImageBand>

    <section className="testimonial-section">
      <div className="testimonial-side"><Eyebrow>Notes from our guests</Eyebrow><h2>Made better<br />by the little things.</h2></div>
      <div className="testimonial-quote"><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><blockquote>“An absolute dream. The villa was stunning, every detail was thought of, and the team made it all feel so effortless.”</blockquote><span>PRIYA M. <i>·</i> THE COSY CASA, GOA</span><div className="rating-score">5.0 <small>out of 5</small></div></div>
      <div className="testimonial-thumb" style={{ backgroundImage: `url("${photo('photo-1600607687920-4e2a09cf159d', 600)}")` }} />
    </section>
  </>
}
