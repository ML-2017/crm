import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementAccountPromoterTerminalDetailComponent } from './promoter-terminal-detail.component';

describe('SettlementAccountPromoterTerminalDetailComponent', () => {
  let component: SettlementAccountPromoterTerminalDetailComponent;
  let fixture: ComponentFixture<SettlementAccountPromoterTerminalDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementAccountPromoterTerminalDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementAccountPromoterTerminalDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
