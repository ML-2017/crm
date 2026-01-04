import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerMigrateEditComponent } from './edit.component';

describe('CustomerMigrateEditComponent', () => {
  let component: CustomerMigrateEditComponent;
  let fixture: ComponentFixture<CustomerMigrateEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CustomerMigrateEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerMigrateEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
