"use client";

import { motion } from "framer-motion";
import { FaSpinner } from "react-icons/fa";

interface VerifyEmailLoadingProps {
  verifyingLabel: string;
  email: string;
}

const pulseRing = {
  animate: {
    scale: [1, 1.08, 1],
    opacity: [0.3, 0.15, 0.3],
  },
};

export default function VerifyEmailLoading({
  verifyingLabel,
  email,
}: VerifyEmailLoadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="flex flex-col items-center text-center space-y-lg py-xl"
    >
      <div className="relative">
        <motion.div
          className="absolute inset-0 rounded-full bg-solar-orange/20"
          animate={pulseRing.animate}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative w-16 h-16 rounded-full bg-solar-orange/10 border border-solar-orange/30 flex items-center justify-center">
          <FaSpinner className="w-8 h-8 text-solar-orange animate-spin" />
        </div>
      </div>

      <div className="space-y-sm">
        <h2 className="font-headline-md text-headline-md text-on-surface">
          {">"} VERIFICATION_IN_PROGRESS
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-80">
          {verifyingLabel}
        </p>
      </div>

      <div className="bg-surface-lowest border border-outline-variant rounded-sm p-md w-full max-w-80">
        <p className="font-code-md text-code-md text-on-surface-variant">
          {">"} Authenticating token...
        </p>
        {email && (
          <p className="font-code-md text-code-md text-on-surface-variant">
            {">"} Account: {email}
          </p>
        )}
        <p className="font-code-md text-code-md text-solar-orange">
          {">"} STATUS: PROCESSING
        </p>
      </div>
    </motion.div>
  );
}
