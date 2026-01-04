import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyTransferPaymentDetailListComponent } from './detail-list.component';

describe('TransfersMoneyTransferPaymentDetailListComponent', () => {
  let component: TransfersMoneyTransferPaymentDetailListComponent;
  let fixture: ComponentFixture<TransfersMoneyTransferPaymentDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyTransferPaymentDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyTransferPaymentDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
