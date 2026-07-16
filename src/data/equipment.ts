export type EquipmentCategoryKey = 'cameras' | 'lighting' | 'audio' | 'grip';

export interface EquipmentLine {
  label: string;
  qty: string;
}

export interface EquipmentCategory {
  key: EquipmentCategoryKey;
  items: EquipmentLine[];
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    key: 'cameras',
    items: [
      { label: 'Sony A7S III Body', qty: '×3' },
      { label: 'Sony A7 III Kit', qty: '×1' },
      { label: 'Sony 70-200mm f/2.8', qty: '×1' },
      { label: 'Sony 24-105mm f/4', qty: '×2' },
      { label: 'DJI RS 4 Pro Gimbal', qty: '×1' },
    ],
  },
  {
    key: 'lighting',
    items: [
      { label: 'Litemons LE200 Bi-Color', qty: '×2' },
      { label: 'Vector BL120 Bi-Color', qty: '×1' },
      { label: 'Softbox Modifiers', qty: '×3' },
      { label: 'Ninlite RGB Panel', qty: '×1' },
      { label: 'SmallRig RGB Light', qty: '×1' },
      { label: 'Godox Camera Flash', qty: '×1' },
    ],
  },
  {
    key: 'audio',
    items: [
      { label: 'Shure SM7B Microphone', qty: '×3' },
      { label: 'Shure Studio Headphones', qty: '×3' },
      { label: 'PreSonus StudioLive 1824c', qty: '×1' },
      { label: 'Saramonic Microphone', qty: '×1' },
      { label: 'Vocal Condenser Microphone', qty: '×1' },
      { label: 'Godox Microphone', qty: '×1' },
    ],
  },
  {
    key: 'grip',
    items: [
      { label: 'C-Stand', qty: '×1' },
      { label: 'Teleprompter Rig', qty: '×2' },
      { label: 'Light Stands (tall)', qty: '×2' },
      { label: 'Light Stands (compact)', qty: '×5' },
      { label: 'Mic Stands', qty: '×3' },
      { label: 'Compact Tripods', qty: '×4' },
    ],
  },
];
