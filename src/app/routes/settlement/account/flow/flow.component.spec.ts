import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementAccountFlowComponent } from './flow.component';

describe('SettlementAccountFlowComponent', () => {
  let component: SettlementAccountFlowComponent;
  let fixture: ComponentFixture<SettlementAccountFlowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementAccountFlowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementAccountFlowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
