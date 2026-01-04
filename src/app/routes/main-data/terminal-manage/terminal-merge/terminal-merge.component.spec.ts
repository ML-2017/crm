import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MainDataTerminalManageTerminalMergeComponent } from './terminal-merge.component';

describe('MarketingSalerecordPromoterOperationListComponent', () => {
  let component: MainDataTerminalManageTerminalMergeComponent;
  let fixture: ComponentFixture<MainDataTerminalManageTerminalMergeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MainDataTerminalManageTerminalMergeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MainDataTerminalManageTerminalMergeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
