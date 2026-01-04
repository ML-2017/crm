import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingPriceAffectDataComponent } from './affect-data.component';

describe('MarketingPriceAffectDataComponent', () => {
  let component: MarketingPriceAffectDataComponent;
  let fixture: ComponentFixture<MarketingPriceAffectDataComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingPriceAffectDataComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingPriceAffectDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
