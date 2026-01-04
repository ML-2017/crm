import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementRestQueryRestComponent } from './query-rest.component';

describe('SettlementRestQueryRestComponent', () => {
  let component: SettlementRestQueryRestComponent;
  let fixture: ComponentFixture<SettlementRestQueryRestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementRestQueryRestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementRestQueryRestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
