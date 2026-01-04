import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportFhdhxDetailComponent } from './fhdhx-detail.component';

describe('ReportFhdhxDetailComponent', () => {
  let component: ReportFhdhxDetailComponent;
  let fixture: ComponentFixture<ReportFhdhxDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportFhdhxDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportFhdhxDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
