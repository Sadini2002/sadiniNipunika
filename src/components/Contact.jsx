import React from 'react'
import { FaFacebook } from 'react-icons/fa'
import { CgMail } from 'react-icons/cg'
import { FaInstagram } from 'react-icons/fa'
import { FaTiktok } from 'react-icons/fa'
import { FaPhone } from 'react-icons/fa'



export default function Contact() {
return (
<div className="max-w-xl mx-auto text-center">
<h2 className="section-title text-4xl text-gray-900 ">Contact Me</h2>
<p className="mt-4 text-gray-300">I'm open to opportunities and collaborations. Reach out!</p>


<div className="mt-6 card space-y-2">
      <p className="flex items-center gap-2">
        <CgMail />
        <a href="mailto:jasingha2002sadininipuika@gmail.com">
          jasingha2002sadininipuika@gmail.com
        </a>
      </p>

      <p className="flex items-center gap-2">
        <FaFacebook />
        <a href="https://www.facebook.com/share/1BVbWNEpoJ/" target="_blank" rel="noreferrer">
        <span>Sadini Nipunika</span>
        </a>
      </p>

      <p className="flex items-center gap-2">
        <FaInstagram />
        <a href="https://www.instagram.com/sadininipunika?igsh=cjN5NGJzbTMzaGt0" target="_blank" rel="noreferrer">
        <span>@sadininipunika</span>
        </a>
      </p>

      <p className="flex items-center gap-2">
        <FaTiktok />
        <a href="https://www.tiktok.com/@sadininipunika?_r=1&_t=ZS-91QU4pr2AKm" target="_blank" rel="noreferrer">
        <span>@sadininipunika</span>
        </a>
      </p>

      
      
      <p className="flex items-center gap-2 mt-2">
        <FaPhone />
        <strong>+94 76 496 1894</strong>
      </p>
    </div>
</div>
)
}