import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportCostDetailListComponent } from './list.component';

describe('ReportCostDetailListComponent', () => {
  let component: ReportCostDetailListComponent;
  let fixture: ComponentFixture<ReportCostDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportCostDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportCostDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
