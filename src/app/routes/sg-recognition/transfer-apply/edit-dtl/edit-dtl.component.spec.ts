import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SgRecognitionTransferApplyEditDtlComponent } from './edit-dtl.component';

describe('SgRecognitionTransferApplyEditDtlComponent', () => {
  let component: SgRecognitionTransferApplyEditDtlComponent;
  let fixture: ComponentFixture<SgRecognitionTransferApplyEditDtlComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SgRecognitionTransferApplyEditDtlComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SgRecognitionTransferApplyEditDtlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
