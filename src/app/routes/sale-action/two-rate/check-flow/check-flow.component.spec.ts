import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SaleActionTwoRateCheckFlowComponent } from './check-flow.component';

describe('SaleActionTwoRateCheckFlowComponent', () => {
  let component: SaleActionTwoRateCheckFlowComponent;
  let fixture: ComponentFixture<SaleActionTwoRateCheckFlowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SaleActionTwoRateCheckFlowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SaleActionTwoRateCheckFlowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
