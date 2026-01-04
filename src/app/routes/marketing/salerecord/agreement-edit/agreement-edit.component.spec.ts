import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordAgreementEditComponent } from './agreement-edit.component';

describe('MarketingSalerecordAgreementEditComponent', () => {
  let component: MarketingSalerecordAgreementEditComponent;
  let fixture: ComponentFixture<MarketingSalerecordAgreementEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordAgreementEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordAgreementEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
