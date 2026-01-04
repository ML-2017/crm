import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqDispatchListComponent } from './dispatch-list.component';

describe('MarketingSalereqDispatchListComponent', () => {
  let component: MarketingSalereqDispatchListComponent;
  let fixture: ComponentFixture<MarketingSalereqDispatchListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqDispatchListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqDispatchListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
