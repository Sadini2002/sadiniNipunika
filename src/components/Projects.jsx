import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { desc, title } from 'framer-motion/client';

const projects = [
  {
    title: 'Library Management System',
    desc: 'Console application for managing books, members, and issue/return functionality.',
    tech: 'C#',
    img: '/src/assets/project1.jpg'
  },
  {
    title: 'Food Delivery',
    desc: 'Full-stack CRUD application for sharing and searching recipes.',
    tech: 'MERN Stack',
    img: [
      '/food1.jpg',
      '/food2.jpg',
      '/food3.jpg'
    ]
  },
  {
    title: 'Genie Smart Home Assistant',
    desc: 'IoT + AI assistant to control smart devices via voice commands.',
    tech: 'Python, IoT',
    img: [
      '/iot1.jpg',
      '/iot2.jpg',
      '/iot3.jpg'
    ]
  },
  {
    title: 'Salon frontend Website',
    desc: 'I recently completed a salon management web application designed to streamline the process of booking, organizing, and managing salon appointments. The system includes separate modules for customers and administrators, ensuring a smooth workflow and great user experience.',
    tech: 'React, Tailwind CSS',
    img: ['/salon1.jpg', '/salon2.jpg',
            '/salon3.jpg', '/salon4.jpg'
    ]
  },
  {
    title:'Tech Store Frontend',
    desc:'A modern and responsive web interface for an online tech store, built to showcase electronic products such as laptops, mobiles, and accessories. The frontend includes product listings, detailed product views, search and filter functionality, and a user-friendly design for smooth navigation across devices.',
    tech:'html, Tailwind css, React, ',
    img:['/tech1.jpg',
      '/tech2.jpg']
  

    },
    {
      title:'Movie searching',
      desc:'Implemented a movie search application using JavaScript and the OMDb API, displaying dynamic movie information including posters and descriptions.',

      tech:'HTML5 , CSS3 , JavaScript , API Integration , OMDb, XMLHttpRequest',
      img:[
        '/moive.jpg'
      ]
    }
];

export default function Projects() {
  const [currentImages, setCurrentImages] = useState(Array(projects.length).fill(0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImages((prev) =>
        prev.map((value, index) => {
          // Only cycle if img is an array
          if (Array.isArray(projects[index].img)) {
            return (value + 1) % projects[index].img.length;
          }
          return value;
        })
      );
    }, 3000); // change image every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2 className="section-title text-3xl">Projects</h2>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {projects.map((p, idx) => (
          <motion.div
            key={p.title}
            className="card"
            data-aos="zoom-in"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <img
              src={Array.isArray(p.img) ? p.img[currentImages[idx]] : p.img}
              alt={p.title}
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-3 font-semibold">{p.title}</h3>
            <p className="text-sm mt-2 text-gray-300">{p.desc}</p>
            <p className="mt-3 text-xs"><b>Tech:</b> {p.tech}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
