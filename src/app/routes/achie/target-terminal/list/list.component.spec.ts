import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AchieTargetTerminalListComponent } from './list.component';

describe('AchieTargetTerminalListComponent', () => {
  let component: AchieTargetTerminalListComponent;
  let fixture: ComponentFixture<AchieTargetTerminalListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AchieTargetTerminalListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AchieTargetTerminalListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
