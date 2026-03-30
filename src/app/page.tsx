import Image from "next/image";
import HeroSection from "./components/HeroSection";
import ToolsSection from "./components/ToolsSection";

export default function Home() {
  return (
    <>
    <div className="">
      <HeroSection/>
    </div>
    <div className="bg-main">
      <ToolsSection/>
    </div>
    </>
  );
}
