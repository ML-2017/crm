import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyRefundmentBailDetailListComponent } from './detail-list.component';

describe('TransfersMoneyRefundmentBailDetailListComponent', () => {
  let component: TransfersMoneyRefundmentBailDetailListComponent;
  let fixture: ComponentFixture<TransfersMoneyRefundmentBailDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyRefundmentBailDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyRefundmentBailDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
