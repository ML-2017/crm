import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AchieHospitalQuantityFlowListComponent } from './flow-list.component';

describe('AchieHospitalQuantityFlowListComponent', () => {
  let component: AchieHospitalQuantityFlowListComponent;
  let fixture: ComponentFixture<AchieHospitalQuantityFlowListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AchieHospitalQuantityFlowListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AchieHospitalQuantityFlowListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
