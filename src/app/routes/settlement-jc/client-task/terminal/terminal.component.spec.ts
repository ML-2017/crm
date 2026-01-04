import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyJcClientTaskTerminalComponent } from './terminal.component';

describe('SettlementApplyJcClientTaskTerminalComponent', () => {
  let component: SettlementApplyJcClientTaskTerminalComponent;
  let fixture: ComponentFixture<SettlementApplyJcClientTaskTerminalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyJcClientTaskTerminalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyJcClientTaskTerminalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
