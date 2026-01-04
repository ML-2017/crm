import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { OtherArticleEditComponent } from './edit.component';

describe('OtherArticleEditComponent', () => {
  let component: OtherArticleEditComponent;
  let fixture: ComponentFixture<OtherArticleEditComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OtherArticleEditComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OtherArticleEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
