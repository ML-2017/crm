import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountSaleBookDetailTableListComponent } from './list.component';

describe('DiscountSaleBookDetailTableListComponent', () => {
  let component: DiscountSaleBookDetailTableListComponent;
  let fixture: ComponentFixture<DiscountSaleBookDetailTableListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountSaleBookDetailTableListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountSaleBookDetailTableListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
