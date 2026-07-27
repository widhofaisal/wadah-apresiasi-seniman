"use client";

import { useActionState, useState } from "react";
import { FieldError } from "@/components/admin/field-error";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { GalleryFormState } from "@/lib/validations/gallery";

type GalleryDefaultValues = {
  type: "PHOTO" | "VIDEO";
  title: string;
  caption?: string | null;
  videoUrl?: string | null;
  imagePath?: string | null;
  order: number;
};

export function GalleryForm({
  action,
  defaultValues,
}: {
  action: (state: GalleryFormState, formData: FormData) => Promise<GalleryFormState>;
  defaultValues?: GalleryDefaultValues;
}) {
  const [state, formAction] = useActionState(action, undefined);
  const [type, setType] = useState<"PHOTO" | "VIDEO">(defaultValues?.type ?? "PHOTO");

  return (
    <form action={formAction} className="max-w-xl space-y-4">
      <div className="space-y-2">
        <Label htmlFor="type">Jenis</Label>
        <Select name="type" value={type} onValueChange={(v) => setType(v as "PHOTO" | "VIDEO")}>
          <SelectTrigger id="type" className="w-full sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="PHOTO">Foto</SelectItem>
            <SelectItem value="VIDEO">Video (YouTube)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="title">Judul</Label>
        <Input id="title" name="title" defaultValue={defaultValues?.title} required />
        <FieldError messages={state?.errors?.title} />
      </div>

      {type === "PHOTO" ? (
        <div>
          <ImageUploadField
            name="image"
            label="Foto"
            defaultImageUrl={defaultValues?.type === "PHOTO" ? defaultValues?.imagePath : null}
          />
          <FieldError messages={state?.errors?.image} />
        </div>
      ) : (
        <div className="space-y-2">
          <Label htmlFor="videoUrl">Link Video YouTube</Label>
          <Input
            id="videoUrl"
            name="videoUrl"
            placeholder="https://www.youtube.com/watch?v=..."
            defaultValue={defaultValues?.type === "VIDEO" ? defaultValues?.videoUrl ?? "" : ""}
          />
          <FieldError messages={state?.errors?.videoUrl} />
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="caption">Keterangan (opsional)</Label>
        <Textarea id="caption" name="caption" rows={2} defaultValue={defaultValues?.caption ?? ""} />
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

      {state?.message ? <p className="text-sm text-destructive">{state.message}</p> : null}
      <SubmitButton />
    </form>
  );
}
