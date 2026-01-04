import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqDetailEditComponent } from './detail-edit.component';

describe('MarketingSalereqDetailEditComponent', () => {
  let component: MarketingSalereqDetailEditComponent;
  let fixture: ComponentFixture<MarketingSalereqDetailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqDetailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqDetailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
