"use client";

import { motion } from "framer-motion";
import {
  FaExclamationTriangle,
  FaClock,
  FaBan,
  FaUserSlash,
  FaPaperPlane,
  FaCheck,
  FaSpinner,
  FaArrowRight,
} from "react-icons/fa";
import Link from "next/link";
import LoginLink from "../../UI/LoginLink";

interface VerifyEmailErrorProps {
  errorType: "expired" | "invalid" | "not-found" | "generic";
  title: string;
  message: string;
  signInLabel: string;
  onResend?: () => void;
  resendLabel?: string;
  resendDisabled?: boolean;
  resendSending?: boolean;
  resendSent?: boolean;
  resendError?: boolean;
  resendErrorLabel?: string;
  registerLabel?: string;
}

function ErrorIcon({ type }: { type: VerifyEmailErrorProps["errorType"] }) {
  switch (type) {
    case "expired":
      return <FaClock className="w-8 h-8 text-solar-orange" />;
    case "invalid":
      return <FaBan className="w-8 h-8 text-solar-orange" />;
    case "not-found":
      return <FaUserSlash className="w-8 h-8 text-solar-orange" />;
    default:
      return <FaExclamationTriangle className="w-8 h-8 text-error" />;
  }
}

function borderColor(type: VerifyEmailErrorProps["errorType"]) {
  return type === "generic"
    ? "bg-error/10 border-error/30"
    : "bg-solar-orange/10 border-solar-orange/30";
}

export default function VerifyEmailError({
  errorType,
  title,
  message,
  signInLabel,
  onResend,
  resendLabel,
  resendDisabled,
  resendSending,
  resendSent,
  resendError,
  resendErrorLabel,
  registerLabel,
}: VerifyEmailErrorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="flex flex-col items-center text-center space-y-lg py-xl"
    >
      <div
        className={`w-16 h-16 rounded-full border flex items-center justify-center ${borderColor(errorType)}`}
      >
        <ErrorIcon type={errorType} />
      </div>

      <div className="space-y-sm">
        <h2 className="font-headline-md text-headline-md text-on-surface">
          {title}
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-80">
          {message}
        </p>
      </div>

      {resendError && (
        <div
          className="flex items-center gap-2 px-4 py-2.5 rounded-sm bg-error/10 border border-error/30 text-error font-body-sm text-body-sm max-w-80"
          role="alert"
        >
          <FaExclamationTriangle className="w-4 h-4 shrink-0" />
          <span>{resendErrorLabel}</span>
        </div>
      )}

      {onResend && (
        <button
          type="button"
          onClick={onResend}
          disabled={resendDisabled}
          className="w-full max-w-80 font-label-md text-label-md py-3.5 rounded-sm flex items-center justify-center gap-md uppercase transition-all duration-300 group disabled:opacity-60 disabled:pointer-events-none bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-higher hover:border-outline-warm active:scale-[0.98]"
        >
          {resendSending ? (
            <>
              <FaSpinner className="w-4 h-4 animate-spin" />
              <span>{resendLabel}</span>
            </>
          ) : resendSent ? (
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
      )}

      {errorType === "not-found" && registerLabel && (
        <Link
          href="/signup"
          className="w-full max-w-80 font-label-md text-label-md py-3.5 rounded-sm flex items-center justify-center gap-md uppercase transition-all duration-300 group bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-higher hover:border-outline-warm active:scale-[0.98]"
        >
          <FaArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          <span>{registerLabel}</span>
        </Link>
      )}

      <LoginLink signInLabel={signInLabel} />
    </motion.div>
  );
}
