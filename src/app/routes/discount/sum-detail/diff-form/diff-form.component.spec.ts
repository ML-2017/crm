import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountSumDetailDiffFormComponent } from './diff-form.component';

describe('DiscountSumDetailDiffFormComponent', () => {
  let component: DiscountSumDetailDiffFormComponent;
  let fixture: ComponentFixture<DiscountSumDetailDiffFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountSumDetailDiffFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountSumDetailDiffFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
