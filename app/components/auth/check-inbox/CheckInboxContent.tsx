"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import {
  FaEnvelopeOpenText,
  FaPaperPlane,
  FaCheck,
  FaArrowLeft,
  FaExclamationTriangle,
} from "react-icons/fa";
import Link from "next/link";
import { useTranslation } from "@/app/hooks/global/useTranslation";
import { Axios } from "@/app/lib/Client";
import { AUTH_API } from "@/app/constants/auth.api";
import { useSearchParams, useRouter } from "next/navigation";

type ResendState = "idle" | "sending" | "sent" | "error";

export default function CheckInboxContent() {
  const searchPrams = useSearchParams();
  const router = useRouter();
  const email = searchPrams.get("email");
  const hasCounter = searchPrams.get("counter") === "true";
  const t = useTranslation("CheckInbox");
  const [resendState, setResendState] = useState<ResendState>("idle");
  const [countdown, setCountdown] = useState(hasCounter ? 30 : 0);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!hasCounter || countdown <= 0) return;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          const params = new URLSearchParams(window.location.search);
          params.delete("counter");
          const newUrl =
            window.location.pathname +
            (params.toString() ? `?${params.toString()}` : "");
          router.replace(newUrl, { scroll: false });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [hasCounter, countdown, router]);

  useEffect(() => {
    return () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
    };
  }, []);

  const handleResend = useCallback(async () => {
    setResendState("sending");
    try {
      await Axios.post(AUTH_API.VERIFY_EMAIL);
      setResendState("sent");
      idleTimerRef.current = setTimeout(() => setResendState("idle"), 4000);
    } catch {
      setResendState("error");
    }
  }, []);

  const isCountingDown = countdown > 0;
  const isSending = resendState === "sending";
  const isSent = resendState === "sent";
  const isDisabled = isSending || isCountingDown;

  const resendLabel = isCountingDown
    ? `${t.resendLabel} (${countdown}s)`
    : isSending
      ? t.resendingLabel
      : isSent
        ? t.resentLabel
        : t.resendLabel;

  const btnBase =
    "w-full font-label-md text-label-md py-3.5 rounded-sm flex items-center justify-center gap-md uppercase transition-all duration-300 group disabled:opacity-60 disabled:pointer-events-none";
  const btnSent = "bg-success/15 text-success border border-success/30";
  const btnIdle =
    "bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-higher hover:border-outline-warm active:scale-[0.98]";

  async function resendEmail() {
    try {
      if (!email) return;
      const response = await Axios.post(AUTH_API.RESEND_VERIFY_EMAIL, email);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <section className="flex-1 min-h-screen flex flex-col justify-center items-center p-margin-mobile md:p-margin-desktop bg-surface-lowest">
      <div className="w-full max-w-100 space-y-lg">
        {/* Brand Icon */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-md">
            <div className="w-20 h-20 rounded-full bg-solar-orange/10 border border-solar-orange/25 flex items-center justify-center">
              <FaEnvelopeOpenText className="w-9 h-9 text-solar-orange" />
            </div>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center space-y-sm">
          <h1 className="font-headline-md text-headline-md text-on-surface tracking-tight">
            {t.heading}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {t.message}
          </p>
        </div>

        {/* Terminal Log Lines */}
        <div className="bg-surface-low max-w-3xl border border-outline-variant rounded-sm p-md space-y-sm">
          <p className="font-code-md lg:whitespace-nowrap text-code-md text-on-surface-variant">
            {t.logLine1}
          </p>
          <p className="font-code-md text-code-md text-on-surface-variant">
            {t.logLine2}
          </p>
          <p className="font-code-md text-code-md text-solar-orange">
            {t.logLine3}
          </p>
        </div>

        {/* Resend & Return */}
        <div className="space-y-md">
          {resendState === "error" && (
            <div
              className="flex items-center gap-2 px-4 py-2.5 rounded-sm bg-error/10 border border-error/30 text-error font-body-sm text-body-sm"
              role="alert"
            >
              <FaExclamationTriangle className="w-4 h-4 shrink-0" />
              <span>{t.resendErrorLabel}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleResend}
            disabled={isDisabled}
            className={`${btnBase} ${isSent ? btnSent : btnIdle}`}
          >
            {isCountingDown ? (
              <span>{resendLabel}</span>
            ) : isSending ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-on-surface-variant"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                <span>{resendLabel}</span>
              </>
            ) : isSent ? (
              <>
                <FaCheck className="w-4 h-4" />
                <span>{resendLabel}</span>
              </>
            ) : (
              <>
                <FaPaperPlane className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                <span>{resendLabel}</span>
              </>
            )}
          </button>

          {/* Return to Login Link */}
          <div className="flex justify-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 font-label-md text-label-md text-on-surface-variant/60 hover:text-solar-orange transition-colors uppercase group"
            >
              <FaArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180" />
              <span>{t.returnToLogin}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
