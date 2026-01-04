import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { UserBindOrderDeptComponent } from './bind-order-dept.component';

describe('UserBindOrderDeptComponent', () => {
  let component: UserBindOrderDeptComponent;
  let fixture: ComponentFixture<UserBindOrderDeptComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UserBindOrderDeptComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UserBindOrderDeptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
