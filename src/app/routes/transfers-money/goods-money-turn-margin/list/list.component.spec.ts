import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyGoodsMoneyTurnMarginListComponent } from './list.component';

describe('TransfersMoneyGoodsMoneyTurnMarginListComponent', () => {
  let component: TransfersMoneyGoodsMoneyTurnMarginListComponent;
  let fixture: ComponentFixture<TransfersMoneyGoodsMoneyTurnMarginListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyGoodsMoneyTurnMarginListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyGoodsMoneyTurnMarginListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
