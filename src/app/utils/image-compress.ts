/**
 * Compresses an image file via canvas resize for fast web loading.
 * Always outputs JPEG to keep uploads small for browser storage.
 * Accepts up to 3MB uploads; output is resized JPEG.
 */
export function compressImageFile(
  file: File,
  options: { maxWidth?: number; maxHeight?: number; quality?: number; mimeType?: string } = {}
): Promise<{ dataUrl: string; originalKB: number; compressedKB: number }> {
  const maxWidth = options.maxWidth ?? 1000;
  const maxHeight = options.maxHeight ?? 1000;
  const quality = options.quality ?? 0.68;
  const mimeType = options.mimeType ?? 'image/jpeg';

  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select an image file'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        let { width, height } = img;
        const ratio = Math.min(maxWidth / width, maxHeight / height, 1);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Could not process image'));
          return;
        }

        // Always JPEG — PNG data-URLs are huge and fill storage quickly
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL(mimeType, quality);
        const originalKB = Math.round(file.size / 1024);
        const compressedKB = Math.round((dataUrl.length * 0.75) / 1024);
        resolve({ dataUrl, originalKB, compressedKB });
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/** Product uploads: allow 3MB max, then compress for web. */
export const PRODUCT_IMAGE_MAX_BYTES = 3 * 1024 * 1024;

export const PRODUCT_COMPRESS_OPTIONS = {
  maxWidth: 1000,
  maxHeight: 1000,
  quality: 0.68,
  mimeType: 'image/jpeg',
} as const;
