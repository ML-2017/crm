import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqEditFlowStateComponent } from './edit-flow-state.component';

describe('MarketingSalereqEditFlowStateComponent', () => {
  let component: MarketingSalereqEditFlowStateComponent;
  let fixture: ComponentFixture<MarketingSalereqEditFlowStateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqEditFlowStateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqEditFlowStateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
