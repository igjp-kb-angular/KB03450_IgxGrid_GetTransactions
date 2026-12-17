import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { IgxGridModule, IgxButtonModule, IgxRippleModule } from 'igniteui-angular';
import { GridWithTransactionsComponent } from './grid-with-transactions.component';

@NgModule({
  declarations: [
    AppComponent,
    GridWithTransactionsComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    IgxGridModule,
    IgxButtonModule,
    IgxRippleModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
