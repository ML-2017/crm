import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportFinishsettleDetailListComponent } from './list.component';

describe('ReportFinishsettleDetailListComponent', () => {
  let component: ReportFinishsettleDetailListComponent;
  let fixture: ComponentFixture<ReportFinishsettleDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportFinishsettleDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportFinishsettleDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
