import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountTicketDiscountLedgerDtlListComponent } from './dtl-list.component';

describe('SettlementInvoiceDiscountDtlListComponent', () => {
  let component: DiscountTicketDiscountLedgerDtlListComponent;
  let fixture: ComponentFixture<DiscountTicketDiscountLedgerDtlListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountTicketDiscountLedgerDtlListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountTicketDiscountLedgerDtlListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
