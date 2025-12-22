import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TextSlider from '../utils/SlidingText';
import HoverText from '../components/hoverText';
import mockup from '../images/mockup2.png';
import AnimatedSection from '../components/animatedSection'
import Typewriter from '../components/typewriter';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faGlobe, faCode, faArrowPointer, faPlay, faArrowDown, faGears, faQuestionCircle, faArrowUp, faStop, faLightbulb, faEnvelope } from "@fortawesome/free-solid-svg-icons";

import AudioVisualizer from '../components/audioVisualizer';


const Homepage: React.FC = () => {

    const texts = [
        "websites",
        "automation tooling",
        "complexe infrastructuur",
        "vibe-coded CSS effects"
    ];

    const [loaded, setLoaded] = useState(false);
    const [showPopup, setShowPopup] = useState(true); // popup state
    const [fadeIn, setFadeIn] = useState(false); // fade-in state

    const playSound = () => {
        const audio = new Audio('/path-to-your-audio.mp3');
        audio.play();
    };

    // Fade-in popup effect
    // useEffect(() => {
    //     if (showPopup) {
    //         setFadeIn(true);
    //         // Disable scrolling when popup is open
    //         document.body.style.overflow = 'hidden';
    //     } else {
    //         setFadeIn(false);
    //         document.body.style.overflow = 'auto';
    //     }
    // }, [showPopup]);

    useEffect(() => {
        setLoaded(true); // Trigger animation after component mounts
    }, []);

    return (
        <div>
            <HoverText
                text="Portfolio 3.0"
                hoverText="Ik ben geen designer en was compleet inspiratieloos tijdens het maken van deze website"
                className='text-2xl font-semibold p-4 text-[#636363]'
            />
            <AnimatedSection>
                <div className='pt-24 mx-auto'>
                    <div className='w-[42rem] mx-auto text-gray-200'>
                        <h1 className='text-5xl text-gray-300 font-bold'>
                            Hi, ik ben Jordy
                        </h1>
                        <div className='flex flex-row gap-2 items-center text-gray-300 font-semibold'>
                            <p className='text-3xl'>Ik realiseer</p>
                            <div className='overflow-hidden h-10 text-3xl'>
                                <TextSlider texts={texts} interval={2000} />
                            </div>
                        </div>
                        <div className='mt-4'>
                            <p className='text-xl text-[#636363]'>
                                Momenteel werk ik als Netwerk Engineer bij{" "}
                                <a href='https://www.politie.nl' className="font-semibold text-gray-300 hover:animate-police-text cursor-pointer">
                                    Politie Nederland
                                </a>{" "}
                                maar hou ik me vooral bezig met ontwikkelen van applicaties. Naast werk volg ik school en hou ik me in mijn vrije tijd bezig met software ontwikkeling
                            </p>
                        </div>  
                    </div>
                    
                    <div className='grid grid-cols-2 grid-rows-2 w-[64rem] mx-auto mt-10'>
                        <div className='col-span-2 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d]'>
                            <a href='https://www.fitcoachroel.nl'>
                            <div className='bg-dots-pattern w-full border-2 border-gray-700/20 grid grid-cols-3'>
                                <div className='col-span-1 m-10'>
                                    <p className='text-[#ba974d] font-bold'>
                                        <FontAwesomeIcon icon={faGlobe} />
                                        {" "}
                                        WEBSITE 
                                    </p>
                                    <h2 className='text-4xl text-gray-300 font-semibold'>fitcoachroel.nl</h2>
                                    <p className='text-xl text-[#636363] mt-2'>
                                        <Typewriter 
                                            text="Een coaching-initiatief in Maas & Waal die mensen van alle leeftijden ondersteund met het behalen van fitness-doelen doormiddel van Personal- & Groepstraining" 
                                            speed={15}
                                            delay={500}
                                        />
                                    </p>
                                </div>
                                <div className='block col-span-2'>
                                    <img src={mockup} />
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
                                <div className='m-10 relative z-10'>
                                    <p className='text-[#ba974d] font-bold'>
                                        <FontAwesomeIcon icon={faLightbulb} />
                                        {" "}
                                        OVER MIJ
                                    </p>
                                    <h2 className='text-4xl text-gray-300 font-semibold'>Meer weten?</h2>
                                    <p className='text-xl text-[#636363] mt-2'>
                                        <Typewriter 
                                            text="Leer mij kennen" 
                                            speed={30}
                                            delay={500}
                                        />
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
                                <div className='m-10 relative z-10 mt-auto'>
                                    <p className='text-[#ba974d] font-bold'>
                                        <FontAwesomeIcon icon={faEnvelope} />
                                        {" "}
                                        CONTACT
                                    </p>
                                    <h2 className='text-4xl text-gray-300 font-semibold'>Neem contact op</h2>
                                    <p className='text-xl text-[#838383] mt-2'>
                                        {" "}
                                        <Typewriter 
                                            text="Laten we een gesprek beginnen!" 
                                            speed={25}
                                            delay={500}
                                        />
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