import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneySelectListZkListComponent } from './zk-list.component';

describe('TransfersMoneySelectListZkListComponent', () => {
  let component: TransfersMoneySelectListZkListComponent;
  let fixture: ComponentFixture<TransfersMoneySelectListZkListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneySelectListZkListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneySelectListZkListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
