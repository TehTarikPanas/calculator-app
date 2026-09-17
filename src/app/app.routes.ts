import { Routes } from '@angular/router';
import { BmiComponent } from './bmi/bmi.component';
import { NotSupportedComponent } from './not-supported/not-supported.component';
import { DeviceGuard } from './device-guard';

export const routes: Routes = [
  { path: '', component: BmiComponent, canActivate: [DeviceGuard] },
  { path: 'not-supported', component: NotSupportedComponent }
];
