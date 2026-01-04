import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BasisPromoterManagementPromoterMergeComponent } from './promoter-merge.component';

describe('MarketingSalerecordPromoterOperationListComponent', () => {
  let component: BasisPromoterManagementPromoterMergeComponent;
  let fixture: ComponentFixture<BasisPromoterManagementPromoterMergeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BasisPromoterManagementPromoterMergeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BasisPromoterManagementPromoterMergeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
