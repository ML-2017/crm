import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingInvoiceHxComponent } from './hx.component';

describe('MarketingInvoiceHxComponent', () => {
  let component: MarketingInvoiceHxComponent;
  let fixture: ComponentFixture<MarketingInvoiceHxComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingInvoiceHxComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingInvoiceHxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
