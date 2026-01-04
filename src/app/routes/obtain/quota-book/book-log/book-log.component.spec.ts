import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainQuotaBookBookLogComponent } from './book-log.component';

describe('ObtainQuotaBookBookLogComponent', () => {
  let component: ObtainQuotaBookBookLogComponent;
  let fixture: ComponentFixture<ObtainQuotaBookBookLogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainQuotaBookBookLogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainQuotaBookBookLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
