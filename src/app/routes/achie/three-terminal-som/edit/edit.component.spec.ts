import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AchieThreeTerminalSomEditComponent } from './edit.component';

describe('AchieThreeTerminalSomEditComponent', () => {
  let component: AchieThreeTerminalSomEditComponent;
  let fixture: ComponentFixture<AchieThreeTerminalSomEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AchieThreeTerminalSomEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AchieThreeTerminalSomEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
