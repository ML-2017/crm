import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyMarginTurnGoodsMoneyRecognitionEditComponent } from './recognition-edit.component';

describe('TransfersMoneyMarginTurnGoodsMoneyRecognitionEditComponent', () => {
  let component: TransfersMoneyMarginTurnGoodsMoneyRecognitionEditComponent;
  let fixture: ComponentFixture<TransfersMoneyMarginTurnGoodsMoneyRecognitionEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyMarginTurnGoodsMoneyRecognitionEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyMarginTurnGoodsMoneyRecognitionEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
