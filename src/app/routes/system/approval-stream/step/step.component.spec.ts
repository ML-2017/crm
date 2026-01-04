import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ApprovalStreamStepComponent } from './step.component';

describe('ApprovalStreamStepComponent', () => {
  let component: ApprovalStreamStepComponent;
  let fixture: ComponentFixture<ApprovalStreamStepComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovalStreamStepComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovalStreamStepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
