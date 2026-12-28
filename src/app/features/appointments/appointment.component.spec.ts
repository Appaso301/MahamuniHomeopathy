import { TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';

import { AppointmentComponent } from './appointment.component';

describe('AppointmentComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [ReactiveFormsModule],
    declarations: [AppointmentComponent]
  }));

  it('keeps the preview invalid until all required fields are provided', () => {
    const fixture = TestBed.createComponent(AppointmentComponent);
    const component = fixture.componentInstance;

    component.submitPreview();

    expect(component.appointmentForm.invalid).toBeTrue();
    expect(component.notice).toBe('');
  });

  it('clears entered information and reports that nothing was sent or saved', () => {
    const fixture = TestBed.createComponent(AppointmentComponent);
    const component = fixture.componentInstance;
    component.appointmentForm.setValue({
      name: 'Example Person',
      phone: '9876543210',
      preferredDate: component.minDate,
      preferredTime: '10:30',
      reason: '',
      acknowledgement: true
    });

    component.submitPreview();

    expect(component.appointmentForm.controls.name.value).toBe('');
    expect(component.appointmentForm.controls.phone.value).toBe('');
    expect(component.notice).toContain('Nothing was sent or saved');
  });

  it('rejects a preferred appointment date in the past', () => {
    const fixture = TestBed.createComponent(AppointmentComponent);
    const component = fixture.componentInstance;
    component.appointmentForm.controls.preferredDate.setValue('2000-01-01');

    expect(component.appointmentForm.controls.preferredDate.hasError('minDate')).toBeTrue();
  });
});
