import { Upload, Cpu, ClipboardCheck } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload",
    desc: "Drop in any product image, report, or data file for inspection.",
  },
  {
    icon: Cpu,
    title: "Analyze",
    desc: "AI scans for defects, anomalies, and quality metrics in seconds.",
  },
  {
    icon: ClipboardCheck,
    title: "Results",
    desc: "Get a detailed Pass/Fail report with confidence scores and action items.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 px-4 bg-gray-950 text-white">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            How It{" "}
            <span className="text-cyan-400 drop-shadow-[0_0_12px_#22d3ee]">
              Works
            </span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Three simple steps to automated quality control.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="flex items-center">
              {/* Card */}
              <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center w-64 hover:border-cyan-500 transition-all duration-300 hover:shadow-[0_0_30px_#22d3ee33]">
                {/* Step Number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-cyan-500 text-black flex items-center justify-center text-sm font-bold font-mono shadow-[0_0_10px_#22d3ee]">
                  {i + 1}
                </div>

                {/* Icon */}
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-cyan-500/10 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-cyan-400 drop-shadow-[0_0_8px_#22d3ee]" />
                </div>

                {/* Title */}
                <h3 className="font-semibold text-lg mb-2 text-white">
                  {title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
              </div>

              {/* Connector Line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block w-12 h-0.5 bg-gradient-to-r from-cyan-400/60 to-transparent mx-3" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
