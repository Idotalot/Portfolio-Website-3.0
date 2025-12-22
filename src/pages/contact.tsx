import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HoverText from '../components/hoverText';
import AnimatedSection from '../components/animatedSection';
import Typewriter from '../components/typewriter';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPaperPlane, faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";

import { useForm, ValidationError } from '@formspree/react';

const Contact: React.FC = () => {
    const [state, handleSubmit] = useForm("mwkgzywk");

    return (
        <div>
            <HoverText
                text="Portfolio 3.0"
                hoverText="Ik ben geen designer en was compleet inspiratieloos tijdens het maken van deze website"
                className='text-2xl font-semibold p-4 text-[#636363]'
            />
            <AnimatedSection>
                <div className='pt-24 mx-auto'>
                    <div className='w-[64rem] mx-auto'>
                        {/* Main heading */}
                        <div className='mb-12'>
                            <h1 className='text-5xl text-gray-300 font-bold mb-2'>
                                Neem contact op
                            </h1>
                            <Link to="/" className='inline-flex items-center gap-2 hover:text-gray-300 text-[#636363] font-semibold rounded-lg transition-colors duration-200'>
                                <FontAwesomeIcon icon={faArrowLeftLong} />
                                Terug naar het begin                               
                            </Link>
                        </div>

                        {/* Contact content grid */}
                        <div className='grid grid-cols-1 gap-6'>
                            {/* Contact form */}
                            <div className='col-span-1 p-1 border-2 border-transparent transition-all duration-200 hover:border-[#ba974d] block'>
                                <div className='bg-dots-pattern border-2 border-gray-700/20 p-8 transition-all duration-200'>
                                    <div className='flex items-center gap-3 mb-6'>
                                        <FontAwesomeIcon icon={faPaperPlane} className='text-2xl text-[#ba974d]' />
                                        <h2 className='text-2xl text-gray-300 font-semibold'>Stuur een bericht</h2>
                                    </div>
                                    <form onSubmit={handleSubmit} className='space-y-4'>
                                        <div>
                                            <label htmlFor="name" className='block text-gray-300 mb-2'>Naam</label>
                                            <input
                                                type="text"
                                                placeholder='Jouw naam'
                                                id="name"
                                                name="name"
                                                // value={formData.name}
                                                // onChange={handleChange}
                                                className='w-full bg-[#1a1a1a] border border-gray-700/50 rounded-lg px-4 py-2 text-gray-300 focus:outline-none focus:border-[#ba974d] transition-colors'
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className='block text-gray-300 mb-2'>Email</label>
                                            <input
                                                type="email"
                                                placeholder='jouw@email.com'
                                                id="email"
                                                name="email"
                                                // value={formData.email}
                                                // onChange={handleChange}
                                                className='w-full bg-[#1a1a1a] border border-gray-700/50 rounded-lg px-4 py-2 text-gray-300 focus:outline-none focus:border-[#ba974d] transition-colors'
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="subject" className='block text-gray-300 mb-2'>Waarover?</label>
                                            <select
                                                id="subject"
                                                name="subject"
                                                // value={formData.subject}
                                                // onChange={handleChange}
                                                className='w-full bg-[#1a1a1a] border border-gray-700/50 rounded-lg px-4 py-2 text-gray-300 focus:outline-none focus:border-[#ba974d] transition-colors'
                                                required
                                            >
                                                <option value="">Selecteer een onderwerp</option>
                                                <option value="project">Project aanvraag</option>
                                                <option value="job">Werkgelegenheid</option>
                                                <option value="collaboration">Samenwerking</option>
                                                <option value="question">Vraag</option>
                                                <option value="other">Anders, namelijk;</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label htmlFor="message" className='block text-gray-300 mb-2'>Bericht</label>
                                            <textarea
                                                id="message"
                                                placeholder='Spill the tea!'
                                                name="message"
                                                // value={formData.message}
                                                // onChange={handleChange}
                                                rows={6}
                                                className='w-full bg-[#1a1a1a] border border-gray-700/50 rounded-lg px-4 py-2 text-gray-300 focus:outline-none focus:border-[#ba974d] transition-colors resize-none'
                                                required
                                            />
                                        </div>
                                        {state.succeeded && (
                                            <div className='p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400 text-center'>
                                                Bedankt! Je bericht is verzonden.
                                            </div>
                                        )}
                                        {state.errors && (
                                            <div className='p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-center'>
                                                Er ging iets mis. Probeer het later opnieuw.
                                            </div>
                                        )}
                                        <button
                                            type="submit"
                                            disabled={status === 'submitting'}
                                            className='w-full bg-[#ba974d] hover:bg-[#a0853f] disabled:bg-[#636363] disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2'
                                        >
                                            <FontAwesomeIcon icon={faPaperPlane} />
                                            {status === 'submitting' ? 'Verzenden...' : 'Verzenden'}
                                        </button>
                                    </form>
                                </div>
                            </div>

                            {/* Contact information */}
                            {/* <div className='bg-dots-pattern border-2 border-gray-700/20 p-8 hover:border-[#ba974d] transition-all duration-200 flex flex-col justify-center'>
                                <div className='flex items-center gap-3 mb-6'>
                                    <FontAwesomeIcon icon={faEnvelope} className='text-2xl text-[#ba974d]' />
                                    <h2 className='text-2xl text-gray-300 font-semibold'>Contact informatie</h2>
                                </div>
                                <div className='space-y-4'>
                                    <div>
                                        <h3 className='text-lg text-gray-300 font-semibold mb-2'>Email</h3>
                                        <a href="mailto:contact@example.com" className='text-[#636363] hover:text-[#ba974d] transition-colors'>
                                            contact@example.com
                                        </a>
                                    </div>
                                    <div className='pt-4 border-t border-gray-700/30'>
                                        <p className='text-[#636363]'>
                                            Voel je vrij om contact met me op te nemen voor vragen over projecten, samenwerkingen of gewoon om hallo te zeggen!
                                        </p>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
            </AnimatedSection>
        </div>
    );
};

export default Contact;

