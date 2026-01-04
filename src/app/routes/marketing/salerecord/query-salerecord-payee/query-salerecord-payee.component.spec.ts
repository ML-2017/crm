import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordQuerySalerecordPayeeComponent } from './query-salerecord-payee.component';

describe('MarketingSalerecordQuerySalerecordPayeeComponent', () => {
  let component: MarketingSalerecordQuerySalerecordPayeeComponent;
  let fixture: ComponentFixture<MarketingSalerecordQuerySalerecordPayeeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordQuerySalerecordPayeeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordQuerySalerecordPayeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
