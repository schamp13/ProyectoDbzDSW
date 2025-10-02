import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeSrceenComponent } from './screens/home-srceen/home-srceen.component';

const routes: Routes = [
  { path: '', component: HomeSrceenComponent, pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
