import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyRefundmentBailDetailEditComponent } from './detail-edit.component';

describe('TransfersMoneyRefundmentBailDetailEditComponent', () => {
  let component: TransfersMoneyRefundmentBailDetailEditComponent;
  let fixture: ComponentFixture<TransfersMoneyRefundmentBailDetailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyRefundmentBailDetailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyRefundmentBailDetailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
