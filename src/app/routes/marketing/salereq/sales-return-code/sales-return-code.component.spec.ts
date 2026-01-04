import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqSalesReturnCodeComponent } from './sales-return-code.component';

describe('MarketingSalereqSalesReturnCodeComponent', () => {
  let component: MarketingSalereqSalesReturnCodeComponent;
  let fixture: ComponentFixture<MarketingSalereqSalesReturnCodeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [MarketingSalereqSalesReturnCodeComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqSalesReturnCodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});