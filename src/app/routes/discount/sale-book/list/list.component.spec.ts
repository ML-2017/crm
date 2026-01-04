import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountSaleBookListComponent } from './list.component';

describe('DiscountSaleBookListComponent', () => {
  let component: DiscountSaleBookListComponent;
  let fixture: ComponentFixture<DiscountSaleBookListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountSaleBookListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountSaleBookListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
