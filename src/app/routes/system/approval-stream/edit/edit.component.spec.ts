import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ApprovalStreamEditComponent } from './edit.component';

describe('ApprovalStreamEditComponent', () => {
  let component: ApprovalStreamEditComponent;
  let fixture: ComponentFixture<ApprovalStreamEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovalStreamEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovalStreamEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
