"use client";

import { useActionState } from "react";
import { FieldError } from "@/components/admin/field-error";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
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
import type { NewsFormState } from "@/lib/validations/news";

type Category = { id: string; name: string };

type NewsDefaultValues = {
  title: string;
  excerpt: string;
  content: string;
  categoryId: string;
  status: "DRAFT" | "PUBLISHED";
  coverImage?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
};

export function NewsForm({
  action,
  categories,
  defaultValues,
}: {
  action: (state: NewsFormState, formData: FormData) => Promise<NewsFormState>;
  categories: Category[];
  defaultValues?: NewsDefaultValues;
}) {
  const [state, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="max-w-3xl space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Judul</Label>
        <Input id="title" name="title" defaultValue={defaultValues?.title} required />
        <FieldError messages={state?.errors?.title} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="excerpt">Ringkasan</Label>
        <Textarea
          id="excerpt"
          name="excerpt"
          rows={3}
          defaultValue={defaultValues?.excerpt}
          required
        />
        <FieldError messages={state?.errors?.excerpt} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="categoryId">Kategori</Label>
          <Select name="categoryId" defaultValue={defaultValues?.categoryId}>
            <SelectTrigger id="categoryId" className="w-full">
              <SelectValue placeholder="Pilih kategori" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError messages={state?.errors?.categoryId} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select name="status" defaultValue={defaultValues?.status ?? "DRAFT"}>
            <SelectTrigger id="status" className="w-full">
              <SelectValue placeholder="Pilih status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="DRAFT">Draft</SelectItem>
              <SelectItem value="PUBLISHED">Terbit</SelectItem>
            </SelectContent>
          </Select>
          <FieldError messages={state?.errors?.status} />
        </div>
      </div>

      <ImageUploadField
        name="coverImage"
        label="Gambar Sampul"
        defaultImageUrl={defaultValues?.coverImage}
      />

      <div className="space-y-2">
        <Label htmlFor="content">Konten Berita</Label>
        <RichTextEditor name="content" defaultValue={defaultValues?.content} />
        <FieldError messages={state?.errors?.content} />
      </div>

      <div className="space-y-4 rounded-md border p-4">
        <p className="text-sm font-medium">SEO (opsional)</p>
        <div className="space-y-2">
          <Label htmlFor="seoTitle">SEO Title</Label>
          <Input id="seoTitle" name="seoTitle" defaultValue={defaultValues?.seoTitle ?? ""} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="seoDescription">SEO Description</Label>
          <Textarea
            id="seoDescription"
            name="seoDescription"
            rows={2}
            defaultValue={defaultValues?.seoDescription ?? ""}
          />
        </div>
      </div>

      {state?.message ? <p className="text-sm text-destructive">{state.message}</p> : null}
      <SubmitButton />
    </form>
  );
}
