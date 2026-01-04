import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BasisHospitalViewComponent } from './view.component';

describe('BasisHospitalViewComponent', () => {
  let component: BasisHospitalViewComponent;
  let fixture: ComponentFixture<BasisHospitalViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BasisHospitalViewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BasisHospitalViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
