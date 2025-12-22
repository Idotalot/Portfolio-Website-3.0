import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faInstagram, faGithub } from '@fortawesome/free-brands-svg-icons';

const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-12 bg-[#0f0f0f] border-t border-gray-800 text-[#cfcfcf]">
      <div className="max-w-5xl mx-auto px-6 px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-lg md:text-md">Gerealiseerd door Jordy Perret</div>

        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/jordy-perret-645584241/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white transition-colors text-xl md:text-md"
            aria-label="LinkedIn"
          >
            <FontAwesomeIcon icon={faLinkedin} className="w-5 h-5" />
          </a>
          <a
            href="https://www.instagram.com/jordyperret/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white transition-colors text-xl md:text-md"
            aria-label="Instagram"
          >
            <FontAwesomeIcon icon={faInstagram} className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/Idotalot" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white transition-colors text-xl md:text-md"
            aria-label="GitHub"
          >
            <FontAwesomeIcon icon={faGithub} className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
