import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementAccountAddStatementComponent } from './add-statement.component';

describe('SettlementAccountAddStatementComponent', () => {
  let component: SettlementAccountAddStatementComponent;
  let fixture: ComponentFixture<SettlementAccountAddStatementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementAccountAddStatementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementAccountAddStatementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
