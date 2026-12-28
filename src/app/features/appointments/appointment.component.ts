import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';

function validatePreferredDate(minDate: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    return typeof value === 'string' && value !== '' && value < minDate
      ? { minDate: true }
      : null;
  };
}

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html'
})
export class AppointmentComponent {
  readonly minDate = this.getToday();
  readonly appointmentForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)]
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^[0-9+()\-\s]{7,20}$/)]
    }),
    preferredDate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, validatePreferredDate(this.minDate)]
    }),
    preferredTime: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    reason: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(300)]
    }),
    acknowledgement: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue]
    })
  });

  notice = '';

  submitPreview(): void {
    this.notice = '';
    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      return;
    }

    this.appointmentForm.reset();
    this.notice = 'This website is not connected to a booking service. Nothing was sent or saved. Please use verified hospital contact details when they are available.';
  }

  private getToday(): string {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
    return localDate.toISOString().slice(0, 10);
  }
}
