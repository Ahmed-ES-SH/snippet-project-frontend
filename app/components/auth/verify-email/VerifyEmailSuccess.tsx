"use client";

import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import LoginLink from "../../UI/LoginLink";

interface VerifyEmailSuccessProps {
  title: string;
  message: string;
  signInLabel: string;
}

export default function VerifyEmailSuccess({
  title,
  message,
  signInLabel,
}: VerifyEmailSuccessProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="flex flex-col items-center text-center space-y-lg py-xl"
    >
      <div className="w-16 h-16 rounded-full bg-success/10 border border-success/30 flex items-center justify-center">
        <FaCheckCircle className="w-8 h-8 text-success" />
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
