import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingPriceScopeDataComponent } from './scope-data.component';

describe('MarketingPriceScopeDataComponent', () => {
  let component: MarketingPriceScopeDataComponent;
  let fixture: ComponentFixture<MarketingPriceScopeDataComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingPriceScopeDataComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingPriceScopeDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
