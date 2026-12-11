export type TitleType = "video" | "book" | "comic";
export type VideoSource = "youtube" | "storage";

export type Title = {
  id: string;
  title: string;
  type: TitleType;
  blurb: string;
  cover_url: string;
  featured: boolean;
  tags: string[];
  published_at: string;
  is_free: boolean;
};

export type Episode = {
  id: string;
  title_id: string;
  number: number;
  name: string;
  source: VideoSource;
  youtube_id: string | null;
  storage_path: string | null;
  published_at: string;
};

export type Chapter = {
  id: string;
  title_id: string;
  number: number;
  name: string;
  page_urls: string[];
  page_text: string[];
  published_at: string;
};

export type SocialLink = {
  id: string;
  name: string;
  url: string;
  icon_key: string;
  sort_order: number;
};

export type ResumePointer =
  | { kind: "video"; episodeId: string; positionMs: number }
  | { kind: "comic"; chapterId: string; scrollY: number }
  | { kind: "book"; chapterId: string; pageIndex: number };

export type RecentEntry = {
  titleId: string;
  openedAt: string;
  resume: ResumePointer | null;
};
