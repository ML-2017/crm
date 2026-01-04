import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementDeptBalanceEditComponent } from './edit.component';

describe('SettlementDeptBalanceEditComponent', () => {
  let component: SettlementDeptBalanceEditComponent;
  let fixture: ComponentFixture<SettlementDeptBalanceEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementDeptBalanceEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementDeptBalanceEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
