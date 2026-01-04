import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AchieTargetTerminalFlowStatisticsComponent } from './flow-statistics.component';

describe('AchieTargetTerminalFlowStatisticsComponent', () => {
  let component: AchieTargetTerminalFlowStatisticsComponent;
  let fixture: ComponentFixture<AchieTargetTerminalFlowStatisticsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AchieTargetTerminalFlowStatisticsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AchieTargetTerminalFlowStatisticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
