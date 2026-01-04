import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { payerManagementListComponent } from './list.component';

describe('payerManagementListComponent', () => {
  let component: payerManagementListComponent;
  let fixture: ComponentFixture<payerManagementListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ payerManagementListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(payerManagementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
