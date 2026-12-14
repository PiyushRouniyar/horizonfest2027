"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, X } from "lucide-react";
import { isConfiguredExternalUrl } from "@/config/tournament";

interface PendingNotice {
  label: string;
  constantName: string;
}

interface ExternalActionContextValue {
  notifyPendingLink: (notice: PendingNotice) => void;
}

const ExternalActionContext = createContext<ExternalActionContextValue | null>(
  null
);

export function ExternalActionProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<PendingNotice | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const notifyPendingLink = useCallback((nextNotice: PendingNotice) => {
    setNotice(nextNotice);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 6500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <ExternalActionContext.Provider value={{ notifyPendingLink }}>
      {children}
      <AnimatePresence>
        {notice && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed right-4 bottom-4 left-4 z-50 rounded-2xl border border-frost/40 bg-storm/95 p-4 text-snow shadow-[0_18px_48px_rgba(0,0,0,0.65)] backdrop-blur-md sm:left-auto sm:right-5 sm:bottom-5 sm:w-full sm:max-w-sm"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber"
                aria-hidden="true"
              />
              <div className="flex-1 text-sm leading-relaxed">
                <p className="font-semibold text-snow">
                  {notice.label} link pending setup
                </p>
                <p className="mt-1 text-mist">
                  Supply the live URL in{" "}
                  <code className="rounded bg-arena px-1.5 py-0.5 font-mono text-xs text-ice">
                    src/config/tournament.ts
                  </code>{" "}
                  (
                  <code className="font-mono text-xs text-frost">
                    {notice.constantName}
                  </code>
                  ) to activate this button.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNotice(null)}
                aria-label="Dismiss notification"
                className="rounded-lg p-1 text-mist transition-colors hover:bg-arena hover:text-snow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ExternalActionContext.Provider>
  );
}

interface ExternalActionLinkProps {
  url: string;
  label: string;
  constantName: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export function ExternalActionLink({
  url,
  label,
  constantName,
  className,
  ariaLabel,
  children,
}: ExternalActionLinkProps) {
  const ctx = useContext(ExternalActionContext);
  const isReady = isConfiguredExternalUrl(url);

  if (isReady) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel ?? `${label} (registration link pending setup)`}
      data-pending-url={url}
      onClick={() => ctx?.notifyPendingLink({ label, constantName })}
      className={className}
    >
      {children}
    </button>
  );
}
