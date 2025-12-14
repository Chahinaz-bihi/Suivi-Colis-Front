import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useEffect, useState } from "react";
import TrackingMap from "./TrackingMap";
import { getTracking } from "../services/api";

export default function TrackingModal({ isOpen, closeModal, colis }) {
  const [tracking, setTracking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!colis || !isOpen) return;

    const fetchTracking = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getTracking(colis.id);
        setTracking(data);
      } catch (error) {
        console.error("Erreur récupération tracking:", error);
        setError("Impossible de charger les données de suivi");
      } finally {
        setLoading(false);
      }
    };

    fetchTracking();
    const interval = setInterval(fetchTracking, 5000);
    
    return () => clearInterval(interval);
  }, [colis, isOpen]);

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={closeModal}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-3xl transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
                  <Dialog.Title className="text-2xl font-bold text-white">
                    📦 Suivi du colis
                  </Dialog.Title>
                  <p className="text-blue-100 mt-1 font-mono">{colis?.reference}</p>
                </div>

                {/* Contenu */}
                <div className="p-6">
                  {loading && !tracking ? (
                    <div className="text-center py-10">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                      <p className="text-gray-500">Chargement des données...</p>
                    </div>
                  ) : error ? (
                    <div className="text-center py-10">
                      <p className="text-red-500">❌ {error}</p>
                    </div>
                  ) : tracking ? (
                    <>
                      {/* Informations du colis */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <p className="text-sm text-gray-600 font-medium">Expéditeur</p>
                          <p className="text-lg font-semibold text-gray-900">{colis.expediteur}</p>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-lg">
                          <p className="text-sm text-gray-600 font-medium">Destinataire</p>
                          <p className="text-lg font-semibold text-gray-900">{colis.destinataire}</p>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg">
                          <p className="text-sm text-gray-600 font-medium">Poids</p>
                          <p className="text-lg font-semibold text-gray-900">{colis.poids} kg</p>
                        </div>
                        <div className="bg-yellow-50 p-4 rounded-lg">
                          <p className="text-sm text-gray-600 font-medium">Statut</p>
                          <p className="text-lg font-semibold text-gray-900">
                            <span
                              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold ${
                                tracking.statut === "DELIVERED"
                                  ? "bg-green-200 text-green-800"
                                  : tracking.statut === "OUT_FOR_DELIVERY"
                                  ? "bg-blue-200 text-blue-800"
                                  : "bg-yellow-200 text-yellow-800"
                              }`}
                            >
                              <span className="w-2 h-2 bg-current rounded-full animate-pulse"></span>
                              {tracking.statut}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Carte */}
                      <div className="h-96 w-full mb-4">
                        {tracking.location ? (
                          <TrackingMap 
                            location={tracking.location} 
                            city={colis.destinataire} 
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center bg-gray-100 rounded-lg">
                            <p className="text-gray-500">Localisation non disponible</p>
                          </div>
                        )}
                      </div>

                      {/* Info supplémentaire */}
                      {tracking.location && (
                        <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
                          <p className="flex items-center gap-2">
                            <span className="font-medium">📍 Position actuelle:</span>
                            <span>
                              Lat: {tracking.location.latitude.toFixed(4)}, 
                              Lon: {tracking.location.longitude.toFixed(4)}
                            </span>
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            🔄 Mise à jour automatique toutes les 5 secondes
                          </p>
                        </div>
                      )}
                    </>
                  ) : null}
                </div>

                {/* Footer */}
                <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
                  <button
                    type="button"
                    className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
                    onClick={closeModal}
                  >
                    Fermer
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}