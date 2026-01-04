import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RecognitionHonorcheckitemEditComponent } from './edit.component';

describe('RecognitionHonorcheckitemEditComponent', () => {
  let component: RecognitionHonorcheckitemEditComponent;
  let fixture: ComponentFixture<RecognitionHonorcheckitemEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecognitionHonorcheckitemEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecognitionHonorcheckitemEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
