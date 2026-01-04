import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordPromoterRepeatListComponent } from './promoter-repeat-list.component';

describe('MarketingSalerecordPromoterRepeatListComponent', () => {
  let component: MarketingSalerecordPromoterRepeatListComponent;
  let fixture: ComponentFixture<MarketingSalerecordPromoterRepeatListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordPromoterRepeatListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordPromoterRepeatListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
