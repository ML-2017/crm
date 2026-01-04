import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyBgzEditComponent } from './edit.component';

describe('SettlementApplyBgzEditComponent', () => {
  let component: SettlementApplyBgzEditComponent;
  let fixture: ComponentFixture<SettlementApplyBgzEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyBgzEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyBgzEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
