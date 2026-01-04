import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainFundBalanceDetailComponent } from './detail.component';

describe('ObtainFundBalanceDetailComponent', () => {
  let component: ObtainFundBalanceDetailComponent;
  let fixture: ComponentFixture<ObtainFundBalanceDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainFundBalanceDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainFundBalanceDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
