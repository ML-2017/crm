import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AchieTargetTerminalEditComponent } from './edit.component';

describe('AchieTargetTerminalEditComponent', () => {
  let component: AchieTargetTerminalEditComponent;
  let fixture: ComponentFixture<AchieTargetTerminalEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AchieTargetTerminalEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AchieTargetTerminalEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
