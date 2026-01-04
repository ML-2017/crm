import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalereqEditDtlBondComponent } from './edit-dtl-bond.component';

describe('MarketingSalereqEditDtlBondComponent', () => {
  let component: MarketingSalereqEditDtlBondComponent;
  let fixture: ComponentFixture<MarketingSalereqEditDtlBondComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalereqEditDtlBondComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalereqEditDtlBondComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
