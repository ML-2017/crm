import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyRelevanceFlowComponent } from './relevance-flow.component';

describe('SettlementApplyRelevanceFlowComponent', () => {
  let component: SettlementApplyRelevanceFlowComponent;
  let fixture: ComponentFixture<SettlementApplyRelevanceFlowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyRelevanceFlowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyRelevanceFlowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
