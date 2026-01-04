import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainIntersetRateEditComponent } from './edit.component';

describe('ObtainIntersetRateEditComponent', () => {
  let component: ObtainIntersetRateEditComponent;
  let fixture: ComponentFixture<ObtainIntersetRateEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainIntersetRateEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainIntersetRateEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
