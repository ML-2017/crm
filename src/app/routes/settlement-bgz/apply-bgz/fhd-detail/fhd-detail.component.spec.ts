import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyBgzFhdDetailComponent } from './fhd-detail.component';

describe('SettlementApplyBgzFhdDetailComponent', () => {
  let component: SettlementApplyBgzFhdDetailComponent;
  let fixture: ComponentFixture<SettlementApplyBgzFhdDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyBgzFhdDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyBgzFhdDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
