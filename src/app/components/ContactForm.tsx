"use client"

import { useState } from "react"
import { Send, Loader2, CheckCircle2, IndianRupee, CircleFadingPlus, MessageCircle } from "lucide-react"
import { toast } from "sonner"
import { socialLinks } from "@/src/constant/ContactForm.constant"


export default function ContactForm() {
  const [email,   setEmail]   = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [sent,    setSent]    = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !message.trim() || message.trim().length < 10) {
      toast.error("Please fill in all fields and ensure the message is at least 10 characters long.")
      return
    }
    
    setLoading(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to send.")
      }

      setSent(true)
      setEmail("")
      setMessage("")
      toast.success("Message sent!", {
        description: "We'll get back to you soon.",
      })
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-20">

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm mb-6">
          <Send size={14} className="text-purple-300" />
          <span className="text-sm text-purple-300 font-medium">Get in Touch</span>
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold mb-4">
          <span className="text-white">Let's </span>
          <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Connect
          </span>
        </h1>
        <p className="text-secondary-400 text-lg max-w-xl mx-auto">
          Have a question or just want to say hello? Drop a message and I'll get back to you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

        {/* ── Left: Social Links ── */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <p className="text-secondary-300 text-sm font-medium uppercase tracking-widest mb-2">
            Find me on
          </p>

          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                group flex items-center gap-4 p-4 rounded-2xl border ${s.border} ${s.bg} ${s.hoverBg}
                backdrop-blur-sm transition-all duration-300
                hover:scale-[1.03] hover:shadow-xl ${s.shadow}
              `}
            >
              {/* Icon with gradient bg + spin on hover */}
              <div className={`
                relative w-12 h-12 rounded-xl bg-linear-to-br ${s.color}
                flex items-center justify-center shadow-lg
                group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300
              `}>
                <s.icon size={22} className="text-white" />
              </div>

              <div className="flex flex-col">
                <span className={`text-sm font-semibold ${s.text}`}>{s.label}</span>
                <span className="text-secondary-400 text-xs mt-0.5">{s.value}</span>
              </div>

              {/* Arrow that slides in on hover */}
              <div className="ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 transition-all duration-300">
                <Send size={14} className={s.text} />
              </div>
            </a>
          ))}

          {/* Decorative card */}
          <div className="mt-4 p-5 rounded-2xl border border-white/5 bg-white/3 backdrop-blur-sm">
            <p className="text-secondary-500 text-xs leading-relaxed">
              Typically replies within <span className="text-purple-400 font-medium">24 hours</span>. 
              For urgent queries, WhatsApp is the fastest way to reach me.
            </p>
          </div>
        </div>

        {/* ── Right: Form ── */}
        <div className="lg:col-span-3">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">

            {sent ? (
              /* Success state */
              <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">Message Sent!</h3>
                <p className="text-secondary-400 text-sm max-w-xs">
                  Thanks for reaching out. I'll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 px-6 py-2 rounded-xl bg-white/5 border border-white/10 text-secondary-300 hover:bg-white/10 transition-all text-sm"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-secondary-300 text-sm font-medium">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="
                      w-full px-4 py-3 rounded-xl
                      bg-white/5 border border-white/10
                      text-white placeholder:text-secondary-600
                      outline-none focus:border-purple-500/60 focus:bg-white/8
                      transition-all duration-200 text-sm
                    "
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="text-secondary-300 text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    required
                    rows={6}
                    placeholder="Write your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="
                      w-full px-4 py-3 rounded-xl resize-none
                      bg-white/5 border border-white/10
                      text-white placeholder:text-secondary-600
                      outline-none focus:border-purple-500/60 focus:bg-white/8
                      transition-all duration-200 text-sm
                    "
                  />
                  <p className="text-secondary-600 text-xs text-right">
                    {message.length} characters
                  </p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading || !email || !message}
                  className="
                    w-full flex items-center justify-center gap-2 py-4 rounded-xl
                    bg-linear-to-r from-purple-500 to-pink-500
                    text-white font-semibold
                    hover:shadow-2xl hover:shadow-purple-500/40 hover:scale-[1.02]
                    transition-all duration-300
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                  "
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>

              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}