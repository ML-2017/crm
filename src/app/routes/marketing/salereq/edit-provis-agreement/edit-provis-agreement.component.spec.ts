import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqEditProvisAgreementComponent } from './edit-provis-agreement.component';

describe('MarketingSalereqEditProvisAgreementComponent', () => {
  let component: MarketingSalereqEditProvisAgreementComponent;
  let fixture: ComponentFixture<MarketingSalereqEditProvisAgreementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqEditProvisAgreementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqEditProvisAgreementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
