import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSaleagreementPriceGoodsDtlComponent } from './price-goods-dtl.component';

describe('MarketingSaleagreementPriceGoodsDtlComponent', () => {
  let component: MarketingSaleagreementPriceGoodsDtlComponent;
  let fixture: ComponentFixture<MarketingSaleagreementPriceGoodsDtlComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSaleagreementPriceGoodsDtlComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSaleagreementPriceGoodsDtlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
