import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyTransferEditComponent } from './edit.component';

describe('TransfersMoneyTransferEditComponent', () => {
  let component: TransfersMoneyTransferEditComponent;
  let fixture: ComponentFixture<TransfersMoneyTransferEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyTransferEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyTransferEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
