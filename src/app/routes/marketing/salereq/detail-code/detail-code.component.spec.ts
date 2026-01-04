import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqDetailCodeComponent } from './detail-code.component';

describe('MarketingSalereqDetailCodeComponent', () => {
  let component: MarketingSalereqDetailCodeComponent;
  let fixture: ComponentFixture<MarketingSalereqDetailCodeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqDetailCodeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqDetailCodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
