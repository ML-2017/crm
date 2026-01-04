import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSaleagreementEditHospitalQuarterComponent } from './edit-hospital-quarter.component';

describe('MarketingSaleagreementEditHospitalQuarterComponent', () => {
  let component: MarketingSaleagreementEditHospitalQuarterComponent;
  let fixture: ComponentFixture<MarketingSaleagreementEditHospitalQuarterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSaleagreementEditHospitalQuarterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSaleagreementEditHospitalQuarterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
