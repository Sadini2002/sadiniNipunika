
import React from 'react'
import ThemeToggle from './ThemeToggle'
import { FaGithub, FaLinkedin } from 'react-icons/fa'


export default function Navbar({ theme, setTheme }) {
return (
<header className="fixed w-full z-40 top-0 ">
<div className="backdrop-blur-sm bg-black/30">
<div className="container flex items-center justify-between py-4">
<div className="flex items-center gap-3">
<div className="text-10xl  font-bold text-primary mx-10">Sadini</div>
<nav className="hidden md:flex gap-6 text-sm gap-15 text-sky-50">
<a href="#hero" className="hover:text-primary">Home</a>
<a href="#about" className="hover:text-primary">About</a>
<a href="#skills" className="hover:text-primary">Skills</a>
<a href="#projects" className="hover:text-primary">Projects</a>
<a href="#contact" className="hover:text-primary">Contact</a>
</nav>
</div>


<div className="flex items-center gap-4">
<a href="https://github.com/sadini2002" target="_blank" rel="noreferrer" className="hidden md:block text-lg hover:text-primary"><FaGithub /></a>
<a href="www.linkedin.com/in/sadini-nipunika-307663319" target="_blank" rel="noreferrer" className="hidden md:block text-lg hover:text-primary"><FaLinkedin /></a>
<ThemeToggle theme={theme} setTheme={setTheme} />
</div>
</div>
</div>
</header>
)
}