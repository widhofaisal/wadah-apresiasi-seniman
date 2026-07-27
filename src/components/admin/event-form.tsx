"use client";

import { useActionState } from "react";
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
import type { EventFormState } from "@/lib/validations/event";

type EventDefaultValues = {
  title: string;
  description: string;
  location: string;
  status: "DRAFT" | "PUBLISHED";
  startAt: Date;
  endAt?: Date | null;
  posterImage?: string | null;
};

function toDateTimeLocal(date?: Date | null): string {
  if (!date) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

export function EventForm({
  action,
  defaultValues,
}: {
  action: (state: EventFormState, formData: FormData) => Promise<EventFormState>;
  defaultValues?: EventDefaultValues;
}) {
  const [state, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="max-w-2xl space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Judul Agenda</Label>
        <Input id="title" name="title" defaultValue={defaultValues?.title} required />
        <FieldError messages={state?.errors?.title} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="startAt">Mulai</Label>
          <Input
            id="startAt"
            name="startAt"
            type="datetime-local"
            defaultValue={toDateTimeLocal(defaultValues?.startAt)}
            required
          />
          <FieldError messages={state?.errors?.startAt} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="endAt">Selesai (opsional)</Label>
          <Input
            id="endAt"
            name="endAt"
            type="datetime-local"
            defaultValue={toDateTimeLocal(defaultValues?.endAt)}
          />
          <FieldError messages={state?.errors?.endAt} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Lokasi</Label>
        <Input
          id="location"
          name="location"
          placeholder="Kawasan Kota Lama, Semarang"
          defaultValue={defaultValues?.location}
          required
        />
        <FieldError messages={state?.errors?.location} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select name="status" defaultValue={defaultValues?.status ?? "DRAFT"}>
          <SelectTrigger id="status" className="w-full sm:w-48">
            <SelectValue placeholder="Pilih status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="DRAFT">Draft</SelectItem>
            <SelectItem value="PUBLISHED">Terbit</SelectItem>
          </SelectContent>
        </Select>
        <FieldError messages={state?.errors?.status} />
      </div>

      <ImageUploadField
        name="posterImage"
        label="Poster Agenda"
        defaultImageUrl={defaultValues?.posterImage}
      />

      <div className="space-y-2">
        <Label htmlFor="description">Deskripsi</Label>
        <Textarea
          id="description"
          name="description"
          rows={6}
          defaultValue={defaultValues?.description}
          required
        />
        <FieldError messages={state?.errors?.description} />
      </div>

      {state?.message ? <p className="text-sm text-destructive">{state.message}</p> : null}
      <SubmitButton />
    </form>
  );
}
