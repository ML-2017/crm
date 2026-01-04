import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountHospitalReservationListComponent } from './list.component';

describe('DiscountHospitalReservationListComponent', () => {
  let component: DiscountHospitalReservationListComponent;
  let fixture: ComponentFixture<DiscountHospitalReservationListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountHospitalReservationListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountHospitalReservationListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
