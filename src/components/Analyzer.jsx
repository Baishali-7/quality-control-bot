import { useState } from "react";
import ChatBox from "./ChatBox";
import ImageAnalyzer from "./ImageAnalyzer";
import ControlPanel from "./ControlPanel";
import ResultsPanel from "./ResultsPanel";

const AnalyzerSection = () => {
  const [productType, setProductType] = useState("General");
  const [tolerance, setTolerance] = useState(2.5);
  const [strictMode, setStrictMode] = useState(false);
  const [result, setResult] = useState(null);

  return (
    <section id="analyzer" className="py-20 px-4 bg-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Bot{" "}
            <span className="text-cyan-400 drop-shadow-[0_0_10px_#22d3ee]">
              Analyzer
            </span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Interact with QualityControlBot through chat, upload images for
            scanning, and fine-tune inspection parameters.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Chat + Control Panel */}
          <div className="space-y-6">
            <ChatBox />
            <ControlPanel
              productType={productType}
              setProductType={setProductType}
              tolerance={tolerance}
              setTolerance={setTolerance}
              strictMode={strictMode}
              setStrictMode={setStrictMode}
            />
          </div>

          {/* Right Column: Analyzer + Results */}
          <div className="space-y-6">
            <ImageAnalyzer
              productType={productType}
              tolerance={tolerance}
              strictMode={strictMode}
              onResult={setResult}
            />
            <ResultsPanel result={result} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalyzerSection;
