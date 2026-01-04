import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SgRecognitionAffirmFundEditDtlmponent } from './edit-dtl.component';

describe('SgRecognitionAffirmFundEditDtlmponent', () => {
  let component: SgRecognitionAffirmFundEditDtlmponent;
  let fixture: ComponentFixture<SgRecognitionAffirmFundEditDtlmponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SgRecognitionAffirmFundEditDtlmponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SgRecognitionAffirmFundEditDtlmponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
