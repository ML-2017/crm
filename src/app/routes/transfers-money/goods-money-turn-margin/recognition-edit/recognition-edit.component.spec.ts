import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent } from './recognition-edit.component';

describe('TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent', () => {
  let component: TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent;
  let fixture: ComponentFixture<TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
