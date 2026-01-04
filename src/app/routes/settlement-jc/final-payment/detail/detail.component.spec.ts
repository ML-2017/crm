import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyJcFinalPaymentDetailComponent } from './detail.component';

describe('SettlementApplyJcFinalPaymentDetailComponent', () => {
  let component: SettlementApplyJcFinalPaymentDetailComponent;
  let fixture: ComponentFixture<SettlementApplyJcFinalPaymentDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [SettlementApplyJcFinalPaymentDetailComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyJcFinalPaymentDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
