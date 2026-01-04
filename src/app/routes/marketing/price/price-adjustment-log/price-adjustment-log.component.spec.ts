import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingPriceAdjustmentLogComponent } from './price-adjustment-log.component';

describe('MarketingPriceAdjustmentLogComponent', () => {
  let component: MarketingPriceAdjustmentLogComponent;
  let fixture: ComponentFixture<MarketingPriceAdjustmentLogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingPriceAdjustmentLogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingPriceAdjustmentLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
