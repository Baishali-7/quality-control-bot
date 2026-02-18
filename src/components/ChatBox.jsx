import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, MessageSquare, Cpu } from "lucide-react";

const BOT_RESPONSES = {
  default:
    "I've analyzed your query. Based on current parameters, the batch meets quality thresholds. Confidence: 94.2%. No critical defects detected.",
  tolerance:
    "Batch tolerance is within acceptable range. Current deviation: 0.3% (threshold: 5%). Status: PASS. All 47 units inspected meet specifications.",
  defect:
    "Running defect analysis... 2 minor surface anomalies detected in sector B3. Severity: LOW. Recommended action: Continue production with enhanced monitoring.",
  quality:
    "Quality index score: 96.8/100. Category: EXCELLENT. All critical checkpoints passed. Edge finish and dimensional accuracy within ISO 9001 limits.",
  batch:
    "Batch #2847 analysis complete. 500 units scanned. Pass rate: 98.4%. 8 units flagged for secondary review. Estimated rework time: 12 minutes.",
  help: "Available commands: 'check tolerance', 'run defect scan', 'quality score', 'batch report', 'export results'. I can analyze images, text data, and production metrics.",
};

const getResponse = (input) => {
  const lower = input.toLowerCase();
  if (lower.includes("tolerance") || lower.includes("batch"))
    return BOT_RESPONSES.tolerance;
  if (lower.includes("defect") || lower.includes("scan"))
    return BOT_RESPONSES.defect;
  if (lower.includes("quality") || lower.includes("score"))
    return BOT_RESPONSES.quality;
  if (lower.includes("report") || lower.includes("unit"))
    return BOT_RESPONSES.batch;
  if (lower.includes("help") || lower.includes("command"))
    return BOT_RESPONSES.help;
  return BOT_RESPONSES.default;
};

const ChatBox = () => {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "QualityControlBot online. Ready to inspect. Type a command or ask a question.",
    },
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  const send = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput("");

    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: getResponse(userMsg) },
      ]);
    }, 1500 + Math.random() * 1000);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex items-center justify-center p-4"
      id="chat"
    >
      {/* Main Container */}
      <div className="w-full max-w-2xl">
        {/* Header - OUTSIDE the chat box */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
              <MessageSquare className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                QualityControlBot Assistant
              </h1>
              <p className="text-xs text-gray-500 font-mono flex items-center gap-2">
                <Cpu className="w-3 h-3" />
                AI-Powered Quality Control Interface • Real-time Analysis
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-900/80 border border-gray-800">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
            <span className="text-xs font-mono text-gray-400">
              System Online
            </span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-3 border border-gray-800">
            <span className="text-xs text-gray-500 block">Active Sessions</span>
            <span className="text-lg font-bold text-cyan-400">247</span>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-3 border border-gray-800">
            <span className="text-xs text-gray-500 block">Response Time</span>
            <span className="text-lg font-bold text-cyan-400">1.2s</span>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-3 border border-gray-800">
            <span className="text-xs text-gray-500 block">Accuracy</span>
            <span className="text-lg font-bold text-cyan-400">99.7%</span>
          </div>
        </div>

        {/* Main Chat Box */}
        <div className="bg-gray-950/90 backdrop-blur-sm rounded-2xl border border-cyan-500/20 shadow-[0_0_50px_#22d3ee20] overflow-hidden">
          {/* Chat Header */}
          <div className="px-4 py-3 border-b border-gray-800 bg-gray-900/50 flex items-center gap-2">
            <Bot className="w-4 h-4 text-cyan-400 drop-shadow-[0_0_6px_#22d3ee]" />
            <span className="font-mono text-sm text-white">Chat Interface</span>

            <div className="ml-auto flex items-center gap-2">
              <span className="text-xs text-gray-500 font-mono">v2.5.1</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
            </div>
          </div>

          {/* Messages */}
          <div className="h-[400px] overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-gray-900">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 ${
                  msg.role === "user" ? "justify-end" : ""
                }`}
              >
                {msg.role === "bot" && (
                  <div className="w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-cyan-400" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] px-4 py-3 rounded-xl text-sm ${
                    msg.role === "user"
                      ? "bg-cyan-500/20 border border-cyan-500/30 text-white shadow-[0_0_15px_#22d3ee22]"
                      : "bg-gray-900 border border-gray-800 text-gray-200"
                  }`}
                >
                  <span className="font-mono text-[13px] leading-relaxed">
                    {msg.text}
                  </span>

                  {/* Message Timestamp */}
                  <div className="mt-1 text-[10px] text-gray-500 text-right">
                    {new Date().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>

                {msg.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-gray-400" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {typing && (
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-cyan-400" />
                </div>

                <div className="bg-gray-900 border border-gray-800 px-4 py-3 rounded-xl flex gap-2">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-150" />
                  <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-300" />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 border-t border-gray-800 bg-gray-900/50">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Type a command (e.g., 'check tolerance', 'run defect scan')..."
                className="flex-1 bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm font-mono text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_#22d3ee55] transition-all"
              />

              <button
                onClick={send}
                disabled={!input.trim()}
                className="p-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-400 hover:from-cyan-500/30 hover:to-blue-500/30 hover:shadow-[0_0_10px_#22d3ee55] transition-all disabled:opacity-30 disabled:hover:shadow-none"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Commands */}
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => setInput("check tolerance")}
                className="text-[10px] px-2 py-1 rounded-full bg-gray-800 border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-all"
              >
                check tolerance
              </button>
              <button
                onClick={() => setInput("run defect scan")}
                className="text-[10px] px-2 py-1 rounded-full bg-gray-800 border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-all"
              >
                run defect scan
              </button>
              <button
                onClick={() => setInput("quality score")}
                className="text-[10px] px-2 py-1 rounded-full bg-gray-800 border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-all"
              >
                quality score
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex justify-between items-center">
          <p className="text-[10px] text-gray-600 font-mono">
            © 2024 QualityControlBot • ISO 9001 Compliant
          </p>
          <div className="flex gap-3">
            <span className="text-[10px] text-gray-600">Help</span>
            <span className="text-[10px] text-gray-600">Settings</span>
            <span className="text-[10px] text-gray-600">Export Logs</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
