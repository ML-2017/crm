import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { UserBindJsDeptComponent } from './bind-js-dept.component';

describe('UserBindJsDeptComponent', () => {
  let component: UserBindJsDeptComponent;
  let fixture: ComponentFixture<UserBindJsDeptComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UserBindJsDeptComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UserBindJsDeptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
