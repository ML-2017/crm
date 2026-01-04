import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyFlowListComponent } from './flow-list.component';

describe('SettlementApplyFlowListComponent', () => {
  let component: SettlementApplyFlowListComponent;
  let fixture: ComponentFixture<SettlementApplyFlowListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyFlowListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyFlowListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
