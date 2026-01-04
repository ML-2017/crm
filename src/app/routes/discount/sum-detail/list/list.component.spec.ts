import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountSumDetailListComponent } from './list.component';

describe('DiscountSumDetailListComponent', () => {
  let component: DiscountSumDetailListComponent;
  let fixture: ComponentFixture<DiscountSumDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountSumDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountSumDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
