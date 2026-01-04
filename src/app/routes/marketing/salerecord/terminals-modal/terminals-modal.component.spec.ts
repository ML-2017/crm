import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordTerminalsModalComponent } from './terminals-modal.component';

describe('MarketingSalerecordTerminalsModalComponent', () => {
  let component: MarketingSalerecordTerminalsModalComponent;
  let fixture: ComponentFixture<MarketingSalerecordTerminalsModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordTerminalsModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordTerminalsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
