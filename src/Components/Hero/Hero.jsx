import React from 'react'
import "./Hero.css"
import profile_img from '../../assets/profile_img.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { ReactTyped } from 'react-typed'
const Hero = () => {
  return (
    <div id='home' className='hero'>
       <img src={profile_img} alt='profile.image'/>
       <h1><span>I'm Jatin Sharma,</span> a rapper and a frontend devoloper based in New Delhi.</h1>
       <p>I am a
         <ReactTyped 
                className='typed-text'
                strings = {['versatile rapper' , 'frontend developer']}
                typeSpeed={90}
                backSpeed={60}
                startDelay={300}
                backDelay={1000}
                loop/>
         from New Delhi, India with 2 years of experience as i worked as a co-founder in a company named PostScientist Developers.</p>
       <div className='hero-action'>
         <div className='hero-connect'><AnchorLink className='connect' offset={50} href='#contact'>Connect with me</AnchorLink></div>
         <div className='hero-resume'>My Resume</div>
       </div>
    </div>
  )
}

export default Hero