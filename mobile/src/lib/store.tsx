import * as React from 'react';

import { devices, initialGoals, mealPlan, notifications, type Goal, type Notification } from '@/lib/data';

type LeonaState = {
  goals: Goal[];
  toggleGoal: (id: string) => void;
  addGoal: (title: string) => void;
  eaten: Record<string, boolean>;
  toggleEaten: (mealId: string) => void;
  notifications: Notification[];
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;
  connected: Record<string, boolean>;
  toggleDevice: (id: string) => void;
};

const LeonaContext = React.createContext<LeonaState | null>(null);

/** In-memory app state for the template. Swap for your own store or API. */
export function LeonaProvider({ children }: { children: React.ReactNode }) {
  const [goals, setGoals] = React.useState(initialGoals);
  const [eaten, setEaten] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(mealPlan.flatMap((s) => s.items.map((i) => [i.meal, i.done])))
  );
  const [items, setItems] = React.useState(notifications);
  const [connected, setConnected] = React.useState<Record<string, boolean>>({ [devices[0].id]: true });

  const value = React.useMemo<LeonaState>(
    () => ({
      goals,
      toggleGoal: (id) => setGoals((g) => g.map((x) => (x.id === id ? { ...x, done: !x.done } : x))),
      addGoal: (title) => setGoals((g) => [{ id: `g${Date.now()}`, title, done: false }, ...g]),
      eaten,
      toggleEaten: (id) => setEaten((e) => ({ ...e, [id]: !e[id] })),
      notifications: items,
      dismissNotification: (id) => setItems((n) => n.filter((x) => x.id !== id)),
      clearNotifications: () => setItems([]),
      connected,
      toggleDevice: (id) => setConnected((c) => ({ ...c, [id]: !c[id] })),
    }),
    [goals, eaten, items, connected]
  );

  return <LeonaContext.Provider value={value}>{children}</LeonaContext.Provider>;
}

export function useLeona() {
  const ctx = React.useContext(LeonaContext);
  if (!ctx) throw new Error('useLeona must be used inside <LeonaProvider>');
  return ctx;
}
