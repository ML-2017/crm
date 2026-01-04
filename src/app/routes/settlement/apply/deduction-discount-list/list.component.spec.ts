import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainQuotaBookDetailComponent } from './detail.component';

describe('ObtainQuotaBookDetailComponent', () => {
  let component: ObtainQuotaBookDetailComponent;
  let fixture: ComponentFixture<ObtainQuotaBookDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainQuotaBookDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainQuotaBookDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
