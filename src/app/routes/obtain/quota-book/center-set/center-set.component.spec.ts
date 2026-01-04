import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainQuotaBookCenterSetComponent } from './center-set.component';

describe('ObtainQuotaBookCenterSetComponent', () => {
  let component: ObtainQuotaBookCenterSetComponent;
  let fixture: ComponentFixture<ObtainQuotaBookCenterSetComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainQuotaBookCenterSetComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainQuotaBookCenterSetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
