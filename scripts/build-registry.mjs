#!/usr/bin/env node
// Builds the Leona shadcn registry from the Expo app in `mobile/`.
//
//   REGISTRY_URL=https://your-domain.com node scripts/build-registry.mjs
//
// 1. copies the template images to public/leona (served as remote images),
// 2. writes registry/leona/lib/images.ts, a copy of lib/images.ts that points at them,
// 3. writes registry.json, deriving dependencies and registry links from each file's imports,
// 4. runs `shadcn build` into public/r.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const URL = (process.env.REGISTRY_URL || 'http://localhost:3000').replace(/\/$/, '');
const SRC = 'mobile/src';

const read = (file) => readFileSync(path.join(ROOT, file), 'utf8');
const write = (file, content) => {
  mkdirSync(path.dirname(path.join(ROOT, file)), { recursive: true });
  writeFileSync(path.join(ROOT, file), content);
};

// ---------------------------------------------------------------------------
// Images: shadcn items carry text only, so registry installs load them remotely.

cpSync(path.join(ROOT, 'mobile/assets/images'), path.join(ROOT, 'public/leona'), { recursive: true });

const REMOTE_IMAGES = 'registry/leona/lib/images.ts';
write(
  REMOTE_IMAGES,
  read(`${SRC}/lib/images.ts`)
    .replace(
      /^\/\/ Every image.*$/m,
      `// Every image the template uses, cropped from the Leona design and hosted at ${URL}/leona.\n` +
        `// For offline builds, download them into assets/images and switch to require('../../assets/images/<file>').`
    )
    .replace(/require\('\.\.\/\.\.\/assets\/images\/([^']+)'\)/g, `{ uri: '${URL}/leona/$1' }`)
);

// ---------------------------------------------------------------------------
// Items

const ui = {
  text: ['Text', 'Poppins typography with display, title, heading, label and muted variants. Parents set child text styles through TextClassContext.'],
  button: ['Button', 'Pill button with default, secondary, muted, outline, ghost and link variants, plus iOS haptics on press.'],
  input: ['Input', 'Rounded text field with the Leona border and placeholder colours.'],
  icon: ['Icon', 'Hugeicons wrapper that takes its colour from a text-* class on iOS, Android and web.'],
  card: ['Card', 'Card surface with header, title, description, content and footer parts.'],
  checkbox: ['Checkbox', 'Rounded checkbox with a yellow checked state.'],
  separator: ['Separator', 'Horizontal or vertical hairline divider.'],
  badge: ['Badge', 'Pill badge in default, secondary, accent, soft and outline variants, including a dot size.'],
  progress: ['Progress', 'Animated progress bar used by the sign-up steps.'],
};

const lib = {
  utils: ['Utils', 'The cn() helper: clsx plus tailwind-merge.'],
  theme: ['Theme colours', 'JS copy of the Leona tokens for SVG, gradients and navigation themes.'],
  insets: ['Insets', 'Safe-area insets, with iPhone-sized fallbacks for the web preview.'],
  interop: ['NativeWind interop', 'Registers className support for expo-image, LinearGradient and Reanimated views.'],
  images: ['Images', 'Every template image, loaded from the registry host.'],
  data: ['Mock data', 'User, health metrics, programs, meals, schedule, goals, devices and notifications.'],
  store: ['App state', 'React context for goals, eaten meals, notifications and connected devices.'],
};

const components = {
  icons: ['Leona icons', 'Custom tab bar icons (health, schedule, exercises), the more-dots icon and the Google G.'],
  screen: ['Screen', 'Full-screen gradient background with safe-area padding and an optional scroll view.'],
  'app-header': ['App header', 'Back chevron, centred uppercase title and an optional right-hand text action.'],
  'date-header': ['Date header', 'Calendar date on the left and a notification bell with an unread dot.'],
  'page-title': ['Page title', 'Large page title with a slot for round action buttons.'],
  fab: ['Fab', 'Round yellow action button.'],
  'section-label': ['Section label', 'Uppercase muted label followed by a rule that fills the row.'],
  'media-row': ['Media row', 'Card row with a thumbnail, title and meta line, used for exercises, meals and programs.'],
  'day-tabs': ['Day tabs', 'Horizontally scrolling day selector with a yellow active pill.'],
  'tab-bar': ['Tab bar', 'Rounded bottom tab bar with a sliding yellow indicator.'],
  'device-row': ['Device row', 'Paired device row with a connect pill or a more-options button.'],
  charts: ['Health charts', 'Step bars, heart-rate wave, oxygen area chart and calorie ring, drawn with react-native-svg.'],
  'wave-gauge': ['Wave gauge', 'Animated liquid-fill circle for calorie progress.'],
  'pin-input': ['PIN input', 'Four-digit PIN entry with round cells.'],
  'value-picker': ['Value picker', 'Snapping horizontal number picker with a highlighted pill, used for height and weight.'],
  'modal-card': ['Modal card', 'Blurred backdrop, zoom-in card and close button for transparent modal routes.'],
  'device-chrome': ['Device chrome', 'iOS status bar and home indicator drawn on web, so the preview looks like an iPhone.'],
};

