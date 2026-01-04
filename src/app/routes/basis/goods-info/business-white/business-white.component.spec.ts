import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BasisGoodsInfoBusinessWhiteComponent } from './business-white.component';

describe('BasisGoodsInfoBusinessWhiteComponent', () => {
  let component: BasisGoodsInfoBusinessWhiteComponent;
  let fixture: ComponentFixture<BasisGoodsInfoBusinessWhiteComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BasisGoodsInfoBusinessWhiteComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BasisGoodsInfoBusinessWhiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
