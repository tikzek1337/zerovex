export interface TabSleepPlan {
  enabled: boolean;
  idleMinutes: number;
}

export const defaultTabSleepPlan: TabSleepPlan = {
  enabled: false,
  idleMinutes: 20,
};
