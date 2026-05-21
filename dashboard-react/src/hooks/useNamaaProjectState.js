import { useEffect, useState } from 'react';
import { markReactDashboardOpened, readNamaaProjectState, subscribeToProjectState } from '../utils/projectStateBridge.js';

export function useNamaaProjectState() {
  const [project, setProject] = useState(() => readNamaaProjectState());

  useEffect(() => {
    markReactDashboardOpened();
    return subscribeToProjectState(setProject);
  }, []);

  return project;
}
