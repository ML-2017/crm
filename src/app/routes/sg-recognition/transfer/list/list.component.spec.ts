import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SgTransfersMoneyTransferListComponent } from './list.component';

describe('SgTransfersMoneyTransferListComponent', () => {
  let component: SgTransfersMoneyTransferListComponent;
  let fixture: ComponentFixture<SgTransfersMoneyTransferListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SgTransfersMoneyTransferListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SgTransfersMoneyTransferListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
