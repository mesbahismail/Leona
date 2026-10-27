import { images, type ImageAsset } from '@/lib/images';

// Mock data for the template. Replace with your API / store.

export const user = {
  firstName: 'Ismail',
  name: 'Frieda Wirtz',
  achievement: 'Lost 14 kg in a month',
  avatar: images.avatar,
};

export const today = 'July 17, 2024';

export const dayTabs = ['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const health = {
  steps: 12430,
  stepsBars: [0.48, 0.78, 0.98, 0.64, 0.48, 0.24, 0.78, 0.6],
  heartRate: 122,
  calories: { consumed: 350, goal: 1000 },
  oxygen: 93,
  nextWorkout: { title: 'Daily evening workout', time: '16:00 - 17:00', startsIn: 'In 15 min' },
};

export const calorieTracker = { consumed: 5000, goal: 10000, hoursLeft: 4 };

export type Exercise = {
  id: string;
  name: string;
  sets: number;
  reps: number;
  rest: number;
  image: ImageAsset;
};

export type ProgramItem = Exercise | { id: string; restMinutes: number };

export const exercises: Record<string, Exercise> = {
  'pull-ups': { id: 'pull-ups', name: 'Pull-ups', sets: 3, reps: 10, rest: 90, image: images.exPullUps },
  'reverse-flyers': { id: 'reverse-flyers', name: 'Reverse Flyers', sets: 4, reps: 10, rest: 90, image: images.exReverseFlyers },
  'rear-delt-pull': { id: 'rear-delt-pull', name: 'Rear Delt Pull', sets: 4, reps: 10, rest: 90, image: images.exRearDeltPull },
  'bent-over-rows': { id: 'bent-over-rows', name: 'Bent Over Barbell Rows', sets: 4, reps: 10, rest: 90, image: images.exBentOverRows },
  'barbell-deadlift': { id: 'barbell-deadlift', name: 'Barbell Deadlift', sets: 4, reps: 10, rest: 90, image: images.exBarbellDeadlift },
  'barbell-curls': { id: 'barbell-curls', name: 'Barbell Curls', sets: 4, reps: 10, rest: 90, image: images.exBarbellCurls },
  'leg-raises': { id: 'leg-raises', name: 'Leg raises', sets: 4, reps: 10, rest: 90, image: images.exLegRaises },
};

export type Program = {
  id: string;
  name: string;
  sets: number;
  minutes: number;
  image: ImageAsset;
  items: ProgramItem[];
};

export const programs: Program[] = [
  {
    id: 'back-biceps',
    name: 'Back & Biceps',
    sets: 12,
    minutes: 50,
    image: images.programBackBiceps,
    items: [
      exercises['pull-ups'],
      exercises['reverse-flyers'],
      { id: 'rest-1', restMinutes: 5 },
      exercises['rear-delt-pull'],
      exercises['bent-over-rows'],
      { id: 'rest-2', restMinutes: 5 },
      exercises['barbell-deadlift'],
      exercises['barbell-curls'],
    ],
  },
  {
    id: 'upper-body',
    name: 'Upper Body Power',
    sets: 16,
    minutes: 60,
    image: images.programBackBiceps,
    items: [exercises['pull-ups'], exercises['bent-over-rows'], exercises['barbell-curls']],
  },
  {
    id: 'core-burn',
    name: 'Core Burn',
    sets: 10,
    minutes: 35,
    image: images.programBackBiceps,
    items: [exercises['leg-raises'], exercises['barbell-deadlift']],
  },
];

export const categories = [
  { id: 'warm-up', name: 'Warm up', image: images.catWarmUp },
  { id: 'cardio', name: 'Cardio', image: images.catCardio },
  { id: 'weightlifting', name: 'Weightlifting', image: images.catWeightlifting },
  { id: 'cross-fit', name: 'Cross fit', image: images.catCrossfit },
  { id: 'stamina', name: 'Stamina', image: images.catStamina },
  { id: 'meditation', name: 'Meditation', image: images.catMeditation },
];

export type Meal = {
  id: string;
  name: string;
  kcal: number;
  grams: number;
  image: ImageAsset;
  hero: ImageAsset[];
  minutes: number;
  rating: number;
  nutrients: { label: string; value: string }[];
};

const nutrients = (p: number, c: number, f: number, fi: number, s: number, salt: number) => [
  { label: 'Protein', value: `${p}g` },
  { label: 'Carbs', value: `${c}g` },
  { label: 'Fat', value: `${f}g` },
  { label: 'Fiber', value: `${fi}g` },
  { label: 'Sugar', value: `${s}g` },
  { label: 'Salt', value: `${salt}g` },
];

