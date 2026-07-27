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
import type { MemberFormState } from "@/lib/validations/member";

type MemberDefaultValues = {
  name: string;
  position: string;
  group: "PENGURUS" | "ANGGOTA";
  bio?: string | null;
  photo?: string | null;
  order: number;
};

export function MemberForm({
  action,
  defaultValues,
}: {
  action: (state: MemberFormState, formData: FormData) => Promise<MemberFormState>;
  defaultValues?: MemberDefaultValues;
}) {
  const [state, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="max-w-xl space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nama</Label>
        <Input id="name" name="name" defaultValue={defaultValues?.name} required />
        <FieldError messages={state?.errors?.name} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="position">Jabatan</Label>
          <Input
            id="position"
            name="position"
            placeholder="Ketua, Bendahara, Anggota, dsb."
            defaultValue={defaultValues?.position}
            required
          />
          <FieldError messages={state?.errors?.position} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="group">Kelompok</Label>
          <Select name="group" defaultValue={defaultValues?.group ?? "ANGGOTA"}>
            <SelectTrigger id="group" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PENGURUS">Pengurus (tampil di Struktur Organisasi)</SelectItem>
              <SelectItem value="ANGGOTA">Anggota</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <ImageUploadField name="photo" label="Foto" defaultImageUrl={defaultValues?.photo} />

      <div className="space-y-2">
        <Label htmlFor="bio">Bio Singkat (opsional)</Label>
        <Textarea id="bio" name="bio" rows={3} defaultValue={defaultValues?.bio ?? ""} />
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
