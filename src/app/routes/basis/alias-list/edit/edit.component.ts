import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { AliasService } from '../../../../service/alias.service';
import { filterAttr } from '../../../../utils/utils';
import { BaseForm } from '../../../base-form';
import { AliasDataForm } from '../../../../interface/from.interface';
import { transformAliasTypeSelect } from '../../../../utils/utils-function';

@Component({
  selector: 'app-basis-alias-list-edit',
  templateUrl: './edit.component.html',
})
export class BasisAliasListEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      type_id: { type: 'string', title: '分类选择', enum: transformAliasTypeSelect(this.cacheService.getNone('alias_type_all')) },
      name: { type: 'string', title: '标准名称', maxLength: 50 },
      aname: { type: 'string', title: '别名', maxLength: 50 },
    },
    required: ['type_id', 'name', 'aname'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $type_id: {
      placeholder: '请选择所属分类',
      widget: 'select',
      allowClear: true,
    },
    $name: {
      placeholder: '请输入标准名称',
    },
    $aname: {
      placeholder: '请输入别名',
    },
  };

  constructor(
    private modal: NzModalRef,
    private msgSrv: NzMessageService,
    private _injector: Injector,
    private _aliasService: AliasService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._aliasService.view(this.record.id).subscribe(res => (this.i = res.data));
    }
  }

  /**
   * 提交
   * @param {AliasDataForm} value
   */
  save(value: AliasDataForm) {
    const param = filterAttr(['name', 'aname', 'type_id'], value);
    if (this.record.id > 0) {
      this._aliasService.edit(this.record.id, param).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._aliasService.add(param).subscribe(res => {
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
