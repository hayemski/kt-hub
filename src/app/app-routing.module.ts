import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CardsComponent } from './components/cards/cards.component';

const routes: Routes = [
  { path: '', component: CardsComponent },
  {
    path: 'narrative',
    // Loaded on first visit, so the card generator does not pay for it.
    loadComponent: () =>
      import('./components/narrative-campaign/narrative-campaign.component').then(
        (m) => m.NarrativeCampaignComponent
      ),
  },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
