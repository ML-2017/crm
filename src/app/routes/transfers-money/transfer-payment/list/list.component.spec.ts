import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyTransferPaymentListComponent } from './list.component';

describe('TransfersMoneyTransferPaymentListComponent', () => {
  let component: TransfersMoneyTransferPaymentListComponent;
  let fixture: ComponentFixture<TransfersMoneyTransferPaymentListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyTransferPaymentListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyTransferPaymentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
