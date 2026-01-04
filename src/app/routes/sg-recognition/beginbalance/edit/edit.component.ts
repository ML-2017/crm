import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { map } from 'rxjs/operators';
import { first, merge } from 'lodash';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { payerListConfig } from '../../../../selects/index.select';
import { filterSysCompany } from '../../../../utils/utils';
import { RecognitionService } from '../../../../service/recognition.service';
@Component({
  selector: 'app-recognition-beginbalance-edit',
  templateUrl: './edit.component.html',
})
export class SgRecognitionBeginbalanceEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sys_company_id: { type: 'string', title: '所属公司', enum: filterSysCompany(this.cacheService.getNone('companies')) },
      skxtype: { type: 'string', title: '类型', enum: this.getSkxtype(this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE']) },
      dept_id: {
        type: 'string',
        title: '部门',
      },
      payer_id: { type: 'string', title: '打款人' },
      zk_money: { type: 'number', title: '金额', minimum: 0, default: null, },
      status: { type: 'string', title: '状态', enum: [{ label: '正常', value: 1 }, { label: '禁用', value: 0 }] },
      remark: { type: 'string', title: '备注' },
    },
    required: [
      'sys_company_id',
      'payer_id',
      'skxtype',
      'zk_money',
      'status'
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $sys_company_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '选择所属公司',
      change: (value) => {
        this.sf.setValue('/payer_id', null);
        this.ui.$payer_id.config.params = {
          sys_company_id: value,
        };
      }
    },
    $dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      asyncData: () => this._recognitionService.goodsDeptOptions(),
    },
    $payer_id: {
      placeholder: '请选择打款人',
      widget: 'select-modal',
      config: payerListConfig({
        params: {},
        attr: 'payer'
      }),
      visibleIf: {
        sys_company_id: (value: any) => {
          return value;
        },
      },
    },
    $skxtype: {
      placeholder: '请选择类型',
      widget: 'select',
      allowClear: true,
    },
    $zk_money: {
      placeholder: '请填写账款余额',
    },
    $status: {
      placeholder: '请选择状态',
      widget: 'select',
      allowClear: true,
    },
    $remark: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 3 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _sgRecognitionService: SgRecognitionService,
    private _injector: Injector,
    private _recognitionService: RecognitionService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0)
      this._sgRecognitionService.getBeginBalance(this.record.id).subscribe(res => {
        this.schema.properties.zk_money.readOnly = true;
        if (res.code === 0) {
          this.i = res.data;
        }
      });
  }
  /**优化类型 */
  getSkxtype(data) {
    let list = []
    data.forEach(ele => {
      if (ele.value === 1 || ele.value === 3) {
        list.push(ele)
      }
    });
    return list
  }
  save(value: any) {
    if (this.record.id > 0) {
      this._sgRecognitionService.editBeginBalance(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._sgRecognitionService.addBeginBalance(value).subscribe(res => {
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
