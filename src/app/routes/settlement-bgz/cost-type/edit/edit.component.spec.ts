import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementBgzCostTypeEditComponent } from './edit.component';

describe('SettlementBgzCostTypeEditComponent', () => {
  let component: SettlementBgzCostTypeEditComponent;
  let fixture: ComponentFixture<SettlementBgzCostTypeEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementBgzCostTypeEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementBgzCostTypeEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
