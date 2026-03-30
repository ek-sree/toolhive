import { Zap } from "lucide-react"
import ToolsCard from "./elements/ToolsCard"

const ToolsSection = () => {
    return (
        <div className="md:px-32 py-24">
            <div className="flex gap-2 items-center text-md font-sans text-secondary-300 bg-card justify-center w-max mx-auto rounded-4xl px-3 py-2">
                <Zap size={18} />
                <span>Powerful Tools</span>
            </div>
            <div className="w-full md:max-w-2xl mx-auto">
                <h2 className="text-4xl font-bold text-center mt-6 mb-4">Choose Your Tool</h2>
                <p className="text-center text-secondary-400">Select from our growing collection of premium tools designed to make your work easier and faster.</p>
            </div>
            <div>
                <ToolsCard />
            </div>
        </div>
    )
}

export default ToolsSection