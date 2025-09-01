import React from 'react'
import {Link,useLocation} from 'react-router-dom'
export default function Navbar(){
  const {pathname}=useLocation();
  const L=(to,l)=>(<Link className={`px-3 py-2 rounded hover:bg-white/10 ${pathname===to?'underline':''}`} to={to}>{l}</Link>)
  return <nav className='bg-brand-navy text-white px-6 py-4 flex items-center justify-between'>
    <div className='flex items-center gap-3'><img src="/logo.svg" alt="Corporate Express logo" className="h-12 w-auto" onError={(e)=>{ e.currentTarget.src="/favicon.svg" }} />{e.currentTarget.src="/favicon.svg"}} />{e.currentTarget.src='/favicon.svg'}} /><div className='text-lg md:text-2xl font-semibold'>Corporate Express</div></div>
    <div className='flex items-center'>{[L('/','Home'),L('/services','Services'),L('/pricing','Pricing'),L('/blog','Blog'),L('/contact','Contact')]}</div>
  </nav>
}
// Tagline added automatically
/* Business Formation — Your Fast Track to Incorporation */
