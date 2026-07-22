import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { Tasks } from './pages/tasks/tasks';
import { Statistics } from './pages/statistics/statistics';
import { Settings } from './pages/settings/settings';

export const routes: Routes = [

  {
    path: '',
    component: Dashboard
  },

  {
    path: 'tasks',
    component: Tasks
  },

  {
    path: 'statistics',
    component: Statistics
  },

  {
    path: 'settings',
    component: Settings
  },

  {
    path: '**',
    redirectTo: ''
  }

];