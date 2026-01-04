import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BasisConferenceHandleMeetingComponent } from './handleMeeting.component';

describe('BasisConferenceHandleMeetingComponent', () => {
  let component: BasisConferenceHandleMeetingComponent;
  let fixture: ComponentFixture<BasisConferenceHandleMeetingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BasisConferenceHandleMeetingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BasisConferenceHandleMeetingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
