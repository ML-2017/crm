import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordDisabledPayeeComponent } from './disabled-payee.component';

describe('MarketingSalerecordDisabledPayeeComponent', () => {
  let component: MarketingSalerecordDisabledPayeeComponent;
  let fixture: ComponentFixture<MarketingSalerecordDisabledPayeeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordDisabledPayeeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordDisabledPayeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
