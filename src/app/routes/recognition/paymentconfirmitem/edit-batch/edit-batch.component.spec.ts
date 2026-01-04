import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RecognitionPaymentconfirmitemEditBatchComponent } from './edit-batch.component';

describe('RecognitionPaymentconfirmitemEditBatchComponent', () => {
  let component: RecognitionPaymentconfirmitemEditBatchComponent;
  let fixture: ComponentFixture<RecognitionPaymentconfirmitemEditBatchComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecognitionPaymentconfirmitemEditBatchComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecognitionPaymentconfirmitemEditBatchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
