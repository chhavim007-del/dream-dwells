import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { photo } from '../data'
import { Eyebrow, ImageBand, PageHero, SectionHeading } from '../components'

export default function AboutPage() {
  return <>
    <PageHero eyebrow="A note from us" title={<>A better way<br /><em>to feel at home.</em></>} copy="We believe the best journeys are shaped by the places that make you feel you belong." image="/casa-aurelia/casa-aurelia-1.jpeg" />
    <section className="section story-section"><div className="story-image reveal" style={{ backgroundImage: `url("${photo('photo-1600210492486-724fe5c67fb0', 1200)}")` }} /><div className="story-copy reveal"><Eyebrow>Our story</Eyebrow><h2>It began with<br />a feeling.</h2><p>That feeling of arriving somewhere new and somehow feeling at home. Of spaces that welcome you in, details that make you smile and the rare luxury of having nowhere else you need to be.</p><p>Dream Dwells grew from a simple belief: a holiday home can be more than somewhere to stay. It can be a beautiful part of the story you’ll tell when you get back.</p></div></section>
    <section className="vision-section"><SectionHeading eyebrow="What we believe" title="Make room for a little more." copy="More space to slow down. More ways to feel connected. More care in the details that make a stay feel like yours." centered /><div className="vision-grid"><article><span>01</span><h3>Our vision</h3><p>To make exceptional, thoughtful stays feel personal — and to help every guest find a little more meaning in the places they visit.</p></article><article><span>02</span><h3>Our mission</h3><p>To bring together beautiful homes, warm hospitality and considered local knowledge, while caring for each home as if it were our own.</p></article><article><span>03</span><h3>Our promise</h3><p>Good people, honest conversations and the kind of personal touches that never feel like an afterthought.</p></article></div></section>
    <section className="section about-reviews">
      <SectionHeading eyebrow="Guest reviews" title="Stories from our stays" copy="A few words from guests who made themselves at home." centered />
      <article className="review-card reveal">
        <div className="review-stars" aria-label="4.5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={16} fill={index < 4 ? 'currentColor' : 'none'} />)}<span>4.5 / 5</span></div>
        <blockquote>“Stayed here for 4 nights and honestly had such a good experience. The place looked exactly like the pictures, was clean and had everything we needed. Loved how close it was to the beach. Definitely one of those stays you'd want to come back to.”</blockquote>
        <div className="review-author"><strong>Ishan Melhotra</strong><span>Ashvem Studio · Ashvem, Goa</span></div>
      </article>
    </section>
    <ImageBand image="/casa-aurelia/casa-aurelia-1.jpeg" className="about-band"><Eyebrow light>Thoughtful by nature. Personal by design.</Eyebrow><h2>Hospitality begins<br /><em>with how it feels.</em></h2><p>Not just the welcome. The whole feeling of being there.</p></ImageBand>
    <section className="section about-difference"><div><Eyebrow>What makes us different</Eyebrow><h2>Small details.<br /><em>Big feeling.</em></h2></div><div className="difference-copy"><p>We choose homes with character, partner with people who care and work hard to make every detail feel considered. We stay close — to our homes, our guests and the communities that make each place special.</p><p>It’s a personal approach, grounded in local knowledge and a simple belief that the best hospitality makes room for people to simply be.</p><Link to="/stays" className="button button-dark">Find your stay <ArrowRight size={15} /></Link></div></section>
  </>
}
