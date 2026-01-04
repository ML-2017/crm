import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyCustomerPaymentListComponent } from './list.component';

describe('TransfersMoneyCustomerPaymentListComponent', () => {
  let component: TransfersMoneyCustomerPaymentListComponent;
  let fixture: ComponentFixture<TransfersMoneyCustomerPaymentListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyCustomerPaymentListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyCustomerPaymentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
