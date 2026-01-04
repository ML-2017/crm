import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingInvoiceHxRecordComponent } from './hx-record.component';

describe('MarketingInvoiceHxRecordComponent', () => {
  let component: MarketingInvoiceHxRecordComponent;
  let fixture: ComponentFixture<MarketingInvoiceHxRecordComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingInvoiceHxRecordComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingInvoiceHxRecordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