const screens = [
  ['root-layout', 'Root layout', 'Loads Poppins, keeps the splash screen up, sets the dark navigation theme and declares the stack with its modal routes.', ['_layout.tsx']],
  ['welcome-screen', 'Welcome screen', 'Full-bleed hero with the Leona logo, tagline and Join us / Login buttons.', ['index.tsx']],
  ['login-screen', 'Login screen', 'Username and password login with forgot password and Google sign-in.', ['login.tsx']],
  ['recover-password-screen', 'Recover password screen', 'Four-digit PIN entry for password recovery.', ['recover-password.tsx']],
  ['new-password-screen', 'New password screen', 'Create a new password with matching validation.', ['new-password.tsx']],
  ['sign-up-flow', 'Sign-up flow', 'Four steps with a shared header and progress bar: account, body info, goals and device pairing.', ['sign-up/_layout.tsx', 'sign-up/index.tsx', 'sign-up/info.tsx', 'sign-up/goal.tsx', 'sign-up/device.tsx']],
  ['tabs-layout', 'Tabs layout', 'Five-tab navigator using the Leona tab bar.', ['(tabs)/_layout.tsx']],
  ['home-screen', 'Home screen', 'Health dashboard: steps with a route map, heart rate, next workout, calories ring and oxygen levels.', ['(tabs)/home.tsx'], ['tabs-layout']],
  ['schedule-screen', 'Schedule screen', 'Day timeline with coloured workout blocks and a live current-time line.', ['(tabs)/schedule.tsx'], ['tabs-layout']],
  ['nutrition-screen', 'Nutrition screen', 'Meals grouped by breakfast, lunch and snack, with an eaten toggle per meal.', ['(tabs)/nutrition.tsx'], ['tabs-layout']],
  ['exercises-screen', 'Exercises screen', 'Searchable grid of workout categories.', ['(tabs)/exercises.tsx'], ['tabs-layout']],
  ['profile-screen', 'Profile screen', 'Avatar, achievement badge and a settings menu.', ['(tabs)/profile.tsx'], ['tabs-layout']],
  ['notifications-screen', 'Notifications screen', 'Timeline of workout, meal, goal and reminder notifications with actions.', ['notifications.tsx']],
  ['goals-screen', 'Goals screen', 'Pending and done goals with toggles and inline add.', ['goals.tsx']],
  ['devices-screen', 'Devices screen', 'Paired devices with pairing mode and an action sheet per device.', ['devices.tsx']],
  ['add-workout-screen', 'Add workout screen', 'Pick an exercise, a program, sets and reps.', ['add-workout.tsx']],
  ['program-screen', 'Program screen', 'Workout program with a photo header, exercises and rest breaks.', ['program/[id].tsx']],
  ['meal-modal', 'Meal modal', 'Meal details with a photo carousel, nutrients grid and add to meals.', ['meal/[id].tsx']],
  ['calories-modal', 'Calories modal', 'Animated wave gauge with calories eaten, remaining and hours left.', ['calories.tsx']],
];

// ---------------------------------------------------------------------------
// Dependencies from imports

const SKIP = new Set(['react', 'react-native', 'react-dom']);
const PEERS = {
  '@hugeicons/react-native': ['react-native-svg'],
  'react-native-reanimated': ['react-native-worklets'],
};
const IMPORT = /(?:from\s*|import\s*|require\(\s*)['"]([^'"]+)['"]/g;

function scan(files) {
  const dependencies = new Set();
  const local = new Set();
  for (const file of files) {
    for (const [, spec] of read(file).matchAll(IMPORT)) {
      const item = /^@\/(?:components\/(?:ui|leona)|lib)\/([\w-]+)$/.exec(spec);
      if (item) local.add(item[1]);
      else if (!spec.startsWith('.') && !spec.startsWith('@/')) {
        const parts = spec.split('/');
        const pkg = spec.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0];
        if (SKIP.has(pkg)) continue;
        dependencies.add(pkg);
        for (const peer of PEERS[pkg] ?? []) dependencies.add(peer);
      }
    }
  }
  return { dependencies: [...dependencies].sort(), local: [...local].sort() };
}

const ref = (name) => `${URL}/r/${name}.json`;
const items = [];

function add({ name, type, title, description, files, extra = [], ...rest }) {
  const { dependencies, local } = scan(files.map((f) => f.path));
  items.push({
    name,
    type,
    title,
    description,
    ...(dependencies.length && { dependencies }),
    ...((local.length || extra.length) && { registryDependencies: [...new Set([...local, ...extra])].map(ref) }),
    files,
    ...rest,
  });
}

