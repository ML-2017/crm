import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SystemDeptSettingListComponent } from './list.component';

describe('SystemDeptSettingListComponent', () => {
  let component: SystemDeptSettingListComponent;
  let fixture: ComponentFixture<SystemDeptSettingListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SystemDeptSettingListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SystemDeptSettingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
