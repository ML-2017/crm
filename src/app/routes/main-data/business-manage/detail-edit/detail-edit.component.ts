import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { MainDataService } from '../../../../service/main-data.service';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { first } from 'lodash';
import { filterAttr } from '../../../../utils/utils';
import { BaseForm } from '../../../base-form';
import { goodsDataConfig } from '../../../../selects/index.select';


@Component({
  selector: 'app-business-manage-list-detail-edit',
  templateUrl: './detail-edit.component.html',
})
export class BusinessMlistDetailEditComponent extends BaseForm
  implements OnInit {
  record: any = {};
  i: any;

  /** 主单数据 */
  master_record: any;
  schema: SFSchema = {
    properties: {
      goods_ids: { type: 'string', title: '货品名称' },
    },
    required: ['goods_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $goods_ids: {
      widget: 'select-modal',
      placeholder: '请选择客户',
      config: goodsDataConfig({ params: { disabled: 1 }, attr: 'goods' }, 'checkbox')
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _mainDataService: MainDataService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
  }

  save(value: SalereqDtlForm) {
    value = Object.assign({ delivery_company_id: this.record.id }, value);
    this._mainDataService.lockGoods(value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
