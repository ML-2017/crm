import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainQuotaListComponent } from './list.component';

describe('ObtainQuotaListComponent', () => {
  let component: ObtainQuotaListComponent;
  let fixture: ComponentFixture<ObtainQuotaListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainQuotaListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainQuotaListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
