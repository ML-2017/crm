import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyAccountAdjustPromotionalPricesComponent } from './adjust-promotional-prices.component';

describe('SettlementMergeEditComponent', () => {
  let component: SettlementApplyAccountAdjustPromotionalPricesComponent;
  let fixture: ComponentFixture<SettlementApplyAccountAdjustPromotionalPricesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyAccountAdjustPromotionalPricesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyAccountAdjustPromotionalPricesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
