import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BehavioralIndicatorReleaseBehavioTargetEditComponent } from './edit.component';

describe('BehavioralIndicatorReleaseBehavioTargetEditComponent', () => {
  let component: BehavioralIndicatorReleaseBehavioTargetEditComponent;
  let fixture: ComponentFixture<BehavioralIndicatorReleaseBehavioTargetEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BehavioralIndicatorReleaseBehavioTargetEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BehavioralIndicatorReleaseBehavioTargetEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
