import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyEditComponent } from './payee-form.component';

describe('SettlementMergeEditComponent', () => {
  let component: SettlementApplyEditComponent;
  let fixture: ComponentFixture<SettlementApplyEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
