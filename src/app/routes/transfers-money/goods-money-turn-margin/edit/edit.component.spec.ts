import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyGoodsMoneyTurnMarginEditComponent } from './edit.component';

describe('TransfersMoneyGoodsMoneyTurnMarginEditComponent', () => {
  let component: TransfersMoneyGoodsMoneyTurnMarginEditComponent;
  let fixture: ComponentFixture<TransfersMoneyGoodsMoneyTurnMarginEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyGoodsMoneyTurnMarginEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyGoodsMoneyTurnMarginEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
