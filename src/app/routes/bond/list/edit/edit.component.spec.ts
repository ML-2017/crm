import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BondListEditComponent } from './edit.component';

describe('BondListEditComponent', () => {
  let component: BondListEditComponent;
  let fixture: ComponentFixture<BondListEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BondListEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BondListEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
