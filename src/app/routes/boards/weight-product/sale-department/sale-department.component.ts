import { Component, Injector, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { _HttpClient } from '@delon/theme';
import { PageParam, UnitInterface } from 'app/interface/basis.interface';
import { BoardsService } from 'app/service/boards.service';
import { formatNumber, formatNumber2str } from 'app/utils/utils-function';
import { BarChartScoreComponent } from '../../component/charts/bar-chart-score/bar-chart-score.component';

@Component({
  selector: 'app-boards-weight-product-sale-department',
  templateUrl: './sale-department.component.html',
  styleUrls: ['./sale-department.component.less'],
})
export class BoardsWeightProductSaleDepartmentComponent implements OnInit {
  //销售总额长度
  minLen: number = 10;
  // 销售总额
  totalSales: number;
  // 销售总额数组
  totalSalesArr = [];
  //每页展示的数量
  pageNum: number = 7;
  //目标金额数据
  chartData: any[] = [];
  //定时器
  timer: any = null;
  // 销售总额单位
  unit: string = '';

  _serviceLoading: boolean = false;


  // 图表
  @ViewChild('chart', { static: true }) chart: BarChartScoreComponent;

  constructor(private _boardsService: BoardsService, private router: Router) {}

  ngOnInit() {
    this.init();
  }

  ngOnDestroy(): void {
    this.clear();
  }
  
  /**
   * @description: 初始化
   */
  init() {
    this.getTotol();
    this.getList(
      { pi: 1, ps: 100, _sort: 'sales_money.descend' },
      (data: any[]) => {
        this.chartData = data;
        this.resetChartOption();
        this.bindOnClickChart();
        //动态展示数据
        this.timer = setInterval(() => {
          if (this.chartData.length > this.pageNum) {
            this.chartData.push(this.chartData.shift());
            this.resetChartOption();
          }
        }, 3 * 1000);
      },
    );
  }

  /**
   * @description: 清空定时器
   */
  clear() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.chart && this.chart.chart) this.chart.chart.off('click');
  }

  // 绑定自定义单击事件
  bindOnClickChart(): void {
    this.chart.chart.off('click');
    this.chart.chart.on('click', 'yAxis', (params: any) => {
      const { componentType, targetType, value } = params;
      // 判断点击部门坐标轴
      if (componentType == 'yAxis' && targetType == 'axisLabel' && value) {
        const current = this.chartData.filter(item => item.name == value);
        if (current && current.length) {
          const { id, name } = current[0];
          this.router.navigate(['/boards/dept-product', id], {
            queryParams: { name },
          });
        }
      }
    });
    this.chart.chart.on('click', 'series', (params: any) => {
      const { componentType, seriesType, name: value } = params;
      // 判断点击部门坐标轴
      if (componentType == "series" && seriesType == "bar" && value) {
        const current = this.chartData.filter(item => item.name == value);
        if (current && current.length) {
          const { id, name } = current[0];
          this.router.navigate(['/boards/dept-product', id], {
            queryParams: { name },
          });
        }
      }
    });
  }

  /**
   * @description: 渲染图表
   */
  resetChartOption(): void {
    if (!this.chartData.length) return;

    const depart_data = this.chartData.slice(0, this.pageNum);

    const salesMoneyArr = depart_data.map(item => {
      return `${formatNumber2str(item.sales_money)}元`;
    });

    this.chart.setEchartOption({
      series: [
        {
          data: depart_data.map(item => item.sales_money),
          label: {
            normal: {
              show: false,
            },
          },
        },
      ],
      yAxis: [
        // triggerEvent 允许点击交互
        {
          name: 'name',
          triggerEvent: true,
          data: depart_data.map(item => item.name),
        },
        { name: 'sales_money', data: salesMoneyArr },
      ],
    });
  }

  /**
   * @description: 公司重点产品销售总额
   */
  getTotol() {
    this._boardsService.getSalesTotal().subscribe(res => {
      if (res.code === 0) {
        const unitList: UnitInterface[] = [
          { min: 10000 * 10000, scale: 8, unit: 'WW', unitI18n: '亿' },
        ];
        const { sale_money_products } = res.data;
        const { value, unitI18n } = formatNumber(sale_money_products, unitList);
        const str = (value * 100).toString();
        const len = str.length < this.minLen ? this.minLen : str.length;
        let arr = [];
        for (let i = 0; i < len; i++) {
          arr.unshift(str[str.length - 1 - i] || 0);
        }
        this.unit = unitI18n;
        this.totalSalesArr = arr;
      }
    });
  }

  /**
   * @description: 获取目标金额
   */
  getList(query: PageParam, callback: Function) {
    this._serviceLoading = true;

    this._boardsService.getSalesDepartment(query).subscribe(res => {
      this._serviceLoading = false;

      if (res.code === 0) {
        if (typeof callback === 'function') {
          callback(res.data);
        }
      }
    });
  }

  /**
   * @description: 重载组件
   */
  reload() {
    this.clear();
    this.init();
  }

  /**
   * @description: 刷新chart大小
   */
  resize() {
    this.chart.resize();
  }
}
