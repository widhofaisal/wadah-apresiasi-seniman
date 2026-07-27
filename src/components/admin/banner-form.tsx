"use client";

import { useActionState } from "react";
import { FieldError } from "@/components/admin/field-error";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { BannerFormState } from "@/lib/validations/banner";

type BannerDefaultValues = {
  title: string;
  linkUrl?: string | null;
  imagePath?: string | null;
  order: number;
  isActive: boolean;
};

export function BannerForm({
  action,
  defaultValues,
}: {
  action: (state: BannerFormState, formData: FormData) => Promise<BannerFormState>;
  defaultValues?: BannerDefaultValues;
}) {
  const [state, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="max-w-xl space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Judul Banner</Label>
        <Input id="title" name="title" defaultValue={defaultValues?.title} required />
        <FieldError messages={state?.errors?.title} />
      </div>

      <div>
        <ImageUploadField
          name="image"
          label="Gambar Banner"
          defaultImageUrl={defaultValues?.imagePath}
          required
        />
        <FieldError messages={state?.errors?.image} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="linkUrl">Tautan saat diklik (opsional)</Label>
        <Input
          id="linkUrl"
          name="linkUrl"
          placeholder="/berita/judul-artikel atau https://..."
          defaultValue={defaultValues?.linkUrl ?? ""}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="order">Urutan Tampil</Label>
        <Input
          id="order"
          name="order"
          type="number"
          className="w-32"
          defaultValue={defaultValues?.order ?? 0}
        />
      </div>

      <div className="flex items-center gap-3">
        <Switch id="isActive" name="isActive" defaultChecked={defaultValues?.isActive ?? true} />
        <Label htmlFor="isActive">Tampilkan di beranda</Label>
      </div>

      {state?.message ? <p className="text-sm text-destructive">{state.message}</p> : null}
      <SubmitButton />
    </form>
  );
}
