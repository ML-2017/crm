import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SgRecognitionRefundApplyEditDtlComponent } from './edit-dtl.component';

describe('SgRecognitionRefundApplyEditDtlComponent', () => {
  let component: SgRecognitionRefundApplyEditDtlComponent;
  let fixture: ComponentFixture<SgRecognitionRefundApplyEditDtlComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SgRecognitionRefundApplyEditDtlComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SgRecognitionRefundApplyEditDtlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
