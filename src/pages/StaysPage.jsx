import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { destinations, photo, properties } from '../data'
import { Eyebrow, PageHero, PropertyCard } from '../components'

const filters = ['All locations', 'Goa', 'Jaipur', 'Mussoorie']

export default function StaysPage({ favourites, toggle }) {
  const [params, setParams] = useSearchParams()
  const chosen = params.get('location') || 'All locations'
  const guests = Number(params.get('guests') || 0)
  const checkIn = params.get('checkIn')
  const checkOut = params.get('checkOut')
  const filtered = useMemo(() => properties.filter((property) =>
    (chosen === 'All locations' || property.destination === chosen) &&
    (!guests || property.guests >= guests)
  ), [chosen, guests])
  const staySearch = { checkIn, checkOut, guests: guests ? String(guests) : undefined }
  return <>
    <PageHero eyebrow="The Dream Dwells collection" title={<>Discover your<br /><em>perfect getaway.</em></>} copy="Handpicked homes across Goa, Jaipur and Mussoorie — each one a little different, all of them a little more yours." image="/stays-background.jpeg" />
    <section className="stays-main">
      <div className="filter-bar" role="group" aria-label="Filter by destination">{filters.map((filter) => <button key={filter} className={chosen === filter ? 'filter-active' : ''} onClick={() => { const next = Object.fromEntries(params.entries()); if (filter === 'All locations') delete next.location; else next.location = filter; setParams(next) }}>{filter === 'All locations' ? null : <MapPin size={14} />}{filter}</button>)}</div>
      {(guests || checkIn || checkOut) && <p className="search-intent">Showing homes{guests ? ` for ${guests} ${guests === 1 ? 'guest' : 'guests'}` : ''}{checkIn ? ` · ${checkIn}` : ''}{checkOut ? ` to ${checkOut}` : ''}. Dates are confirmed with our team.</p>}
      {chosen === 'All locations' ? destinations.map((place) => {
        const group = filtered.filter((property) => property.destination === place.name)
        if (!group.length) return null
        return <section className="stay-destination" key={place.name}>
          <div className={`destination-story ${place.name === 'Goa' ? 'destination-story-no-image' : ''}`} style={place.name === 'Goa' ? undefined : { backgroundImage: `linear-gradient(0deg,rgba(28,32,26,.53),rgba(28,32,26,.04)),url("${place.image}")` }}><Eyebrow light>{place.name} · INDIA</Eyebrow><h2>{place.title}</h2><p>{place.copy}</p><span>{group.length} considered homes</span></div>
          <div className="stay-cards">{group.map((property) => <PropertyCard key={property.slug} property={property} favourites={favourites} onToggle={toggle} searchParams={params} />)}</div>
        </section>
      }) : <section className="filtered-stays"><div className="filtered-title"><div><Eyebrow>Explore {chosen}</Eyebrow><h2>{chosen === 'Goa' ? 'Sun, sea & serenity' : chosen === 'Jaipur' ? 'A city rich in stories' : 'A little closer to the clouds'}</h2></div><span>{filtered.length} homes</span></div><div className="property-grid">{filtered.map((property) => <PropertyCard key={property.slug} property={property} favourites={favourites} onToggle={toggle} searchParams={params} />)}</div></section>}
      {filtered.length === 0 && <p className="empty-results">{guests ? `No homes for ${guests} guests match this destination. Contact us for a personal recommendation.` : 'No homes in this destination just yet.'}</p>}
      <div className="stays-bottom-cta"><p>Looking for something specific?</p><h2>Let us find your perfect stay.</h2><Link to="/contact" className="button button-cream">Talk to our team <ArrowRight size={15} /></Link></div>
    </section>
  </>
}
