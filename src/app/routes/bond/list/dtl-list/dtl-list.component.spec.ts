import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BondListDtlListComponent } from './dtl-list.component';

describe('BondListDtlListComponent', () => {
  let component: BondListDtlListComponent;
  let fixture: ComponentFixture<BondListDtlListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BondListDtlListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BondListDtlListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
