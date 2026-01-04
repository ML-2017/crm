import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneySelectListQcListComponent } from './qc-list.component';

describe('TransfersMoneySelectListQcListComponent', () => {
  let component: TransfersMoneySelectListQcListComponent;
  let fixture: ComponentFixture<TransfersMoneySelectListQcListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneySelectListQcListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneySelectListQcListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
