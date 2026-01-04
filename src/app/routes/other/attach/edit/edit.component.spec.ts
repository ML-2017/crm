import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { OtherAttachEditComponent } from './edit.component';

describe('OtherAttachEditComponent', () => {
  let component: OtherAttachEditComponent;
  let fixture: ComponentFixture<OtherAttachEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OtherAttachEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OtherAttachEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
