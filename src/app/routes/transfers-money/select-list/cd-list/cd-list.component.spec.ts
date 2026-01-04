import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneySelectListCdListComponent } from './cd-list.component';

describe('TransfersMoneySelectListCdListComponent', () => {
  let component: TransfersMoneySelectListCdListComponent;
  let fixture: ComponentFixture<TransfersMoneySelectListCdListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneySelectListCdListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneySelectListCdListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
