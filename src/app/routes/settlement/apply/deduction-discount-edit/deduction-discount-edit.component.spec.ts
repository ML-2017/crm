import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyDeductionDiscountEditComponent } from './deduction-discount-edit.component';

describe('SettlementApplyDeductionDiscountEditComponent', () => {
  let component: SettlementApplyDeductionDiscountEditComponent;
  let fixture: ComponentFixture<SettlementApplyDeductionDiscountEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyDeductionDiscountEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyDeductionDiscountEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
