import { Component, OnInit, AfterViewInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { join } from 'lodash';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { AgreementEdit } from '../../../../interface/from.interface';

@Component({
  selector: 'app-marketing-salerecord-agreement-edit',
  templateUrl: './agreement-edit.component.html',
})
export class MarketingSalerecordAgreementEditComponent extends BaseForm implements OnInit, AfterViewInit {
  record: any = {};
  i: any;
  dtls: any[] = [];

  schema: SFSchema = {
    properties: {
      ids: { type: 'string', title: '项目列表', readOnly: true },
      code: { type: 'string', title: '协议编码' },
      code_begin_date: { type: 'string', title: '开始日期' },
      code_end_date: { type: 'string', title: '结束日期' },
    },
    required: ['ids', 'code', 'code_begin_date', 'code_end_date'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $ids: {
      widget: 'textarea',
      placeholder: '要修改协议的细单ID，用英文逗号隔开',
      autosize: { minRows: 4, maxRows: 6 },
    },
    $code: {
      placeholder: '请填写协议编码',
    },
    $code_begin_date: {
      widget: 'date',
      format: 'YYYY-MM-DD',
      placeholder: '请填写协议生效日期',
    },
    $code_end_date: {
      widget: 'date',
      format: 'YYYY-MM-DD',
      placeholder: '请填写协议生效结束日期',
    },
  };

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    private _saleRecordService: SaleRecordService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._saleRecordService.viewDtl(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          this.i.ids = res.data.id;
        }
      });
    }
  }

  ngAfterViewInit(): void {
    // 根据dtls来判定是否批量修改还是单条修改
    if (this.dtls.length > 0) {
      this.sf.setValue('/ids', join(this.dtls.map(m => m.id), ','));
    }
  }

  save(value: AgreementEdit) {
    delete(value['id']);
    value.ids = String(value.ids).split(',');
    this._saleRecordService.editAgreement(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
