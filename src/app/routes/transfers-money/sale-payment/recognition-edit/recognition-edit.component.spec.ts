import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneySalePaymentRecognitionEditComponent } from './recognition-edit.component';

describe('TransfersMoneySalePaymentRecognitionEditComponent', () => {
  let component: TransfersMoneySalePaymentRecognitionEditComponent;
  let fixture: ComponentFixture<TransfersMoneySalePaymentRecognitionEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneySalePaymentRecognitionEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneySalePaymentRecognitionEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
