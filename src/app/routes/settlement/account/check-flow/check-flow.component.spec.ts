import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementAccountCheckFlowComponent } from './check-flow.component';

describe('SettlementAccountCheckFlowComponent', () => {
  let component: SettlementAccountCheckFlowComponent;
  let fixture: ComponentFixture<SettlementAccountCheckFlowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [SettlementAccountCheckFlowComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementAccountCheckFlowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
