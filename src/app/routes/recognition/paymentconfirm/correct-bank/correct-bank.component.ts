import { Component, OnInit, ViewChild } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFComponent } from '@delon/form';
import { RecognitionService } from '../../../../service/recognition.service';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-recognition-paymentconfirm-correct-bank',
  templateUrl: './correct-bank.component.html',
})
export class RecognitionPaymentconfirmCorrectBankComponent implements OnInit {
  record: any = {};
  i: any;
  ids = []
  isType: string
  /** 银行选择 */
  bankConfig: selectModal = {
    url: '/bank/list',
    filterId: 'id',
    filterName: 'bank_name',
    modalSize: 'md',
    columns: [
      {
        type: 'radio',
        title: '科目编码',
        index: 'bank_code'
      },
      {
        title: '科目名称',
        index: 'bank_name',
      }
    ],
    showTable: [
      {
        title: 'ID',
        index: 'bank_code',
      },
      {
        title: '科目名称',
        index: 'bank_name',
      }
    ],
  };
  @ViewChild('sf', { static: false }) sf: SFComponent;
  schema: SFSchema = {
    properties: {
      bank_id: { type: 'string', title: '结算科目' },
    },
    required: ['bank_id'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $bank_id: {
      placeholder: '请选择结算科目',
      widget: 'select-modal',
      config: this.bankConfig
    },
  };

  constructor(
    private modal: NzModalRef,
    private _recognitionService: RecognitionService,
  ) { }

  ngOnInit(): void {
  }

  /**
   * 提交
   */
  save(value: any) {
    let params = {
      ids: this.ids,
      bank_id: value.bank_id
    }
    if (this.isType == 'dh') {
      this._recognitionService.dhEditBank(params).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._recognitionService.cdEditBank(params).subscribe(res => {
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
