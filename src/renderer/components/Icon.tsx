export type IconName =
  | 'back'
  | 'forward'
  | 'reload'
  | 'stop'
  | 'home'
  | 'plus'
  | 'close'
  | 'settings'
  | 'spark'
  | 'bookmark'
  | 'grid'
  | 'search'
  | 'shield'
  | 'moon'
  | 'menu'
  | 'external';

interface IconProps {
  name: IconName;
  size?: number;
}

const paths: Record<IconName, string[]> = {
  back: ['M15 5 8 12l7 7', 'M9 12h12'],
  forward: ['m9 5 7 7-7 7', 'M3 12h12'],
  reload: ['M20 6v5h-5', 'M4.8 15a8 8 0 0 0 13.4 2', 'M3.9 18v-5h5', 'M19.2 9A8 8 0 0 0 5.8 7'],
  stop: ['M7 7h10v10H7z'],
  home: ['M4 11.5 12 5l8 6.5', 'M6.5 10.5V20h11v-9.5', 'M10 20v-5h4v5'],
  plus: ['M12 5v14', 'M5 12h14'],
  close: ['M6 6l12 12', 'M18 6 6 18'],
  settings: [
    'M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6z',
    'M19.4 15a1.7 1.7 0 0 0 .34 1.88l.04.04a2 2 0 0 1-2.83 2.83l-.04-.04A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.56V21a2 2 0 0 1-4 0v-.04A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.88.34l-.04.04a2 2 0 0 1-2.83-2.83l.04-.04A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1H3a2 2 0 0 1 0-4h.04A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88l-.04-.04a2 2 0 0 1 2.83-2.83l.04.04A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.56V3a2 2 0 0 1 4 0v.04a1.7 1.7 0 0 0 1 1.56 1.7 1.7 0 0 0 1.88-.34l.04-.04a2 2 0 0 1 2.83 2.83l-.04.04A1.7 1.7 0 0 0 19.4 9c.1.37.31.7.61.94.3.24.68.36 1.06.35H21a2 2 0 0 1 0 4h-.04A1.7 1.7 0 0 0 19.4 15z',
  ],
  spark: ['M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3z'],
  bookmark: ['M7 4h10v16l-5-3-5 3V4z'],
  grid: ['M5 5h5v5H5z', 'M14 5h5v5h-5z', 'M5 14h5v5H5z', 'M14 14h5v5h-5z'],
  search: ['M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z', 'M16 16l5 5'],
  shield: ['M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z'],
  moon: ['M20 15.2A8.5 8.5 0 0 1 8.8 4 7 7 0 1 0 20 15.2z'],
  menu: ['M5 7h14', 'M5 12h14', 'M5 17h14'],
  external: ['M14 4h6v6', 'M20 4 10 14', 'M20 14v6H4V4h6'],
};

export const Icon = ({ name, size = 18 }: IconProps) => (
  <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    {paths[name].map((path) => (
      <path key={path} d={path} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    ))}
  </svg>
);
