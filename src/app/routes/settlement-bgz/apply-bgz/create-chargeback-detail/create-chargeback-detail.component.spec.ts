import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementBgzApplyBgzCreateChargebackDetailComponent } from './create-chargeback-detail.component';

describe('SettlementBgzApplyBgzCreateChargebackDetailComponent', () => {
  let component: SettlementBgzApplyBgzCreateChargebackDetailComponent;
  let fixture: ComponentFixture<SettlementBgzApplyBgzCreateChargebackDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementBgzApplyBgzCreateChargebackDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementBgzApplyBgzCreateChargebackDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
