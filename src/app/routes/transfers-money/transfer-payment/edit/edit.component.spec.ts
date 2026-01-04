import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyTransferPaymentEditComponent } from './edit.component';

describe('TransfersMoneyTransferPaymentEditComponent', () => {
  let component: TransfersMoneyTransferPaymentEditComponent;
  let fixture: ComponentFixture<TransfersMoneyTransferPaymentEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyTransferPaymentEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyTransferPaymentEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
