import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneySalePaymentEditComponent } from './edit.component';

describe('TransfersMoneySalePaymentEditComponent', () => {
  let component: TransfersMoneySalePaymentEditComponent;
  let fixture: ComponentFixture<TransfersMoneySalePaymentEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneySalePaymentEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneySalePaymentEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
