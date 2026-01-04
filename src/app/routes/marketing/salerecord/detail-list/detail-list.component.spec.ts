import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordDetailListComponent } from './detail-list.component';

describe('MarketingSalerecordDetailListComponent', () => {
  let component: MarketingSalerecordDetailListComponent;
  let fixture: ComponentFixture<MarketingSalerecordDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
