import type { IconSvgElement } from '@hugeicons/react-native';

// Custom icons in Hugeicons' element format so they render through <Icon />.
// Tab icons compose Hugeicons glyphs into the shapes used in the Leona design.

const stroke = { stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const heart =
  'M19.4626 3.99352C16.7809 2.3486 14.4404 3.01148 13.0344 4.06738C12.4578 4.50033 12.1696 4.7168 12 4.7168C11.8304 4.7168 11.5422 4.50033 10.9656 4.06738C9.55962 3.01148 7.21909 2.3486 4.53744 3.99352C1.01807 6.1523 0.221719 13.2742 8.33953 19.2827C9.88572 20.4272 10.6588 20.9994 12 20.9994C13.3412 20.9994 14.1143 20.4272 15.6605 19.2827C23.7783 13.2742 22.9819 6.1523 19.4626 3.99352Z';
const pulse = 'M17 12.5H15L13.5 10.5L11.5 14.5L9 9L7.5 12.5H5';
const muscle =
  'M2.01792 20.3051C3.14656 21.9196 8.05942 23.1871 10.3797 20.1645C12.8894 21.3649 17.0289 20.9928 20.3991 19.1134C20.8678 18.8521 21.3112 18.5222 21.5827 18.0593C22.1957 17.0143 22.2102 15.5644 21.0919 13.4251C19.2274 8.77072 15.874 4.68513 14.5201 3.04212C14.2421 2.78865 12.4687 2.42868 11.3872 2.08279C10.9095 1.93477 10.02 1.83664 8.95612 3.23862C8.45176 3.90329 6.16059 5.5357 9.06767 6.63346C9.51805 6.74806 9.84912 6.95939 11.9038 6.58404C12.1714 6.53761 12.8395 6.58404 13.3103 7.41041L14.2936 8.81662C14.3851 8.94752 14.4445 9.09813 14.4627 9.25682C14.635 10.7557 14.6294 12.6323 15.4651 13.5826C14.1743 12.6492 10.8011 11.5406 8.2595 14.6951M2.00189 12.94C3.21009 11.791 6.71197 9.97592 10.4179 12.5216';

/** Heart-rate monitor: heart with a pulse inside a rounded square. */
export const HealthTabIcon: IconSvgElement = [
  ['rect', { x: '2.5', y: '2.5', width: '19', height: '19', rx: '5', strokeWidth: '1.5', ...stroke }],
  ['path', { d: heart, transform: 'translate(5.5 6) scale(0.54)', strokeWidth: '2.8', ...stroke }],
  ['path', { d: pulse, transform: 'translate(0.5 0)', strokeWidth: '1.3', ...stroke }],
];

/** Calendar with a flexed arm: the workout schedule. */
export const ScheduleTabIcon: IconSvgElement = [
  ['path', { d: 'M16 2V6M8 2V6', strokeWidth: '1.5', ...stroke }],
  [
    'path',
    {
      d: 'M13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4Z',
      strokeWidth: '1.5',
      ...stroke,
    },
  ],
  ['path', { d: muscle, transform: 'translate(6.6 8.4) scale(0.47)', strokeWidth: '3.2', ...stroke }],
];

/** Flexed arm holding a dumbbell: exercises. */
export const ExercisesTabIcon: IconSvgElement = [
  ['path', { d: muscle, transform: 'translate(0 2.2) scale(0.92)', strokeWidth: '1.6', ...stroke }],
  ['rect', { x: '7.6', y: '0.9', width: '2.6', height: '4.2', rx: '1', strokeWidth: '1.3', ...stroke }],
  ['rect', { x: '14.2', y: '0.9', width: '2.6', height: '4.2', rx: '1', strokeWidth: '1.3', ...stroke }],
  ['path', { d: 'M10.2 3H14.2', strokeWidth: '1.3', ...stroke }],
];

/** Three outlined dots, as in the device list. */
export const MoreDotsIcon: IconSvgElement = [
  ['circle', { cx: '4.5', cy: '12', r: '1.9', strokeWidth: '1.5', stroke: 'currentColor' }],
  ['circle', { cx: '12', cy: '12', r: '1.9', strokeWidth: '1.5', stroke: 'currentColor' }],
  ['circle', { cx: '19.5', cy: '12', r: '1.9', strokeWidth: '1.5', stroke: 'currentColor' }],
];

/** Single-colour Google "G" (Simple Icons, CC0). */
export const GoogleGIcon: IconSvgElement = [
  [
    'path',
    {
      d: 'M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z',
      fill: 'currentColor',
      stroke: 'none',
    },
  ],
];
