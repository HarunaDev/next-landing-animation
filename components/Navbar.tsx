'use client'
import { navLinks } from '@/constants'
import Image from 'next/image'
import Link from 'next/link'
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText);


const Navbar = () => {
    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: 'nav',
                start: 'bottom top'
            }
        });

        navTween.fromTo('nav', {backgroundColor: 'transparent'}, {
            backgroundColor: '#00000050',
            backgroundFilter: 'blur(10px)',
            duration: 1,
            ease: 'power1.inOut',
        });
    })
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
                        <Link href={`#${link.id}`}>{link.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    </nav>
  )
}

export default Navbar