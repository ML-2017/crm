import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyDetailedListComponent } from './detailed-list.component';

describe('SettlementApplyDetailedListComponent', () => {
  let component: SettlementApplyDetailedListComponent;
  let fixture: ComponentFixture<SettlementApplyDetailedListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyDetailedListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyDetailedListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
