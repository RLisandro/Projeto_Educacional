
import React, { useState } from 'react';
import AboutModal from './AboutModal';
import AdvertiseModal from './AdvertiseModal';
import ContactModal from './ContactModal';
import PrivacyModal from './PrivacyModal';
import { LockClosedIcon } from './icons/LockClosedIcon';

interface FooterProps {
    onAdminClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
    const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
    const [isAdvertiseModalOpen, setIsAdvertiseModalOpen] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

    return (
        <>
            <footer className="bg-gray-800 dark:bg-black text-gray-300 dark:text-gray-400 py-10 mt-12 transition-colors duration-300">
                <div className="container mx-auto px-4 text-center">
                     <div className="flex justify-center items-center gap-2 mb-4">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="text-gray-400">
                            <path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" />
                        </svg>
                        <p className="font-bold text-white text-2xl">
                            <span className="text-blue-400">Educação</span>
                            <span className="text-gray-400 font-normal mx-1">e</span>
                            <span className="text-orange-400">Mais</span>
                        </p>
                    </div>
                    <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 mb-6">
                        <button onClick={() => setIsAboutModalOpen(true)} className="hover:text-white transition-colors">Sobre</button>
                        <button onClick={() => setIsAdvertiseModalOpen(true)} className="hover:text-white transition-colors">Anuncie</button>
                        <button onClick={() => setIsContactModalOpen(true)} className="hover:text-white transition-colors">Fale Conosco</button>
                        <button onClick={() => setIsPrivacyModalOpen(true)} className="hover:text-white transition-colors">Privacidade</button>
                    </div>
                     <div className="flex justify-center space-x-6 mb-6 text-xl">
                        <a href="#" className="hover:text-orange-400 transition-colors" aria-label="Facebook do Educação e Mais"><i className="fab fa-facebook"></i></a>
                        <a href="#" className="hover:text-orange-400 transition-colors" aria-label="Instagram do Educação e Mais"><i className="fab fa-instagram"></i></a>
                        <a href="#" className="hover:text-orange-400 transition-colors" aria-label="Twitter do Educação e Mais"><i className="fab fa-twitter"></i></a>
                        <a href="#" className="hover:text-orange-400 transition-colors" aria-label="Youtube do Educação e Mais"><i className="fab fa-youtube"></i></a>
                    </div>
                    <p className="text-sm">&copy; {new Date().getFullYear()} Educação e Mais Portal Educacional. Todos os direitos reservados.</p>
                    <div className="mt-6 border-t border-gray-700 pt-4">
                        <button
                            onClick={onAdminClick}
                            className="group inline-flex items-center gap-2 rounded-full bg-gray-700/50 dark:bg-gray-900/50 px-4 py-2 text-xs text-gray-400 dark:text-gray-500 hover:bg-gray-600/80 dark:hover:bg-gray-800/80 hover:text-white dark:hover:text-gray-300 transition-all duration-300"
                        >
                            <LockClosedIcon className="h-4 w-4 text-gray-500 dark:text-gray-600 group-hover:text-orange-400 transition-colors" />
                            <span>Acesso Restrito</span>
                        </button>
                    </div>
                </div>
            </footer>
            <AboutModal isOpen={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} />
            <AdvertiseModal isOpen={isAdvertiseModalOpen} onClose={() => setIsAdvertiseModalOpen(false)} />
            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
            <PrivacyModal isOpen={isPrivacyModalOpen} onClose={() => setIsPrivacyModalOpen(false)} />
        </>
    );
};

export default Footer;
