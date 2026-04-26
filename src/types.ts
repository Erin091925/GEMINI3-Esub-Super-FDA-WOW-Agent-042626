export type Language = 'en' | 'zh-TW';
export type Theme = 'light' | 'dark';

export interface FlowerStyle {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  font: string;
}

export interface AppState {
  language: Language;
  theme: Theme;
  currentStyle: string;
  model: string;
  customPrompt: string;
}

export const FLOWER_STYLES: FlowerStyle[] = [
  { id: 'rose', name: 'Rose', primary: '#e11d48', secondary: '#fb7185', accent: '#4c0519', background: '#fff1f2', text: '#881337', font: 'serif' },
  { id: 'lily', name: 'Lily', primary: '#fdf4ff', secondary: '#fae8ff', accent: '#701a75', background: '#ffffff', text: '#4a044e', font: 'sans-serif' },
  { id: 'sunflower', name: 'Sunflower', primary: '#eab308', secondary: '#fde047', accent: '#713f12', background: '#fefce8', text: '#422006', font: 'sans-serif' },
  { id: 'tulip', name: 'Tulip', primary: '#f43f5e', secondary: '#fb7185', accent: '#881337', background: '#fff1f2', text: '#4c0519', font: 'serif' },
  { id: 'orchid', name: 'Orchid', primary: '#d946ef', secondary: '#f0abfc', accent: '#701a75', background: '#fdf4ff', text: '#4a044e', font: 'sans-serif' },
  { id: 'daisy', name: 'Daisy', primary: '#ffffff', secondary: '#f3f4f6', accent: '#111827', background: '#f9fafb', text: '#1f2937', font: 'sans-serif' },
  { id: 'lavender', name: 'Lavender', primary: '#8b5cf6', secondary: '#a78bfa', accent: '#4c1d95', background: '#f5f3ff', text: '#2e1065', font: 'serif' },
  { id: 'cherry', name: 'Cherry Blossom', primary: '#fda4af', secondary: '#fecdd3', accent: '#9f1239', background: '#fff1f2', text: '#4c0519', font: 'sans-serif' },
  { id: 'peony', name: 'Peony', primary: '#f472b6', secondary: '#f9a8d4', accent: '#831843', background: '#fdf2f8', text: '#500724', font: 'serif' },
  { id: 'lotus', name: 'Lotus', primary: '#2dd4bf', secondary: '#5eead4', accent: '#134e4a', background: '#f0fdfa', text: '#042f2e', font: 'serif' },
  { id: 'hibiscus', name: 'Hibiscus', primary: '#ef4444', secondary: '#f87171', accent: '#7f1d1d', background: '#fef2f2', text: '#450a0a', font: 'sans-serif' },
  { id: 'jasmine', name: 'Jasmine', primary: '#fef3c7', secondary: '#fde68a', accent: '#92400e', background: '#fffbeb', text: '#451a03', font: 'serif' },
  { id: 'marigold', name: 'Marigold', primary: '#f59e0b', secondary: '#fbbf24', accent: '#78350f', background: '#fff7ed', text: '#431407', font: 'sans-serif' },
  { id: 'poppy', name: 'Poppy', primary: '#dc2626', secondary: '#ef4444', accent: '#7f1d1d', background: '#fef2f2', text: '#450a0a', font: 'serif' },
  { id: 'violet', name: 'Violet', primary: '#7c3aed', secondary: '#8b5cf6', accent: '#4c1d95', background: '#f5f3ff', text: '#2e1065', font: 'sans-serif' },
  { id: 'iris', name: 'Iris', primary: '#4f46e5', secondary: '#6366f1', accent: '#312e81', background: '#eef2ff', text: '#1e1b4b', font: 'serif' },
  { id: 'magnolia', name: 'Magnolia', primary: '#fafaf9', secondary: '#f5f5f4', accent: '#44403c', background: '#fffafb', text: '#1c1917', font: 'serif' },
  { id: 'hydrangea', name: 'Hydrangea', primary: '#3b82f6', secondary: '#60a5fa', accent: '#1e3a8a', background: '#eff6ff', text: '#172554', font: 'sans-serif' },
  { id: 'camellia', name: 'Camellia', primary: '#be123c', secondary: '#e11d48', accent: '#4c0519', background: '#fff1f2', text: '#881337', font: 'serif' },
  { id: 'azalea', name: 'Azalea', primary: '#ec4899', secondary: '#f472b6', accent: '#831843', background: '#fdf2f8', text: '#500724', font: 'sans-serif' },
];
