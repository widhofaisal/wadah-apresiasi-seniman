"use client";

import Image from "next/image";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ImageUploadField({
  name,
  label,
  defaultImageUrl,
  required,
}: {
  name: string;
  label: string;
  defaultImageUrl?: string | null;
  required?: boolean;
}) {
  const [preview, setPreview] = useState<string | null>(defaultImageUrl ?? null);

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      {preview ? (
        <div className="relative h-32 w-32 overflow-hidden rounded-md border bg-muted">
          <Image
            src={preview}
            alt="Pratinjau"
            fill
            className="object-cover"
            unoptimized={preview.startsWith("blob:")}
          />
        </div>
      ) : null}
      <Input
        id={name}
        name={name}
        type="file"
        accept="image/*"
        required={required && !defaultImageUrl}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) setPreview(URL.createObjectURL(file));
        }}
      />
      {defaultImageUrl ? (
        <p className="text-xs text-muted-foreground">
          Kosongkan jika tidak ingin mengubah gambar.
        </p>
      ) : null}
    </div>
  );
}
