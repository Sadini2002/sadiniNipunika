import React from 'react'
import { FaSun, FaMoon } from 'react-icons/fa'


export default function ThemeToggle({ theme, setTheme }) {
return (
<button
aria-label="Toggle theme"
onClick={() => setTheme(prev => (prev === 'light' ? 'dark' : 'light'))}
className="p-2 rounded-md bg-white/5 hover:bg-white/10"
>
{theme === 'light' ? <FaMoon /> : <FaSun />}
</button>
)
}