import React from 'react'


const skills = ['Java', 'Python', 'C#', 'JavaScript', 'React.js', 'Node.js', 'MongoDB', 'MySQL', 'Git & GitHub', 'PHP']


export default function Skills() {
return (
<div>
<h2 className="section-title text-3xl">Skills</h2>
<div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
{skills.map(s => (
<div key={s} className="card text-center py-4 text-sm">
{s}
</div>
))}
</div>
</div>
)
}