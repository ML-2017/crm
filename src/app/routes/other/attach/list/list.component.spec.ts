import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { OtherAttachListComponent } from './list.component';

describe('OtherAttachListComponent', () => {
  let component: OtherAttachListComponent;
  let fixture: ComponentFixture<OtherAttachListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OtherAttachListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OtherAttachListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
