import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SystemDeptSettingEditComponent } from './edit.component';

describe('SystemDeptSettingEditComponent', () => {
  let component: SystemDeptSettingEditComponent;
  let fixture: ComponentFixture<SystemDeptSettingEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SystemDeptSettingEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SystemDeptSettingEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
