import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountTicketDiscountLedgerListComponent } from './list.component';

describe('DiscountTicketDiscountLedgerListComponent', () => {
  let component: DiscountTicketDiscountLedgerListComponent;
  let fixture: ComponentFixture<DiscountTicketDiscountLedgerListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountTicketDiscountLedgerListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountTicketDiscountLedgerListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