// Theme: CSS variables + Tailwind v3 config, for adding Leona to an existing NativeWind app.
const vars = Object.fromEntries(
  [...read(`${SRC}/global.css`).matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()])
);
const color = (k) => `hsl(var(--${k}))`;
const pair = (k) => ({ DEFAULT: color(k), foreground: color(`${k}-foreground`) });
items.push({
  name: 'leona-theme',
  type: 'registry:theme',
  title: 'Leona theme',
  description: 'Dark charcoal and amber palette, Poppins font families and 16px radius, as shadcn CSS variables. Dark only.',
  cssVars: { light: vars, dark: vars },
  tailwind: {
    config: {
      theme: {
        extend: {
          colors: {
            border: color('border'),
            input: color('input'),
            ring: color('ring'),
            background: color('background'),
            foreground: color('foreground'),
            ...Object.fromEntries(
              ['primary', 'secondary', 'destructive', 'muted', 'accent', 'popover', 'card'].map((k) => [k, pair(k)])
            ),
            subtle: color('subtle'),
            placeholder: color('placeholder'),
            success: color('success'),
            info: color('info'),
          },
          fontFamily: {
            light: ['Poppins_300Light'],
            normal: ['Poppins_400Regular'],
            medium: ['Poppins_500Medium'],
            semibold: ['Poppins_600SemiBold'],
            bold: ['Poppins_700Bold'],
          },
          borderRadius: { lg: 'var(--radius)', md: 'calc(var(--radius) - 4px)', sm: 'calc(var(--radius) - 8px)' },
        },
      },
    },
  },
  docs: 'Leona maps font weights to Poppins families, so set corePlugins: { fontWeight: false } and darkMode: "class" in tailwind.config.js.',
});

// Config: NativeWind setup files for a fresh `create-expo-app` project.
items.push({
  name: 'leona-config',
  type: 'registry:item',
  title: 'Leona NativeWind config',
  description: 'tailwind.config.js, babel.config.js, metro.config.js, src/global.css and NativeWind types for a new Expo app.',
  dependencies: ['nativewind', 'tailwindcss-animate', 'react-native-reanimated', 'react-native-worklets', 'react-native-safe-area-context'],
  devDependencies: ['tailwindcss@^3.4.17', 'babel-preset-expo'],
  files: [
    ['tailwind.config.js', '~/tailwind.config.js'],
    ['babel.config.js', '~/babel.config.js'],
    ['metro.config.js', '~/metro.config.js'],
    ['nativewind-env.d.ts', '~/nativewind-env.d.ts'],
    ['src/global.css', '~/src/global.css'],
  ].map(([file, target]) => ({ path: `mobile/${file}`, type: 'registry:file', target })),
});

for (const [name, [title, description]] of Object.entries(lib)) {
  const file = name === 'images' ? REMOTE_IMAGES : `${SRC}/lib/${name}.${name === 'store' ? 'tsx' : 'ts'}`;
  add({ name, type: 'registry:lib', title, description, files: [{ path: file, type: 'registry:lib' }] });
}
for (const [name, [title, description]] of Object.entries(ui)) {
  add({ name, type: 'registry:ui', title, description, files: [{ path: `${SRC}/components/ui/${name}.tsx`, type: 'registry:ui' }] });
}
for (const [name, [title, description]] of Object.entries(components)) {
  add({
    name,
    type: 'registry:component',
    title,
    description,
    files: [{ path: `${SRC}/components/leona/${name}.tsx`, type: 'registry:component' }],
  });
}
for (const [name, title, description, routes, extra] of screens) {
  add({
    name,
    type: 'registry:block',
    title,
    description,
    extra,
    categories: ['screens'],
    files: routes.map((route) => ({ path: `${SRC}/app/${route}`, type: 'registry:file', target: `app/${route}` })),
  });
}

items.push({
  name: 'leona-fitness-template',
  type: 'registry:block',
  title: 'Leona fitness template',
  description:
    'The full Leona fitness and health iOS app: 20 screens covering onboarding, sign-up, health dashboard, schedule, nutrition, exercises, programs, goals, devices and notifications.',
  registryDependencies: ['leona-config', ...screens.map(([name]) => name)].map(ref),
  categories: ['templates'],
  docs:
    'Set "userInterfaceStyle": "dark" in app.json. Images load from the registry host; copy them into assets/images for offline builds. Run `npx expo install --fix` if Expo reports version mismatches.',
});

// Every local import must point at an item in this registry.
const names = new Set(items.map((i) => i.name));
for (const item of items)
  for (const dep of item.registryDependencies ?? []) {
    const name = dep.slice(`${URL}/r/`.length, -'.json'.length);
    if (!names.has(name)) throw new Error(`${item.name} depends on unknown item "${name}"`);
  }

write(
  'registry.json',
  JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry.json',
      name: 'leona',
      homepage: URL,
      items,
    },
    null,
    2
  ) + '\n'
);

// ---------------------------------------------------------------------------

const bin = path.join(ROOT, 'node_modules/.bin/shadcn');
if (!existsSync(bin)) throw new Error('Run `npm install` first: the shadcn CLI is a dev dependency.');
const result = spawnSync(bin, ['build', 'registry.json', '--output', 'public/r'], { cwd: ROOT, stdio: 'inherit' });
if (result.status !== 0) process.exit(result.status ?? 1);
console.log(`\n${items.length} items → public/r (registry URL ${URL})`);
