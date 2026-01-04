import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SettlementRestLogEditComponent } from './edit.component';

describe('SettlementRestLogEditComponent', () => {
  let component: SettlementRestLogEditComponent;
  let fixture: ComponentFixture<SettlementRestLogEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SettlementRestLogEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettlementRestLogEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
