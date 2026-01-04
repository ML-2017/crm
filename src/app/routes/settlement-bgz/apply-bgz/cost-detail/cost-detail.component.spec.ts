import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyBgzCostDetailComponent } from './cost-detail.component';

describe('SettlementApplyBgzCostDetailComponent', () => {
  let component: SettlementApplyBgzCostDetailComponent;
  let fixture: ComponentFixture<SettlementApplyBgzCostDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyBgzCostDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyBgzCostDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
