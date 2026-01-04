import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyCustomerPaymentDetailListComponent } from './detail-list.component';

describe('TransfersMoneyCustomerPaymentDetailListComponent', () => {
  let component: TransfersMoneyCustomerPaymentDetailListComponent;
  let fixture: ComponentFixture<TransfersMoneyCustomerPaymentDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyCustomerPaymentDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyCustomerPaymentDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
