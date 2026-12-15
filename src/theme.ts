export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 60;
export const DURATION_IN_FRAMES = 450; // 7.5s

export const COLORS = {
  bg: '#080b06',
  bgGlow: 'rgba(110, 200, 20, 0.16)',
  pillDark: '#0d2007',
  pillMid: '#3f8f0a',
  pillBright: '#a8f222',
  pillEdge: '#9be000',
  text: '#ffffff',
  line: '#8bdc00',
  title: '#f4f7ef',
};

export type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  serif?: boolean;
};

// 世界坐标（像素，1920×1080 基准）；左右交错成 S 形走位
export const NODES: Node[] = [
  {id: 'aroll', label: 'Aroll', x: 0, y: 0, serif: true},
  {id: 'broll', label: 'Broll', x: 492, y: 320, serif: true},
  {id: 'motion', label: '动效', x: 900, y: 700},
  {id: 'font', label: '花字', x: 360, y: 1080},
  {id: 'music', label: '音乐', x: -260, y: 1440},
  {id: 'sfx', label: '音效', x: 120, y: 1800},
  {id: 'grade', label: '调色', x: 640, y: 2160},
  {id: 'output', label: '输出', x: 180, y: 2520},
];

// 相机关键帧：t(秒) / cx / cy / scale
export const CAM: Array<[number, number, number, number]> = [
  [0.0, 252, 74, 1.0],
  [1.5, 316, 352, 1.02],
  [2.6, 660, 700, 1.04],
  [3.6, 330, 1000, 1.03],
  [4.6, 60, 1330, 1.02],
  [5.4, 250, 1650, 1.02],
  [6.4, 640, 2050, 1.03],
  [7.5, 300, 2420, 1.04],
];