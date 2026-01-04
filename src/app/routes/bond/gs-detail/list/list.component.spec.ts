import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BondSzDetailListComponent } from './list.component';

describe('BondSzDetailListComponent', () => {
  let component: BondSzDetailListComponent;
  let fixture: ComponentFixture<BondSzDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BondSzDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BondSzDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
