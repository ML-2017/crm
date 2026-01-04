import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AchieSecondControlTargetEditComponent } from './edit.component';

describe('AchieSecondControlTargetEditComponent', () => {
  let component: AchieSecondControlTargetEditComponent;
  let fixture: ComponentFixture<AchieSecondControlTargetEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AchieSecondControlTargetEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AchieSecondControlTargetEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
