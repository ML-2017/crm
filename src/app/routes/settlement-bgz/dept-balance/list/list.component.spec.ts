import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementDeptBalanceListComponent } from './list.component';

describe('SettlementDeptBalanceListComponent', () => {
  let component: SettlementDeptBalanceListComponent;
  let fixture: ComponentFixture<SettlementDeptBalanceListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementDeptBalanceListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementDeptBalanceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
