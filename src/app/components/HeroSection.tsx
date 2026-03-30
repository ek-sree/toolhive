import { Sparkles, ArrowRight, Zap } from "lucide-react";

const HeroSection = () => {
  return (
    <div className="bg-hero w-full flex flex-col items-center justify-center text-center px-4 py-32 gap-8 min-h-screen">

      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
        <Sparkles size={14} className="text-purple-300" />
        <span className="text-sm text-purple-300 font-medium">All-in-One Utility Platform</span>
      </div>

      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight max-w-4xl">
        <span className="text-white">Your Digital Toolbox</span>
        <br />
        <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          For Everything
        </span>
      </h1>

      <p className="text-gray-400 text-lg max-w-2xl">
        A powerful collection of online tools to convert, edit, and transform your files. Fast, secure, and completely free.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-4 sm:px-0">
        <button className="group btn-primary flex items-center justify-center gap-2 hover:scale-105 transition-transform duration-300 w-full sm:w-auto">
          Explore Tools <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
        </button>
        <button className="btn-secondary hover:scale-105 transition-transform duration-300 w-full sm:w-auto">
          Learn More
        </button>
      </div>

      <div className="flex items-center justify-center gap-16 mt-8 flex-wrap">
        <div className="flex flex-col items-center gap-1">
          <span className="text-3xl font-bold text-pink-400">15+</span>
          <span className="text-gray-400 text-sm">Tools Available</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-3xl font-bold text-cyan-400">1M+</span>
          <span className="text-gray-400 text-sm">Files Processed</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-3xl font-bold text-green-400">100%</span>
          <span className="text-gray-400 text-sm">Free to Use</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Zap size={32} className="text-yellow-400 fill-yellow-400" />
          <span className="text-gray-400 text-sm">Lightning Fast</span>
        </div>
      </div>

    </div>
  );
};

export default HeroSection;