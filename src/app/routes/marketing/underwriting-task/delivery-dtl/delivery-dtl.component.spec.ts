import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingCustomerContactChangeLogComponent } from './change-log.component';

describe('MarketingCustomerContactChangeLogComponent', () => {
  let component: MarketingCustomerContactChangeLogComponent;
  let fixture: ComponentFixture<MarketingCustomerContactChangeLogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingCustomerContactChangeLogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingCustomerContactChangeLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
