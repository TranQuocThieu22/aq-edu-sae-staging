import { IActivityPlan } from '@/interfaces/activityPlan';
import { createGenericStore } from 'aq-fe-framework/stores';

interface I {
  ActivityPlan?: IActivityPlan;
}

const useStore = createGenericStore<I>({
  initialState: { ActivityPlan: {} },
  storageKey: 'useS_Shared_ActivityPlan',
});

export default function useS_Shared_ActivityPlan() {
  const store = useStore();
  return {
    ...store,
  };
}
