import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordDetailEditComponent } from './detail-edit.component';

describe('MarketingSalerecordDetailEditComponent', () => {
  let component: MarketingSalerecordDetailEditComponent;
  let fixture: ComponentFixture<MarketingSalerecordDetailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordDetailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordDetailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
