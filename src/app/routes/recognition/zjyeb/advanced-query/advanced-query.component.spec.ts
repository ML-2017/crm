import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RecognitionZjyebAdvancedQueryComponent } from './advanced-query.component';

describe('RecognitionZjyebAdvancedQueryComponent', () => {
  let component: RecognitionZjyebAdvancedQueryComponent;
  let fixture: ComponentFixture<RecognitionZjyebAdvancedQueryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecognitionZjyebAdvancedQueryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecognitionZjyebAdvancedQueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
