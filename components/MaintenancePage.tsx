
import React from 'react';
import { WrenchScrewdriverIcon } from './icons/WrenchScrewdriverIcon';
import { LockClosedIcon } from './icons/LockClosedIcon';

interface MaintenancePageProps {
    onAdminLoginClick: () => void;
}

const MaintenancePage: React.FC<MaintenancePageProps> = ({ onAdminLoginClick }) => {
    return (
        <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-6 text-center font-['Poppins']">
            {/* Background sutil */}
            <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
                 <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px]"></div>
                 <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-600 rounded-full blur-[120px]"></div>
            </div>

            <div className="relative z-10 w-full max-w-2xl">
                <div className="mx-auto w-24 h-24 bg-gradient-to-tr from-blue-600 to-indigo-900 rounded-3xl shadow-2xl flex items-center justify-center mb-8 animate-bounce transition-all">
                    <WrenchScrewdriverIcon className="h-12 w-12 text-white" />
                </div>
                
                <h1 className="text-4xl sm:text-6xl font-black text-white mb-6 tracking-tighter">
                    CONSTRUINDO O <span className="text-orange-500">FUTURO</span>
                </h1>
                
                <div className="h-1.5 w-32 bg-orange-500 rounded-full mx-auto mb-10"></div>
                
                <p className="text-slate-300 text-lg sm:text-xl max-w-lg mx-auto leading-relaxed mb-12">
                    O portal <span className="text-white font-bold">EducaMais</span> está recebendo atualizações importantes para melhorar sua jornada acadêmica.
                </p>

                <div className="p-6 bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-800 inline-block">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.3em]">Previsão de Retorno</p>
                    <p className="text-white text-2xl font-black mt-2">EM BREVE</p>
                </div>

                <div className="mt-16 pt-8 border-t border-slate-800">
                    <button 
                        onClick={onAdminLoginClick}
                        className="group flex items-center gap-2 mx-auto text-slate-500 hover:text-white transition-all text-sm font-bold uppercase tracking-widest"
                    >
                        <LockClosedIcon className="h-4 w-4 transition-colors group-hover:text-orange-500" />
                        Acesso Administrativo
                    </button>
                </div>
            </div>
            
            <footer className="absolute bottom-8 text-slate-600 text-[10px] font-bold uppercase tracking-[0.4em]">
                &copy; {new Date().getFullYear()} EducaMais - Excelência Educacional
            </footer>
        </div>
    );
};

export default MaintenancePage;
