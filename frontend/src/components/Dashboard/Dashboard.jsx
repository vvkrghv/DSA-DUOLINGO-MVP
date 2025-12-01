import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API_URL}/users/stats`);
      setStats(res.data.stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">{t("loading")}</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {t("welcome")}, {user?.username}!
        </h1>
        <p className="mt-2 text-gray-600">Ready to level up your DSA skills?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-500">{t("totalProblems")}</div>
          <div className="mt-2 text-3xl font-bold text-gray-900">
            {stats?.totalSubmissions || 0}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-500">{t("solved")}</div>
          <div className="mt-2 text-3xl font-bold text-green-600">
            {stats?.acceptedSubmissions || 0}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-500">{t("accuracy")}</div>
          <div className="mt-2 text-3xl font-bold text-blue-600">
            {stats?.accuracy?.toFixed(1) || 0}%
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-500">{t("currentStreak")}</div>
          <div className="mt-2 text-3xl font-bold text-orange-600">
            {stats?.streak || 0} 🔥
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">{t("xp")} & {t("level")}</h2>
          <div className="flex items-center space-x-4">
            <div className="text-4xl font-bold text-purple-600">{stats?.xp || 0}</div>
            <div className="text-2xl font-semibold text-gray-700">Level {stats?.level || 1}</div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full"
                style={{ width: `${((stats?.xp || 0) % 100)}%` }}
              ></div>
            </div>
            <div className="text-sm text-gray-500 mt-1">
              {((stats?.xp || 0) % 100)} / 100 XP to next level
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/practice"
              className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded-md"
            >
              {t("nextProblem")}
            </Link>
            <Link
              to="/analytics"
              className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-md"
            >
              View {t("analytics")}
            </Link>
            <Link
              to="/study-plan"
              className="block w-full bg-purple-600 hover:bg-purple-700 text-white text-center py-2 px-4 rounded-md"
            >
              {t("generatePlan")}
            </Link>
          </div>
        </div>
      </div>

      {stats?.badges && stats.badges.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Badges</h2>
          <div className="flex flex-wrap gap-4">
            {stats.badges.map((badge, index) => (
              <div
                key={index}
                className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

