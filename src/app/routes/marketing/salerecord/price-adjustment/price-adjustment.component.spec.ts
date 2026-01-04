import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordPriceAdjustmentComponent } from './price-adjustment.component';

describe('MarketingSalerecordPriceAdjustmentComponent', () => {
  let component: MarketingSalerecordPriceAdjustmentComponent;
  let fixture: ComponentFixture<MarketingSalerecordPriceAdjustmentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordPriceAdjustmentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordPriceAdjustmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
