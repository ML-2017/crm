import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RecognitionHkhxEditTimeComponent } from './edit-time.component';

describe('RecognitionHkhxEditTimeComponent', () => {
  let component: RecognitionHkhxEditTimeComponent;
  let fixture: ComponentFixture<RecognitionHkhxEditTimeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecognitionHkhxEditTimeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecognitionHkhxEditTimeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
