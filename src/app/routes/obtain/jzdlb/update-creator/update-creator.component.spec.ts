import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainJzdlbUpdateCreatorComponent } from './update-creator.component';

describe('ObtainJzdlbUpdateCreatorComponent', () => {
  let component: ObtainJzdlbUpdateCreatorComponent;
  let fixture: ComponentFixture<ObtainJzdlbUpdateCreatorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainJzdlbUpdateCreatorComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainJzdlbUpdateCreatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
