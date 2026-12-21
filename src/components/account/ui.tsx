"use client";

import { useTranslations } from "next-intl";
import { useId, type ComponentProps, type ReactNode } from "react";

import { RequiresConnection } from "@/components/offline/connection-status";
import type { AccountError } from "@/lib/account-errors";
import { PASSWORD_MAX, PASSWORD_MIN, USERNAME_MAX, USERNAME_MIN } from "@/lib/account-rules";

const limits: Partial<Record<AccountError, { min: number; max: number }>> = {
  usernameLength: { min: USERNAME_MIN, max: USERNAME_MAX },
  passwordShort: { min: PASSWORD_MIN, max: PASSWORD_MAX },
  passwordLong: { min: PASSWORD_MIN, max: PASSWORD_MAX },
};

export function useErrorText() {
  const t = useTranslations("Errors");
  return (error: AccountError) => t(error, limits[error] ?? { min: 0, max: 0 });
}

export function AccountPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-sm space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {children}
    </div>
  );
}

type FieldProps = ComponentProps<"input"> & {
  label: string;
  hint?: string;
  error?: AccountError;
};

export function Field({ label, hint, error, ...input }: FieldProps) {
  const id = useId();
  const errorText = useErrorText();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        className="block min-h-11 w-full rounded-md border border-zinc-400 bg-transparent px-3 text-base aria-invalid:border-red-600 dark:border-zinc-600 dark:aria-invalid:border-red-400"
        {...input}
      />
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-zinc-600 dark:text-zinc-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-700 dark:text-red-400">
          {errorText(error)}
        </p>
      )}
    </div>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  const t = useTranslations("Account");
  return (
    <RequiresConnection>
      <button
        type="submit"
        disabled={pending}
        className="min-h-11 w-full rounded-md bg-zinc-900 px-4 font-medium text-white disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900"
      >
        {pending ? t("submitting") : children}
      </button>
    </RequiresConnection>
  );
}

export function FormError({ error }: { error?: AccountError }) {
  const errorText = useErrorText();
  // Fica sempre na página para o leitor de tela anunciar a mudança.
  return (
    <div role="alert">
      {error && <p className="text-sm text-red-700 dark:text-red-400">{errorText(error)}</p>}
    </div>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      className="rounded-md border border-zinc-300 bg-zinc-50 p-3 text-sm dark:border-zinc-700 dark:bg-zinc-900"
    >
      {children}
    </p>
  );
}
