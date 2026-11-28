import { supabase, isSupabaseConfigured } from './client';

/**
 * Uploads an image or video file directly to Supabase Storage.
 * If Supabase is not configured, converts the file to a persistent base64 data URL
 * so real camera/desktop uploads persist and work immediately on all devices.
 */
export async function uploadMediaFile(
  file: File,
  bucket: 'listing-media' | 'return-media' = 'listing-media'
): Promise<string> {
  if (isSupabaseConfigured()) {
    try {
      const ext = file.name.split('.').pop() || 'jpg';
      const cleanFileName = `${Date.now()}_${Math.random().toString(36).substring(2, 9)}.${ext}`;
      const filePath = `uploads/${cleanFileName}`;

      const { data, error } = await supabase.storage.from(bucket).upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
        contentType: file.type,
      });

      if (error) {
        console.error('Supabase storage upload error:', error);
        // Fallback to data URL if bucket is not yet created
        return fileToDataUrl(file);
      }

      const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(data.path);
      return publicUrlData.publicUrl;
    } catch (err) {
      console.error('Failed to upload to Supabase storage, falling back to local data URL:', err);
      return fileToDataUrl(file);
    }
  }

  // Standalone / offline mode: persistent Base64 Data URL
  return fileToDataUrl(file);
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
}
