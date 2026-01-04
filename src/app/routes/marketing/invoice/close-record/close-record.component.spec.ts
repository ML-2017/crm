import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingInvoiceCloseRecordComponent } from './close-record.component';

describe('MarketingInvoiceCloseRecordComponent', () => {
  let component: MarketingInvoiceCloseRecordComponent;
  let fixture: ComponentFixture<MarketingInvoiceCloseRecordComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingInvoiceCloseRecordComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingInvoiceCloseRecordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
