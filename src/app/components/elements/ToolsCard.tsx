'use client'

import { dummyTools } from "@/src/constant/Tool.constant";
import { ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation";
import { toast } from "sonner";


const ToolsCard = () => {
    const router = useRouter();

    const handleClick = (tool: typeof dummyTools[number]) => {
        if (tool.isRedirect) {
            router.push(`/tools/${tool.id}`);
        }else{
            toast(`${tool.name} is coming soon! Stay tuned.`, {
                icon: "⏳",
                style: {
                    borderRadius: "12px",
                    background: "#1f1f1f",
                    color: "#fff",
                },
            });
        }
    };

    return (
       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-12 px-4 md:px-2">
            {dummyTools.map((tool, index) => (
                <div
                    key={index}
                    onClick={() => handleClick(tool)}
                    className="group border border-white/10 bg-white/5 backdrop-blur-sm rounded-xl p-6 flex flex-col cursor-pointer hover:border-purple-500/50 hover:bg-white/10 hover:scale-105 transition-all duration-300 w-full"
                >
                    <div className={`${tool.iconBackground} rounded-2xl p-3 mb-4 w-max shadow-lg`}>
                        <tool.icon size={32} className="text-white" />
                    </div>
                    <div className="flex flex-col flex-1">
                        <h3 className="text-xl font-semibold mb-2">{tool.name}</h3>
                        <p className="text-secondary-400 text-sm">{tool.description}</p>
                    </div>
                    <div className={`flex gap-2 mt-4 items-center text-sm font-bold ${tool.isRedirect ? "text-primary-400" : "text-warning-400 opacity-50 "} "group-hover:translate-x-1" transition-transform duration-300`}>
                        <p>{tool.isRedirect ? "Try it now" : "Coming soon"}</p>
                        {tool.isRedirect && <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ToolsCard