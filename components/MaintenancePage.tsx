
import React from 'react';
import { WrenchScrewdriverIcon } from './icons/WrenchScrewdriverIcon';
import { LockClosedIcon } from './icons/LockClosedIcon';

interface MaintenancePageProps {
    onAdminLoginClick: () => void;
}

const MaintenancePage: React.FC<MaintenancePageProps> = ({ onAdminLoginClick }) => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-4 text-center transition-colors duration-300">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-lg w-full border border-gray-100 dark:border-gray-700">
                <div className="mx-auto w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <WrenchScrewdriverIcon className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                </div>
                
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Estamos em Manutenção
                </h1>
                
                <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
                    O <strong>Educação e Mais</strong> está passando por melhorias para oferecer uma experiência ainda melhor para você.
                    <br/><br/>
                    <span className="text-sm">Por favor, volte em breve!</span>
                </p>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <button 
                        onClick={onAdminLoginClick}
                        className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm flex items-center justify-center gap-2 mx-auto transition-colors"
                    >
                        <LockClosedIcon className="h-4 w-4" />
                        Acesso Administrativo
                    </button>
                </div>
            </div>
            
            <footer className="mt-8 text-gray-500 dark:text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Educação e Mais.
            </footer>
        </div>
    );
};

export default MaintenancePage;
