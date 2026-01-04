import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { GoodsService } from '../../../../service/goods.service';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-basis-category-edit',
  templateUrl: './edit.component.html',
  styles: [`
    ::ng-deep .evection-form .ant-form-extra {
      color: red;
    }
  `],
})
export class BasisCategoryEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
      },
      name: { type: 'string', title: '名称' },
      type: { type: 'string', title: '剂型', enum: this.cacheService.getNone('ddl')['GOODS_CLASS_TYPE'] },
      memo: { type: 'string', title: '备注' },
    },
    required: [
      'sys_company_id',
      "name",
      'type'
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $sys_company_id: {
      placeholder: '请选择所属公司',
      widget: 'select',
      allowClear: true,
    },
    $name: {
      placeholder: '请填写名称',
    },
    $type: {
      widget: 'select',
      placeholder: '请选择剂型',
    },
    $memo: {
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
      placeholder: '请填写备注',
    },
  };

  constructor(
    private modal: NzModalRef,
    public _goodsService: GoodsService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._goodsService.getGoodsClassInfo(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: any) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._goodsService.editGoodClassInfo(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._goodsService.addGoodsClassInfo(value).subscribe(res => {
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
