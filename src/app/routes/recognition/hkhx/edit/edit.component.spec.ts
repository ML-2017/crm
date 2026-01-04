import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RecognitionHkhxEditComponent } from './edit.component';

describe('RecognitionHkhxEditComponent', () => {
  let component: RecognitionHkhxEditComponent;
  let fixture: ComponentFixture<RecognitionHkhxEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecognitionHkhxEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecognitionHkhxEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
