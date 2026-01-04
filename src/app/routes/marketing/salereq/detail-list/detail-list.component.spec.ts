import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqDetailListComponent } from './detail-list.component';

describe('MarketingSalereqDetailListComponent', () => {
  let component: MarketingSalereqDetailListComponent;
  let fixture: ComponentFixture<MarketingSalereqDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
