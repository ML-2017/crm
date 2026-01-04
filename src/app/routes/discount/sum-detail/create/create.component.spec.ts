import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountSumDetailCreateComponent } from './create.component';

describe('DiscountSumDetailEditComponent', () => {
  let component: DiscountSumDetailCreateComponent;
  let fixture: ComponentFixture<DiscountSumDetailCreateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountSumDetailCreateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountSumDetailCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
