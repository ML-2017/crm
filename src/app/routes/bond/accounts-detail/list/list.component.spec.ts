import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BondAccountsDetailListComponent } from './list.component';

describe('BondAccountsDetailListComponent', () => {
  let component: BondAccountsDetailListComponent;
  let fixture: ComponentFixture<BondAccountsDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BondAccountsDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BondAccountsDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
