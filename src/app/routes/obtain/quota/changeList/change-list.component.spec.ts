import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainQuotaChangeListComponent } from './change-list.component';

describe('ObtainQuotaChangeListComponent', () => {
  let component: ObtainQuotaChangeListComponent;
  let fixture: ComponentFixture<ObtainQuotaChangeListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainQuotaChangeListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainQuotaChangeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
