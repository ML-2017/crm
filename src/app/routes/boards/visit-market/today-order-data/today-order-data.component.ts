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
  selector: 'app-boards-component-today-order-data',
  templateUrl: './today-order-data.component.html',
  styleUrls: ['./today-order-data.component.less'],
})
export class TodayOrderDataComponent implements OnInit {
  //请求地址
  @Input() url: string;
  //请求参数
  @Input() data: object = {};
  /** 销售额占比 */
  @ViewChild('salesProportionChart', { static: true })
  salesProportionChart: ElementRef<any>;
  /** echart构造器 */
  echartInstance: ECharts;

  /** 定时器 */
  timer: any = null;

  _serviceLoading: boolean = false;

  constructor(private _boardsService: BoardsService) { }

  ngOnInit(): void {
    this.echartInstance = echart.init(
      this.salesProportionChart.nativeElement,
      null,
    );
    window.addEventListener('resize', () => {
      this.getAvgOrderAndVisitList()
    });
    this.timer = setInterval(() => {
      this.getAvgOrderAndVisitList()
      //每10分钟
    }, 600000);
  }

  ngAfterViewInit(): void {
    this.getAvgOrderAndVisitList()
  }

  /**
   * @description: 重载组件
   */
  reload() {
  }

  /**
   * @description: 重载组件
   */
  resize() { }

  //获取当日预警数据 
  getAvgOrderAndVisitList() {
    this._boardsService.getAvgOrderAndVisitList().subscribe(res => {
      if (res.code === 0) {
        let dataArr = []
        let dataNameArr = []
        let dataOrderArr = []
        let dataVisitArr = []
        res.data.forEach(ele => {
          dataNameArr.push(ele.name)
          dataOrderArr.push(ele.avg_order_total)
          dataVisitArr.push(ele.avg_visit_count)
        });
        dataArr.push(dataNameArr, dataOrderArr, dataVisitArr)
        this.echartInstance.clear();
        this.echartInstance.setOption(
          deptSalesTrendChartOptions({
            title: '部门销售额占比',
            data: dataArr
          }),
        );
        this.echartInstance.resize();
      }
    });
  }
}
