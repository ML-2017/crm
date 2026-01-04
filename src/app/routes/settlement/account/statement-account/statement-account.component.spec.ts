import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementAccountStatementAccountComponent } from './statement-account.component';

describe('SettlementAccountStatementAccountComponent', () => {
  let component: SettlementAccountStatementAccountComponent;
  let fixture: ComponentFixture<SettlementAccountStatementAccountComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementAccountStatementAccountComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementAccountStatementAccountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
