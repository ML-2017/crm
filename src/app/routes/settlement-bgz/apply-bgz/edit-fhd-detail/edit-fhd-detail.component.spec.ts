import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyBgzEditFhdDetailComponent } from './edit-fhd-detail.component';

describe('SettlementApplyBgzEditFhdDetailComponent', () => {
  let component: SettlementApplyBgzEditFhdDetailComponent;
  let fixture: ComponentFixture<SettlementApplyBgzEditFhdDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyBgzEditFhdDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyBgzEditFhdDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
