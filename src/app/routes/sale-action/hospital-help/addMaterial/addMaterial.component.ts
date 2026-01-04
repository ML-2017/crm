import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { HospitalService } from '../../../../service/hospital.service';
import { goodsStockConfig } from '../../../../selects/index.select';
import { NzModalService } from 'ng-zorro-antd/modal';
@Component({
  selector: 'app-sale-action-hospital-help-add-material',
  templateUrl: './addMaterial.component.html',
})
export class SaleActionHospitalHelpAddMaterialComponent extends BaseForm implements OnInit {
  record: any = {};
  use_type: string
  i: any;
  storehouseId: any = 0
  schema: SFSchema = {
    properties: {
      material_id: { type: 'string', title: '物料名称' },
      material_code: { type: 'string', title: '物料编码', readOnly: true },
      material_num: { type: 'number', title: '需要数量', minimum: 1 },
      usable_quantity: { type: 'number', title: '剩余可用量' },
    },
    required: ['material_id', 'material_num'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $material_id: {
      widget: 'select-modal',
      placeholder: '请选择物料',
      config: goodsStockConfig({
        params: { marbasclass: 6502, is_show_all: 1, hidePage: true, sys_company_id: 1, show_oa_used: 1 },
        attr: 'material',
      }, 'radio'),
      change: (value) => {
        if (value[0].material) {
          this.sf.setValue('/material_code', value[0].materialcode);
          this.sf.setValue('/usable_quantity', value[0].usable_quantity);
          this.storehouseId = value[0].storehouse.id
        }
      }
    },
    $material_code: {
      placeholder: '请填写物料编码',
    },
    $material_num: {
      precision: 0,
      placeholder: '请填写需要数量',
    },
    $usable_quantity: {
      widget: 'text',
      placeholder: '',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _hospitalService: HospitalService,
    private _modalService: NzModalService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._hospitalService.getHospitalVisitMaterial(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          res.data.material_id = res.data.material.id
          res.data.material_code = res.data.material.ncc.code
          this.storehouseId = res.data.storehouse.id
          this.i = res.data;
          this.getUsableQuantity(res.data.material_id, res.data.storehouse.id)
        }
      });
    }
  }

  getUsableQuantity(material_id, storehouse_id) {
    this._hospitalService.goodsStockList({ material_id: material_id, storehouse_id: storehouse_id, is_show_all: 1 }).subscribe((res) => {
      if (res.code === 0) {
        let data = res.data
        if (data.length > 0) {
          this.sf.setValue('/usable_quantity', data[0].usable_quantity);
        } else {
          this.sf.setValue('/usable_quantity', 0);
        }
      }
    });
  }

  /**
   * 提交 
   */
  save(value: any) {
    value.storehouse_id = this.storehouseId
    if (value.material_num > value.usable_quantity) {
      this._modalService.info({
        nzTitle: '保存失败！',
        nzContent: '需要数量不能大于剩余可用数量!!!'
      });
      return
    }
    if (this.record.id > 0) {
      this._hospitalService.editHospitalVisitMaterial(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });

    } else {
      this._hospitalService.addHospitalVisitMaterial(value).subscribe((res) => {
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
