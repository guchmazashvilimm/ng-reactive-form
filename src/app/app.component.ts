import { Component } from '@angular/core';
import { LoginComponent } from '../app/components/login/login.component';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [LoginComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title : string = 'ng-reactive-form';
}
