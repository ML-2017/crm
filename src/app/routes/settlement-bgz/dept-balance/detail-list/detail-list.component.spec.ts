import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementDeptBalanceDetailListComponent } from './detail-list.component';

describe('SettlementDeptBalanceDetailListComponent', () => {
  let component: SettlementDeptBalanceDetailListComponent;
  let fixture: ComponentFixture<SettlementDeptBalanceDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementDeptBalanceDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementDeptBalanceDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
