"use client";

import { useState, type FormEvent } from "react";

import { toAccountError, type AccountError } from "@/lib/account-errors";

type Checks<Name extends string> = Record<Name, (value: string) => AccountError | undefined>;
type Result = { error: { status?: number; code?: string } | null };

/** Valida os campos, envia e guarda o erro do campo ou do formulário. */
export function useAccountForm<Name extends string>(options: {
  checks: Checks<Name>;
  send: (values: Record<Name, string>) => Promise<Result>;
  onSuccess: (values: Record<Name, string>) => void;
}) {
  const [pending, setPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<Name, AccountError>>>({});
  const [formError, setFormError] = useState<AccountError>();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const names = Object.keys(options.checks) as Name[];
    const values = Object.fromEntries(
      names.map((name) => [name, String(data.get(name) ?? "")]),
    ) as Record<Name, string>;

    const errors: Partial<Record<Name, AccountError>> = {};
    for (const name of names) {
      const error = options.checks[name](values[name]);
      if (error) errors[name] = error;
    }
    setFieldErrors(errors);
    setFormError(undefined);

    const firstInvalid = names.find((name) => errors[name]);
    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setPending(true);
    try {
      const { error } = await options.send(values);
      if (error) setFormError(toAccountError(error));
      else options.onSuccess(values);
    } catch {
      setFormError("generic");
    } finally {
      setPending(false);
    }
  }

  return { pending, fieldErrors, formError, onSubmit };
}
