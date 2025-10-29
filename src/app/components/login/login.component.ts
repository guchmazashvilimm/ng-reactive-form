import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { Observable } from 'rxjs';
import {FormValue, Status, SubmittedPayload} from '../../helper/payload.interface';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true
})
export class LoginComponent {
  private readonly fb: FormBuilder = inject(FormBuilder);
  private readonly authService: AuthService = inject(AuthService);
  public loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  public status$: Observable<Status> = this.authService.status$;
  public payload$: Observable<SubmittedPayload | null> = this.authService.payload$;
  public errorMsg$: Observable<string | null> = this.authService.errorMsg$;

  public submitted: boolean = false;

  get emailControl(): FormControl {
    return this.loginForm.get('email') as FormControl;
  }

  get passwordControl(): FormControl {
    return this.loginForm.get('password') as FormControl;
  }
  
  public onSubmit(): void {
    this.submitted = true;
    if (!this.loginForm.valid) return;

    const formValue: FormValue = this.loginForm.value;
    this.authService.submit(formValue).subscribe({
      next: () => {
        this.loginForm.reset();
        this.submitted = false;
      },
      error: (err) => {
        console.error('Login error:', err);
      }
    });
  }

  public onClear(): void {
    this.authService.clear();
  }

  public onSimulateError(): void {
    this.authService.simulateError('Login error!');
  }
}