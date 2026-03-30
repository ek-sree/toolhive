import { FileText, ImageIcon, QrCode, ScrollText } from "lucide-react"

export const dummyTools = [
    {
        id: 1,
        name: "Image Converter",
        description: "Convert images between formats (PNG, JPG, WEBP, etc.)",
        icon: ImageIcon,
        iconBackground: "bg-gradient-to-br from-blue-500 to-cyan-500",
        isRedirect: true,
    },
    {
        id: 2,
        name: "PDF Merger",
        description: "Merge, split, compress and convert PDF files with ease.",
        icon: FileText,
        iconBackground: "bg-gradient-to-br from-green-500 to-teal-500",
        isRedirect: false
    },
    {
        id: 3,
        name: "Text Summarizer",
        description: "Generate concise summaries from lengthy articles and documents.",
        icon: ScrollText,
        iconBackground: "bg-gradient-to-br from-purple-500 to-pink-500",
        isRedirect: false
    },
    {
        id: 4,
        name: "QR Code Generator",
        description: "Create custom QR codes for URLs, text, and more in seconds.",
        icon: QrCode,
        iconBackground: "bg-gradient-to-br from-yellow-500 to-orange-500",
        isRedirect: false
    }
]