import React from "react";
import { X, Sparkles } from "lucide-react";
import { EnrollmentForm } from "./EnrollmentForm";

interface ModalProps {
  course: string;
  onClose: () => void;
}

export function InquiryModal({ course, onClose }: ModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-md animate-fadeup"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="Course enrollment"
        className="relative w-full max-w-lg rounded-3xl border border-primary/40 bg-card p-6 sm:p-8 shadow-gold max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border/80 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Direct WhatsApp Enrollment
            </span>
            <h3 className="mt-1 text-xl sm:text-2xl font-bold">
              Enroll in: <span className="text-gold">{course}</span>
            </h3>
          </div>
          <button
            aria-label="Close"
            onClick={onClose}
            className="rounded-full border border-border p-2 text-muted-foreground hover:border-primary hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5">
          <EnrollmentForm
            initialProgram={course}
            onSuccess={() => {
              setTimeout(onClose, 1200);
            }}
          />
        </div>
      </div>
    </div>
  );
}
