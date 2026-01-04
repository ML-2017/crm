import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyBgzEditPayDetailComponent } from './edit-pay-detail.component';

describe('SettlementApplyBgzEditPayDetailComponent', () => {
  let component: SettlementApplyBgzEditPayDetailComponent;
  let fixture: ComponentFixture<SettlementApplyBgzEditPayDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyBgzEditPayDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyBgzEditPayDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
