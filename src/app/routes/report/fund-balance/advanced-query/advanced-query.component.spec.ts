import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportZjyebAdvancedQueryComponent } from './advanced-query.component';

describe('ReportZjyebAdvancedQueryComponent', () => {
  let component: ReportZjyebAdvancedQueryComponent;
  let fixture: ComponentFixture<ReportZjyebAdvancedQueryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportZjyebAdvancedQueryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportZjyebAdvancedQueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
