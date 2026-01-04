import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AchieThreeTerminalSomListComponent } from './list.component';

describe('AchieThreeTerminalSomListComponent', () => {
  let component: AchieThreeTerminalSomListComponent;
  let fixture: ComponentFixture<AchieThreeTerminalSomListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AchieThreeTerminalSomListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AchieThreeTerminalSomListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
