import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyTransferPaymentDetailEditComponent } from './detail-edit.component';

describe('TransfersMoneyTransferPaymentDetailEditComponent', () => {
  let component: TransfersMoneyTransferPaymentDetailEditComponent;
  let fixture: ComponentFixture<TransfersMoneyTransferPaymentDetailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyTransferPaymentDetailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyTransferPaymentDetailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
