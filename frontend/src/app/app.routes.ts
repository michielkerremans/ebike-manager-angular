import { Routes } from '@angular/router';
import { OverviewComponent } from './overview/overview.component';
import { DetailsComponent } from './details/details.component';
import { AddBikeComponent } from './add-bike/add-bike.component';

export const routes: Routes = [
	{ path: '', component: OverviewComponent },
	{ path: 'details/:id', component: DetailsComponent },
	{ path: 'add-bike', component: AddBikeComponent }
];
