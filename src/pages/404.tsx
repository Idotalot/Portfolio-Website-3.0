
import React from 'react';
import { Link } from 'react-router-dom';
import gif404 from '../images/404.gif';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeftLong } from '@fortawesome/free-solid-svg-icons';

const NotFound: React.FC = () => {
	return (
		<div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
			<div className="text-center">
				<img src={gif404} alt="404 - Niet gevonden" className="mx-auto w-full max-w-sm h-auto" />
				<h1 className="mt-6 text-3xl md:text-4xl text-gray-200 font-bold">Hmmm...</h1>
				<p className="mt-2 text-gray-300">Het lijkt erop dat de pagina die je zoekt niet bestaat...</p>
				<Link to="/" className='inline-flex items-center gap-2 hover:text-gray-300 text-[#636363] font-semibold rounded-lg transition-colors duration-200'>
                    <FontAwesomeIcon icon={faArrowLeftLong} />
                    Terug naar het begin                               
                </Link>
			</div>
		</div>
	);
};

export default NotFound;
