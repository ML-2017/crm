import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementBgzGoodsUnitpriceEditComponent } from './edit.component';

describe('SettlementBgzGoodsUnitpriceEditComponent', () => {
  let component: SettlementBgzGoodsUnitpriceEditComponent;
  let fixture: ComponentFixture<SettlementBgzGoodsUnitpriceEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementBgzGoodsUnitpriceEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementBgzGoodsUnitpriceEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
