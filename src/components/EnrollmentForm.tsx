import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export const WA_NUMBER = "916300173482";

export const PROGRAMS_LIST = [
  "1. Mind Empowerment, Meditation & Personal Wellbeing",
  "2. Women Empowerment & Emotional Wellbeing",
  "3. Child & Teen Development",
  "4. Motivational Speaking & School Training",
  "5. Art Education & Women Skill Development",
  "6. Women Entrepreneurship & Financial Independence (Business Expo)",
  "7. Workshops, Seminars & Community Programs",
  "Turn Passion Into Profit — Basic Level",
  "Turn Passion Into Profit — Intermediate Level",
  "Turn Passion Into Profit — Advance Level (Career)",
  "Online Art Classes for Ages 5+",
  "Neuro Gym — 21-Day Mind & Sleep Challenge",
  "Neuro Gym — 1:1 Intensive Coaching",
  "Neuro Gym — Student & Youth Mind Mastery",
  "General Inquiry / Free Discovery Call",
];

interface FormProps {
  initialProgram?: string;
  onSuccess?: () => void;
  className?: string;
}

export function EnrollmentForm({ initialProgram, onSuccess, className = "" }: FormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState(initialProgram || PROGRAMS_LIST[0]);
  const [batch, setBatch] = useState("Flexible");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your WhatsApp / phone number.");
      return;
    }
    setError("");

    // Format WhatsApp message
    const waText = [
      `🌟 *New Enrollment Inquiry — Usha Patta* 🌟`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `👤 *Name:* ${name.trim()}`,
      `📱 *Phone / WhatsApp:* ${phone.trim()}`,
      email.trim() ? `📧 *Email:* ${email.trim()}` : null,
      `🎯 *Selected Program:* ${program}`,
      `⏰ *Preferred Timing:* ${batch}`,
      message.trim() ? `💬 *Note / Goals:* ${message.trim()}` : null,
      `━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `Sent from official website. Ready to begin!`,
    ]
      .filter(Boolean)
      .join("\n");

    const targetUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`;

    setSubmitted(true);
    if (onSuccess) onSuccess();

    // Navigate to WhatsApp
    setTimeout(() => {
      window.open(targetUrl, "_blank");
    }, 400);
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-3.5 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {submitted && (
        <div className="flex items-center gap-2 rounded-xl border border-green-500/40 bg-green-500/10 p-3.5 text-sm text-green-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Opening WhatsApp with your pre-filled inquiry...</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Your Full Name <span className="text-primary">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Priya Sharma"
            className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-sm text-foreground outline-hidden transition focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            WhatsApp / Phone Number <span className="text-primary">*</span>
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. +91 9876543210"
            className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-sm text-foreground outline-hidden transition focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Email Address (Optional)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-sm text-foreground outline-hidden transition focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Preferred Batch / Timing
          </label>
          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-sm text-foreground outline-hidden transition focus:border-primary focus:ring-1 focus:ring-primary"
          >
            <option value="Flexible">Flexible / Anytime</option>
            <option value="Morning Batch (IST)">Morning Batch (IST)</option>
            <option value="Evening Batch (IST)">Evening Batch (IST)</option>
            <option value="Weekend Sessions">Weekend Sessions</option>
            <option value="USA / Canada Timezone">USA / Canada Timezone</option>
            <option value="Singapore / UAE Timezone">Singapore / UAE Timezone</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Select Program / Course <span className="text-primary">*</span>
        </label>
        <select
          value={program}
          onChange={(e) => setProgram(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-sm text-foreground outline-hidden transition focus:border-primary focus:ring-1 focus:ring-primary"
        >
          {PROGRAMS_LIST.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Any Specific Goals or Questions? (Optional)
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g. Interested in learning acrylics from scratch, or wanting to join the 21-day sleep reset..."
          className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-sm text-foreground outline-hidden transition focus:border-primary focus:ring-1 focus:ring-primary"
        />
      </div>

      <button
        type="submit"
        className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-[0_4px_25px_rgba(37,211,102,0.4)] transition duration-300 hover:scale-[1.02] hover:brightness-110"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span>Continue on WhatsApp</span>
        <ArrowRight className="h-4 w-4" />
      </button>

      <p className="text-center text-[11px] text-muted-foreground">
        🔒 Your details are secure. Submitting connects directly with Usha Patta on WhatsApp.
      </p>
    </form>
  );
}
