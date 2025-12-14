import { useEffect, useState } from "react";

export default function ColisFormModal({ isOpen, onClose, onSave, colis }) {
  const [form, setForm] = useState({
    reference: "",
    expediteur: "",
    destinataire: "",
    poids: "",
    statut: "PREPARED",
  });

  useEffect(() => {
    if (colis) setForm(colis);
  }, [colis]);

  if (!isOpen) return null;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      poids: Number(form.poids), // ✅
    });
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 p-8 rounded-3xl w-[420px] space-y-4 shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-white text-center">
          {colis ? "✏️ Modifier Colis" : "➕ Nouveau Colis"}
        </h2>

        {["reference", "expediteur", "destinataire", "poids"].map((f) => (
          <input
            key={f}
            name={f}
            value={form[f]}
            onChange={handleChange}
            placeholder={f}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white focus:outline-none"
          />
        ))}

        <select
          name="statut"
          value={form.statut}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl bg-white/10 text-white"
        >
          <option value="PREPARED">En cours</option>
          <option value="DELIVERED">Livré</option>
          <option value="OUT_FOR_DELIVERY">Retardé</option>
        </select>

        <div className="flex justify-between pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 rounded-xl text-white"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold"
          >
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}
