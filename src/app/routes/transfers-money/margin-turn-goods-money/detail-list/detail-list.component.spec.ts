import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyMarginTurnGoodsMoneyDetailListComponent } from './detail-list.component';

describe('TransfersMoneyMarginTurnGoodsMoneyDetailListComponent', () => {
  let component: TransfersMoneyMarginTurnGoodsMoneyDetailListComponent;
  let fixture: ComponentFixture<TransfersMoneyMarginTurnGoodsMoneyDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyMarginTurnGoodsMoneyDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyMarginTurnGoodsMoneyDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
