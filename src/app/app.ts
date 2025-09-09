import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import {HeaderComponent} from './components/header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    HeaderComponent
  ],
  templateUrl: './app.html',
  styles: [`
    .spacer {
      flex: 1 1 auto;
    }
  `]
})
export class App {
  title = 'Online Shop';
}
