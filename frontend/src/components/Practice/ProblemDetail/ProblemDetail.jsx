import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function ProblemDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState("");
  const [hintsUsed, setHintsUsed] = useState([]);
  const [showHints, setShowHints] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    fetchProblem();
  }, [id, language]);

  const fetchProblem = async () => {
    try {
      const res = await axios.get(`${API_URL}/problems/${id}?language=${language}`);
      setProblem(res.data.problem);
      setCode(res.data.problem.starterCode?.javascript || "function solve(input) {\n  // Your code here\n  return input;\n}");
    } catch (error) {
      console.error("Error fetching problem:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUseHint = (level) => {
    if (!hintsUsed.includes(level)) {
      setHintsUsed([...hintsUsed, level]);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setSubmissionResult(null);

    try {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      const res = await axios.post(`${API_URL}/submissions`, {
        problemId: id,
        code,
        language: "javascript",
        hintsUsed,
        timeSpent,
      });

      setSubmissionResult(res.data.submission);
      
      if (res.data.submission.status === "accepted") {
        // Refresh user stats
        window.location.reload();
      }
    } catch (error) {
      console.error("Error submitting code:", error);
      setSubmissionResult({
        status: "error",
        message: error.response?.data?.message || "Submission failed",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleRun = async () => {
    // Simple client-side test (for demo)
    if (!problem) return;
    
    try {
      const testCase = problem.examples[0];
      const func = new Function("return " + code)();
      const input = JSON.parse(testCase.input);
      const output = func(input);
      const expected = JSON.parse(testCase.output);
      
      setSubmissionResult({
        status: JSON.stringify(output) === JSON.stringify(expected) ? "accepted" : "wrong_answer",
        testResults: [{
          testCase: 1,
          passed: JSON.stringify(output) === JSON.stringify(expected),
          actualOutput: JSON.stringify(output),
          expectedOutput: testCase.output,
        }],
      });
    } catch (error) {
      setSubmissionResult({
        status: "runtime_error",
        message: error.message,
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">{t("loading")}</div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p className="text-gray-500">Problem not found</p>
          <Link to="/practice" className="text-blue-600 hover:text-blue-800 mt-4 inline-block">
            Back to Problems
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800";
      case "wrong_answer":
        return "bg-red-100 text-red-800";
      case "runtime_error":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-4">
        <Link to="/practice" className="text-blue-600 hover:text-blue-800">
          ← Back to Problems
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Problem Description */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">{problem.title}</h1>
            <span
              className={`px-3 py-1 text-sm font-semibold rounded-full ${
                problem.difficulty === "easy"
                  ? "bg-green-100 text-green-800"
                  : problem.difficulty === "medium"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {problem.difficulty}
            </span>
          </div>

          <div className="prose max-w-none mb-6">
            <div className="whitespace-pre-wrap">{problem.description}</div>
          </div>

          {problem.examples && problem.examples.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Examples:</h3>
              {problem.examples.map((example, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded mb-4">
                  <div className="mb-2">
                    <strong>Input:</strong> <code>{example.input}</code>
                  </div>
                  <div className="mb-2">
                    <strong>Output:</strong> <code>{example.output}</code>
                  </div>
                  {example.explanation && (
                    <div>
                      <strong>Explanation:</strong> {example.explanation[language] || example.explanation.en}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="border-t pt-4">
            <button
              onClick={() => setShowHints(!showHints)}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              {t("hints")} ({problem.hints?.length || 0})
            </button>
            {showHints && problem.hints && (
              <div className="mt-4 space-y-2">
                {problem.hints.map((hint, index) => (
                  <div key={index} className="bg-yellow-50 p-4 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Hint {hint.level}</span>
                      <button
                        onClick={() => handleUseHint(hint.level)}
                        className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                        disabled={hintsUsed.includes(hint.level)}
                      >
                        {hintsUsed.includes(hint.level) ? "Used" : "Use Hint"}
                      </button>
                    </div>
                    <p>{hint.hint}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Code Editor */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="mb-4">
            <h2 className="text-lg font-semibold">Code Editor</h2>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-96 font-mono text-sm border border-gray-300 rounded p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            spellCheck={false}
          />

          <div className="mt-4 flex space-x-3">
            <button
              onClick={handleRun}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
            >
              {t("run")}
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              {submitting ? t("loading") : t("submit")}
            </button>
          </div>

          {submissionResult && (
            <div className="mt-6">
              <div className={`p-4 rounded ${getStatusColor(submissionResult.status)}`}>
                <div className="font-semibold mb-2">
                  Status: {submissionResult.status}
                </div>
                {submissionResult.testResults && (
                  <div className="mt-2">
                    <div className="font-semibold mb-2">{t("testCases")}:</div>
                    {submissionResult.testResults.map((result, index) => (
                      <div key={index} className="mb-2 text-sm">
                        Test Case {result.testCase}:{" "}
                        <span className={result.passed ? "text-green-700" : "text-red-700"}>
                          {result.passed ? t("passed") : t("failed")}
                        </span>
                        {!result.passed && (
                          <div className="mt-1 text-xs">
                            Expected: {result.expectedOutput}
                            <br />
                            Got: {result.actualOutput}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {submissionResult.feedback && (
                  <div className="mt-4">
                    <div className="font-semibold mb-2">Code Quality Feedback:</div>
                    <div className="text-sm">
                      Score: {submissionResult.feedback.codeQuality?.score || 0}/100
                    </div>
                    {submissionResult.feedback.suggestions && submissionResult.feedback.suggestions.length > 0 && (
                      <ul className="mt-2 list-disc list-inside text-sm">
                        {submissionResult.feedback.suggestions.map((suggestion, index) => (
                          <li key={index}>{suggestion}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
                {submissionResult.xpEarned > 0 && (
                  <div className="mt-2 text-sm font-semibold">
                    +{submissionResult.xpEarned} XP earned!
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

