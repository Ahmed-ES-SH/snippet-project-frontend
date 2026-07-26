"use client";

import { motion } from "framer-motion";
import { FaExclamationTriangle } from "react-icons/fa";
import LoginLink from "../../UI/LoginLink";

interface VerifyEmailErrorProps {
  title: string;
  message: string;
  returnLabel: string;
  signInLabel: string;
}

export default function VerifyEmailError({
  title,
  message,
  returnLabel,
  signInLabel,
}: VerifyEmailErrorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="flex flex-col items-center text-center space-y-lg py-xl"
    >
      <div className="w-16 h-16 rounded-full bg-error/10 border border-error/30 flex items-center justify-center">
        <FaExclamationTriangle className="w-8 h-8 text-error" />
      </div>

      <div className="space-y-sm">
        <h2 className="font-headline-md text-headline-md text-on-surface">
          {title}
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-80">
          {message}
        </p>
      </div>

      <LoginLink signInLabel={signInLabel} />
    </motion.div>
  );
}
