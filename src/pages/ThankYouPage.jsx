import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Brand } from '../App'
import { Eyebrow } from '../components'
import { photo } from '../data'

export default function ThankYouPage() {
  const [params] = useSearchParams()
  return <main className="thank-you-page" style={{ backgroundImage: `linear-gradient(rgba(39,30,23,.28),rgba(39,30,23,.38)),url("${photo('photo-1512343879784-a960bf40e7f2', 2200)}")` }}>
    <div className="thank-card"><Brand /><Eyebrow>Your note is on its way</Eyebrow><h1>Thank you!</h1><h2>For visiting Dream Dwells.</h2><span className="thank-divider"><i />⌂<i /></span><p>We hope you found what you were looking for. Feel free to get in touch with us for any enquiries.</p>{params.get('ref') && <span className="reference-number">Enquiry received · {params.get('ref')}</span>}<Link className="button button-dark" to="/stays">Explore more <ArrowRight size={15} /></Link><span className="thank-script">See you soon!</span></div>
  </main>
}
