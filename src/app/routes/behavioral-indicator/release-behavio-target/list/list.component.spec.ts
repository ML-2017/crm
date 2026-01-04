import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BehavioralIndicatorReleaseBehavioTargetListComponent } from './list.component';

describe('BehavioralIndicatorReleaseBehavioTargetListComponent', () => {
  let component: BehavioralIndicatorReleaseBehavioTargetListComponent;
  let fixture: ComponentFixture<BehavioralIndicatorReleaseBehavioTargetListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BehavioralIndicatorReleaseBehavioTargetListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BehavioralIndicatorReleaseBehavioTargetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
