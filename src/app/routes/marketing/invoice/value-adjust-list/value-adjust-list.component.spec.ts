import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingInvoiceValueAdjustListComponent } from './value-adjust-list.component';

describe('MarketingInvoiceValueAdjustListComponent', () => {
  let component: MarketingInvoiceValueAdjustListComponent;
  let fixture: ComponentFixture<MarketingInvoiceValueAdjustListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingInvoiceValueAdjustListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingInvoiceValueAdjustListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
