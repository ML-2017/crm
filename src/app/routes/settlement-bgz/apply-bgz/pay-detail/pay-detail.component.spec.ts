import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyBgzPayDetailComponent } from './pay-detail.component';

describe('SettlementApplyBgzPayDetailComponent', () => {
  let component: SettlementApplyBgzPayDetailComponent;
  let fixture: ComponentFixture<SettlementApplyBgzPayDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyBgzPayDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyBgzPayDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
