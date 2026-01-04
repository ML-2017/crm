import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingInvoiceGenerateFhdComponent } from './generate-fhd.component';

describe('MarketingInvoiceGenerateFhdComponent', () => {
  let component: MarketingInvoiceGenerateFhdComponent;
  let fixture: ComponentFixture<MarketingInvoiceGenerateFhdComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingInvoiceGenerateFhdComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingInvoiceGenerateFhdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
