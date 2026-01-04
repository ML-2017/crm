import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyMarginTurnGoodsMoneyEditComponent } from './edit.component';

describe('TransfersMoneyMarginTurnGoodsMoneyEditComponent', () => {
  let component: TransfersMoneyMarginTurnGoodsMoneyEditComponent;
  let fixture: ComponentFixture<TransfersMoneyMarginTurnGoodsMoneyEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyMarginTurnGoodsMoneyEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyMarginTurnGoodsMoneyEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
