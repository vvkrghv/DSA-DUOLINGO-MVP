import { useEffect, useState } from "react";
import axios from "axios";
import { useLanguage } from "../../context/LanguageContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function Analytics() {
  const { t } = useLanguage();
  const [analytics, setAnalytics] = useState([]);
  const [skillProfile, setSkillProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
    fetchSkillProfile();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get(`${API_URL}/analytics/topics`);
      setAnalytics(res.data.analytics);
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSkillProfile = async () => {
    try {
      const res = await axios.get(`${API_URL}/analytics/skill-profile`);
      setSkillProfile(res.data.profile);
    } catch (error) {
      console.error("Error fetching skill profile:", error);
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
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t("analytics")}</h1>

      {/* Skill Profile */}
      {skillProfile && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">{t("strongestTopics")}</h2>
            {skillProfile.strongest && skillProfile.strongest.length > 0 ? (
              <div className="space-y-3">
                {skillProfile.strongest.slice(0, 5).map((topic, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="font-medium">{topic.topic}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${topic.masteryScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold">{topic.masteryScore.toFixed(0)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No data available</p>
            )}
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">{t("weakestTopics")}</h2>
            {skillProfile.weakest && skillProfile.weakest.length > 0 ? (
              <div className="space-y-3">
                {skillProfile.weakest.slice(0, 5).map((topic, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="font-medium">{topic.topic}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-red-600 h-2 rounded-full"
                          style={{ width: `${topic.masteryScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold">{topic.masteryScore.toFixed(0)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No data available</p>
            )}
          </div>
        </div>
      )}

      {/* Topic Analytics */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold">{t("topicAnalytics")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Topic
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Attempts
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Correct
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Accuracy
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Skill Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mastery
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {analytics.map((item, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">
                    {item.topic}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.metrics.totalAttempts}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.metrics.correctAttempts}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`font-semibold ${
                      item.metrics.accuracy >= 70 ? "text-green-600" :
                      item.metrics.accuracy >= 50 ? "text-yellow-600" : "text-red-600"
                    }`}>
                      {item.metrics.accuracy.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.metrics.averageTime.toFixed(1)}s
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      item.metrics.skillLevel === "expert" ? "bg-purple-100 text-purple-800" :
                      item.metrics.skillLevel === "advanced" ? "bg-blue-100 text-blue-800" :
                      item.metrics.skillLevel === "intermediate" ? "bg-yellow-100 text-yellow-800" :
                      "bg-gray-100 text-gray-800"
                    }`}>
                      {item.metrics.skillLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className={`h-2 rounded-full ${
                            item.metrics.masteryScore >= 80 ? "bg-purple-600" :
                            item.metrics.masteryScore >= 60 ? "bg-blue-600" :
                            item.metrics.masteryScore >= 40 ? "bg-yellow-600" : "bg-gray-600"
                          }`}
                          style={{ width: `${item.metrics.masteryScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold">{item.metrics.masteryScore.toFixed(0)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {analytics.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">No analytics data available. Start practicing to see your progress!</p>
        </div>
      )}
    </div>
  );
}

