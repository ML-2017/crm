import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { SalereqService } from '../../../../service/salereq.service';
import { BaseForm } from '../../../base-form';
import { editWarehouseAddressForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-marketing-salereq-edit-warehouse-address',
  templateUrl: './edit.component.html',
})
export class MarketingSalereqEditWarehouseAddressComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      warehouse_address: { type: 'string', title: '商业入库地址' },
    },
    required: ['warehouse_address'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $warehouse_address: {
      placeholder: '请输入商业入库地址',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    public _salereqService: SalereqService,
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
}

  save(value: editWarehouseAddressForm) {
    this._salereqService.editWarehouseAddress(value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }


  close() {
    this.modal.destroy();
  }
}
