import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportCdPoundageDetailListComponent } from './list.component';

describe('ReportCdPoundageDetailListComponent', () => {
  let component: ReportCdPoundageDetailListComponent;
  let fixture: ComponentFixture<ReportCdPoundageDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportCdPoundageDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportCdPoundageDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
