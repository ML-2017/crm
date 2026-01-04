import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordPromoterOperationListComponent } from './promoter-operation-list.component';

describe('MarketingSalerecordPromoterOperationListComponent', () => {
  let component: MarketingSalerecordPromoterOperationListComponent;
  let fixture: ComponentFixture<MarketingSalerecordPromoterOperationListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordPromoterOperationListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordPromoterOperationListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
