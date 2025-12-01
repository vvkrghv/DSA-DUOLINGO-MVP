import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function Profile() {
  const { user, fetchUser } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.fullName || "",
    preferences: {
      language: language,
      theme: "light",
    },
  });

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

  const handleSave = async () => {
    try {
      await axios.put(`${API_URL}/users/profile`, formData);
      setLanguage(formData.preferences.language);
      await fetchUser();
      setEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Error updating profile");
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t("profile")}</h1>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Profile Information</h2>
          <button
            onClick={() => editing ? handleSave() : setEditing(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
          >
            {editing ? t("save") : t("edit")}
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              value={user?.username || ""}
              disabled
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={user?.email || ""}
              disabled
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              disabled={!editing}
              className="w-full border border-gray-300 rounded-md px-3 py-2 disabled:bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Language
            </label>
            <select
              value={formData.preferences.language}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  preferences: { ...formData.preferences, language: e.target.value },
                })
              }
              disabled={!editing}
              className="w-full border border-gray-300 rounded-md px-3 py-2 disabled:bg-gray-50"
            >
              <option value="en">English</option>
              <option value="hinglish">Hinglish</option>
            </select>
          </div>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Statistics</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Submissions:</span>
                <span className="font-semibold">{stats.totalSubmissions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Accepted:</span>
                <span className="font-semibold text-green-600">{stats.acceptedSubmissions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Accuracy:</span>
                <span className="font-semibold">{stats.accuracy.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Topics Practiced:</span>
                <span className="font-semibold">{stats.topicsPracticed}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Gamification</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">XP:</span>
                <span className="font-semibold text-purple-600">{stats.xp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Level:</span>
                <span className="font-semibold">Level {stats.level}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Streak:</span>
                <span className="font-semibold text-orange-600">{stats.streak} 🔥</span>
              </div>
              {stats.badges && stats.badges.length > 0 && (
                <div>
                  <span className="text-gray-600">Badges:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {stats.badges.map((badge, index) => (
                      <span
                        key={index}
                        className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

