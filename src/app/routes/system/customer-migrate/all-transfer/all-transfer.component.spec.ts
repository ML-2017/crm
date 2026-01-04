import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerMigrateAllTransferComponent } from './all-transfer.component';

describe('CustomerMigrateAllTransferComponent', () => {
  let component: CustomerMigrateAllTransferComponent;
  let fixture: ComponentFixture<CustomerMigrateAllTransferComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CustomerMigrateAllTransferComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerMigrateAllTransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
