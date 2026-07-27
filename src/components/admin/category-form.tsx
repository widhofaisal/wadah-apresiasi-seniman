"use client";

import { useActionState } from "react";
import { FieldError } from "@/components/admin/field-error";
import { SubmitButton } from "@/components/admin/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CategoryFormState } from "@/lib/validations/category";

export function CategoryForm({
  action,
  defaultValues,
}: {
  action: (state: CategoryFormState, formData: FormData) => Promise<CategoryFormState>;
  defaultValues?: { name: string; description?: string | null };
}) {
  const [state, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="max-w-lg space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nama Kategori</Label>
        <Input id="name" name="name" defaultValue={defaultValues?.name} required />
        <FieldError messages={state?.errors?.name} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Deskripsi (opsional)</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={defaultValues?.description ?? ""}
        />
        <FieldError messages={state?.errors?.description} />
      </div>
      {state?.message ? <p className="text-sm text-destructive">{state.message}</p> : null}
      <SubmitButton />
    </form>
  );
}
