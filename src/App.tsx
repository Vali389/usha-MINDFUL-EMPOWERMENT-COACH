import React, { useState } from "react";
import { RouterProvider, useRouter } from "./context/RouterContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { InquiryModal } from "./components/InquiryModal";
import { WhatsAppIcon, WA_NUMBER } from "./components/EnrollmentForm";
import { HomePage } from "./pages/Home";
import { AboutPage } from "./pages/About";
import { ServicesPage } from "./pages/Services";
import { ServiceDetailPage } from "./pages/ServiceDetail";
import { ContactPage } from "./pages/Contact";

function AppContent() {
  const { currentPath } = useRouter();
  const [modalCourse, setModalCourse] = useState<string | null>(null);

  const renderPage = () => {
    const cleanPath = (currentPath.split(/[?#]/)[0] || "/").toLowerCase().replace(/\/+$/, "") || "/";
    if (cleanPath === "/about" || cleanPath.startsWith("/about/")) {
      return <AboutPage onOpenModal={(c) => setModalCourse(c || "General Enrollment")} />;
    }
    if (cleanPath.startsWith("/services/")) {
      const slug = cleanPath.slice("/services/".length);
      if (slug) {
        return (
          <ServiceDetailPage
            slug={slug}
            onOpenModal={(c) => setModalCourse(c || "General Enrollment")}
          />
        );
      }
      return <ServicesPage onOpenModal={(c) => setModalCourse(c || "General Enrollment")} />;
    }
    if (cleanPath === "/services") {
      return <ServicesPage onOpenModal={(c) => setModalCourse(c || "General Enrollment")} />;
    }
    if (cleanPath === "/contact" || cleanPath.startsWith("/contact/")) {
      return <ContactPage />;
    }
    return <HomePage onOpenModal={(c) => setModalCourse(c || "General Enrollment")} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar onOpenModal={(c) => setModalCourse(c || "General Enrollment")} />

      {/* Main Page Content */}
      <main className="flex-1">{renderPage()}</main>

      {/* Modern Global Footer */}
      <Footer onOpenModal={(c) => setModalCourse(c || "General Enrollment")} />

      {/* Floating WhatsApp Action Button */}
      <a
        href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hello Usha, I would like to know more about your programs.")}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Direct WhatsApp Chat"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_25px_rgba(37,211,102,0.5)] transition duration-300 hover:scale-110 hover:brightness-110"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      {/* Global Enrollment Modal */}
      {modalCourse && (
        <InquiryModal
          course={modalCourse}
          onClose={() => setModalCourse(null)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
