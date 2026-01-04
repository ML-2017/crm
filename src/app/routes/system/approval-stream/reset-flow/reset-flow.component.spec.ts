import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ApprovalStreamResetFlowComponent } from './reset-flow.component';

describe('ApprovalStreamResetFlowComponent', () => {
  let component: ApprovalStreamResetFlowComponent;
  let fixture: ComponentFixture<ApprovalStreamResetFlowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovalStreamResetFlowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovalStreamResetFlowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
