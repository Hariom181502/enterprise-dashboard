import { Routes } from '@angular/router';
import { AuthGuard } from '../../core/guards/auth.guard';

export const USER_ROUTES: Routes = [
  {
    path: '',
    canActivate: [AuthGuard],
    children: [
      // Add user routes here
    ]
  }
];
