// src/app/app-module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Composants
import { App } from './app';
import { AppRoutingModule } from './app-routing-module';
import { LayoutComponent } from './components/layout/layout';
import { LoginComponent } from './components/login/login';
import { RegisterParticipant } from './components/register-participant/register-participant';
import { RegisterOrganisateurComponent } from './components/register-organisateur/register-organisateur';
import { HomeComponent } from './components/home/home';
import { EventListComponent } from './components/event-list/event-list';
import { EventDetailsComponent } from './components/event-details/event-details';
import { MyInscriptionsComponent } from './components/my-inscriptions/my-inscriptions';
import { MyEventsComponent } from './components/my-events/my-events';
import { EventFormComponent } from './components/event-form/event-form';
import { EventParticipantsComponent } from './components/event-participants/event-participants';
import { MapExplorerComponent } from './components/map-explorer/map-explorer';
import { ParticipantListComponent } from './components/participant-list/participant-list';
import { ParticipantDetailsComponent } from './components/participant-details/participant-details';
import { ParticipantFormComponent } from './components/participant-form/participant-form';
import { EventParticipantCountComponent } from './components/event-participant-count/event-participant-count';
import { EventInscriptionsComponent } from './components/event-inscriptions/event-inscriptions';
import { CategoryListComponent } from './components/category-list/category-list';
import { NotificationListComponent } from './components/notification-list/notification-list';
import { AuthInterceptor } from './interceptors/auth.interceptor'; // Import the new interceptor



@NgModule({
  declarations: [
    App
  ],
  imports: [
    BrowserModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    LayoutComponent,
    AppRoutingModule,
    LoginComponent,
    HomeComponent,
    MapExplorerComponent,
    EventParticipantsComponent,
    EventListComponent,
    EventDetailsComponent,
    EventFormComponent,
    ParticipantListComponent,
    ParticipantDetailsComponent,
    ParticipantFormComponent,
    EventParticipantCountComponent,
    EventInscriptionsComponent,
    CategoryListComponent,
    NotificationListComponent,
    RegisterParticipant,
    RegisterOrganisateurComponent,
    MyEventsComponent,
    MyInscriptionsComponent
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [App]
})
export class AppModule { }