import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.836.82 2.791.82 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm3.38 8.163c-.144.405-.837.773-1.168.823-.312.047-.696.069-2.227-.565-1.579-.653-2.618-2.273-2.697-2.378-.079-.106-.641-.853-.641-1.628 0-.775.405-1.156.55-1.312.144-.156.315-.195.42-.195.105 0 .211.001.303.006.097.005.228-.037.357.272.132.318.451 1.101.491 1.182.04.081.066.176.013.281-.053.106-.079.172-.158.264-.079.092-.166.205-.237.276-.079.079-.161.165-.069.323.092.158.409.675.877 1.092.603.537 1.111.704 1.269.783.158.079.251.066.345-.04.095-.106.405-.472.513-.633.108-.161.217-.135.365-.08.148.055.938.442 1.099.522.161.08.269.119.309.186.04.067.04.389-.104.794zm-3.38-10.335c-5.514 0-10 4.486-10 10 0 1.761.458 3.419 1.258 4.862l-1.289 4.708 4.846-1.27c1.393.759 2.977 1.19 4.685 1.19 5.514 0 10-4.486 10-10s-4.486-10-10-10zm0 18.2c-1.523 0-2.955-.411-4.188-1.13l-.3-.177-2.879.755.768-2.805-.194-.31c-.8-1.275-1.222-2.76-1.222-4.303 0-4.521 3.679-8.2 8.2-8.2 4.521 0 8.2 3.679 8.2 8.2 0 4.521-3.679 8.2-8.2 8.2z" />
    </svg>
  );
}

export const WA_NUMBER = "916300173482";

export const PROGRAMS_LIST = [
  "Turn Passion Into Profit — Basic Level",
  "Turn Passion Into Profit — Intermediate Level",
  "Turn Passion Into Profit — Advance Level (Career)",
  "Online Art Classes for Ages 5+",
  "Neuro Gym — 21-Day Mind & Sleep Challenge",
  "Neuro Gym — 1:1 Intensive Coaching",
  "Neuro Gym — Student & Youth Mind Mastery",
  "Mind Empowerment & Meditation (1-on-1)",
  "Women Entrepreneurship & Mentorship",
  "Motivational Speaking & School Workshop",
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
