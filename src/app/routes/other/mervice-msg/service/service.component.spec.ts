import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { OtherMerviceMsgServiceComponent } from './service.component';

describe('OtherMerviceMsgServiceComponent', () => {
  let component: OtherMerviceMsgServiceComponent;
  let fixture: ComponentFixture<OtherMerviceMsgServiceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OtherMerviceMsgServiceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OtherMerviceMsgServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
