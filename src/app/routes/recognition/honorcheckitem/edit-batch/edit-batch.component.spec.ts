import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RecognitionHonorcheckitemEditBatchComponent } from './edit-batch.component';

describe('RecognitionHonorcheckitemEditBatchComponent', () => {
  let component: RecognitionHonorcheckitemEditBatchComponent;
  let fixture: ComponentFixture<RecognitionHonorcheckitemEditBatchComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecognitionHonorcheckitemEditBatchComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecognitionHonorcheckitemEditBatchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
