import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-other-article-edit',
  templateUrl: './edit.component.html',
})
export class OtherArticleEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      type: { type: 'string', title: '类型', enum: this.cacheService.getNone('ddl')['TIPS.TYPE'] },
      title: { type: 'string', title: '标题' },
      sort: { type: 'number', title: '排序', default: 10 },
      status: { type: 'string', title: '是否启用', enum: [{label: '启用', value: 1}, {label: '禁用', value: 0}], default: 1 },
      content: { type: 'string', title: '内容' },
    },
    required: ['title', 'sort', 'content'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $type: {
      placeholder: '请选择类型',
    },
    $title: {
      placeholder: '请填写标题',
    },
    $sort: {
      placeholder: '请填写排序, 数值越高越靠前',
    },
    $status: {
      widget: 'select',
      placeholder: '请选择类别',
    },
    $content: {
      widget: 'tinymce',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public http: _HttpClient,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.i = null;
    if (this.record.id > 0) {
      this.http.get(`/tips/get/${this.record.id}`).subscribe((res) => {
        if(res.code === 0) {
          this.i = res.data;
        }
      });
    } else {
      setTimeout(() => {
        this.i = {id: 0};
      }, 400);
    }
  }

  save(value: any) {
    console.log(value);
    if(this.record.id > 0) {
      this.http.post(`/tips/edit/${this.record.id}`, value).subscribe((res) => {
        if(res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this.http.post('/tips/add', value).subscribe((res) => {
        if(res.code === 0) {
          this.modal.close(true);
        }
      });
    }
    
  }

  close() {
    this.modal.destroy();
  }
}
