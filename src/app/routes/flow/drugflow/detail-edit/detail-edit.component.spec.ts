import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { FlowDrugflowDetailEditComponent } from './detail-edit.component';

describe('FlowDrugflowDetailEditComponent', () => {
  let component: FlowDrugflowDetailEditComponent;
  let fixture: ComponentFixture<FlowDrugflowDetailEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FlowDrugflowDetailEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FlowDrugflowDetailEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
