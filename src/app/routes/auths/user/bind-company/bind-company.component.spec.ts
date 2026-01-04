import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { UserBindCompanyComponent } from './bind-company.component';

describe('UserBindCompanyComponent', () => {
  let component: UserBindCompanyComponent;
  let fixture: ComponentFixture<UserBindCompanyComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UserBindCompanyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UserBindCompanyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
