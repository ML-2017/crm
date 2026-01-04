import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountTicketDiscountLedgerEditComponent } from './edit.component';

describe('DiscountTicketDiscountLedgerEditComponent', () => {
  let component: DiscountTicketDiscountLedgerEditComponent;
  let fixture: ComponentFixture<DiscountTicketDiscountLedgerEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountTicketDiscountLedgerEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountTicketDiscountLedgerEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
