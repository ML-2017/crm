import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingInvoiceEditComponent } from './edit.component';

describe('MarketingInvoiceEditComponent', () => {
  let component: MarketingInvoiceEditComponent;
  let fixture: ComponentFixture<MarketingInvoiceEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingInvoiceEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingInvoiceEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
