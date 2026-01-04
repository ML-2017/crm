import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BehavioralIndicatorReleaseBehavioTargetResidentCityComponent } from './resident-city.component';

describe('BehavioralIndicatorReleaseBehavioTargetResidentCityComponent', () => {
  let component: BehavioralIndicatorReleaseBehavioTargetResidentCityComponent;
  let fixture: ComponentFixture<BehavioralIndicatorReleaseBehavioTargetResidentCityComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BehavioralIndicatorReleaseBehavioTargetResidentCityComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BehavioralIndicatorReleaseBehavioTargetResidentCityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
