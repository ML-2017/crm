import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyRefundmentBailListComponent } from './list.component';

describe('TransfersMoneyRefundmentBailListComponent', () => {
  let component: TransfersMoneyRefundmentBailListComponent;
  let fixture: ComponentFixture<TransfersMoneyRefundmentBailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyRefundmentBailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyRefundmentBailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
