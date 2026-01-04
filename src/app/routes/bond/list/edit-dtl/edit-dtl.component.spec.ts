import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BondListEditDtlComponent } from './edit-dtl.component';

describe('BondListEditDtlComponent', () => {
  let component: BondListEditDtlComponent;
  let fixture: ComponentFixture<BondListEditDtlComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BondListEditDtlComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BondListEditDtlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
