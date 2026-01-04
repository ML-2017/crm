import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordPromoterChangeListComponent } from './promoter-change-list.component';

describe('MarketingSalerecordPromoterChangeListComponent', () => {
  let component: MarketingSalerecordPromoterChangeListComponent;
  let fixture: ComponentFixture<MarketingSalerecordPromoterChangeListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordPromoterChangeListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordPromoterChangeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
