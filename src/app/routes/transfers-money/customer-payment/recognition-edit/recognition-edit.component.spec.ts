import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyCustomerPaymentRecognitionEditComponent } from './recognition-edit.component';

describe('TransfersMoneyCustomerPaymentRecognitionEditComponent', () => {
  let component: TransfersMoneyCustomerPaymentRecognitionEditComponent;
  let fixture: ComponentFixture<TransfersMoneyCustomerPaymentRecognitionEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyCustomerPaymentRecognitionEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyCustomerPaymentRecognitionEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
