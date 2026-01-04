import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ObtainIntersetRateListComponent } from './list.component';

describe('ObtainIntersetRateListComponent', () => {
  let component: ObtainIntersetRateListComponent;
  let fixture: ComponentFixture<ObtainIntersetRateListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ObtainIntersetRateListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ObtainIntersetRateListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
