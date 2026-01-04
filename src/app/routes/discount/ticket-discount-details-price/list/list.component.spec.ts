import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountTicketDiscountDetailsPriceListComponent } from './list.component';

describe('DiscountTicketDiscountDetailsPriceListComponent', () => {
  let component: DiscountTicketDiscountDetailsPriceListComponent;
  let fixture: ComponentFixture<DiscountTicketDiscountDetailsPriceListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountTicketDiscountDetailsPriceListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountTicketDiscountDetailsPriceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
