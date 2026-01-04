import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementApplyBgzListComponent } from './list.component';

describe('SettlementApplyBgzListComponent', () => {
  let component: SettlementApplyBgzListComponent;
  let fixture: ComponentFixture<SettlementApplyBgzListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementApplyBgzListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementApplyBgzListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
