import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementInvoiceDiscountListComponent } from './list.component';

describe('SettlementInvoiceDiscountListComponent', () => {
  let component: SettlementInvoiceDiscountListComponent;
  let fixture: ComponentFixture<SettlementInvoiceDiscountListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementInvoiceDiscountListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementInvoiceDiscountListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
