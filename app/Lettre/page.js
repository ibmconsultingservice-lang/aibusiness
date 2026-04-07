import React from 'react';

export default function LetterHome() {
  return (
    <main className="min-h-screen bg-[#f8fafc] bg-gradient-to-br from-[#f0fdfa] via-[#e2e8f0] to-[#e0f2fe] flex items-center justify-center px-6 relative overflow-hidden font-sans">
      
      {/* Bouton de fermeture / Retour */}
      <button className="absolute top-6 right-8 text-gray-400 hover:text-emerald-600 transition duration-300">
        <span className="text-2xl">✕</span>
      </button>

      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-12 py-12">
        
        {/* Section Texte - Contexte Lettre */}
        <div className="flex-1 space-y-8 z-10 text-center md:text-left">
          <div className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest mb-2 shadow-sm">
             IA Writing Assistant
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.05]">
            Rédige tes lettres <br />
            <span className="text-emerald-600">sans effort.</span>
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed max-w-md mx-auto md:mx-0">
            Lettre de motivation, demande administrative ou courrier formel... Notre IA structure vos idées en un document impeccable et prêt à l'envoi.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 pt-4">
            <a 
              href="/Lettre/lettre"
              className="group bg-slate-900 text-white px-10 py-4 rounded-2xl text-md font-bold hover:bg-emerald-600 transition-all shadow-2xl hover:shadow-emerald-200 active:scale-95 text-center flex items-center gap-3"
            >
              Rédiger ma lettre
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
            
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                  {i === 1 ? '📄' : i === 2 ? '✉️' : '🖋️'}
                </div>
              ))}
              <span className="pl-5 text-sm text-slate-500 font-medium">+100 modèles</span>
            </div>
          </div>
        </div>

        {/* Section Visuelle - Simulation IA Lettre */}
        <div className="flex-1 relative flex justify-center w-full">
          {/* Lueur d'arrière-plan émeraude */}
          <div className="absolute inset-0 bg-emerald-400/20 blur-[120px] rounded-full"></div>
          
          {/* Carte Principale (Le canevas) */}
          <div className="relative w-full max-w-md aspect-[4/3] bg-gradient-to-tr from-emerald-500 to-teal-600 rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(16,185,129,0.3)] flex items-center justify-center overflow-hidden">
            
            {/* Décoration de fond (lignes de papier) */}
            <div className="absolute inset-0 opacity-10 flex flex-col gap-4 p-10">
               {[...Array(6)].map((_, i) => <div key={i} className="h-2 bg-white rounded-full w-full"></div>)}
            </div>

            {/* Fenêtre de l'IA Génératrice */}
            <div className="w-full bg-white/95 backdrop-blur-md rounded-3xl p-7 shadow-2xl space-y-6 transform rotate-1 hover:rotate-0 transition-all duration-700">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-xl shadow-inner">
                  🖋️
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-bold text-slate-800">Smart Letter</h3>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                    <p className="text-[9px] uppercase tracking-tighter text-emerald-600 font-black">
                      Rédaction intelligente...
                    </p>
                  </div>
                </div>
              </div>

              {/* Simulation de l'input utilisateur */}
              <div className="space-y-3">
                <div className="bg-slate-50 border border-slate-100 rounded-xl py-3 px-5 text-[13px] text-slate-500 italic leading-snug relative overflow-hidden">
                  <div className="absolute left-0 top-0 h-full w-1 bg-emerald-500"></div>
                  "Je souhaite postuler au poste de chef de projet avec 5 ans d'expérience..."
                </div>
                
                {/* Visualisation de la génération de texte */}
                <div className="space-y-2 pt-2">
                   <div className="h-1.5 bg-slate-100 rounded-full w-full"></div>
                   <div className="h-1.5 bg-slate-100 rounded-full w-5/6"></div>
                   <div className="h-1.5 bg-emerald-100 rounded-full w-4/6"></div>
                </div>
              </div>

              {/* Bouton d'action factice */}
              <div className="flex justify-between items-center pt-2">
                <div className="flex gap-1">
                  <div className="w-6 h-6 rounded-md bg-slate-100"></div>
                  <div className="w-6 h-6 rounded-md bg-slate-100"></div>
                </div>
                <div className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-[11px] font-bold shadow-lg shadow-emerald-200">
                  Prêt à télécharger
                </div>
              </div>
            </div>

            {/* Pastille flottante */}
            <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce shadow-emerald-900/10">
               <span className="text-xl">✅</span>
               <div className="text-[10px] font-bold text-slate-800 leading-tight">
                 Style soutenu <br/> <span className="text-emerald-500">Optimisé</span>
               </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}