import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordPromoterPutRecordsComponent } from './promoter-put-records.component';

describe('MarketingSalerecordPromoterPutRecordsComponent', () => {
  let component: MarketingSalerecordPromoterPutRecordsComponent;
  let fixture: ComponentFixture<MarketingSalerecordPromoterPutRecordsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordPromoterPutRecordsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordPromoterPutRecordsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});