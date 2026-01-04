import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementGoodsUnitpriceListComponent } from './list.component';

describe('SettlementGoodsUnitpriceListComponent', () => {
  let component: SettlementGoodsUnitpriceListComponent;
  let fixture: ComponentFixture<SettlementGoodsUnitpriceListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementGoodsUnitpriceListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementGoodsUnitpriceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
