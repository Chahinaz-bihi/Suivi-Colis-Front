import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getColisStats } from "../services/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const STATUS_COLORS = {
  enCours: "#00BFFF",
  delivered: "#32CD32",
  outForDelivery: "#FFA500",
};

export default function ColisStats() {
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getColisStats()
      .then(setStats)
      .catch((err) => console.error("AxiosError:", err));
  }, []);

  if (!stats)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <p className="text-white text-xl">Chargement des statistiques...</p>
      </div>
    );

  const pieData = [
    { name: "En cours", value: stats.enCours },
    { name: "Livrés", value: stats.delivered },
    { name: "Retardés", value: stats.outForDelivery },
  ];

  const barData = [
    { statut: "En cours", poids: stats.enCours * 1 },
    { statut: "Livrés", poids: stats.delivered * 1 },
    { statut: "Retardés", poids: stats.outForDelivery * 1 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="text-center mb-12 flex flex-col items-center">
        <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4 tracking-tight animate-pulse">
          📊 Statistiques des Colis
        </h1>
        <p className="text-gray-400 text-lg mb-6">
          Visualisez vos livraisons en temps réel
        </p>
        {/* Bouton Retour */}
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:bg-purple-700 transition"
        >
          ← Retour à la liste des colis
        </button>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        {/* PieChart */}
        <div className="p-8 bg-white/5 rounded-3xl shadow-2xl backdrop-blur-xl border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">
            Statut des colis
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={Object.values(STATUS_COLORS)[index]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <p className="text-white mt-4 text-center">
            Poids total : {stats.poidsTotal} kg
          </p>
        </div>

        {/* BarChart */}
        <div className="p-8 bg-white/5 rounded-3xl shadow-2xl backdrop-blur-xl border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">
            Poids par statut
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={barData}
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
              <XAxis dataKey="statut" stroke="#ffffff80" />
              <YAxis stroke="#ffffff80" />
              <Tooltip />
              <Legend />
              <Bar dataKey="poids" fill="#32CD32" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Effets de lueur en arrière-plan */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl -z-10 animate-pulse"></div>
    </div>
  );
}
