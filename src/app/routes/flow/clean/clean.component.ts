import { Component, OnInit, OnDestroy, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { Subscription, interval } from 'rxjs';
import { NzModalService } from 'ng-zorro-antd';
import { switchMap, map } from 'rxjs/operators';
import { TableBasis } from '../../table-basis';
import { FlowService } from '../../../service/flow.service';
import { AsyncExportComponent } from '../../../shared/components/async-export/async-export.component';
import { FlowDataCorrectionComponent } from '../data-correction/data-correction.component';
@Component({
  selector: 'app-flow-clean',
  templateUrl: './clean.component.html',
  styleUrls: ['./clean.component.less'],
})
export class FlowCleanComponent extends TableBasis implements OnInit, OnDestroy {
  url: string = '/alias/flow_record/getImportList';
  exportUrl: string = '/alias/flow_record/export';
  params: any = {
    type: 2,
  };
  cleanLoading: boolean;
  cleanStatusData: any = {};
  _subscription: Subscription = null;
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      delivery_company_name: {
        type: 'string',
        title: '商业公司',
        ui: { placeholder: '请输入商业公司' }
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: { placeholder: '请输入终端名称' }
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' }
      },
      manager: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' }
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' }
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: { height: '50vh', 'overflow-y': 'auto' },
        },
      },
      fhd_no: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请输入发货单号' }
      },
      sale_request_no: {
        type: 'string',
        title: '销售申请单',
        ui: { placeholder: '请输入销售申请单' }
      },
      import_status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          placeholder: '请选择状态',
          widget: 'select',
          allowClear: true,
        }
      },
      fhd_no_empty: {
        type: 'string',
        title: '发货单号为空',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          placeholder: '请选择发货单号是否为空',
          widget: 'select',
          allowClear: true,
        }
      }
    }
  };

  columns: STColumn[] = [
    { title: '编号', index: 'id' },
    { title: '区域经理', index: 'manager_name' },
    { title: '部门名称', index: 'dept_name' },
    { title: '业务员', index: 'customer_name' },
    { title: '商业公司', index: 'company' },
    { title: '终端名称', index: 'terminal_name', render: 'terminal_name' },
    { title: '货品名称', index: 'goods_name', render: 'goods_name' },
    { title: '货品规格', index: 'goods_spec', render: 'goods_spec' },
    { title: '货品批号', index: 'goods_batch' },
    { title: '货品单位', index: 'goods_unit', render: 'goods_unit' },
    { title: '生产厂家', index: 'manufacturer' },
    { title: '生产日期', index: 'product_date' },
    { title: '销售日期', index: 'sale_date' },
    { title: '销售单价', index: 'sale_price' },
    { title: '销售数量', index: 'sale_number' },
    { title: '销售金额', index: 'sale_total_price' },
    { title: '导入日期', index: 'created_at' },
    { title: '发货单号', index: 'fhd_no' },
    { title: '销售申请单', index: 'sale_request_no', render: 'sale_request_no' },
    { title: '状态', index: 'status' },
    { title: '备注', index: 'mark' },
    {
      title: '操作',
      fixed: 'right',
      buttons: [
        {
          text: '数据更正',
          click: (record) => {
            this.modal.create(FlowDataCorrectionComponent, { i: { id: 0 }, record }, { size: 'md' }).subscribe(() => {
              this.reload();
              this.startClean();
            });
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _flowService: FlowService,
    private _modalService: NzModalService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this._flowService.updateCleanDataStatus().subscribe((res) => {
      const data = res.data;
      this.cleanStatusData = {
        status: data.status,
        spec: data.step1_statistics,
        unit: data.step2_statistics,
        terminal: data.step3_statistics,
        fhd: data.step4_statistics,
      };
    });
  }

  ngOnDestroy(): void {
    if (this._subscription) {
      this._subscription.unsubscribe();
    }
  }

  // 开始清洗流向
  startClean(): void {
    this.cleanStatusData = {};
    this.cleanLoading = true;
    this._flowService.flowsCleanData().subscribe();
    // 获取清洗状态
    this._subscription = interval(1000).pipe(
      switchMap(() => this._flowService.updateCleanDataStatus()),
      map((res) => {
        const data = res.data;
        this.cleanStatusData = {
          status: data.status,
          step: data.step,
          spec: data.step1_statistics,
          unit: data.step2_statistics,
          terminal: data.step3_statistics,
          fhd: data.step4_statistics,
        };
        if ((data.status == '' && data.step == '') ||
          (data.status == 2 && data.step == 4)) {
          this.cleanLoading = false;
          this._subscription.unsubscribe();
          this.reload();
        }
        return res;
      })
    ).subscribe();
  }

  /**
   * 清洗数据查询
   * @param {number} step 当前步骤
   * @param {number} status 当前步骤状态 1 为成功 2 为失败
   */
  queryCleanData(step, status): void {
    this.params = {
      type: 2,
      step: step,
      step_status: status
    };
    this.reload();
  }

  /**
   * 转换浮点数
   * @param {number} value
   * @returns {number}
   */
  switchParseInt(value: number): number {
    const fruit = value !== null ? value * 100 : 0;
    return parseInt(fruit + '');
  }

  /**
   * 跳转流向数据清洗
   * @param {string} path
   */
  goStep = (path: string): void => {
    this._flowService.getRepeatFlow().subscribe((res) => {
      if (res.code === 0) {
        const repeatInfo = res.data.repeat_info;
        const confirmMessage = `<b>ID为${repeatInfo}的流向在系统中已存在，疑似重复流向，请确认是否导入？</b>`;

        if (repeatInfo) {
          this._modalService.confirm({
            nzTitle: '<i>系统提示</i>',
            nzContent: confirmMessage,
            nzOnOk: () => this.router.navigateByUrl(`/flows/${path}`),
          });
        } else {
          this.router.navigateByUrl(`/flows/${path}`);
        }
      }
    });
  }
}
