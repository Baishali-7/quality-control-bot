import {
  Bot,
  Github,
  Twitter,
  Linkedin,
  Mail,
  LinkedinIcon,
} from "lucide-react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="py-16 px-4 bg-gray-950 text-white border-t border-gray-800"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Bot className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_8px_#22d3ee]" />
              <span className="font-mono font-bold text-lg">
                Quality
                <span className="text-cyan-400 drop-shadow-[0_0_10px_#22d3ee]">
                  Control Bot
                </span>
              </span>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed">
              AI-powered quality control for modern manufacturing. Instant
              defect detection and actionable insights.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-sm font-semibold mb-4 uppercase tracking-wider text-white">
              Quick Links
            </h4>

            <div className="space-y-2">
              {["Home", "Analyzer", "Features", "How It Works"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const ids = {
                      Home: "hero",
                      Analyzer: "analyzer",
                      Features: "features",
                      "How It Works": "how-it-works",
                    };

                    const el = document.getElementById(ids[item]);
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="block text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono text-sm font-semibold mb-4 uppercase tracking-wider text-white">
              Contact
            </h4>

            <div className="space-y-3">
              <a
                href="mailto:hello@QualityControlBot.ai"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                QualityControlBot@gmail.com
              </a>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="#"
                  className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-cyan-400 hover:border-cyan-500 transition-all duration-300 hover:shadow-[0_0_15px_#22d3ee33]"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href="#"
                  className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-cyan-400 hover:border-cyan-500 transition-all duration-300 hover:shadow-[0_0_15px_#22d3ee33]"
                >
                  <Twitter className="w-4 h-4" />
                </a>

                <a
                  href="#"
                  className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-cyan-400 hover:border-cyan-500 transition-all duration-300 hover:shadow-[0_0_15px_#22d3ee33]"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-6 text-center">
          <p className="text-xs text-gray-500 font-mono">
            © 2026 QualityControlBot. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
