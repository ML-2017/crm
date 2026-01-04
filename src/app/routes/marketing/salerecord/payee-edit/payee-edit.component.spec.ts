import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketingSalerecordPayeeEditComponent } from './payee-edit.component';

describe('MarketingSalerecordPayeeEditComponent', () => {
  let component: MarketingSalerecordPayeeEditComponent;
  let fixture: ComponentFixture<MarketingSalerecordPayeeEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketingSalerecordPayeeEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketingSalerecordPayeeEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
