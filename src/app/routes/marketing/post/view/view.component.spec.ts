import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingPostViewComponent } from './view.component';

describe('MarketingPostViewComponent', () => {
  let component: MarketingPostViewComponent;
  let fixture: ComponentFixture<MarketingPostViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingPostViewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingPostViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
