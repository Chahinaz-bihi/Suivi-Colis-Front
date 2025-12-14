import { useState, useEffect } from "react";
import { getColis } from "../services/api";
import TrackingModal from "./TrackingModal";
import ColisForm from "./ColisForm";
import { Link } from "react-router-dom";
import { createColis, updateColis, deleteColis } from "../services/api";
export default function ColisList() {
  const [colisList, setColisList] = useState([]);
  const [trackingColis, setTrackingColis] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [editingColis, setEditingColis] = useState(null);

  // Récupérer tous les colis au chargement
  useEffect(() => {
    getColis().then(setColisList);
  }, []);

  // Ouvre le modal pour suivre un colis
  const handleTrack = (colis) => {
    setTrackingColis(colis); // Passe le colis complet
    setModalOpen(true);
  };
  const handleCreate = async (newColis) => {
    const saved = await createColis(newColis);
    setColisList([...colisList, saved]);
    setEditingColis(null);
  };

  const handleUpdate = async (updated) => {
    const saved = await updateColis(updated.id, updated);
    setColisList(colisList.map((c) => (c.id === saved.id ? saved : c)));
    setEditingColis(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer ce colis ?")) {
      await deleteColis(id);
      setColisList(colisList.filter((c) => c.id !== id));
    }
  };

  // Filtrage par référence
  const filteredColis = colisList.filter((c) =>
    c.reference.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      {/* Titre avec effet néon */}
      <div className="text-center mb-12">
        <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4 tracking-tight animate-pulse">
          📦 Suivi des Colis
        </h1>
        <p className="text-gray-400 text-lg">
          Gérez et suivez vos livraisons en temps réel
        </p>
      </div>

      {/* Barre de recherche */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="relative">
          <input
            type="text"
            placeholder="🔍 Rechercher par référence, expéditeur ou destinataire..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-8 py-5 rounded-2xl bg-white/10 backdrop-blur-xl border-2 border-white/20
                       text-white placeholder-gray-400 shadow-2xl
                       focus:ring-4 focus:ring-purple-500/50 focus:border-purple-400 focus:outline-none 
                       text-lg transition-all duration-300 hover:bg-white/15"
          />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 -z-10 blur-xl"></div>
        </div>
      </div>

      {/* Tableau des colis */}
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full align-middle">
          <div className="overflow-hidden rounded-3xl shadow-2xl backdrop-blur-xl bg-white/5 border border-white/10">
            {/* Barre de boutons */}
            <div className="flex justify-between items-center mb-6">
              {/* Bouton Ajouter Colis */}
              <button
                onClick={() => setEditingColis({})} // pour créer
                className="px-6 py-3 bg-green-600 text-white font-bold rounded-xl shadow-lg hover:bg-green-700 hover:shadow-xl transition"
              >
                + Ajouter Colis
              </button>

              {/* Bouton Voir Statistiques */}
              <button className="px-6 py-3 bg-purple-600 text-white font-bold rounded-xl shadow-lg hover:bg-purple-700 hover:shadow-xl transition">
                <Link to="/stats">Voir statistiques</Link>
              </button>
            </div>

            {/* Formulaire création/modification */}
            {editingColis !== null && (
              <ColisForm
                initialData={editingColis}
                onSubmit={editingColis.id ? handleUpdate : handleCreate}
                onCancel={() => setEditingColis(null)}
              />
            )}
            <table className="min-w-full table-auto border-collapse">
              <thead>
                <tr className="text-white text-sm uppercase tracking-wider">
                  <th className="px-8 py-5 bg-gradient-to-r from-blue-600/80 to-blue-700/80 backdrop-blur-sm font-bold">
                    Référence
                  </th>
                  <th className="px-8 py-5 bg-gradient-to-r from-green-600/80 to-green-700/80 backdrop-blur-sm font-bold">
                    Expéditeur
                  </th>
                  <th className="px-8 py-5 bg-gradient-to-r from-purple-600/80 to-purple-700/80 backdrop-blur-sm font-bold">
                    Destinataire
                  </th>
                  <th className="px-8 py-5 bg-gradient-to-r from-yellow-600/80 to-yellow-700/80 backdrop-blur-sm font-bold">
                    Poids (kg)
                  </th>
                  <th className="px-8 py-5 bg-gradient-to-r from-indigo-600/80 to-indigo-700/80 backdrop-blur-sm font-bold">
                    Statut
                  </th>
                  <th className="px-8 py-5 bg-gradient-to-r from-pink-600/80 to-pink-700/80 backdrop-blur-sm font-bold">
                    Action
                  </th>
                  <th className="px-8 py-5 bg-gradient-to-r from-blue-600/80 to-blue-700/80 backdrop-blur-sm font-bold">
                    Gerer
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {filteredColis.map((colis, index) => (
                  <tr
                    key={colis.reference}
                    className="transition-all duration-300 hover:bg-white/10 backdrop-blur-sm group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="px-8 py-5 font-bold text-blue-300 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors">
                      {colis.reference}
                    </td>
                    <td className="px-8 py-5 text-gray-300 bg-green-500/5 group-hover:bg-green-500/10 transition-colors">
                      {colis.expediteur}
                    </td>
                    <td className="px-8 py-5 text-gray-300 bg-purple-500/5 group-hover:bg-purple-500/10 transition-colors">
                      {colis.destinataire}
                    </td>
                    <td className="px-8 py-5 text-gray-300 bg-yellow-500/5 group-hover:bg-yellow-500/10 transition-colors font-semibold">
                      {colis.poids} kg
                    </td>
                    <td className="px-8 py-5 bg-indigo-500/5 group-hover:bg-indigo-500/10 transition-colors">
                      <span
                        className={`px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-2 shadow-lg transition-all duration-300 hover:scale-105
                          ${
                            colis.statut === "Livré"
                              ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-green-500/50"
                              : colis.statut === "En cours"
                              ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-blue-500/50"
                              : "bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-yellow-500/50"
                          }`}
                      >
                        {colis.statut}
                      </span>
                    </td>
                    <td className="px-8 py-5 bg-pink-500/5 group-hover:bg-pink-500/10 transition-colors">
                      <button
                        className="w-full px-6 py-3 rounded-xl text-white font-bold
                                   bg-gradient-to-r from-pink-600 to-purple-600 
                                   shadow-lg shadow-pink-500/50 hover:shadow-xl hover:shadow-pink-500/70
                                   hover:scale-105 transition-all transform duration-300
                                   border border-white/20 hover:border-white/40"
                        onClick={() => handleTrack(colis)} // <-- ici
                      >
                        Voir suivi →
                      </button>
                    </td>
                    <td>
                      <button
                        className="w-full px-6 py-3 rounded-xl text-white font-bold
                                   bg-gradient-to-r from-white-600 to-purple-600 
                                   shadow-lg shadow-pink-500/50 hover:shadow-xl hover:shadow-pink-500/70
                                   hover:scale-105 transition-all transform duration-300
                                   border border-white/20 hover:border-white/40"
                        onClick={() => setEditingColis(colis)}
                      >
                        Modifier
                      </button>
                      <button
                        className="w-full px-6 py-3 rounded-xl text-white font-bold
                                   bg-gradient-to-r from-white-600 to-purple-600 
                                   shadow-lg shadow-pink-500/50 hover:shadow-xl hover:shadow-pink-500/70
                                   hover:scale-105 transition-all transform duration-300
                                   border border-white/20 hover:border-white/40"
                        onClick={() => handleDelete(colis.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredColis.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-16 text-gray-400 text-lg bg-white/5"
                    >
                      Aucun colis trouvé
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Effets de lueur en arrière-plan */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl -z-10 animate-pulse"></div>

      {/* Modal de suivi */}
      {trackingColis && (
        <TrackingModal
          isOpen={modalOpen}
          closeModal={() => setModalOpen(false)}
          colis={trackingColis} // passe le colis complet
        />
      )}
    </div>
  );
}
