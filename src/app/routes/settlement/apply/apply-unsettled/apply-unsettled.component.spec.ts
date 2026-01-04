import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyApplyUnsettledComponent } from './apply-unsettled.component';

describe('SettlementApplyApplyUnsettledComponent', () => {
  let component: SettlementApplyApplyUnsettledComponent;
  let fixture: ComponentFixture<SettlementApplyApplyUnsettledComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyApplyUnsettledComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyApplyUnsettledComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
