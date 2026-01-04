import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthsOrganizationEditComponent } from './edit.component';

describe('AuthsOrganizationEditComponent', () => {
  let component: AuthsOrganizationEditComponent;
  let fixture: ComponentFixture<AuthsOrganizationEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AuthsOrganizationEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AuthsOrganizationEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
