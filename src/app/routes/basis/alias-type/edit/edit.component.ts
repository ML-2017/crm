import { Component, OnInit } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { AliasService } from '../../../../service/alias.service';
import { filterAttr } from '../../../../utils/utils';
import { AliasTypeForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-basis-alias-type-edit',
  templateUrl: './edit.component.html',
})
export class BasisAliasTypeEditComponent implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '分类名称', maxLength: 50 },
      op_code: { type: 'string', title: '标识码', maxLength: 50 },
    },
    required: ['name', 'op_code'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 80,
      grid: { span: 24 },
    },
    $name: {
      placeholder: '请输入分类名称',
    },
    $op_code: {
      placeholder: '请填写不超过50位的唯一编码，仅填写小写字母，如 yaopinmingchen',
      validator: (value) => {
        if (value) {
          const r = /^[a-z]*$/g;
          return r.test(value) ? [] : [{ keyword: 'required', message: '请填写小写字母和下划线'}];
        }
      }
    },
  };

  constructor(
    private modal: NzModalRef,
    private _aliasService: AliasService,
  ) {}

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._aliasService.viewAliasType(this.record.id).subscribe(res => (this.i = res.data));
    }
  }

  /**
   * 提交
   * @param {AliasTypeForm} value
   */
  save(value: AliasTypeForm) {
    const param = filterAttr(['name', 'op_code'], value);
    if (this.record.id > 0) {
      this._aliasService.editAliasType(this.record.id, param).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._aliasService.addAliasType(param).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
