import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerMigrateRegionTransferComponent } from './region-transfer.component';

describe('CustomerMigrateRegionTransferComponent', () => {
  let component: CustomerMigrateRegionTransferComponent;
  let fixture: ComponentFixture<CustomerMigrateRegionTransferComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CustomerMigrateRegionTransferComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerMigrateRegionTransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
