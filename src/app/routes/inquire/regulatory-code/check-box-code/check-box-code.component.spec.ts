import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckBoxCodeComponent } from './check-box-code.component';

describe('CheckBoxCodeComponent', () => {
  let component: CheckBoxCodeComponent;
  let fixture: ComponentFixture<CheckBoxCodeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CheckBoxCodeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckBoxCodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
