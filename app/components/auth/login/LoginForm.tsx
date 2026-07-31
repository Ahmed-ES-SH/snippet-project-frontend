"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import AuthFooter from "@/app/components/UI/AuthFooter";
import AuthBrandHeader from "@/app/components/UI/AuthBrandHeader";
import {
  LoginEmailField,
  LoginPasswordField,
  LoginActions,
  LoginSocialButtons,
} from "./";
import { useTranslation } from "@/app/hooks/global/useTranslation";
import { AUTH_API } from "@/app/constants/auth.api";
import { Axios } from "@/app/lib/Client";
import { useRouter } from "next/navigation";
import { AuthSlice } from "@/app/store/AuthSlice";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
  persist: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const router = useRouter();
  const { setUser } = AuthSlice();
  const t = useTranslation("Login");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    register,
    formState: { isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", persist: false },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await Axios.post(AUTH_API.LOGIN, data);
      if (response.status == 201) {
        const user = response.data.user;
        router.push("/");
        setUser(user ?? null);
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      if (error?.status == 409) {
        setServerError("The Email is Not Verifing , check your inbox");
        setTimeout(() => {
          router.push(`/check-inbox?email=${data.email}`);
        }, 800);
      }

      if (error?.status == 403) {
        setServerError("Your Account is Banned , conatch with the support");
      }

      if (error?.status == 401) {
        setServerError("INVALID CREDENTIALS");
      }
    }
  };

  return (
    <section className="flex-1  flex flex-col justify-center items-center p-margin-mobile md:p-margin-desktop bg-surface-lowest">
      <div className="w-full max-w-100 space-y-lg">
        <AuthBrandHeader description={t.accessVaultDescription} />

        <form className="space-y-lg" onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <LoginEmailField
                error={fieldState.error}
                value={field.value}
                onChange={field.onChange}
                label={t.identityEmail}
                placeholder={t.emailPlaceholder}
                errorMessage={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <LoginPasswordField
                error={fieldState.error}
                value={field.value}
                onChange={field.onChange}
                label={t.accessKey}
                placeholder={t.passwordPlaceholder}
                errorMessage={fieldState.error?.message}
                forgotPasswordLabel={t.keyRecovery}
              />
            )}
          />

          <LoginActions
            isSubmitting={isSubmitting}
            persistLabel={t.persistSession}
            signInLabel={t.signIn}
            signingInLabel={t.signingIn}
            persistRegister={register("persist")}
          />
        </form>

        <AnimatePresence>
          {serverError && (
            <motion.div
              key="server-error"
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="flex items-center gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
              role="alert"
            >
              <svg
                className="h-5 w-5 shrink-0 text-red-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-medium">{serverError}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <LoginSocialButtons
          dividerLabel={t.secondaryMethods}
          githubLabel={t.signInWithGithub}
          googleLabel={t.signInWithGoogle}
        />

        <AuthFooter links={[{ label: t.createAccount, href: "/signup" }]} />
      </div>
    </section>
  );
}
