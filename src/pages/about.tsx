import React from 'react';
import { Link } from 'react-router-dom';
import HoverText from '../components/hoverText';
import AnimatedSection from '../components/animatedSection';
import Typewriter from '../components/typewriter';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap, faCode, faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";

import politieLogo from '../images/politie-logo.jpg';
import avansLogo from '../images/avans_academie_logo.jpg';
import kw1cLogo from '../images/kw1c-logo.png';
import fitcoachroelLogo from '../images/fitcoachroel-logo.jpg'

const About: React.FC = () => {
    return (
        <div>
            <HoverText
                text="Portfolio 3.0"
                hoverText="Ik ben geen designer en was compleet inspiratieloos tijdens het maken van deze website"
                className='text-2xl font-semibold p-4 text-[#636363]'
            />
            <AnimatedSection>
                <div className='md:pt-24 mx-auto'>
                    <div className='max-w-5xl mx-auto px-4 sm:px-6'>
                        {/* Main heading */}
                        <div className='mb-12'>
                            <h1 className='text-3xl md:text-5xl text-gray-300 font-bold mb-2'>
                                Over mij
                            </h1>
                            <Link to="/" className='inline-flex items-center gap-2 hover:text-gray-300 text-[#636363] font-semibold rounded-lg transition-colors duration-200'>
                                <FontAwesomeIcon icon={faArrowLeftLong} />
                                Terug naar het begin                               
                            </Link>
                        </div>

                        {/* Ervaringen */}
                        <div className='mb-12'>
                            <div className='flex items-center gap-3 mb-6'>
                                <FontAwesomeIcon icon={faBriefcase} className='text-2xl text-[#ba974d]' />
                                <h2 className='text-3xl text-gray-300 font-semibold'>Ervaringen</h2>
                            </div>
                            <Link to='https://kombijde.politie.nl/'>
                                <div className='col-span-1 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d] block'>
                                    <div className='bg-dots-pattern border-2 border-gray-700/20 p-8 transition-all duration-200'>
                                        <div className='flex items-center gap-6'>
                                            <div className='w-24 h-24 bg-gray-700/30 rounded-lg flex items-center justify-center border border-gray-700/50 flex-shrink-0'>
                                                <img src={politieLogo} alt="Politie logo" className="max-w-full max-h-full object-contain rounded-lg" />
                                            </div>
                                            <div>
                                                <h3 className='text-2xl text-gray-300 font-semibold'>Politie</h3>
                                                <p className='text-[#636363] mt-1 text-lg'>
                                                    <span className='hidden lg:block'>
                                                        <Typewriter 
                                                            text="Software Ontwikkelaar" 
                                                            speed={30}
                                                            delay={500}
                                                        />
                                                    </span>
                                                    <span className='block lg:hidden'>
                                                        Software Ontwikkelaar
                                                    </span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                                         
                        </div>

                        {/* Opleidingen */}
                        <div className='mb-12'>
                            <div className='flex items-center gap-3 mb-6'>
                                <FontAwesomeIcon icon={faGraduationCap} className='text-2xl text-[#ba974d]' />
                                <h2 className='text-3xl text-gray-300 font-semibold'>Opleidingen</h2>
                            </div>
                            <div className=''>
                                {/* Avans Academie */}
                                <Link to='https://www.avansacademie.nl/opleidingen/informatica-den-bosch'>
                                    <div className='col-span-1 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d] block'>
                                        <div className='bg-dots-pattern border-2 border-gray-700/20 p-8 transition-all duration-200'>
                                            <div className='flex items-center gap-6'>
                                                <div className='w-24 h-24 bg-gray-700/30 rounded-lg flex items-center justify-center border border-gray-700/50 flex-shrink-0'>
                                                    {/* Add Avans logo image here: <img src={avansLogo} alt="Avans Academie logo" className="max-w-full max-h-full object-contain" /> */}
                                                    {/* <div className='text-gray-500 text-xs text-center p-2'>Logo</div> */}
                                                    <img src={avansLogo} alt="Avans Academie logo" className="max-w-full max-h-full object-contain rounded-lg" />
                                                </div>
                                                <div>
                                                    <h3 className='text-xl text-gray-300 font-semibold'>Avans Academie</h3>
                                                    <p className='text-[#636363] mt-1 text-lg'>
                                                        <span className='hidden lg:block'>
                                                            <Typewriter 
                                                                text="HBO Associate's Degree - Informatica" 
                                                                speed={30}
                                                                delay={500}
                                                            />
                                                        </span>
                                                        <span className='block lg:hidden'>
                                                            HBO Associate's Degree - Informatica
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                                

                                {/* Koning Willem 1 College */}
                                <Link to='https://www.kw1c.nl/opleidingen/software-developer-bol/'>
                                    <div className='col-span-1 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d] block'>
                                        <div className='bg-dots-pattern border-2 border-gray-700/20 p-8 transition-all duration-200'>
                                            <div className='flex items-center gap-6'>
                                                <div className='w-24 h-24 bg-gray-700/30 rounded-lg flex items-center justify-center border border-gray-700/50 flex-shrink-0'>
                                                    {/* Add Koning Willem 1 College logo image here: <img src={kw1cLogo} alt="Koning Willem 1 College logo" className="max-w-full max-h-full object-contain" /> */}
                                                    {/* <div className='text-gray-500 text-xs text-center p-2'>Logo</div> */}
                                                    <img src={kw1cLogo} alt="KW1C logo" className="max-w-full max-h-full object-contain rounded-lg" />
                                                </div>
                                                <div>
                                                    <h3 className='text-xl text-gray-300 font-semibold'>Koning Willem 1 College</h3>
                                                    <p className='text-[#636363] mt-1 text-lg'>
                                                        <span className='hidden lg:block'>
                                                            <Typewriter 
                                                                text="MBO 4 - Software Developer" 
                                                                speed={30}
                                                                delay={500}
                                                            />
                                                        </span>
                                                        <span className='block lg:hidden'>
                                                            MBO 4 - Software Developer
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        {/* Projecten */}
                        <div>
                            <div className='flex items-center gap-3 mb-6'>
                                <FontAwesomeIcon icon={faCode} className='text-2xl text-[#ba974d]' />
                                <h2 className='text-3xl text-gray-300 font-semibold'>Projecten</h2>
                            </div>
                            <div className=''>
                                {/* FitCoachRoel */}
                                <Link to='https://www.fitcoachroel.nl'>
                                    <div className='col-span-1 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d] block'>
                                        <div className='bg-dots-pattern border-2 border-gray-700/20 p-8 transition-all duration-200'>
                                            <div className='flex items-center gap-6'>
                                                <div className='w-24 h-24 bg-gray-700/30 rounded-lg flex items-center justify-center border border-gray-700/50 flex-shrink-0'>
                                                    {/* Add Avans logo image here: <img src={avansLogo} alt="Avans Academie logo" className="max-w-full max-h-full object-contain" /> */}
                                                    {/* <div className='text-gray-500 text-xs text-center p-2'>Logo</div> */}
                                                    <img src={fitcoachroelLogo} alt="fitcoachroel logo" className="max-w-full max-h-full object-contain rounded-lg" />
                                                </div>
                                                <div>
                                                    <h3 className='text-xl text-gray-300 font-semibold'>fitcoachroel.nl</h3>
                                                    {/* <p className='text-[#636363] mt-1 text-lg'>
                                                        <Typewriter 
                                                            text="HBO Associate's Degree - Informatica" 
                                                            speed={30}
                                                            delay={500}
                                                        />
                                                    </p> */}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>                                
                            </div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>
        </div>
    );
};

export default About;

