import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { OtherArticleListComponent } from './list.component';

describe('OtherArticleListComponent', () => {
  let component: OtherArticleListComponent;
  let fixture: ComponentFixture<OtherArticleListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OtherArticleListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OtherArticleListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
