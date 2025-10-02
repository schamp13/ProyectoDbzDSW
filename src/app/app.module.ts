import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeSrceenComponent } from './screens/home-srceen/home-srceen.component';
import { NavbarComponent } from './partials/navbar/navbar.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeSrceenComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
