import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideRouter, ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';

import { EditTripComponent } from './edit-trip.component';

describe('EditTripComponent', () => {
  let component: EditTripComponent;
  let fixture: ComponentFixture<EditTripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTripComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              params: { tripCode: 'TEST001' },
              paramMap: convertToParamMap({ tripCode: 'TEST001' })
            },
            params: of({ tripCode: 'TEST001' }),
            paramMap: of(convertToParamMap({ tripCode: 'TEST001' }))
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EditTripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    http.match(req => req.url.includes('/api/trips')).forEach(req => {
      req.flush([{
      code: 'TEST001',
      name: 'Test Reef',
      length: '4 nights / 5 days',
      start: '2027-02-14',
      resort: 'Test Resort',
      perPerson: '899.00',
      image: 'reef1.jpg',
      description: 'Temporary unit-test trip'
    }]);
    });
    fixture.detectChanges();
    http.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
