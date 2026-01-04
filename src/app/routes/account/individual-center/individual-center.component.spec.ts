import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountIndividualCenterComponent } from './individual-center.component';

describe('AccountIndividualCenterComponent', () => {
  let component: AccountIndividualCenterComponent;
  let fixture: ComponentFixture<AccountIndividualCenterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AccountIndividualCenterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AccountIndividualCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
