import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TransfersMoneySelectListDhListComponent } from './dh-list.component';

describe('TransfersMoneySelectListDhListComponent', () => {
  let component: TransfersMoneySelectListDhListComponent;
  let fixture: ComponentFixture<TransfersMoneySelectListDhListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfersMoneySelectListDhListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfersMoneySelectListDhListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
