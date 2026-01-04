import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FleeingGoodsService } from '../../../../service/fleeing-goods.service';
import { format } from 'date-fns';

@Component({
  selector: 'app-fleeing-goods-dispose-result-edit',
  templateUrl: './result-edit.component.html',
})
export class FleeingGoodsDisposeResultEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  date: any = null;
  schema: SFSchema = {
    properties: {
      calc_unactive_performance: { type: 'string', title: '是否记窜货方管理层业绩', enum: this.cacheService.getNone('ddl')['FLEEING_GOODS_YES_OR_NO'] },
      finish_at: { type: 'string', title: '窜货完结日期', default: format(new Date(), 'YYYY-MM-DD') },
      unactive_finish_at: { type: 'string', title: '被窜货完结日期', default: format(new Date(), 'YYYY-MM-DD') },
      exceed_at: { type: 'number', title: '窜货超出时间（天）' },
      unactive_exceed_at: { type: 'number', title: '被窜货超出时间（天）' },
      is_handle: { type: 'boolean', title: '是否处理', enum: this.cacheService.getNone('ddl')['FLEEING_GOODS_YES_OR_NO'] },
      handle_result: { type: 'string', title: '处理结果' },
      handle_at: { type: 'string', title: '处理结束时间', default: format(new Date(), 'YYYY-MM-DD') },
      remark: { type: 'string', title: '备注' },
    },
    required: ['is_handle', 'handle_at'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 60 },
    },
    $calc_unactive_performance: {
      placeholder: '请选择',
    },
    $finish_at: {
      widget: 'date',
      placeholder: '请选择',
    },
    $unactive_finish_at: {
      widget: 'date',
      placeholder: '请选择',
    },
    $exceed_at: {
      placeholder: '请填写窜货超出时间',
    },
    $unactive_exceed_at: {
      placeholder: '请填写窜货超出时间',
    },
    $is_handle: {
      placeholder: '请选择',
    },
    $handle_result: {
      widget: 'textarea',
      placeholder: '请填写处理结果',
      autosize: { minRows: 6, maxRows: 10 }
    },
    $handle_at: {
      widget: 'date',
      placeholder: '请选择',
    },
    $remark: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 6, maxRows: 10 }
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _fleeingGoodsService: FleeingGoodsService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._fleeingGoodsService.viewFleeingGoodsDisposeDtl(this.record.id).subscribe((res) => {
        let item: any = {}
        item.calc_unactive_performance = res.data.calc_unactive_performance
        item.finish_at = res.data.finish_at == '' ? null : res.data.finish_at
        item.unactive_finish_at = res.data.unactive_finish_at == '' ? null : res.data.unactive_finish_at
        item.exceed_at = res.data.exceed_at
        item.unactive_exceed_at = res.data.unactive_exceed_at
        item.is_handle = res.data.is_handle
        item.handle_result = res.data.handle_result
        item.handle_at = res.data.handle_at == '' ? null : res.data.handle_at
        item.remark = res.data.remark
        this.i = item
      });
    }
  }

  /**
   * 提交
   */
  save(value: any) {
    this._fleeingGoodsService.editFleeingGoodsResult(this.record.id, value).subscribe(res => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
