import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyRefundmentBailEditComponent } from './edit.component';

describe('TransfersMoneyRefundmentBailEditComponent', () => {
  let component: TransfersMoneyRefundmentBailEditComponent;
  let fixture: ComponentFixture<TransfersMoneyRefundmentBailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyRefundmentBailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyRefundmentBailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
