import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { EventListComponent } from './components/event-list/event-list';
import { EventDetailsComponent } from './components/event-details/event-details';
import { LoginComponent } from './components/login/login';

import { RegisterOrganisateurComponent } from './components/register-organisateur/register-organisateur';
import { MyInscriptionsComponent } from './components/my-inscriptions/my-inscriptions';
import { OrganizerDashboardComponent } from './components/organizer-dashboard/organizer-dashboard';
import { EventFormComponent } from './components/event-form/event-form';
import { MyEventsComponent } from './components/my-events/my-events';
import { EventParticipantsComponent } from './components/event-participants/event-participants';
import { MapExplorerComponent } from './components/map-explorer/map-explorer';
import { RegisterParticipant } from './components/register-participant/register-participant';
import { ParticipantListComponent } from './components/participant-list/participant-list';
import { ParticipantDetailsComponent } from './components/participant-details/participant-details';
import { ParticipantFormComponent } from './components/participant-form/participant-form';
import { CategoryListComponent } from './components/category-list/category-list';
import { NotificationListComponent } from './components/notification-list/notification-list';
import { AuthGuard } from './guards/auth-guard';
import { OrganisateurGuard } from './guards/organisateur-guard';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'events', component: EventListComponent },
  { path: 'events/:id', component: EventDetailsComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register/participant', component: RegisterParticipant },
  { path: 'register/organisateur', component: RegisterOrganisateurComponent },
  { path: 'my-inscriptions', component: MyInscriptionsComponent, canActivate: [AuthGuard] },
  // { path: 'organizer-dashboard', component: OrganizerDashboardComponent, canActivate: [OrganisateurGuard] }, // Removed as per new requirements
  { path: 'event/new', component: EventFormComponent, canActivate: [OrganisateurGuard] },
  { path: 'event/:id/edit', component: EventFormComponent, canActivate: [OrganisateurGuard] },
  { path: 'my-events', component: OrganizerDashboardComponent, canActivate: [OrganisateurGuard] },
  { path: 'event/:id/participants', component: EventParticipantsComponent, canActivate: [OrganisateurGuard] },
  { path: 'map-explorer', component: MapExplorerComponent },
  { path: 'participants', component: ParticipantListComponent },
  { path: 'participants/:id', component: ParticipantDetailsComponent },
  { path: 'participants/:id/edit', component: ParticipantFormComponent },
  { path: 'categories', component: CategoryListComponent },
  { path: 'notifications', component: NotificationListComponent },
   { path: '**', redirectTo: '/events' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }