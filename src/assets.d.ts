// File âm thanh import trực tiếp (webpack của Remotion trả về đường dẫn URL).
declare module '*.wav' {
  const src: string;
  export default src;
}
declare module '*.mp3' {
  const src: string;
  export default src;
}