export const meals: Record<string, Meal> = {
  pancakes: {
    id: 'pancakes',
    name: 'Pancakes',
    kcal: 500,
    grams: 300,
    image: images.foodPancakes,
    hero: [images.foodPancakesHero, images.foodPancakes, images.foodPancakesHero, images.foodPancakes],
    minutes: 25,
    rating: 3.5,
    nutrients: nutrients(20, 28, 7, 2, 9, 1),
  },
  'mashed-eggs': {
    id: 'mashed-eggs',
    name: 'Mashed Eggs',
    kcal: 300,
    grams: 200,
    image: images.foodMashedEggs,
    hero: [images.foodMashedEggs],
    minutes: 10,
    rating: 4.5,
    nutrients: nutrients(13, 2, 11, 0, 1, 1),
  },
  'fried-chicken-rice': {
    id: 'fried-chicken-rice',
    name: 'Fried Chicken & Rice',
    kcal: 400,
    grams: 250,
    image: images.foodFriedChickenRice,
    hero: [images.foodFriedChickenRice],
    minutes: 35,
    rating: 4,
    nutrients: nutrients(18, 32, 9, 2, 1, 1),
  },
  'caesar-salad': {
    id: 'caesar-salad',
    name: 'Caesar Salad',
    kcal: 300,
    grams: 250,
    image: images.foodCaesarSalad,
    hero: [images.foodCaesarSalad],
    minutes: 15,
    rating: 4,
    nutrients: nutrients(9, 8, 14, 3, 3, 1),
  },
  'egg-whites': {
    id: 'egg-whites',
    name: '3 Egg Whites',
    kcal: 51,
    grams: 100,
    image: images.foodMashedEggs,
    hero: [images.foodMashedEggs],
    minutes: 5,
    rating: 3.5,
    nutrients: nutrients(11, 1, 0, 0, 1, 0),
  },
};

export const mealPlan = [
  { section: 'Breakfast', items: [{ meal: 'pancakes', done: true }, { meal: 'mashed-eggs', done: false }] },
  { section: 'Lunch', items: [{ meal: 'fried-chicken-rice', done: false }, { meal: 'caesar-salad', done: false }] },
  { section: 'Snack', items: [{ meal: 'egg-whites', done: false }] },
];

export type ScheduleEvent = {
  id: string;
  title: string;
  start: number; // hours, 24h
  end: number;
  time: string;
  tone: 'success' | 'danger' | 'warning';
  compact?: boolean;
};

export const schedule: ScheduleEvent[] = [
  { id: 'e1', title: 'Daily evening workout', start: 9.05, end: 10.0, time: '16:00 - 17:00', tone: 'success' },
  { id: 'e2', title: 'Daily evening workout', start: 10.35, end: 11.5, time: '16:00 - 17:00', tone: 'danger' },
  { id: 'e3', title: 'Daily evening workout', start: 12.05, end: 12.5, time: '16:00 - 17:00', tone: 'success', compact: true },
  { id: 'e4', title: 'Daily evening workout', start: 13.35, end: 14.4, time: '16:00 - 17:00', tone: 'warning' },
  { id: 'e5', title: 'Mobility & stretching', start: 15.2, end: 16.0, time: '15:12 - 16:00', tone: 'success' },
];

export const goalOptions = [
  { id: 'grow-muscles', name: 'Grow muscles', image: images.goalGrowMuscles },
  { id: 'build-stamina', name: 'Build stamina', image: images.goalBuildStamina },
  { id: 'lose-weight', name: 'Lose weight', image: images.goalLoseWeight },
  { id: 'inner-peace', name: 'Inner peace', image: images.goalInnerPeace },
];

export type Goal = { id: string; title: string; done: boolean };

export const initialGoals: Goal[] = [
  { id: 'g1', title: 'Reach 25kg chest max', done: false },
  { id: 'g2', title: 'Gain 3kg of muscle', done: false },
  { id: 'g3', title: 'Run 5 km under 30 min', done: false },
  { id: 'g4', title: 'Reach 20kg chest max', done: true },
  { id: 'g5', title: 'Gain 1kg of muscle', done: true },
  { id: 'g6', title: 'Eat protein with every meal', done: true },
  { id: 'g7', title: 'Train 4 times a week', done: true },
];

export type DeviceKind = 'watch' | 'earpods' | 'ipod';
export const devices: { id: string; name: string; kind: DeviceKind; status: string }[] = [
  { id: 'd1', name: 'Apple Watch 5', kind: 'watch', status: 'Available' },
  { id: 'd2', name: 'Ear Pods', kind: 'earpods', status: 'Available' },
  { id: 'd3', name: 'iPod', kind: 'ipod', status: 'Available' },
];

export type Notification =
  | { id: string; kind: 'workout'; title: string; time: string; program: string }
  | { id: string; kind: 'meal'; title: string; time: string; meal: string }
  | { id: string; kind: 'goal'; title: string; time: string; goal: string }
  | { id: string; kind: 'reminder'; title: string; time: string };

export const notifications: Notification[] = [
  { id: 'n1', kind: 'workout', title: 'Time for your workout', time: 'Today • 12:34 AM', program: 'back-biceps' },
  { id: 'n2', kind: 'meal', title: 'Breakfast time', time: 'Today • 12:34 AM', meal: 'mashed-eggs' },
  { id: 'n3', kind: 'goal', title: 'New goal reached!', time: 'Today • 12:34 AM', goal: 'Gain 1kg of muscle' },
  {
    id: 'n4',
    kind: 'reminder',
    title: 'Make sure to get at least 30 min of rest between meals and workouts',
    time: 'Today • 12:34 AM',
  },
  { id: 'n5', kind: 'meal', title: 'Dinner time', time: 'Today • 12:34 AM', meal: 'caesar-salad' },
];

export const heights = Array.from({ length: 81 }, (_, i) => 140 + i); // cm
export const weights = Array.from({ length: 121 }, (_, i) => 40 + i); // kg
