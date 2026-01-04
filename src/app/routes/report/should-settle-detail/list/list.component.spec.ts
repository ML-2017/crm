import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportShouldSettleDetailListComponent } from './list.component';

describe('ReportShouldSettleDetailListComponent', () => {
  let component: ReportShouldSettleDetailListComponent;
  let fixture: ComponentFixture<ReportShouldSettleDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportShouldSettleDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportShouldSettleDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
