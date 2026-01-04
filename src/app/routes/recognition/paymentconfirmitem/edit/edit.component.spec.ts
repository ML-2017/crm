import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RecognitionPaymentconfirmlistEditComponent } from './edit.component';

describe('RecognitionPaymentconfirmlistEditComponent', () => {
  let component: RecognitionPaymentconfirmlistEditComponent;
  let fixture: ComponentFixture<RecognitionPaymentconfirmlistEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecognitionPaymentconfirmlistEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecognitionPaymentconfirmlistEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
