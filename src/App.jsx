import React, { useEffect, useState } from 'react'
import 'aos/dist/aos.css'
import { AnimatePresence } from 'framer-motion'


import AOS from 'aos'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'


export default function App() {
const [theme, setTheme] = useState(() => {
const stored = localStorage.getItem('theme')
return stored ? stored : 'dark'
})


useEffect(() => {
AOS.init({ duration: 800, once: true, easing: 'ease-out' })
}, [])


useEffect(() => {
const root = document.documentElement
if (theme === 'light') {
root.classList.add('light')
root.classList.remove('dark')
} else {
root.classList.remove('light')
root.classList.add('dark')
}
localStorage.setItem('theme', theme)
}, [theme])


return (
<div className="min-h-screen">
<Navbar theme={theme} setTheme={setTheme} />


<main>
<Hero />
<section id="about" className="py-20">
<div className="container">
<About />
</div>
</section>


<section id="skills" className="py-20 bg-gradient-to-b from-transparent to-black/30">
<div className="container">
<Skills />
</div>
</section>


<section id="projects" className="py-20">
<div className="container">
<Projects />
</div>
</section>


<section id="contact" className="py-20">
<div className="container">
<Contact />
</div>
</section>
</main>


<Footer />
</div>
)
}