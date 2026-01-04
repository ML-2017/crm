import { Component, OnInit, Injector, ElementRef } from '@angular/core';
import { CourierService } from '../../../../service/courier.service';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { PostMailingInfoViewComponent } from '../view/view.component';

@Component({
  selector: 'app-report-mailinginfo-list',
  templateUrl: './list.component.html',
})
export class ReportMailingInfoListComponent extends TableBasis implements OnInit {
  /** 请求接口 */
  url: string = `/post/mailing-info`;
  /** 当前激活tab面板的序号 */
  selectedIndex: number = 1;
  /** 图表数据 */
  chartData: any[];
  searchSchema: SFSchema = {};
  columns: STColumn[] = [
    {
      title: 'ID',
      index: 'id',
      sort: {default: 'descend'},
      type: 'link',
      click: (record) => {
        this.createComponent(PostMailingInfoViewComponent, record, this.viewContainer);
      }
    },
    { title: '部门', index: 'dept' },
    { title: '总金额', sort: true, index: 'total_price' },
    { title: '快递总件数', sort: true, index: 'post_total' },
    { title: '资料份数', sort: true, index: 'datum' },
    { title: '票据份数', sort: true, index: 'bill' },
    { title: '首营份数', sort: true, index: 'first_camp' },
    { title: '合同份数', sort: true, index: 'agreement' },
    { title: '出库单份数', sort: true, index: 'delivery_storage' },
    { title: '函证份数', sort: true, index: 'confirmation' },
    { title: '其他份数', sort: true, index: 'other' },
    { title: '创建时间', sort: true, type: 'date', index: 'created_at' },
    { title: '更新时间', sort: true, type: 'date', index: 'updated_at' },
  ];

  constructor(
    private _injector: Injector,
    private _courierService: CourierService) {
      super(_injector);
    }

  ngOnInit(): void {}

  /** 自定义图表 */
  render(el: ElementRef): void {
    const data: any[] = [], title: string[] = ['金额(元)', '总件数'];
    let chart: any;
    for (let i = 1; i <= 12; i++) {
      for (let k = 0; k < title.length; k++) {
        data.push({title: title[k], type: `${ i}月`, value: Math.floor(Math.random() * 2000) });
      }
    }
    chart = new G2.Chart({
      container: el.nativeElement,
      forceFit: true,
      padding: 'auto',
      height: window.innerHeight - 210,
    }).source(data);

    chart.scale('value', {
      alias: '金额',
      max: 2000,
      min: 0,
      tickCount: 12,
    });
    chart.legend({
      position: 'top-center'
    });
    chart.interval().position('type*value').color('title', [ '#008dde', '#52c41a' ]).opacity(1).adjust([{
        type: 'dodge',
        marginRatio: 1 / 32
    }]);
    chart.render();
  }
}
