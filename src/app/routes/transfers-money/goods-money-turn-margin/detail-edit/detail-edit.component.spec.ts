import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyGoodsMoneyTurnMarginDetailEditComponent } from './detail-edit.component';

describe('TransfersMoneyGoodsMoneyTurnMarginDetailEditComponent', () => {
  let component: TransfersMoneyGoodsMoneyTurnMarginDetailEditComponent;
  let fixture: ComponentFixture<TransfersMoneyGoodsMoneyTurnMarginDetailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyGoodsMoneyTurnMarginDetailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyGoodsMoneyTurnMarginDetailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
