import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { OtherArticleViewComponent } from './view.component';

describe('OtherArticleViewComponent', () => {
  let component: OtherArticleViewComponent;
  let fixture: ComponentFixture<OtherArticleViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OtherArticleViewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OtherArticleViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
