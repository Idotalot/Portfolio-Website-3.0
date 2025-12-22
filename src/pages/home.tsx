import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TextSlider from '../utils/SlidingText';
import HoverText from '../components/hoverText';
import mockup2 from '../images/mockup2.png';
import mockup3 from '../images/mockup3_cut.png';
import AnimatedSection from '../components/animatedSection'
import Typewriter from '../components/typewriter';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faGlobe, faLightbulb, faEnvelope } from "@fortawesome/free-solid-svg-icons";

import AudioVisualizer from '../components/audioVisualizer';


const Homepage: React.FC = () => {

    const texts = [
        "websites",
        "automation tooling",
        "complexe infrastructuur",
        "vibe-coded CSS effects"
    ];

    return (
        <div>
            <HoverText
                text="Portfolio 3.0"
                hoverText="Ik ben geen designer en was compleet inspiratieloos tijdens het maken van deze website"
                className='text-2xl font-semibold p-4 text-[#636363]'
            />
            <AnimatedSection>
                <div className='md:pt-24 mx-auto'>
                    <div className='max-w-3xl mx-auto px-4 sm:px-6 text-gray-200'>
                        <h1 className='text-3xl md:text-5xl text-gray-300 font-bold'>
                            Hi, ik ben Jordy
                        </h1>
                        <div className='flex flex-col md:flex-row md:gap-2 md:items-center text-gray-300 font-semibold'>
                            <p className='text-3xl'>Ik realiseer</p>
                            <div className='overflow-hidden h-10 text-3xl'>
                                <TextSlider texts={texts} interval={2000} />
                            </div>
                        </div>
                        <div className='mt-4'>
                            <p className='text-base md:text-xl text-[#636363]'>
                                Momenteel werk ik als Netwerk Engineer bij{" "}
                                <a href='https://www.politie.nl' className="font-semibold text-gray-300 hover:animate-police-text cursor-pointer">
                                    Politie Nederland
                                </a>{" "}
                                maar hou ik me vooral bezig met ontwikkelen van applicaties. Naast werk volg ik school en hou ik me in mijn vrije tijd bezig met software ontwikkeling
                            </p>
                        </div>  
                    </div>
                    
                    <div className='grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 max-w-5xl mx-auto mt-10 px-4 sm:px-6'>
                        <div className='overflow-hidden md:col-span-2 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d]'>
                            <a href='https://www.fitcoachroel.nl'>
                            <div className='bg-dots-pattern w-full border-2 border-gray-700/20 md:grid md:grid-cols-3'>
                                <div className='col-span-1 m-6 md:m-10'>
                                    <p className='text-[#ba974d] font-bold'>
                                        <FontAwesomeIcon icon={faGlobe} />
                                        {" "}
                                        WEBSITE 
                                    </p>
                                    <h2 className='text-4xl text-gray-300 font-semibold'>fitcoachroel.nl</h2>
                                    <p className='text-xl text-[#636363] mt-2'>
                                        <span className='hidden lg:block'>
                                            <Typewriter 
                                                text="Een coaching-initiatief in Maas & Waal die mensen van alle leeftijden ondersteund met het behalen van fitness-doelen doormiddel van Personal- & Groepstraining" 
                                                speed={15}
                                                delay={500}
                                            />
                                        </span>
                                        <span className='block lg:hidden'>
                                            Een coaching-initiatief in Maas & Waal die mensen ondersteunt met fitness-doelen.
                                        </span>
                                    </p>
                                </div>
                                <div className='block col-span-2'>
                                    <img src={mockup2} className='hidden md:block w-full h-auto object-contain' />
                                    <img src={mockup3} className='block md:hidden w-full h-auto object-contain' />
                                </div>
                            </div>
                            </a>
                        </div>
                        <Link to="/about" className='col-span-1 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d] block'>
                            <div className='bg-dots-pattern w-full h-full border-2 border-gray-700/20 relative overflow-hidden cursor-pointer'>
                                {/* Color transition overlay */}
                                <div className='absolute inset-0 pointer-events-none'
                                     style={{
                                         background: 'linear-gradient(to bottom, rgba(20, 20, 20, 0.3) 0%, transparent 30%, rgba(255, 255, 255, 0.02) 70%, rgba(255, 255, 255, 0.05) 100%)'
                                     }}>
                                </div>
                                <div className='m-6 md:m-10 relative z-10'>
                                    <p className='text-[#ba974d] font-bold'>
                                        <FontAwesomeIcon icon={faLightbulb} />
                                        {" "}
                                        OVER MIJ
                                    </p>
                                    <h2 className='text-4xl text-gray-300 font-semibold'>Meer weten?</h2>
                                    <p className='text-xl text-[#636363] mt-2'>
                                        <span className='hidden lg:block'>
                                            <Typewriter 
                                                text="Leer mij kennen" 
                                                speed={30}
                                                delay={500}
                                            />
                                        </span>
                                        <span className='block lg:hidden'>
                                            Leer mij kennen
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/contact" className='col-span-1 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d] block'>
                            <div className='bg-dots-pattern w-full h-full border-gray-700/20 relative overflow-hidden flex flex-col cursor-pointer'
                                 style={{
                                     backgroundImage: 'url(https://blog.bettyblocks.com/hs-fs/hubfs/unix-blog.jpg?width=1350&name=unix-blog.jpg)',
                                     backgroundSize: 'cover',
                                     backgroundPosition: 'left'
                                 }}>
                                {/* Dark overlay to improve text visibility */}
                                <div className='absolute inset-0 bg-black/50 pointer-events-none z-0'></div>
                                <div className='m-6 md:m-10 relative z-10 md:mt-auto'>
                                    <p className='text-[#ba974d] font-bold'>
                                        <FontAwesomeIcon icon={faEnvelope} />
                                        {" "}
                                        CONTACT
                                    </p>
                                    <h2 className='text-4xl text-gray-300 font-semibold'>Neem contact op</h2>
                                    <p className='text-xl text-[#838383] mt-2'>
                                        <span className='hidden lg:block'>
                                            <Typewriter 
                                                text="Laten we een gesprek beginnen!" 
                                                speed={25}
                                                delay={500}
                                            />
                                        </span>
                                        <span className='block lg:hidden'>
                                            Laten we een gesprek beginnen!
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </div>
                    
                </div>
            </AnimatedSection>
        </div>
    )
};

export default Homepage;