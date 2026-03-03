import React from 'react'
import { motion } from 'framer-motion'


export default function About() {
return (
<motion.div data-aos="fade-up" className="grid md:grid-cols-2 gap-8 items-center">
<div>
<h2 className="section-title text-4xl text-sky-200">About Me</h2>
<p className="mt-4 text-gray-50 max-w-xl">
I am a dedicated ICT undergraduate at the University of Sri Jayewardenepura,
passionate about software development, databases, and cloud technologies. I enjoy
working on real-world projects and continuously learning new tools to solve
problems effectively.
</p>


<p className="mt-4 text-gray-50 max-w-xl">
I specialize in full-stack development and love building creative, practical, and
user-focused digital solutions using React, Node.js, Express.js, and MongoDB.
</p>
</div>


<motion.div className="card" initial={{ scale: 0.98 }} whileHover={{ scale: 1.02 }}>
<h3 className="font-semibold">Quick Info</h3>
<ul className="mt-3 text-sm text-gray-300">
<li><strong>University:</strong> University of Sri Jayewardenepura</li>
<li><strong>Study:</strong> ICT Undergraduate</li>
<li><strong>Interests:</strong> Web Dev, Cloud, Databases</li>
</ul>
</motion.div>
</motion.div>
)
}