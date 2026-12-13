import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { supabase } from '@/lib/cloud';
import { CAR_REPAIR_CATEGORIES } from '@/lib/carVehicleInfo';
import { isValidObdCode, normalizeObdCode } from '@/lib/obdCodes';
export interface UploadedVideo {
 id: string; title: string; description: string; thumbnail: string; cloudUrl?: string;
 youtubeId?: string; isYouTubeEmbed?: boolean; category?: string; subcategory?: string;
 tags: string[]; views: string; duration: string; timestamp: string;
}
export function useUploadedVideos() {
 const { code: raw } = useParams(); const code = normalizeObdCode(raw || '');
 const q = useQuery({ queryKey: ['public-repair-videos', code], staleTime: 300000, queryFn: async () => {
  const cols = 'id,local_id,title,description,thumbnail_url,cloud_url,is_youtube_embed,youtube_video_id,category,subcategory,tags,duration,created_at';
  // Search by code across public uploads, plus a bounded set of real repair-category clips.
  const repairs = await supabase.from('uploaded_videos').select(cols).or(`category.in.(${CAR_REPAIR_CATEGORIES.join(',')}),subcategory.in.(${CAR_REPAIR_CATEGORIES.join(',')})`).order('created_at',{ascending:false}).limit(200);
  if (repairs.error) throw repairs.error;
  let rows = repairs.data || [];
  if (isValidObdCode(code)) {
   const named = await supabase.from('uploaded_videos').select(cols).or(`title.ilike.%${code}%,description.ilike.%${code}%,tags.cs.{${code}}`).order('created_at',{ascending:false}).limit(30);
   if (named.error) throw named.error; rows = [...(named.data || []), ...rows];
  }
  return [...new Map(rows.map(v => [v.id,v])).values()].map(v => ({
   id:v.local_id || v.id,title:v.title,description:v.description || '',thumbnail:v.thumbnail_url || '',
   cloudUrl:v.cloud_url || undefined,isYouTubeEmbed:v.is_youtube_embed,youtubeId:v.youtube_video_id,
   category:v.category,subcategory:v.subcategory,tags:v.tags || [],views:'',duration:v.duration || '',timestamp:v.created_at
  })) as UploadedVideo[];
 }});
 return { uploadedVideos: q.data || [], isLoading:q.isPending, error:q.error };
}
