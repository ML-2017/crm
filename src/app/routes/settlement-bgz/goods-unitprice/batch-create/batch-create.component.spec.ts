import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementBgzGoodsUnitpriceBatchCreateComponent } from './batch-create.component';

describe('SettlementBgzGoodsUnitpriceBatchCreateComponent', () => {
  let component: SettlementBgzGoodsUnitpriceBatchCreateComponent;
  let fixture: ComponentFixture<SettlementBgzGoodsUnitpriceBatchCreateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementBgzGoodsUnitpriceBatchCreateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementBgzGoodsUnitpriceBatchCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
