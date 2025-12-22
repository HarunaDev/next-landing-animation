'use client'
import Image from 'next/image'
import Link from 'next/link'
import React, { useRef } from 'react'
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";
import { useGSAP } from '@gsap/react';
import { useMediaQuery } from 'react-responsive';

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero = () => {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const isMobile = useMediaQuery({maxWidth: 767})
    useGSAP(() => {
        const heroSplit =  new SplitText('.title', {type: 'chars, words'})

        const paragraphSplit = new SplitText('.subtitle', {type: 'lines'})

        const video = videoRef.current;

        heroSplit.chars.forEach((char) => char.classList.add('text-gradient'))

        gsap.from(heroSplit.chars, {
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06
        });

        gsap.from(paragraphSplit.lines, {
            opacity: 0,
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06,
            delay: 1,
        });

        gsap.timeline({scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
        }})
        .to(".right-leaf", { y: 200 }, 0)
	    .to(".left-leaf", { y: -200 }, 0)

        const startValue = isMobile ? 'top 50%' : 'center 60%';
        const endValue = isMobile ? '120% top' : 'bottom top';

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: 'video',
                start: startValue,
                end: endValue,
                scrub: true,
                pin: true,
            }
        });

        // videoRef.current.onloadedmetadata = () => {
        //     tl.to(videoRef.current, {
        //         currentTime: videoRef.current.duration
        //     })
        // }

        const setupVideoTimeline = () => {
            tl.clear();
            tl.to(video, {
              currentTime: video.duration,
              ease: 'none',
            });
    
            ScrollTrigger.refresh();
          };
    
          // ✅ Handle cached + fresh metadata
          if (video.readyState >= 1) {
            setupVideoTimeline();
          } else {
            video.addEventListener('loadedmetadata', setupVideoTimeline, {
              once: true,
            });
          }
    
          /* ---------- CLEANUP ---------- */
          return () => {
            heroSplit.revert();
            paragraphSplit.revert();
            tl.kill();
            ScrollTrigger.getAll().forEach((st) => st.kill());
          };
        
    }, [])
  return (
    <>
        <section id='hero' className='noisy'>
            <h1 className='title'>Long Island</h1>

            <Image src="/images/hero-left-leaf.png" alt='left-leaf' className='left-leaf' width="300" height="300"/>
            
            <Image src="/images/hero-right-leaf.png" alt='right-leaf' className='right-leaf' width="300" height="300"/>

            <div className='body'>
                <div className='content'>
                    <div className='space-y-5 hidden md:block'>
                        <p>Cool. Crisp. Classic.</p>
                        <p className='subtitle'>Sip the Spirit <br /> of summer</p>
                    </div>

                    <div className='view-cocktails'>
                        <p className='subtitle'>
                            Every cocktail on our menu is a blend of premium ingredients, creative flair, and timeless recipes - designed to delight your senses.
                        </p>

                        <Link href="#cocktails">View Cocktails</Link>
                    </div>
                </div>
            </div>
        </section>


        <div className='video absolute inset-0'>
            <video ref={videoRef} src="/videos/output.mp4" muted playsInline preload="auto" />
        </div>
    </>
  )
}

export default Hero