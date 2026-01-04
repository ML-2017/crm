import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyGoodsMoneyTurnMarginDetailListComponent } from './detail-list.component';

describe('TransfersMoneyGoodsMoneyTurnMarginDetailListComponent', () => {
  let component: TransfersMoneyGoodsMoneyTurnMarginDetailListComponent;
  let fixture: ComponentFixture<TransfersMoneyGoodsMoneyTurnMarginDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyGoodsMoneyTurnMarginDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyGoodsMoneyTurnMarginDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
