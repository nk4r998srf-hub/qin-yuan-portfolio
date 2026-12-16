import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const ToastContext = createContext(null);

/**
 * A tiny, dependency-free toast used for placeholder links.
 * Real links navigate normally; empty links explain how to add one.
 */
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timeoutRef = useRef(null);

  const notify = useCallback((message) => {
    window.clearTimeout(timeoutRef.current);
    setToast({ id: Date.now(), message });
    timeoutRef.current = window.setTimeout(() => setToast(null), 4400);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className={`site-toast${toast ? " is-visible" : ""}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {toast ? (
          <>
            <span className="site-toast-mark" aria-hidden="true" />
            <span>{toast.message}</span>
          </>
        ) : null}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside a ToastProvider");
  }
  return context;
}
