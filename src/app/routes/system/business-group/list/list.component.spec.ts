import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SystemBusinessGroupListComponent } from './list.component';

describe('SystemBusinessGroupListComponent', () => {
  let component: SystemBusinessGroupListComponent;
  let fixture: ComponentFixture<SystemBusinessGroupListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SystemBusinessGroupListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SystemBusinessGroupListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
