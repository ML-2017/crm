import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingInvoiceJzpzGenerateComponent } from './jzpz-generate.component';

describe('MarketingInvoiceJzpzGenerateComponent', () => {
  let component: MarketingInvoiceJzpzGenerateComponent;
  let fixture: ComponentFixture<MarketingInvoiceJzpzGenerateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingInvoiceJzpzGenerateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingInvoiceJzpzGenerateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
