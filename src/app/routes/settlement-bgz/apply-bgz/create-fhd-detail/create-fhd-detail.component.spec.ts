import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyBgzCreateFhdDetailComponent } from './create-fhd-detail.component';

describe('SettlementApplyBgzCreateFhdDetailComponent', () => {
  let component: SettlementApplyBgzCreateFhdDetailComponent;
  let fixture: ComponentFixture<SettlementApplyBgzCreateFhdDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyBgzCreateFhdDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyBgzCreateFhdDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
