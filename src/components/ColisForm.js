import { useState, useEffect } from "react";

export default function ColisForm({ onSubmit, initialData = {}, onCancel }) {
  const [colis, setColis] = useState({
    reference: "",
    expediteur: "",
    destinataire: "",
    poids: "",
    statut: "PREPARED",
    ...initialData,
  });

  const handleChange = (e) => {
    setColis({ ...colis, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
   onSubmit({
    ...colis,
    poids: Number(colis.poids), // ✅
  });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-4 bg-white/10 rounded-xl"
    >
      <input
        type="text"
        name="reference"
        placeholder="Référence"
        value={colis.reference}
        onChange={handleChange}
        className="w-full p-2 rounded"
        required
      />
      <input
        type="text"
        name="expediteur"
        placeholder="Expéditeur"
        value={colis.expediteur}
        onChange={handleChange}
        className="w-full p-2 rounded"
        required
      />
      <input
        type="text"
        name="destinataire"
        placeholder="Destinataire"
        value={colis.destinataire}
        onChange={handleChange}
        className="w-full p-2 rounded"
        required
      />
      <input
        type="number"
        name="poids"
        placeholder="Poids (kg)"
        value={colis.poids}
        onChange={handleChange}
        className="w-full p-2 rounded"
        required
      />
      <select
        name="statut"
        value={colis.statut}
        onChange={handleChange}
        className="w-full p-2 rounded"
      >
        <option value="PREPARED">En cours</option>
        <option value="DELIVERED">Livré</option>
        <option value="OUT_FOR_DELIVERY">Retardé</option>
      </select>

      <div className="flex gap-4">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Sauvegarder
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-600 text-white rounded"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}
