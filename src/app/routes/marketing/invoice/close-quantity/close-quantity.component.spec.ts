import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingInvoiceCloseQuantityComponent } from './close-quantity.component';

describe('MarketingInvoiceCloseQuantityComponent', () => {
  let component: MarketingInvoiceCloseQuantityComponent;
  let fixture: ComponentFixture<MarketingInvoiceCloseQuantityComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingInvoiceCloseQuantityComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingInvoiceCloseQuantityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
