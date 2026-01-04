import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSaleagreementEditDtlComponent } from './edit-dtl.component';

describe('MarketingSaleagreementEditDtlComponent', () => {
  let component: MarketingSaleagreementEditDtlComponent;
  let fixture: ComponentFixture<MarketingSaleagreementEditDtlComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSaleagreementEditDtlComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSaleagreementEditDtlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
