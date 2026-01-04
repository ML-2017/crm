import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyBgzEditCostDetailComponent } from './edit-cost-detail.component';

describe('SettlementApplyBgzEditCostDetailComponent', () => {
  let component: SettlementApplyBgzEditCostDetailComponent;
  let fixture: ComponentFixture<SettlementApplyBgzEditCostDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyBgzEditCostDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyBgzEditCostDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
