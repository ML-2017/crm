import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyMarginTurnGoodsMoneyDetailEditComponent } from './detail-edit.component';

describe('TransfersMoneyMarginTurnGoodsMoneyDetailEditComponent', () => {
  let component: TransfersMoneyMarginTurnGoodsMoneyDetailEditComponent;
  let fixture: ComponentFixture<TransfersMoneyMarginTurnGoodsMoneyDetailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyMarginTurnGoodsMoneyDetailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyMarginTurnGoodsMoneyDetailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
