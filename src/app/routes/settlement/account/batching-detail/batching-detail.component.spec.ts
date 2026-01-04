import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementAccountBatchingDetailComponent } from './batching-detail.component';

describe('SettlementAccountBatchingDetailComponent', () => {
  let component: SettlementAccountBatchingDetailComponent;
  let fixture: ComponentFixture<SettlementAccountBatchingDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementAccountBatchingDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementAccountBatchingDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
