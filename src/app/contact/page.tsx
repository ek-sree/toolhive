import type { Metadata } from "next"
import ContactForm from "../components/ContactForm"

export const metadata: Metadata = {
  title: "Contact | ToolHive",
  description: "Get in touch with the ToolHive team.",
}

export default function ContactPage() {
  return (
    <div className="bg-hero min-h-screen">
      <ContactForm />
    </div>
  )
}