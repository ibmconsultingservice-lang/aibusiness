'use client';
import React, { useState } from 'react';
import { callClaude } from '@/lib/api'  // ← ICI en haut
export default function GenerateurLettre() {
  const [typeLettre, setTypeLettre] = useState('Demande d\'emploi');
  const [details, setDetails] = useState('');
  const [resultat, setResultat] = useState('');
  const [loading, setLoading] = useState(false);

  const genererLettre = async () => {
    setLoading(true)
    try {
      const result = await callClaude({
        system: `Tu es un expert en rédaction administrative et professionnelle.
Structure : Émetteur, Destinataire, Date, Objet, Corps, Formule de politesse.
Pas de texte en gras. Crochets [ ] pour les zones à remplir.`,
        prompt: `Rédige une ${typeLettre} avec ces détails : ${details}`,
        tool: 'word_doc',
        maxTokens: 1500,
      })
      setResultat(result)
    } catch (error) {
      console.error("Erreur lors de la génération:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8faff] p-8 font-sans">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        
        {/* Section Formulaire */}
        <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100 h-fit">
          <h1 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="text-emerald-500">🖋️</span> Rédaction IA
          </h1>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Type de document</label>
              <select 
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                value={typeLettre}
                onChange={(e) => setTypeLettre(e.target.value)}
              >
                <option>Demande d'emploi</option>
                <option>Lettre de démission</option>
                <option>Demande de stage</option>
                <option>Courrier administratif</option>
                <option>Demande de permission / Congés</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Détails et contexte</label>
              <textarea 
                rows="8"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400"
                placeholder="Ex: Je postule pour le poste de comptable chez NSIA Assurance, j'ai 2 ans d'expérience..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              ></textarea>
            </div>

            <button 
              onClick={genererLettre}
              disabled={loading || !details}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-emerald-600 disabled:bg-slate-300 transition-all shadow-lg active:scale-95 flex justify-center items-center gap-2"
            >
              {loading ? (
                <>
                  <span className="animate-spin text-lg">⏳</span> Génération...
                </>
              ) : "Générer la lettre ✨"}
            </button>
          </div>
        </div>

        {/* Section Aperçu (ÉDITABLE) */}
        <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl relative flex flex-col h-full min-h-[600px]">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl pointer-events-none">📄</div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">Aperçu & Édition</h2>
            {resultat && (
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full border border-emerald-500/30 uppercase tracking-widest font-bold">
                Édition libre
              </span>
            )}
          </div>
          
          {/* Remplacement du div par un textarea pour permettre l'édition directe */}
          <textarea 
            className="flex-1 w-full bg-white/5 border border-white/10 rounded-2xl p-6 whitespace-pre-wrap font-serif text-slate-200 leading-relaxed text-sm outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all resize-none scrollbar-thin scrollbar-thumb-white/10"
            value={resultat}
            onChange={(e) => setResultat(e.target.value)}
            placeholder="Le contenu de votre lettre apparaîtra ici. Vous pourrez ensuite le modifier directement dans ce bloc..."
          ></textarea>

          {resultat && (
            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(resultat);
                  alert("Texte copié !");
                }}
                className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold uppercase tracking-widest transition-all active:scale-95"
              >
                Copier le texte
              </button>
              <button 
                onClick={() => setResultat("")}
                className="px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
              >
                Effacer
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}