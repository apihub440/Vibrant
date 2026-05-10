export interface QualityLink {
  quality: string;
  path: string;
}

export interface VideoDetails {
  livestream_links?: QualityLink[];
  download_links?: QualityLink[];
  file_link?: string;
  thumbnail?: string;
}

export interface CourseContent {
  id: string;
  parent_id: string;
  Title: string;
  description: string;
  material_type: string;
  thumbnail: string;
  duration?: string;
  video_player_token?: string;
  video_player_url?: string;
  file_link?: string;
  pdf_link?: string;
  event_date?: string;
  date_and_time?: string;
  videos_count?: string;
  files_count?: string;
  course_id: string;
  save_flag?: string;
}

export interface ApiResponse<T = CourseContent[]> {
  message: string;
  status: number;
  data: T;
  total: number;
}

export interface VideoData {
  duration: string;
  q: Record<string, string>;
}
