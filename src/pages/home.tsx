import React, { useEffect, useState } from 'react';
import { useTypewriter } from '../utils/TypeWriter';
import { useScrollSpy } from "../utils/useScrollSpy";
import TextSlider from '../utils/SlidingText';
import HoverText from '../components/hoverText';
import mockup from '../images/mockup2.png';
import AnimatedSection from '../components/animatedSection'
import Typewriter from '../components/typewriter';
import Spline from '@splinetool/react-spline';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";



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
                        <div className='col-span-1 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d]'>
                            {/* <a href='https://www.fitcoachroel.nl'> */}
                            <div className='bg-dots-pattern w-full h-full border-2 border-gray-700/20'>
                                <Spline
                                    scene="https://prod.spline.design/yJZFZsMHU7k0NIFE/scene.splinecode" 
                                />
                            </div>
                            {/* </a> */}
                        </div>
                        <div className='col-span-1 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d]'>
                            <div className='bg-dots-pattern w-full h-full border-2 border-gray-700/20'>
                                <div className='m-10'>                                    
                                    <div className='fixed'>
                                        <p className='text-gray-300 font-bold'>
                                            <FontAwesomeIcon icon={faEnvelope} />
                                            {" "}
                                            CONTACT
                                        </p>
                                        <p>
                                            Laten we een gesprek beginnen!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </AnimatedSection>
        </div>
    )
};

export default Homepage;