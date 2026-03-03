import React from 'react'


export default function Footer() {
return (
<footer className="py-8 mt-12 text-center text-sm text-sky-5">
<div className="container">
<p>&copy; {new Date().getFullYear()} Sadini Nipunika. All rights reserved.</p>
<p className="mt-2">
<a className="text-sky-50" href="https://github.com/sadini2002" target="_blank" rel="noreferrer">GitHub</a> |
<a className="ml-2" href="www.linkedin.com/in/sadini-nipunika-307663319" target="_blank" rel="noreferrer">LinkedIn</a>
</p>
</div>
</footer>
)
}