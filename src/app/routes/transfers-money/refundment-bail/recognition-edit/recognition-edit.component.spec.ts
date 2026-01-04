import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyRefundmentBailRecognitionEditComponent } from './recognition-edit.component';

describe('TransfersMoneyRefundmentBailRecognitionEditComponent', () => {
  let component: TransfersMoneyRefundmentBailRecognitionEditComponent;
  let fixture: ComponentFixture<TransfersMoneyRefundmentBailRecognitionEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyRefundmentBailRecognitionEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyRefundmentBailRecognitionEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
