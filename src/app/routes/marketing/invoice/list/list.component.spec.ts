import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingInvoiceListComponent } from './list.component';

describe('MarketingInvoiceListComponent', () => {
  let component: MarketingInvoiceListComponent;
  let fixture: ComponentFixture<MarketingInvoiceListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingInvoiceListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingInvoiceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
