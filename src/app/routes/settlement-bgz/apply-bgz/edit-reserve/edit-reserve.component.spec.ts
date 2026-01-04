import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyBgzEditReserveComponent } from './edit-reserve.component';

describe('SettlementApplyBgzEditReserveComponent', () => {
  let component: SettlementApplyBgzEditReserveComponent;
  let fixture: ComponentFixture<SettlementApplyBgzEditReserveComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyBgzEditReserveComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyBgzEditReserveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
