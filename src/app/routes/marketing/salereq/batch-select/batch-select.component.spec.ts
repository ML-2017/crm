import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqBatchSelectComponent } from './batch-select.component';

describe('MarketingSalereqBatchSelectComponent', () => {
  let component: MarketingSalereqBatchSelectComponent;
  let fixture: ComponentFixture<MarketingSalereqBatchSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqBatchSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqBatchSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
