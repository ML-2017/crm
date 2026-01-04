import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountSaleBookDetailListComponent } from './detail-list.component';

describe('DiscountSaleBookDetailListComponent', () => {
  let component: DiscountSaleBookDetailListComponent;
  let fixture: ComponentFixture<DiscountSaleBookDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiscountSaleBookDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountSaleBookDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
