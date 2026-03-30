'use client'

import { features, formats, supportedFormats } from "@/src/constant/Image.constant"
import axios from "axios"
import { ImageIcon, Upload, Sparkles, ArrowRight, X, Shield, Zap, Star, TriangleAlert, Download, Loader2 } from "lucide-react"
import { useRef, useState } from "react"
import { toast } from "sonner"



const ImageConverter = () => {
    const inputRef = useRef<HTMLInputElement>(null)
    const [preview, setPreview] = useState<string | null>(null)
    const [fileName, setFileName] = useState<string | null>(null)
    const [fileSize, setFileSize] = useState<string | null>(null)
    const [selectedFormat, setSelectedFormat] = useState("")
    const [formatType, setFormatType] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [formatedData, setFormatedData] = useState<Blob | null>(null)
    const [progress, setProgress] = useState(0)

    const handleClickImage = () => inputRef.current?.click()

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setFormatType(file.type.split("/")[1].toUpperCase())
        setFileName(file.name)
        setFileSize((file.size / 1024).toFixed(2) + " KB")
        setPreview(URL.createObjectURL(file))
        setFormatedData(null)
        setSelectedFormat("")
        setError(null)
        setProgress(0)
    }

    const handleRemove = () => {
        setPreview(null)
        setFileName(null)
        setFileSize(null)
        setFormatedData(null)
        setSelectedFormat("")
        setFormatType("")
        setError(null)
        setProgress(0)
        if (inputRef.current) inputRef.current.value = ""
    }

    const handleChangeFormat = (format: string) => {
        if (format === formatType) {
            toast("Image is already in the selected format.", {
                description: `The image is already in ${format} format.`,
                duration: 3000,
                icon: <TriangleAlert />,
                style: { background: "rgba(234, 179, 8, 0.1)", color: "#facc15", border: "1px solid rgba(234, 179, 8, 0.3)" },
            })
            return
        }
        setSelectedFormat(format)
        setFormatedData(null)
    }

    const handleConvert = async () => {
        if (!selectedFormat) {
            toast("Please select a format before converting.", {
                description: "You need to choose a format to convert your image.",
                duration: 3000,
                icon: <TriangleAlert />,
                style: { background: "rgba(234, 179, 8, 0.1)", color: "#facc15", border: "1px solid rgba(234, 179, 8, 0.3)" },
            })
            return
        }
        setLoading(true)
        setError(null)
        setProgress(0)

        try {
            const formData = new FormData()
            formData.append("file", inputRef.current!.files![0])
            formData.append("targetFormat", selectedFormat)

            const res = await axios.post<Blob>("/api/image-convert", formData, {
                responseType: "blob",
                onUploadProgress: (progressEvent) => {
                    const percent = Math.round(
                        (progressEvent.loaded * 100) / (progressEvent.total || 1)
                    )
                    setProgress(percent)
                },
            })

            if (res.status !== 200) {
                throw new Error("Conversion failed.")
            }

            setFormatedData(res.data)

            toast("Image converted successfully!", {
                description: "Your image has been converted. Click Download to save it.",
                duration: 3000,
                icon: <Shield />,
                style: { background: "rgba(34, 197, 94, 0.1)", color: "#22c55e", border: "1px solid rgba(34, 197, 94, 0.3)" },
            })

        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Something went wrong.")
        } finally {
            setLoading(false)
        }
    }

    const handleDownload = () => {
        if (!formatedData) return
        const url = URL.createObjectURL(formatedData)
        const a = document.createElement("a")
        const baseName = fileName?.replace(/\.[^.]+$/, "") ?? "converted"
        const ext = selectedFormat === "JPG" ? "jpg" : selectedFormat.toLowerCase()
        a.href = url
        a.download = `${baseName}.${ext}`
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div className="pb-24">
            {/* Badge */}
            <div className="flex gap-2 items-center w-max mx-auto mt-10 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm shadow-lg shadow-blue-500/10">
                <ImageIcon size={18} className="text-blue-400" />
                <span className="text-blue-300 font-medium text-sm">Image Tools</span>
            </div>

            {/* Heading */}
            <div className="flex items-center justify-center flex-col gap-4 mt-10 text-center px-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold max-w-4xl">
                    <span className="text-white">Image Format</span>
                    <br />
                    <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                        Converter
                    </span>
                </h1>
                <p className="text-gray-400 text-lg max-w-2xl">
                    Convert your images to any format instantly. Support for PNG, JPG, WEBP, AVIF, and more.
                </p>
            </div>

            {/* Main Card */}
            <div className="bg-card w-[90%] max-w-3xl mx-auto mt-12 rounded-2xl border border-white/10 overflow-hidden">
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/png, image/jpeg, image/webp, image/avif"
                    hidden
                    onChange={handleFileChange}
                />

                {!preview ? (
                    <div
                        className="p-10 border-2 border-dashed border-secondary-700 m-6 rounded-xl flex flex-col items-center gap-4 cursor-pointer group hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-300"
                        onClick={handleClickImage}
                    >
                        <Upload size={48} className="text-secondary-400 group-hover:text-blue-400 transition-colors duration-300 group-hover:scale-110 transform" />
                        <p className="text-secondary-400 text-sm md:text-lg text-center group-hover:text-secondary-300 transition-colors">
                            Drag and drop your image here<br />or click to select a file.
                        </p>
                        <p className="text-secondary-500 text-xs md:text-sm text-center">Supports: PNG, JPG, WEBP, AVIF</p>
                    </div>
                ) : (
                    <div className="p-6 flex flex-col gap-6">

                        {/* File info row */}
                        <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
                            <img src={preview} alt="preview" className="w-14 h-14 rounded-lg object-cover border border-white/10 shrink-0" />
                            <div className="flex-1 min-w-0">
                                <p className="text-white font-medium text-sm truncate">{fileName}</p>
                                <p className="text-secondary-400 font-medium text-sm truncate">{formatType}</p>
                                <p className="text-secondary-500 text-xs mt-0.5">{fileSize}</p>
                            </div>
                            <button onClick={handleRemove} className="text-secondary-400 hover:text-white transition-colors cursor-pointer shrink-0 p-1">
                                <X size={18} />
                            </button>
                        </div>

                        {/* Format selector — hide after conversion */}
                        {!formatedData && (
                            <div>
                                <p className="text-secondary-300 text-sm font-medium mb-3">Convert to:</p>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                    {formats.map((fmt) => (
                                        <button
                                            key={fmt.label}
                                            onClick={() => handleChangeFormat(fmt.label)}
                                            className={`py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${selectedFormat === fmt.label
                                                    ? `bg-gradient-to-r ${fmt.color} text-white shadow-lg`
                                                    : "bg-white/5 border border-white/10 text-secondary-300 hover:bg-white/10"
                                                }`}
                                        >
                                            {fmt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ── Progress bar — shows during loading ── */}
                        {loading && (
                            <div className="flex flex-col gap-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-secondary-300">Converting...</span>
                                    <span className="text-secondary-300 font-medium">{progress}%</span>
                                </div>
                                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                                    <div
                                        className="h-full bg-linear-to-r from-purple-500 to-pink-500 transition-all duration-300 ease-out rounded-full"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Error */}
                        {error && (
                            <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                                {error}
                            </div>
                        )}

                        {/* Action buttons */}
                        <div className="flex gap-3">
                            <button
                                onClick={formatedData ? handleDownload : handleConvert}
                                disabled={loading}
                                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-white font-semibold hover:scale-[1.02] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 ${formatedData
                                        ? "bg-linear-to-r from-green-500 to-emerald-500 hover:shadow-2xl hover:shadow-green-500/40"
                                        : "bg-linear-to-r from-purple-500 to-pink-500 hover:shadow-2xl hover:shadow-purple-500/40"
                                    }`}
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Converting...
                                    </>
                                ) : formatedData ? (
                                    <>
                                        <Download size={18} />
                                        Download Image
                                        <ArrowRight size={18} />
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={18} />
                                        Convert Image
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                            <button
                                onClick={handleRemove}
                                disabled={loading}
                                className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {formatedData ? "New Image" : "Cancel"}
                            </button>
                        </div>
                    </div>
                )}

                {/* Features row */}
                <div className="grid grid-cols-3 border-t border-white/10">
                    {features.map((f, i) => (
                        <div key={i} className={`flex flex-col items-center gap-3 py-6 px-4 text-center ${i < 2 ? "border-r border-white/10" : ""}`}>
                            <div className={`p-3 rounded-xl ${f.color}`}>
                                <f.icon size={20} />
                            </div>
                            <div>
                                <p className="text-white font-semibold text-sm">{f.label}</p>
                                <p className="text-secondary-400 text-xs mt-0.5">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Supported Formats */}
            <div className="bg-card w-[90%] max-w-3xl mx-auto mt-6 rounded-2xl border border-white/10 p-6">
                <h3 className="text-white font-bold text-lg mb-4">Supported Formats</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {supportedFormats.map((fmt) => (
                        <div key={fmt.label} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                            <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${fmt.color} flex items-center justify-center shrink-0`}>
                                <ImageIcon size={18} className="text-white" />
                            </div>
                            <div>
                                <p className="text-white font-semibold text-sm">{fmt.label}</p>
                                <p className="text-secondary-400 text-xs">{fmt.ext}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ImageConverter