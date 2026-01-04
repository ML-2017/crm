import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyApplyPayeeAllotComponent } from './apply-payee-allot.component';

describe('SettlementApplyApplyPayeeAllotComponent', () => {
  let component: SettlementApplyApplyPayeeAllotComponent;
  let fixture: ComponentFixture<SettlementApplyApplyPayeeAllotComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyApplyPayeeAllotComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyApplyPayeeAllotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
