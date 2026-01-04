import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqFhdBatchSelectComponent } from './fhd-batch-select.component';

describe('MarketingSalereqFhdBatchSelectComponent', () => {
  let component: MarketingSalereqFhdBatchSelectComponent;
  let fixture: ComponentFixture<MarketingSalereqFhdBatchSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqFhdBatchSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqFhdBatchSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
