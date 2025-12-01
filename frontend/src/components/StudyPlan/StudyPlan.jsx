import { useEffect, useState } from "react";
import axios from "axios";
import { useLanguage } from "../../context/LanguageContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function StudyPlan() {
  const { t } = useLanguage();
  const [studyPlans, setStudyPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [planType, setPlanType] = useState("daily");
  const [duration, setDuration] = useState(7);

  useEffect(() => {
    fetchStudyPlans();
  }, []);

  const fetchStudyPlans = async () => {
    try {
      const res = await axios.get(`${API_URL}/study-plans?active=true`);
      setStudyPlans(res.data.studyPlans);
    } catch (error) {
      console.error("Error fetching study plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      await axios.post(`${API_URL}/study-plans/generate`, {
        type: planType,
        duration: parseInt(duration),
      });
      await fetchStudyPlans();
    } catch (error) {
      console.error("Error generating study plan:", error);
      alert("Error generating study plan");
    } finally {
      setGenerating(false);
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
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{t("studyPlan")}</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">{t("generatePlan")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Plan Type
              </label>
              <select
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={planType}
                onChange={(e) => setPlanType(e.target.value)}
              >
                <option value="daily">{t("dailyPlan")}</option>
                <option value="weekly">{t("weeklyPlan")}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duration (days)
              </label>
              <input
                type="number"
                min="1"
                max="30"
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md disabled:opacity-50"
              >
                {generating ? t("loading") : t("generatePlan")}
              </button>
            </div>
          </div>
        </div>
      </div>

      {studyPlans.length > 0 ? (
        <div className="space-y-6">
          {studyPlans.map((plan) => (
            <div key={plan._id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold">
                    {plan.type === "daily" ? t("dailyPlan") : t("weeklyPlan")}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {new Date(plan.startDate).toLocaleDateString()} -{" "}
                    {new Date(plan.endDate).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 text-sm font-semibold rounded-full ${
                    plan.isActive
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {plan.isActive ? "Active" : "Completed"}
                </span>
              </div>

              <div className="space-y-4">
                {plan.schedule.slice(0, 7).map((day, index) => {
                  const completed = day.problems.filter((p) => p.status === "completed").length;
                  const total = day.problems.length;
                  
                  return (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">
                          {new Date(day.date).toLocaleDateString()}
                        </span>
                        <span className="text-sm text-gray-500">
                          {completed}/{total} {t("completed")}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${(completed / total) * 100}%` }}
                        ></div>
                      </div>
                      <div className="text-sm text-gray-600">
                        XP: {day.xpEarned}/{day.xpTarget}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500 mb-4">No study plans yet. Generate one to get started!</p>
        </div>
      )}
    </div>
  );
}

