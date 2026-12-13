import type { UploadedVideo } from '@/context/UploadedVideosContext';
export const filterVideosByCategory = (videos: UploadedVideo[], category: string, aliases: string[] = []) => {
 const allowed = new Set([category,...aliases]);
 return videos.filter(v => allowed.has(v.category || '') || allowed.has(v.subcategory || ''));
};
