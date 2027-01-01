import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { destinations, photo } from '../data'
import { Eyebrow, PageHero } from '../components'

const stories = [
  { ...destinations[0], label: 'Slow mornings. Salt air.', experiences: ['Find a quiet stretch of sand before the day begins.', 'Watch the sky turn gold over the Arabian Sea.', 'Follow the scent of fresh poi to a neighbourhood bakery.', 'Let the evening find you at a little beachside table.'], image: photo('photo-1512343879784-a960bf40e7f2', 1800) },
  { ...destinations[1], label: 'A city with stories to tell.', experiences: ['Look up at the intricate details of the Hawa Mahal.', 'Wander the courtyards of Amer Fort in the softer morning light.', 'Find a family-run kitchen for a long, slow Rajasthani lunch.', 'Bring home a little of the city’s craft from its old bazaars.'], image: photo('photo-1599661046827-dacff0c0f09a', 1800) },
  { ...destinations[2], label: 'Take the long way round.', experiences: ['Follow pine-scented trails above the valley.', 'Find the quiet viewpoints just beyond the busy lanes.', 'Pause for a cup of chai as the clouds move through.', 'Let a cool evening and a warm fire set the pace.'], image: photo('photo-1519681393784-d120267933ba', 1800) },
]

export default function ExperiencesPage() {
  return <>
    <PageHero eyebrow="A place, a feeling, a story" title={<>Go a little<br /><em>deeper.</em></>} copy="Discover the places and small moments that make each destination feel like its own world." image={photo('photo-1512343879784-a960bf40e7f2', 2200)} />
    <div className="experience-list">{stories.map((place, index) => <section className={`experience-row ${index % 2 ? 'experience-reverse' : ''}`} key={place.name}>
      <div className="experience-image reveal" style={{ backgroundImage: `linear-gradient(0deg,rgba(24,28,23,.18),transparent),url("${place.image}")` }}><span>0{index + 1} / 03</span></div>
      <div className="experience-copy reveal"><Eyebrow>{place.name} · INDIA</Eyebrow><h2>{place.label}</h2><p>{place.copy}</p><ul>{place.experiences.map((item) => <li key={item}>{item}</li>)}</ul><Link to={`/stays?location=${place.name}`} className="text-link">Stay in {place.name} <ArrowRight size={15} /></Link></div>
    </section>)}</div>
  </>
}
