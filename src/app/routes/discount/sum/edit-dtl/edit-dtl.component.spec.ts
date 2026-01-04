import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementInvoiceDiscountEditDtlComponent } from './edit-dtl.component';

describe('SettlementInvoiceDiscountEditDtlComponent', () => {
  let component: SettlementInvoiceDiscountEditDtlComponent;
  let fixture: ComponentFixture<SettlementInvoiceDiscountEditDtlComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementInvoiceDiscountEditDtlComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementInvoiceDiscountEditDtlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
