import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyMarginTurnGoodsMoneyListComponent } from './list.component';

describe('TransfersMoneyMarginTurnGoodsMoneyListComponent', () => {
  let component: TransfersMoneyMarginTurnGoodsMoneyListComponent;
  let fixture: ComponentFixture<TransfersMoneyMarginTurnGoodsMoneyListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyMarginTurnGoodsMoneyListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyMarginTurnGoodsMoneyListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
