import { createContext, useContext, useState } from "react";

// 1. A "box" that can hold shared information for the whole site.
const EnquiryContext = createContext(null);

// 2. The provider wraps the whole site and holds the shared state.
export function EnquiryProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState({});

  // Opens the enquiry form. Optional details fill the form in advance,
  // for example the event type picked on a package card.
  function openEnquiry(details = {}) {
    setPrefill(details);
    setIsOpen(true);
  }

  function closeEnquiry() {
    setIsOpen(false);
  }

  const value = { isOpen, prefill, openEnquiry, closeEnquiry };

  return (
    <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
  );
}

// 3. A small helper so any component can read the shared state.
// eslint-disable-next-line react-refresh/only-export-components
export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used inside EnquiryProvider");
  }
  return context;
}
