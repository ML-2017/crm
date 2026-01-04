import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementBgzCostTypeListComponent } from './list.component';

describe('SettlementBgzCostTypeListComponent', () => {
  let component: SettlementBgzCostTypeListComponent;
  let fixture: ComponentFixture<SettlementBgzCostTypeListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementBgzCostTypeListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementBgzCostTypeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
