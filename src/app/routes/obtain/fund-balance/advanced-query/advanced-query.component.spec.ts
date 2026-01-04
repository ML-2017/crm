import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainZjyebAdvancedQueryComponent } from './advanced-query.component';

describe('ObtainZjyebAdvancedQueryComponent', () => {
  let component: ObtainZjyebAdvancedQueryComponent;
  let fixture: ComponentFixture<ObtainZjyebAdvancedQueryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainZjyebAdvancedQueryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainZjyebAdvancedQueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
