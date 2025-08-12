import { CheckoutComponent } from './store/checkOut.component';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { StoreModule } from './store/store.module';
import { StoreComponent } from './store/store.component';
import { CartDetailComponent } from './store/cartDetail.component';
import { RouterModule } from '@angular/router';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { CartSummaryComponent } from './store/cartSummary.component';
import { skillComponent } from './store/skill.component';

@NgModule({
  imports: [
    BrowserModule,
    StoreModule,
    RouterModule.forRoot([
      {
        path: 'store',
        component: StoreComponent,
      },

      {
        path: 'about',
        component: CartDetailComponent,
      },

      {
        path: 'project',
        component: CartSummaryComponent,
      },

      {
        path: 'contact',
        component: CheckoutComponent,
      },
      {
        path: 'skill',
        component: skillComponent,
      },


      { path: '**', redirectTo: '/store' },
    ]),
  ],
  providers: [
  ],
  declarations: [AppComponent],
  bootstrap: [AppComponent],
})
export class AppModule {}
