import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import { ControlWidget } from '@delon/form';
import { EditorComponent } from '@tinymce/tinymce-angular';

@Component({
  selector: 'sf-tinymce',
  template: `
    <sf-item-wrap
      [id]="id"
      [schema]="schema"
      [ui]="ui"
      [showError]="showError"
      [error]="error"
      [showTitle]="schema.title"
    >
      <editor
        #tinymce
        [ngModel]="value"
        [init]="config"
        (ngModelChange)="change($event)"
      ></editor>
    </sf-item-wrap>
  `,
})
export class TinymceWidget extends ControlWidget
  implements OnInit, OnDestroy, AfterViewInit {
  static readonly KEY = 'tinymce';
  @ViewChild('tinymce', { static: false }) tinymce: EditorComponent;
  config: {};
  loading: string;

  ngOnInit(): void {
    this.loading = this.ui.loading || '加载中……';
    this.config = this.ui.config || {
      height: 360,
      plugins: [
        'advlist autolink lists link image charmap print preview anchor',
        'searchreplace visualblocks code fullscreen',
        'insertdatetime media table paste imagetools wordcount',
        'image code',
      ],
      automatic_uploads: true,
      file_picker_types: 'image',
      toolbar: `
      insertfile undo redo |
      styleselect |
      bold italic |
      alignleft aligncenter alignright alignjustify |
      bullist numlist outdent indent |
      link image',
      content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }`,
    };
  }

  ngAfterViewInit(): void {
    this.cd.detectChanges();
  }

  change(value: string) {
    if (this.ui.change) this.ui.change(value);
    this.setValue(value);
  }

  ngOnDestroy(): void { }
}
