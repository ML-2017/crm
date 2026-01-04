import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BasisPromoterManagementPromoterOperationListComponent } from './promoter-operation-list.component';

describe('MarketingSalerecordPromoterOperationListComponent', () => {
  let component: BasisPromoterManagementPromoterOperationListComponent;
  let fixture: ComponentFixture<BasisPromoterManagementPromoterOperationListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BasisPromoterManagementPromoterOperationListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BasisPromoterManagementPromoterOperationListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
