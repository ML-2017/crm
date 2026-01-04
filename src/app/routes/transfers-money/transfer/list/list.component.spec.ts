import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneyTransferListComponent } from './list.component';

describe('TransfersMoneyTransferListComponent', () => {
  let component: TransfersMoneyTransferListComponent;
  let fixture: ComponentFixture<TransfersMoneyTransferListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneyTransferListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneyTransferListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
