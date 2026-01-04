import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqDiscountAddComponent } from './discount-add.component';

describe('MarketingSalereqDiscountAddComponent', () => {
  let component: MarketingSalereqDiscountAddComponent;
  let fixture: ComponentFixture<MarketingSalereqDiscountAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqDiscountAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqDiscountAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
