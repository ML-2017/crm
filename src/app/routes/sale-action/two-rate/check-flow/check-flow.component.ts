import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { twoRateService } from '../../../../service/two-rate.service';
import { format, isBefore, isAfter } from 'date-fns';
@Component({
  selector: 'sale-action-two-rate-check-flow',
  templateUrl: './check-flow.component.html',
})
export class SaleActionTwoRateCheckFlowComponent extends TableBasis implements OnInit {
  url: string = '';
  exportUrl: string = '';
  record: any;
  type: string = '';
  filter_month: string = '';
  /** 当前标签下标 */
  tabIndex: number = 0;
  /** 标签 */
  tabs: any[] = [
    { name: '原始流向' },
    { name: '提报销量' },
  ];
  tbFlowData: any = {};
  tbFlowDataTable: any = [];
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  attach_files: any[] = [];
  start: any;
  end: any;
  searchSchema: SFSchema = { properties: {} };
  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '是否直连', index: 'is_direct_connect' },
    { title: '配送商业', index: 'company' },
    { title: '终端名称', index: 'terminal_name' },
    { title: '产品名称', index: 'goods_name' },
    { title: '包装规格', index: 'goods_spec' },
    { title: '批号', index: 'goods_batch' },
    { title: '销售日期', index: 'sale_date' },
    { title: '销售数量', index: 'sale_number', key: 'sale_number', statistical: { type: 'sum', currency: false } },
    { title: '销售单价', index: 'sale_price' },
    { title: '销售金额', index: 'sale_total_price', key: 'sale_total_price', statistical: { type: 'sum', currency: false } },
  ];

  formColumns: STColumn[] = [
    { title: '年度', index: 'year' },
    { title: '终端名称', render: 'terminal' },
    { title: '货品名称', index: 'goods.name' },
    { title: '规格', index: 'goods.type' },
    { title: '合计', render: 'total_number' },
    { title: '月均', render: 'month_avg_number' },
    { title: '流向凭证', render: 'attach_files' },
  ]

  monthColumns: STColumn[] = [
    { title: '1月', index: 'm1' },
    { title: '2月', index: 'm2' },
    { title: '3月', index: 'm3' },
    { title: '4月', index: 'm4' },
    { title: '5月', index: 'm5' },
    { title: '6月', index: 'm6' },
    { title: '7月', index: 'm7' },
    { title: '8月', index: 'm8' },
    { title: '9月', index: 'm9' },
    { title: '10月', index: 'm10' },
    { title: '11月', index: 'm11' },
    { title: '12月', index: 'm12' },
  ]


  constructor(private _injector: Injector,
    private nzmodal: NzModalRef,
    private _twoRateService: twoRateService,
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    if (this.type === 'year') {
      this.start = `${this.record.year}-01`;
      this.end = `${this.record.year}-12`;
      this.url = `/alias/two_rate/getFlowData/${this.record.id}`;
      this.params = { start: this.start, end: this.end }
    }
    else if (this.type === 'month') {
      this.start = `${this.record.year}-${this.filter_month}`;
      this.end = `${this.record.year}-${this.filter_month}`;
      this.url = `/alias/two_rate/getFlowData/${this.record.id}`;
      this.params = { start: this.start, end: this.end }
    }
    this.viewTwoRateTb();
  }

  /**
   * 查看协议附件
   * @param {any[]} files 附件列表
   */
  viewAttach(files: any[], i, file: any): void {
    this.initImagesIndex = i;
    this.imagesList = files
      .map(m => {
        return this.isImg(m.file_name)
          ? { title: m.file_name, src: m.show_path }
          : null;
      })
      .filter(v => !!v);
    if (files.length != this.imagesList.length) {
      const matchedFile = this.imagesList.findIndex(
        img => img.title === file.file_name,
      );
      this.initImagesIndex = matchedFile !== -1 ? matchedFile : 0; // 如果没有找到，默认赋值为0
    }
  }
  /**查看提报销量 */
  viewTwoRateTb(): void {
    this._twoRateService.viewTwoRateTb(this.record.id).subscribe((res) => {
      if (res.code === 0) {
        this.tbFlowDataTable = [res.data]
        this.tbFlowData = this.record;
        this.attach_files = res.data.attach_files;
      }
    });
  }

  /** 当退出浏览附件时 */
  viewerHide(): void {
    this.imagesList = [];
  }
  /**
 * 开始月份校验
 */
  startDisabledDate = (current: Date): boolean => {
    return (isAfter(current, format(new Date(this.end).setMonth(new Date(this.end).getMonth() + 1), 'YYYY-MM')))
  };

  /** 结束月份校验 */
  endDisabledDate = (current: Date): boolean => {
    return (isBefore(current, format(this.start, 'YYYY-MM')))
  };

  /**
   * 搜索
   */
  onChangeMonth(): void {
    this.params.start = format(this.start, 'YYYY-MM')
    this.params.end = format(this.end, 'YYYY-MM')
    this.st.reload();
  }
}
