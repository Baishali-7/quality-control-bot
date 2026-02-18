import {
  Zap,
  Target,
  RefreshCw,
  DollarSign,
  Clock,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Analyze products in under 10 seconds vs 20+ minutes of manual inspection.",
  },
  {
    icon: Target,
    title: "99.2% Accuracy",
    desc: "AI-powered detection that matches and exceeds human inspector precision.",
  },
  {
    icon: RefreshCw,
    title: "Consistent Results",
    desc: "Eliminate human fatigue and bias. Every inspection follows the same standard.",
  },
  {
    icon: DollarSign,
    title: "Cost Efficient",
    desc: "Reduce quality control costs by up to 60% while improving throughput.",
  },
];

const FeaturesSection = () => {
  return (
    <section
      id="features"
      className="py-20 px-4 bg-gray-950 text-white relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            Why{" "}
            <span className="text-cyan-400 drop-shadow-[0_0_12px_#22d3ee]">
              QualityControlBot
            </span>
            ?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Replace slow, inconsistent manual checks with instant AI-powered
            quality analysis.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center hover:border-cyan-500 transition-all duration-300 hover:shadow-[0_0_25px_#22d3ee33]"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_6px_#22d3ee]" />
              </div>

              <h3 className="font-semibold mb-2 text-white">{title}</h3>

              <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Before vs After */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-center gap-10 shadow-[0_0_40px_#22d3ee10]">
          {/* Before */}
          <div className="text-center">
            <div className="flex items-center gap-2 justify-center mb-2">
              <Clock className="w-5 h-5 text-red-400" />
              <span className="text-sm font-mono text-gray-400 uppercase">
                Before
              </span>
            </div>

            <p className="text-3xl font-bold text-red-400">20 min</p>

            <p className="text-xs text-gray-500 mt-1">Manual Inspection</p>
          </div>

          {/* Arrow */}
          <ArrowRight className="w-8 h-8 text-cyan-400 hidden sm:block drop-shadow-[0_0_8px_#22d3ee]" />
          <div className="sm:hidden text-cyan-400 text-2xl">↓</div>

          {/* After */}
          <div className="text-center">
            <div className="flex items-center gap-2 justify-center mb-2">
              <Zap className="w-5 h-5 text-emerald-400" />
              <span className="text-sm font-mono text-gray-400 uppercase">
                After
              </span>
            </div>

            <p className="text-3xl font-bold text-cyan-400 drop-shadow-[0_0_12px_#22d3ee]">
              10 sec
            </p>

            <p className="text-xs text-gray-500 mt-1">Bot Analysis</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
