import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportPaymentDetailListComponent } from './list.component';

describe('ReportPaymentDetailListComponent', () => {
  let component: ReportPaymentDetailListComponent;
  let fixture: ComponentFixture<ReportPaymentDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportPaymentDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportPaymentDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
