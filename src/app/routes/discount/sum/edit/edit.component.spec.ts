import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementInvoiceDiscountEditComponent } from './edit.component';

describe('SettlementInvoiceDiscountEditComponent', () => {
  let component: SettlementInvoiceDiscountEditComponent;
  let fixture: ComponentFixture<SettlementInvoiceDiscountEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementInvoiceDiscountEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementInvoiceDiscountEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
