// Kiểu dữ liệu dùng chung giữa pipeline (Node) và Remotion (React).

export type Tone = 'good' | 'bad' | 'neutral';

export type Visual =
  | { type: 'title'; title: string; subtitle?: string; icon?: string }
  | { type: 'icon'; icon: string; title: string; caption?: string }
  | { type: 'bullets'; heading?: string; items: { icon?: string; text: string }[]; revealAt?: number[] }
  | { type: 'steps'; heading?: string; steps: string[]; revealAt?: number[] }
  | {
      type: 'stat';
      value: number;
      prefix?: string;
      suffix?: string;
      decimals?: number;
      label: string;
      icon?: string;
      /** Danh sách tên ngắn hiện dạng thẻ bên dưới, lần lượt theo câu thứ 2 */
      items?: string[];
    }
  | {
      type: 'compare';
      heading?: string;
      left: CompareSide;
      right: CompareSide;
    }
  | { type: 'quote'; text: string; author?: string }
  | { type: 'chart'; heading?: string; unit?: string; bars: { label: string; value: number }[]; revealAt?: number[] };

export type CompareSide = { title: string; icon?: string; items?: string[]; tone?: Tone };

/** Một cảnh trong scenes.json (do Claude soạn, người dùng duyệt). */
export type SceneInput = {
  id: string;
  /** Lời đọc của cảnh. Có thể gồm nhiều câu. */
  narration: string;
  visual: Visual;
};

/** Nội dung ảnh thumbnail YouTube (tùy chọn; thiếu thì lấy từ cảnh `title` đầu tiên). */
export type ThumbnailInput = {
  /** Tiêu đề lớn 3–8 từ, bọc *…* để tô màu nhấn */
  title?: string;
  /** Icon Lucide trong vòng tròn màu nhấn */
  icon?: string;
  /** Nhãn nhỏ góc trên, vd "TIN AI", "NÓNG". Mặc định lấy brand.thumbnailTag trong config.json */
  tag?: string;
};

export type ScenesFile = {
  title: string;
  voice?: string;
  thumbnail?: ThumbnailInput;
  scenes: SceneInput[];
};

export type Theme = {
  background: [string, string];
  accent: string;
  secondary: string;
  /** Mã màu #RRGGBB (dùng để pha độ trong suốt) */
  text: string;
  muted: string;
  /** Nền thẻ, viền thẻ, rãnh (thanh biểu đồ, đường tiến trình) */
  card: string;
  border: string;
  track: string;
  subtitleBg: string;
  subtitleText: string;
  /** Màu chữ đặt trên nền màu nhấn (số bước, chữ VS) */
  onAccent: string;
  /** Màu cho phía "nên làm" / "nên tránh" trong cảnh so sánh */
  good: string;
  bad: string;
};

export type SubChunk = { text: string; from: number; to: number };

export type TimelineSentence = {
  text: string;
  /** Đường dẫn tương đối trong thư mục dự án (public dir), vd: audio/ab12.wav */
  audio: string;
  /** Khung hình bắt đầu, tính từ đầu cảnh */
  from: number;
  durationInFrames: number;
  /** Các đoạn phụ đề, tính từ đầu cảnh */
  subs: SubChunk[];
};

export type TimelineScene = {
  id: string;
  visual: Visual;
  from: number;
  durationInFrames: number;
  sentences: TimelineSentence[];
};

/** Phần nhận diện kênh: intro logo ở đầu, outro kêu gọi like/share/comment/đăng ký ở cuối. */
export type TimelineBrand = {
  name: string;
  tagline?: string;
  intro?: { from: number; durationInFrames: number };
  outro?: {
    from: number;
    durationInFrames: number;
    title: string;
    subtitle?: string;
    /** Lời đọc của outro, `from` tính từ đầu outro */
    sentences: TimelineSentence[];
  };
};

export type Timeline = {
  title: string;
  width: number;
  height: number;
  fps: number;
  theme: Theme;
  subtitles: boolean;
  totalFrames: number;
  scenes: TimelineScene[];
  brand?: TimelineBrand;
};
