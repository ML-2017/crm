import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSaleagreementBatchEditDtlComponent } from './batch-edit-dtl.component';

describe('MarketingSaleagreementBatchEditDtlComponent', () => {
  let component: MarketingSaleagreementBatchEditDtlComponent;
  let fixture: ComponentFixture<MarketingSaleagreementBatchEditDtlComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSaleagreementBatchEditDtlComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSaleagreementBatchEditDtlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
