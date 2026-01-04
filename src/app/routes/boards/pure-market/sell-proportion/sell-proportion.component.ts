import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from '../../../../service/boards.service';
import * as echart from 'echarts';
import { ECharts } from 'echarts/lib/echarts';
import { deptSalesTrendChartOptions } from './chart-option';

interface Tabs {
  key: number;
  title: string;
  active?: boolean;
}

@Component({
  selector: 'app-boards-component-sell-proportion',
  templateUrl: './sell-proportion.component.html',
  styleUrls: ['./sell-proportion.component.less'],
})
export class SellProportionComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 销售额占比 */
  @ViewChild('salesProportionChart', { static: true })
  salesProportionChart: ElementRef<any>;
  /** echart构造器 */
  echartInstance: ECharts;
  /** 标签 */
  tabs: Tabs[] = [
    { key: 1, title: '部门销售额占比', active: true },
    { key: 2, title: '终端销售额占比' },
  ];

  rankList: any[] = [];

  _serviceLoading: boolean = false;

  constructor(private _boardsService: BoardsService) {}

  ngOnInit(): void {
    this.echartInstance = echart.init(
      this.salesProportionChart.nativeElement,
      null,
    );
    window.addEventListener('resize', () => {
      this.reload();
    });
  }

  ngAfterViewInit(): void {
    this.reload();
  }

  /**
   * tab切换
   * @param {Tabs} item
   */
  tabChange(item: Tabs): void {
    this.tabs.forEach(obj => {
      obj.active = false;
    });
    item.active = true;
    if (item.key == 1) {
      this.echartInstance.setOption(
        deptSalesTrendChartOptions({
          title: '部门销售额占比',
          data: [
            { value: 10, name: '医院事业部', percent: 10 },
            { value: 10, name: '医院事业部', percent: 40 },
            { value: 14, name: 'KA事业部', percent: 60 },
            { value: 10, name: 'OTC自营', percent: 40 },
            { value: 14, name: '互联网事业部', percent: 40 },
            { value: 10, name: '医学市场部', percent: 40 },
            { value: 14, name: '河北事业部', percent: 40 },
          ],
        }),
      );
    } else {
      this.echartInstance.setOption(
        deptSalesTrendChartOptions({
          title: '终端销售额占比',
          data: [
            { value: 1048, name: '零售终端', percent: 40 },
            { value: 735, name: '基础医疗机构', percent: 40 },
            { value: 580, name: '医院', percent: 40 },
            { value: 484, name: '诊所', percent: 40 },
            { value: 300, name: '其他', percent: 40 },
          ],
        }),
      );
    }
  }

  /**
   * @description: 重载组件
   */
  reload() {
    this.echartInstance.clear();
    this.echartInstance.setOption(
      deptSalesTrendChartOptions({
        title: '部门销售额占比',
        data: [
          { value: 10, name: '医院事业部', percent: 10 },
          { value: 10, name: '医院事业部', percent: 40 },
          { value: 14, name: 'KA事业部', percent: 60 },
          { value: 10, name: 'OTC自营', percent: 40 },
          { value: 14, name: '互联网事业部', percent: 40 },
          { value: 10, name: '医学市场部', percent: 40 },
          { value: 14, name: '河北事业部', percent: 40 },
        ],
      }),
    );
    this.echartInstance.resize();
  }

  /**
   * @description: 重载组件
   */
  resize() {}
}
