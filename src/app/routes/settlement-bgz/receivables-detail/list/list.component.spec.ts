import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementBgzReceivablesDetailListComponent } from './list.component';

describe('SettlementBgzReceivablesDetailListComponent', () => {
  let component: SettlementBgzReceivablesDetailListComponent;
  let fixture: ComponentFixture<SettlementBgzReceivablesDetailListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementBgzReceivablesDetailListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementBgzReceivablesDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
