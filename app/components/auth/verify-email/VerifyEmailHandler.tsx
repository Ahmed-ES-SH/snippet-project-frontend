"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { useLocale } from "@/app/hooks/global/useLocale";
import AuthBrandHeader from "@/app/components/UI/AuthBrandHeader";
import VerifyEmailLoading from "./VerifyEmailLoading";
import VerifyEmailError from "./VerifyEmailError";
import VerifyEmailSuccess from "./VerifyEmailSuccess";

type VerificationState = "loading" | "success" | "error";

interface VerifyEmailHandlerProps {
  token: string;
  email: string;
}

export default function VerifyEmailHandler({
  token,
  email,
}: VerifyEmailHandlerProps) {
  const locale = useLocale();
  const t = getTranslations(locale, "VerifyEmail") as Record<string, string>;
  const [state, setState] = useState<VerificationState>("loading");

  useEffect(() => {
    const timer = setTimeout(() => {
      const isValid = token.length >= 8;
      setState(isValid ? "success" : "error");
    }, 2000);

    return () => clearTimeout(timer);
  }, [token]);

  return (
    <section className="flex-1 min-h-screen flex flex-col justify-center items-center p-margin-mobile md:p-margin-desktop bg-surface-lowest">
      <div className="w-full max-w-100">
        <AuthBrandHeader description={t.subheading} />
        <AnimatePresence mode="wait">
          {state === "loading" && (
            <VerifyEmailLoading
              key="loading"
              verifyingLabel={t.verifyingMessage}
              email={email}
            />
          )}
          {state === "success" && (
            <VerifyEmailSuccess
              key="success"
              title={t.verifiedTitle}
              message={t.verifiedMessage}
              signInLabel={t.signIn}
            />
          )}
          {state === "error" && (
            <VerifyEmailError
              key="error"
              title={t.errorTitle}
              message={t.errorMessage}
              returnLabel={t.returnToVault}
              signInLabel={t.signIn}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
