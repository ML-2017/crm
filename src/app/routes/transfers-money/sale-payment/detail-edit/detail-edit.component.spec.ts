import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneySalePaymentDetailEditComponent } from './detail-edit.component';

describe('TransfersMoneySalePaymentDetailEditComponent', () => {
  let component: TransfersMoneySalePaymentDetailEditComponent;
  let fixture: ComponentFixture<TransfersMoneySalePaymentDetailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneySalePaymentDetailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneySalePaymentDetailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
