"use client";

import { FaRocket } from "react-icons/fa";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { useLocale } from "@/app/hooks/global/useLocale";
import PrimaryButton from "@/app/components/UI/PrimaryButton";
import AuthBrandHeader from "@/app/components/UI/AuthBrandHeader";
import {
  SignupUsernameField,
  SignupEmailField,
  SignupPasswordField,
  SignupConfirmPasswordField,
  SignupTerms,
  SignupFooter,
} from "./";
import { ApiError } from "@/app/helpers/global/globalRequest";
import { useState } from "react";
import { Axios } from "@/app/lib/Client";
import { AUTH_API } from "@/app/constants/auth.api";
import { useRouter } from "next/navigation";

const signupSchema = z
  .object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.email(),
    password: z.string().min(8),
    confirmPassword: z.string().min(1),
    terms: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
  });

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupForm() {
  const locale = useLocale();
  const router = useRouter();
  const t = getTranslations(locale, "Signup") as Record<string, string>;

  const [serverError, setServerError] = useState("");

  const {
    control,
    handleSubmit,
    register,

    formState: { isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      const response = await Axios.post(AUTH_API.REGISTER, data);
      if (response.status == 201) {
        router.push(`/check-inbox?counter=true&email=${data.email}`);
      }
    } catch (error) {
      if (error instanceof ApiError) {
        setServerError(error.message);
      } else {
        setServerError("An unexpected error occurred. Please try again.");
      }
    }
  };

  return (
    <section className="w-full max-w-2xl mt-16 px-md py-lg md:p-gutter">
      <div className="bg-surface-container-low border border-outline-warm rounded-sm p-lg md:p-xl">
        <AuthBrandHeader description={t.establishSecureArchive} />

        <form className="space-y-lg" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex items-center gap-3 w-full">
            <Controller
              name="firstName"
              control={control}
              render={({ field, fieldState }) => (
                <SignupUsernameField
                  error={fieldState.error}
                  value={field.value}
                  onChange={field.onChange}
                  label={t.systemUsername}
                  placeholder={t.usernamePlaceholder}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />

            <Controller
              name="lastName"
              control={control}
              render={({ field, fieldState }) => (
                <SignupUsernameField
                  error={fieldState.error}
                  value={field.value}
                  onChange={field.onChange}
                  label={t.systemUsername}
                  placeholder={t.usernamePlaceholder}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />
          </div>

          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <SignupEmailField
                error={fieldState.error}
                value={field.value}
                onChange={field.onChange}
                label={t.engineerEmail}
                placeholder={t.emailPlaceholder}
                errorMessage={fieldState.error?.message}
              />
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <SignupPasswordField
                  error={fieldState.error}
                  value={field.value}
                  onChange={field.onChange}
                  label={t.accessKey}
                  placeholder={t.passwordPlaceholder}
                  errorMessage={fieldState.error?.message}
                  strengthLabel={t.keyEntropyLevel}
                />
              )}
            />

            <Controller
              name="confirmPassword"
              control={control}
              render={({ field, fieldState }) => (
                <SignupConfirmPasswordField
                  error={fieldState.error}
                  value={field.value}
                  onChange={field.onChange}
                  label={t.confirmPassword}
                  placeholder={t.passwordPlaceholder}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />
          </div>

          <SignupTerms
            label={t.confirmOwnership}
            termsLinkLabel={t.securityProtocol}
            register={register("terms")}
          />

          <PrimaryButton
            label={isSubmitting ? t.signingUp : t.initializeVault}
            icon={isSubmitting ? undefined : FaRocket}
            iconPosition="right"
            loading={isSubmitting}
          />
        </form>

        <SignupFooter
          loginLabel={t.decryptExisting}
          statusLabel={t.systemStatus}
        />
      </div>
    </section>
  );
}
