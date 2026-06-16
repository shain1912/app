// 비전 시각화 공통 타입 (실제 모델 출력도 이 형태로 주입)
export type Box = { x: number; y: number; w: number; h: number; label: string; score: number; cls: number };
export type Pt = { x: number; y: number };
export type Mask = { poly: Pt[]; label: string; cls: number };
export type Skeleton = [number, number][]; // 키포인트 인덱스 쌍
export type Track = { id: number; cls: number; path: Pt[]; box: Box };

export const FRAME_W = 720;
export const FRAME_H = 400;
