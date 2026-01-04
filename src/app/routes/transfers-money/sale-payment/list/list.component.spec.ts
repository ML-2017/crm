import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneySalePaymentListComponent } from './list.component';

describe('TransfersMoneySalePaymentListComponent', () => {
  let component: TransfersMoneySalePaymentListComponent;
  let fixture: ComponentFixture<TransfersMoneySalePaymentListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneySalePaymentListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneySalePaymentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
