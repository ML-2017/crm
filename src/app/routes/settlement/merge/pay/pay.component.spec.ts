import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementMergePayComponent } from './pay.component';

describe('SettlementMergePayComponent', () => {
  let component: SettlementMergePayComponent;
  let fixture: ComponentFixture<SettlementMergePayComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementMergePayComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementMergePayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
