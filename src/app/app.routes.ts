import type { Routes } from '@angular/router';
import { TestComponent } from './test/test.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'test' },
  { path: 'test', component: TestComponent },
];
