import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ApprovalStreamChangetComponent } from './change.component';

describe('ApprovalStreamChangetComponent', () => {
  let component: ApprovalStreamChangetComponent;
  let fixture: ComponentFixture<ApprovalStreamChangetComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ApprovalStreamChangetComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovalStreamChangetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
