import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyApplyDetailComponent } from './apply-detail.component';

describe('SettlementApplyApplyDetailComponent', () => {
  let component: SettlementApplyApplyDetailComponent;
  let fixture: ComponentFixture<SettlementApplyApplyDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyApplyDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyApplyDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
