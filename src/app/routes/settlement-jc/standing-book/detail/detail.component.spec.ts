import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyJcStandingBookDetailComponent } from './detail.component';

describe('SettlementApplyJcStandingBookDetailComponent', () => {
  let component: SettlementApplyJcStandingBookDetailComponent;
  let fixture: ComponentFixture<SettlementApplyJcStandingBookDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyJcStandingBookDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyJcStandingBookDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
