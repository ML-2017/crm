import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyDetailedEditComponent } from './detailed-edit.component';

describe('SettlementApplyDetailedEditComponent', () => {
  let component: SettlementApplyDetailedEditComponent;
  let fixture: ComponentFixture<SettlementApplyDetailedEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyDetailedEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyDetailedEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
