"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { useLocale } from "@/app/hooks/global/useLocale";
import AuthBrandHeader from "@/app/components/UI/AuthBrandHeader";
import VerifyEmailLoading from "./VerifyEmailLoading";
import VerifyEmailError from "./VerifyEmailError";
import VerifyEmailSuccess from "./VerifyEmailSuccess";
import { Axios } from "@/app/lib/Client";
import { AUTH_API } from "@/app/constants/auth.api";

type VerificationState =
  | "loading"
  | "verified"
  | "already-verified"
  | "expired"
  | "invalid"
  | "not-found"
  | "error";

type ResendState = "idle" | "sending" | "sent" | "error";

interface VerifyEmailHandlerProps {
  token: string;
  email: string | undefined;
}

const LOADING_TIMEOUT_MS = 15000;

export default function VerifyEmailHandler({
  token,
  email: emailProp,
}: VerifyEmailHandlerProps) {
  const locale = useLocale();
  const t = getTranslations(locale, "VerifyEmail") as Record<string, string>;
  const [state, setState] = useState<VerificationState>(
    () => (!token ? "invalid" : "loading"),
  );
  const [resendState, setResendState] = useState<ResendState>("idle");
  const [countdown, setCountdown] = useState(0);
  const idleResendTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!token) return;

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      if (!controller.signal.aborted) {
        controller.abort();
        setState("error");
      }
    }, LOADING_TIMEOUT_MS);

    const verifyEmail = async () => {
      try {
        const response = await Axios.post(
          AUTH_API.VERIFY_EMAIL,
          { token },
          { signal: controller.signal },
        );

        if (response.data?.code === "EMAIL_ALREADY_VERIFIED") {
          setState("already-verified");
        } else {
          setState("verified");
        }
      } catch (error: unknown) {
        if (controller.signal.aborted) return;

        const errData =
          error && typeof error === "object" && "response" in error
            ? (error as { response?: { data?: { code?: string } } }).response
                ?.data
            : null;
        const code = errData?.code;

        switch (code) {
          case "EXPIRED_VERIFICATION_TOKEN":
            setState("expired");
            break;
          case "INVALID_VERIFICATION_TOKEN":
            setState("invalid");
            break;
          case "USER_NOT_FOUND":
            setState("not-found");
            break;
          default:
            setState("error");
        }
      } finally {
        clearTimeout(timeoutId);
      }
    };

    verifyEmail();

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [token]);

  useEffect(() => {
    if (countdown <= 0) return;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [countdown]);

  useEffect(() => {
    return () => {
      if (idleResendTimerRef.current) {
        clearTimeout(idleResendTimerRef.current);
      }
    };
  }, []);

  const handleResend = useCallback(async () => {
    setResendState("sending");
    try {
      await Axios.post(AUTH_API.RESEND_VERIFY_EMAIL, { email: emailProp });
      setResendState("sent");
      setCountdown(60);
      idleResendTimerRef.current = setTimeout(() => setResendState("idle"), 4000);
    } catch {
      setResendState("error");
    }
  }, [emailProp]);

  const resendIsCountingDown = countdown > 0;
  const resendIsSending = resendState === "sending";
  const resendIsSent = resendState === "sent";
  const resendIsDisabled = resendIsSending || resendIsCountingDown;

  const resendLabel = resendIsCountingDown
    ? `${t.resendLabel} (${countdown}s)`
    : resendIsSending
      ? t.resendingLabel
      : resendIsSent
        ? t.resentLabel
        : t.resendLabel;

  return (
    <section className="flex-1 min-h-screen flex flex-col justify-center items-center p-margin-mobile md:p-margin-desktop bg-surface-lowest">
      <div className="w-full max-w-100">
        <AuthBrandHeader description={t.subheading} />
        <AnimatePresence mode="wait">
          {state === "loading" && (
            <VerifyEmailLoading
              key="loading"
              verifyingLabel={t.verifyingMessage}
              email={emailProp ?? ""}
            />
          )}

          {(state === "verified" || state === "already-verified") && (
            <VerifyEmailSuccess
              key={state}
              title={
                state === "already-verified"
                  ? t.alreadyVerifiedTitle
                  : t.verifiedTitle
              }
              message={
                state === "already-verified"
                  ? t.alreadyVerifiedMessage
                  : t.verifiedMessage
              }
              signInLabel={t.signIn}
            />
          )}

          {(state === "expired" || state === "invalid") && (
            <VerifyEmailError
              key={state}
              errorType={state}
              title={
                state === "expired" ? t.expiredTitle : t.invalidTitle
              }
              message={
                state === "expired" ? t.expiredMessage : t.invalidMessage
              }
              signInLabel={t.signIn}
              onResend={handleResend}
              resendLabel={resendLabel}
              resendDisabled={resendIsDisabled}
              resendSending={resendIsSending}
              resendSent={resendIsSent}
              resendError={resendState === "error"}
              resendErrorLabel={t.resendErrorLabel}
            />
          )}

          {state === "not-found" && (
            <VerifyEmailError
              key="not-found"
              errorType="not-found"
              title={t.notFoundTitle}
              message={t.notFoundMessage}
              signInLabel={t.signIn}
              registerLabel={t.registerLabel}
            />
          )}

          {state === "error" && (
            <VerifyEmailError
              key="error"
              errorType="generic"
              title={t.errorTitle}
              message={t.errorMessage}
              signInLabel={t.signIn}
              onResend={handleResend}
              resendLabel={resendLabel}
              resendDisabled={resendIsDisabled}
              resendSending={resendIsSending}
              resendSent={resendIsSent}
              resendError={resendState === "error"}
              resendErrorLabel={t.resendErrorLabel}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
