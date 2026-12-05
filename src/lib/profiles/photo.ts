import { put } from "@vercel/blob";

import { env } from "@/lib/env";
import { updatePhotoUrl } from "./service";
import { photoError } from "./validation";

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export const photoUploadEnabled = Boolean(env.BLOB_READ_WRITE_TOKEN);

/**
 * Sube la foto a Vercel Blob. Si no hay token configurado devuelve `null` y el
 * perfil sigue funcionando sin foto, como pide el plan.
 */
export async function uploadProfilePhoto(
  userId: string,
  file: File,
): Promise<{ url: string | null; error: string | null }> {
  const error = photoError(file);
  if (error) return { url: null, error };

  if (!env.BLOB_READ_WRITE_TOKEN) {
    return {
      url: null,
      error:
        "La subida de fotos todavía no está configurada (falta BLOB_READ_WRITE_TOKEN). El resto del perfil funciona igual.",
    };
  }

  const extension = EXTENSIONS[file.type] ?? "jpg";
  const blob = await put(`perfiles/${userId}.${extension}`, file, {
    access: "public",
    token: env.BLOB_READ_WRITE_TOKEN,
    addRandomSuffix: true,
    contentType: file.type,
  });

  await updatePhotoUrl(userId, blob.url);
  return { url: blob.url, error: null };
}
