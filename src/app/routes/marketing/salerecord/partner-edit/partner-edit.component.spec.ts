import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordPartnerEditComponent } from './partner-edit.component';

describe('MarketingSalerecordPartnerEditComponent', () => {
  let component: MarketingSalerecordPartnerEditComponent;
  let fixture: ComponentFixture<MarketingSalerecordPartnerEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordPartnerEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordPartnerEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
