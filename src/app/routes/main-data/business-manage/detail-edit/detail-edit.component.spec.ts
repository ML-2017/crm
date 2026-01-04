import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BusinessMlistDetailEditComponent } from './detail-edit.component';

describe('BusinessMlistDetailEditComponent', () => {
  let component: BusinessMlistDetailEditComponent;
  let fixture: ComponentFixture<BusinessMlistDetailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BusinessMlistDetailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BusinessMlistDetailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
