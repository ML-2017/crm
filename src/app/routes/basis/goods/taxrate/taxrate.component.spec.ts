import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BasisGoodsTaxrateComponent } from './taxrate.component';

describe('BasisGoodsTaxrateComponent', () => {
  let component: BasisGoodsTaxrateComponent;
  let fixture: ComponentFixture<BasisGoodsTaxrateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BasisGoodsTaxrateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BasisGoodsTaxrateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
