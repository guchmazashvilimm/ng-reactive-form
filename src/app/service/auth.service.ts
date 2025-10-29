import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { FormValue, Status, SubmittedPayload } from '../helper/payload.interface';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly payloadSubject: BehaviorSubject<SubmittedPayload | null> = new BehaviorSubject<SubmittedPayload | null>(null);
  private readonly statusSubject: BehaviorSubject<Status> = new BehaviorSubject<Status>('idle');
  private readonly errorMsgSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);
  public readonly payload$: Observable<SubmittedPayload | null> = this.payloadSubject.asObservable();
  public readonly status$: Observable<Status> = this.statusSubject.asObservable();
  public readonly errorMsg$: Observable<string | null> = this.errorMsgSubject.asObservable();

  public submit(formValue: FormValue): Observable<FormValue> {
    this.statusSubject.next('submitting');
    this.errorMsgSubject.next(null);

    return of(formValue).pipe(
      delay(1000),
      tap((value) => {
        const payload: SubmittedPayload = {
          ...value,
          submittedAt: Date.now()
        };
        this.payloadSubject.next(payload);
        this.statusSubject.next('success');
      })
    );
  }

  public clear(): void {
    this.payloadSubject.next(null);
    this.errorMsgSubject.next(null);
    this.statusSubject.next('idle');
  }

  public simulateError(msg: string = 'Something went wrong'): void {
    this.errorMsgSubject.next(msg);
    this.statusSubject.next('error');
  }
}