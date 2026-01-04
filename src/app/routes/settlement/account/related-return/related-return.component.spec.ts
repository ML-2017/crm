import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyAccountRelatedReturnComponent } from './related-return.component';

describe('SettlementApplyAccountRelatedReturnComponent', () => {
  let component: SettlementApplyAccountRelatedReturnComponent;
  let fixture: ComponentFixture<SettlementApplyAccountRelatedReturnComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyAccountRelatedReturnComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyAccountRelatedReturnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
