import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyCustomerPaymentDetailEditComponent } from './detail-edit.component';

describe('TransfersMoneyCustomerPaymentDetailEditComponent', () => {
  let component: TransfersMoneyCustomerPaymentDetailEditComponent;
  let fixture: ComponentFixture<TransfersMoneyCustomerPaymentDetailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyCustomerPaymentDetailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyCustomerPaymentDetailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
