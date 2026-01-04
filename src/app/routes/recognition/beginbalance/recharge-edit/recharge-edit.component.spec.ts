import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RecognitionBeginbalanceRechargeEditComponent } from './recharge-edit.component';

describe('RecognitionBeginbalanceRechargeEditComponent', () => {
  let component: RecognitionBeginbalanceRechargeEditComponent;
  let fixture: ComponentFixture<RecognitionBeginbalanceRechargeEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecognitionBeginbalanceRechargeEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecognitionBeginbalanceRechargeEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
