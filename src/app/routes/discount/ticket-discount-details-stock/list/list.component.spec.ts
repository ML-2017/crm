import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountTicketDiscountDetailsStockListComponent } from './list.component';

describe('DiscountTicketDiscountDetailsStockListComponent', () => {
  let component: DiscountTicketDiscountDetailsStockListComponent;
  let fixture: ComponentFixture<DiscountTicketDiscountDetailsStockListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountTicketDiscountDetailsStockListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountTicketDiscountDetailsStockListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
