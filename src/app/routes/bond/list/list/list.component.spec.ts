import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BondListListComponent } from './list.component';

describe('BondListListComponent', () => {
  let component: BondListListComponent;
  let fixture: ComponentFixture<BondListListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BondListListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BondListListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
