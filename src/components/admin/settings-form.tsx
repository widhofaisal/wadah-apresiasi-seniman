"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { FieldError } from "@/components/admin/field-error";
import { SubmitButton } from "@/components/admin/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { SettingsFormState } from "@/lib/validations/settings";

type SiteSettingsValues = {
  siteTitle: string;
  siteTagline: string;
  aboutText?: string | null;
  visionText?: string | null;
  missionText?: string | null;
  address?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  email?: string | null;
  mapEmbedUrl?: string | null;
  instagramUrl?: string | null;
  tiktokUrl?: string | null;
  youtubeUrl?: string | null;
  facebookUrl?: string | null;
};

export function SettingsForm({
  action,
  defaultValues,
}: {
  action: (state: SettingsFormState, formData: FormData) => Promise<SettingsFormState>;
  defaultValues: SiteSettingsValues;
}) {
  const [state, formAction] = useActionState(action, undefined);

  useEffect(() => {
    if (state?.success) toast.success(state.message);
    else if (state?.message) toast.error(state.message);
  }, [state]);

  return (
    <form action={formAction} className="max-w-2xl space-y-8">
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-muted-foreground">Identitas Situs</h2>
        <div className="space-y-2">
          <Label htmlFor="siteTitle">Nama Situs</Label>
          <Input id="siteTitle" name="siteTitle" defaultValue={defaultValues.siteTitle} required />
          <FieldError messages={state?.errors?.siteTitle} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="siteTagline">Tagline</Label>
          <Input
            id="siteTagline"
            name="siteTagline"
            defaultValue={defaultValues.siteTagline}
            required
          />
          <FieldError messages={state?.errors?.siteTagline} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-muted-foreground">Konten Profil</h2>
        <div className="space-y-2">
          <Label htmlFor="aboutText">Profil WAPRES</Label>
          <Textarea
            id="aboutText"
            name="aboutText"
            rows={5}
            defaultValue={defaultValues.aboutText ?? ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="visionText">Visi</Label>
          <Textarea
            id="visionText"
            name="visionText"
            rows={3}
            defaultValue={defaultValues.visionText ?? ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="missionText">Misi</Label>
          <Textarea
            id="missionText"
            name="missionText"
            rows={4}
            placeholder={"Satu poin misi per baris"}
            defaultValue={defaultValues.missionText ?? ""}
          />
          <p className="text-xs text-muted-foreground">Tulis satu poin misi per baris.</p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-muted-foreground">Kontak</h2>
        <div className="space-y-2">
          <Label htmlFor="address">Alamat</Label>
          <Textarea id="address" name="address" rows={2} defaultValue={defaultValues.address ?? ""} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="phone">Telepon</Label>
            <Input id="phone" name="phone" defaultValue={defaultValues.phone ?? ""} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="whatsapp">WhatsApp (format 62xxxxxxxxxx)</Label>
            <Input
              id="whatsapp"
              name="whatsapp"
              placeholder="6281234567890"
              defaultValue={defaultValues.whatsapp ?? ""}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue={defaultValues.email ?? ""} />
          <FieldError messages={state?.errors?.email} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="mapEmbedUrl">URL Embed Google Maps</Label>
          <Textarea
            id="mapEmbedUrl"
            name="mapEmbedUrl"
            rows={2}
            placeholder="https://www.google.com/maps/embed?pb=..."
            defaultValue={defaultValues.mapEmbedUrl ?? ""}
          />
          <p className="text-xs text-muted-foreground">
            Buka Google Maps → cari lokasi → Bagikan → Sematkan peta → salin URL dari atribut
            src iframe, tempel di sini.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-muted-foreground">Media Sosial</h2>
        <div className="space-y-2">
          <Label htmlFor="instagramUrl">Instagram</Label>
          <Input
            id="instagramUrl"
            name="instagramUrl"
            placeholder="https://instagram.com/..."
            defaultValue={defaultValues.instagramUrl ?? ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="tiktokUrl">TikTok</Label>
          <Input
            id="tiktokUrl"
            name="tiktokUrl"
            placeholder="https://tiktok.com/@..."
            defaultValue={defaultValues.tiktokUrl ?? ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="youtubeUrl">YouTube</Label>
          <Input
            id="youtubeUrl"
            name="youtubeUrl"
            placeholder="https://youtube.com/@..."
            defaultValue={defaultValues.youtubeUrl ?? ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="facebookUrl">Facebook</Label>
          <Input
            id="facebookUrl"
            name="facebookUrl"
            placeholder="https://facebook.com/..."
            defaultValue={defaultValues.facebookUrl ?? ""}
          />
        </div>
      </section>

      <SubmitButton />
    </form>
  );
}
