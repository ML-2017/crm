import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqOrderOccupancyListComponent } from './order-occupancy-list.component';

describe('MarketingSalereqOrderOccupancyListComponent', () => {
  let component: MarketingSalereqOrderOccupancyListComponent;
  let fixture: ComponentFixture<MarketingSalereqOrderOccupancyListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqOrderOccupancyListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqOrderOccupancyListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
