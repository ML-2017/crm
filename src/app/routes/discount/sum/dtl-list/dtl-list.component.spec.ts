import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountSumDtlListComponent } from './dtl-list.component';

describe('SettlementInvoiceDiscountDtlListComponent', () => {
  let component: DiscountSumDtlListComponent;
  let fixture: ComponentFixture<DiscountSumDtlListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountSumDtlListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountSumDtlListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
