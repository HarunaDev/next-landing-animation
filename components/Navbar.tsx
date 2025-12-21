import { navLinks } from '@/constants'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <nav> 
        <div>
            <Link href="#home" className='flex items-center gap-2'>
                <Image src="/images/logo.png" alt='logo' width={18} height={18}/>
                <p>Cream dela</p>
            </Link>

            <ul>
                {navLinks.map((link) => (
                    <li key={link.id}>
                        <a href={`#${link.id}`}>{link.title}</a>
                    </li>
                ))}
            </ul>
        </div>
    </nav>
  )
}

export default Navbar