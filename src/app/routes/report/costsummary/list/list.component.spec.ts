import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportCostsummaryListComponent } from './list.component';

describe('ReportCostsummaryListComponent', () => {
  let component: ReportCostsummaryListComponent;
  let fixture: ComponentFixture<ReportCostsummaryListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportCostsummaryListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportCostsummaryListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
