import { Routes } from '@angular/router';
import { OverviewComponent } from './overview/overview.component';
import { DetailsComponent } from './details/details.component';
import { AddBikeComponent } from './add-bike/add-bike.component';
// import { MOCK_EBIKES } from './mock-ebikes';

export const routes: Routes = [
	{ path: '', component: OverviewComponent },
	{
		path: 'details/:id',
		component: DetailsComponent
		// LEGACY: Old mock data approach - now using API
		// data: {
		// 	renderParams: MOCK_EBIKES.map(bike => ({
		// 		id: bike.name.toLowerCase().replace(/\s+/g, '-')
		// 	}))
		// }
	},
	{ path: 'add-bike', component: AddBikeComponent }
];
