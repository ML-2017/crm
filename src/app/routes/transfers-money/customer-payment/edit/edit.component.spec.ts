import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyCustomerPaymentEditComponent } from './edit.component';

describe('TransfersMoneyCustomerPaymentEditComponent', () => {
  let component: TransfersMoneyCustomerPaymentEditComponent;
  let fixture: ComponentFixture<TransfersMoneyCustomerPaymentEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyCustomerPaymentEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyCustomerPaymentEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
