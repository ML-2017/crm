import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { MarketingSalereqDetailCodeComponent } from '../../../marketing/salereq/detail-code/detail-code.component';
import { CheckBoxCodeComponent } from '../check-box-code/check-box-code.component';
import { InquireService } from '../../../../service/inquire.service';

@Component({
  selector: 'app-regulatory-code-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class RegulatoryCodeListComponent extends TableBasis implements OnInit {
  url: string = '/drug_supervision_code/trac/list';
  uploadLoading: boolean = false;
  searchSchema: SFSchema = {
    properties: {
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: {
          placeholder: '请输入销售申请单号',
        },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: {
          placeholder: '请输入货品名称',
        },
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: {
          placeholder: '请输入货品规格',
        },
      },
      batch_no: {
        type: 'string',
        title: '货品批号',
        ui: {
          placeholder: '请输入货品批号',
        },
      },
      drug_code: {
        type: 'string',
        title: '出库码',
        ui: {
          placeholder: '请输入出库码',
        },
      },
      push_state: {
        type: 'string',
        title: '上传状态',
        enum: [
          { label: '成功', value: 1 },
          { label: '失败', value: 0 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择上传状态',
          allowClear: true,
        },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', index: 'id', width: '60px', fixed: 'left' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '上传时间', index: 'created_at' },
    {
      title: '上传状态', index: 'push_state_text', render: 'push_state_text',
      filter: {
        key: 'push_state',
        menus: [
          { text: '成功', value: 1 },
          { text: '失败', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '销售申请单号', index: 'sale_request_id' },
    { title: '开单人', render: 'creator' },
    { title: '细单ID', render: 'detail_id' },
    { title: '批号ID（发货单号）', render: 'batch_id' },
    { title: '货品名称', render: 'goods' },
    { title: '规格', render: 'type' },
    { title: '批号', render: 'batch_number' },
    { title: '出库数量', render: 'out_number' },
    { title: '出库码', render: 'out_code' },

    { title: '操作', align: 'center', fixed: 'right', render: 'action' }
  ];

  constructor(
    private _injector: Injector,
    public _inquireService: InquireService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
  }
  /**
   * 响应数据预处理钩子
   * @param {STData} 表格数据
   * @returns {STData}
   */
  resprocessCallback(data: STData[]): STData[] {
    return data.map(m => {
      m.sale_request_batchs.forEach(item => {
        item.list_length = m.sale_request_batchs.length;
      });
      return m;
    });
  }

  //查看更多溯源码
  checkCodeMore(item) {
    this.modal
      .create(
        MarketingSalereqDetailCodeComponent,
        {
          record: item,
          pageType: 'regulatory-code'
        },
        { size: 650 },
      )
      .subscribe(() => this.reload());
  }

  /**
   * 查看盒码
   * @param {any} item 盒码数据
   */
  viewBoxCode(item: any): void {
    this.modal
      .create(
        CheckBoxCodeComponent,
        {
          record: item,
        },
        { size: 650 },
      )
      .subscribe(() => this.reload());
  }

  /**
   * 监管码批量重新上传
   */
  upload(): void {
    this.uploadLoading = true;
    const ids: number[] = this.selectedRows.map(m => m.sale_request_id);
    this._inquireService.drugSupervisionCodeUpload(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
        this.uploadLoading = false;
      } else {
        this.uploadLoading = false;
      }
    });
  }
}

