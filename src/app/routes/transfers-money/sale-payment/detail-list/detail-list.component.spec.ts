import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneySalePaymentDetailListComponent } from './detail-list.component';

describe('TransfersMoneySalePaymentDetailListComponent', () => {
  let component: TransfersMoneySalePaymentDetailListComponent;
  let fixture: ComponentFixture<TransfersMoneySalePaymentDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneySalePaymentDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneySalePaymentDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
