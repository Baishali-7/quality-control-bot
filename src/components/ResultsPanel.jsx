import { useEffect, useState } from "react";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Download,
  BarChart3,
} from "lucide-react";

const ResultsPanel = ({ result }) => {
  const [animatedConfidence, setAnimatedConfidence] = useState(0);

  useEffect(() => {
    if (!result) {
      setAnimatedConfidence(0);
      return;
    }

    let frame;
    let start = 0;
    const target = result.confidence;
    const duration = 800;

    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setAnimatedConfidence(Math.round(target * progress * 10) / 10);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [result]);

  if (!result) {
    return (
      <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6 text-center text-gray-500">
        <BarChart3 className="w-10 h-10 mx-auto mb-3 text-gray-700" />
        <p className="text-sm font-mono">
          Upload and analyze an image to see results
        </p>
      </div>
    );
  }

  const isPass = result.status === "pass";

  return (
    <div className="bg-gray-950 border border-cyan-500/20 rounded-2xl shadow-[0_0_40px_#22d3ee20] p-6 space-y-5 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-cyan-400" />
          <span className="font-mono text-sm">Analysis Results</span>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
            isPass
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              : "bg-red-500/20 text-red-400 border border-red-500/30"
          }`}
        >
          {isPass ? (
            <>
              <CheckCircle className="w-3.5 h-3.5" />
              PASS
            </>
          ) : (
            <>
              <XCircle className="w-3.5 h-3.5" />
              FAIL
            </>
          )}
        </span>
      </div>

      {/* Confidence */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-mono text-gray-400">
          <span>Confidence Score</span>
          <span className="text-cyan-400">{animatedConfidence}%</span>
        </div>

        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-700"
            style={{ width: `${animatedConfidence}%` }}
          />
        </div>
      </div>

      {/* Issues */}
      {result.issues.length > 0 ? (
        <div className="space-y-2">
          <span className="text-xs font-mono text-gray-500 uppercase">
            Detected Issues
          </span>

          {result.issues.map((issue, i) => (
            <div
              key={i}
              className="flex items-start gap-2 p-3 rounded-lg bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <span>{issue}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono text-emerald-400">
            No defects detected. Product meets all specifications.
          </span>
        </div>
      )}

      <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/30 hover:shadow-[0_0_12px_#22d3ee55] transition-all">
        <Download className="w-4 h-4" />
        Export Report
      </button>
    </div>
  );
};

export default ResultsPanel;
