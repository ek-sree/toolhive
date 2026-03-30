import { ImageIcon, Upload, Sparkles, ArrowRight, X, Shield, Zap, Star, TriangleAlert, Download, Loader2 } from "lucide-react"


export const formats = [
    { label: "PNG", color: "from-blue-500 to-cyan-500" },
    { label: "JPG", color: "from-orange-500 to-red-500" },
    { label: "JPEG", color: "from-orange-500 to-red-500" },
    { label: "WEBP", color: "from-green-500 to-emerald-500" },
    { label: "AVIF", color: "from-teal-500 to-cyan-500" },
]

export const supportedFormats = [
    { label: "PNG", ext: ".png format", color: "from-blue-500 to-cyan-500" },
    { label: "JPG", ext: ".jpg format", color: "from-orange-500 to-red-500" },
    { label: "WEBP", ext: ".webp format", color: "from-green-500 to-emerald-500" },
    { label: "AVIF", ext: ".avif format", color: "from-teal-500 to-cyan-500" },
]

export const features = [
    { icon: Star, label: "High Quality", desc: "Maintain image quality", color: "bg-indigo-500/20 text-indigo-400" },
    { icon: Zap, label: "Fast Processing", desc: "Convert in seconds", color: "bg-purple-500/20 text-purple-400" },
    { icon: Shield, label: "100% Secure", desc: "Files stay private", color: "bg-green-500/20 text-green-400" },
]