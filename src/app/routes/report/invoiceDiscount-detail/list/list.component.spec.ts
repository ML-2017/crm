import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportInvoiceDiscountDetailListComponent } from './list.component';

describe('ReportInvoiceDiscountDetailListComponent', () => {
  let component: ReportInvoiceDiscountDetailListComponent;
  let fixture: ComponentFixture<ReportInvoiceDiscountDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ReportInvoiceDiscountDetailListComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportInvoiceDiscountDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
