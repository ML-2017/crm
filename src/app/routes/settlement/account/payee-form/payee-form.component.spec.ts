import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import {  SettlementAccountFormComponent } from './payee-form.component';

describe('SettlementMergeEditComponent', () => {
  let component:  SettlementAccountFormComponent;
  let fixture: ComponentFixture< SettlementAccountFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [  SettlementAccountFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent( SettlementAccountFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
