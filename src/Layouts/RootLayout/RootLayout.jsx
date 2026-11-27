import { useState } from "react";
import { Outlet, useMatches } from "react-router";
import NavBar from "../../Components/Shared/NavBar/NavBar.jsx";
import Footer from "../../Components/Shared/Footer/Footer.jsx";
import PageMetadata from "../../Components/Shared/PageMetadata.jsx";
import ScrollToTop from "../../Components/Shared/ScrollToTop.jsx";
// import ConsultationModal from "../../Components/Shared/Consultation/ConsultationModal.jsx";
import FloatingConsultationPopup from "../../Components/Shared/Consultation/FloatingConsultationPopup.jsx";

export default function RootLayout() {
  const matches = useMatches();
  const pageTitle = [...matches].reverse().find((match) => match.handle?.title)?.handle.title
    ?? "Home - Quoriongroup";
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isPopupDismissed, setIsPopupDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem("quorion-consultation-popup-dismissed") === "true";
    } catch {
      return false;
    }
  });

  const dismissPopup = () => {
    setIsPopupDismissed(true);
    try {
      window.sessionStorage.setItem("quorion-consultation-popup-dismissed", "true");
    } catch {
      // Keep the dismissal for this render if session storage is unavailable.
    }
  };
  // const closeConsultation = useCallback(() => setIsConsultationOpen(false), []);

  return (
    <>
      <PageMetadata title={pageTitle} />
      <ScrollToTop />
      <NavBar onOpenConsultation={() => setIsConsultationOpen(true)} />
      <Outlet />
      <Footer />
      {!isPopupDismissed && (
        <FloatingConsultationPopup
          hidden={isConsultationOpen}
          onDismiss={dismissPopup}
          onOpen={() => setIsConsultationOpen(true)}
        />
      )}
      {/* <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={closeConsultation}
      /> */}
    </>
  );
}
