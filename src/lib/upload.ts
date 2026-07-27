import { randomUUID } from "crypto";
import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads");

export type UploadFolder = "news" | "events" | "gallery" | "members" | "banners";

function extensionFor(file: File): string {
  const fromName = path.extname(file.name || "").toLowerCase();
  if (fromName) return fromName;
  const fromType = file.type.split("/")[1];
  return fromType ? `.${fromType}` : "";
}

/**
 * Saves an uploaded image to public/uploads/<folder>/ and returns the
 * public-facing path (e.g. "/uploads/news/xxxx.jpg") to store in the DB.
 * Dev-local filesystem storage — see DEPLOYMENT.md for the production
 * object-storage upgrade path.
 */
export async function saveUploadedFile(
  file: File,
  folder: UploadFolder,
): Promise<string> {
  const dir = path.join(UPLOAD_ROOT, folder);
  await mkdir(dir, { recursive: true });

  const filename = `${randomUUID()}${extensionFor(file)}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(dir, filename), buffer);

  return `/uploads/${folder}/${filename}`;
}

/** Deletes a previously uploaded file given its public path, ignoring missing files. */
export async function deleteUploadedFile(publicPath: string | null | undefined) {
  if (!publicPath || !publicPath.startsWith("/uploads/")) return;
  const filePath = path.join(process.cwd(), "public", publicPath);
  try {
    await unlink(filePath);
  } catch {
    // File may already be gone — safe to ignore.
  }
}
