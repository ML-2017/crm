import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportSaleagreementDetailComponent } from './saleagreement-detail.component';

describe('ReportSaleagreementDetailComponent', () => {
  let component: ReportSaleagreementDetailComponent;
  let fixture: ComponentFixture<ReportSaleagreementDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportSaleagreementDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportSaleagreementDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
