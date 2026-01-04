import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainQuotaBookListComponent } from './list.component';

describe('ObtainQuotaBookListComponent', () => {
  let component: ObtainQuotaBookListComponent;
  let fixture: ComponentFixture<ObtainQuotaBookListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainQuotaBookListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainQuotaBookListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
