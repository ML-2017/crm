import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from 'app/routes/table-basis';
import { NzModalRef } from 'ng-zorro-antd';

@Component({
  selector: 'app-achie-dev-dtl-list',
  templateUrl: './dtl-list.component.html',
})
export class AchieDevDtlListComponent extends TableBasis implements OnInit {
  /** 主单传过来的数据 */
  record: any = {};

  tableData: any[] = [];

  columns: STColumn[] = [
    // { title: '部门', index: 'dept_name' },
    {
      title: '指标年月', index: 'year', format: (item) => {
        let month = (item.month && item.month < 10) ? `0${item.month}` : item.month;
        let str: string = `${item.year}-${month}`;
        return str;
      },
    },
    { title: '省份', index: 'provinces' },
    // { title: '责任人', index: 'respon_user_name' },
    { title: '产品线', index: 'goods_dept_name' },
    { title: '等级医院开发', index: 'level_hospital_development' },
    { title: '基层医院开发', index: 'basic_hospital_development' },
    { title: '学术会议（不含依折）', index: 'academic_conference_no_discount' },
    { title: '学术会议（依折）', index: 'academic_conference' },
    { title: '目标客户储备', index: 'target_customer_reserve' },
    { title: '医院协访', index: 'hospital_interview' },
  ];

  constructor(
    private _injector: Injector,
    private nzModal: NzModalRef) {
    super(_injector);
  }

  ngOnInit(): void {
    const data = this.record.dtl || [];
    this.STConfig.scroll = { x: '1000px' };
    //前端分页
    this.STConfig.page.front = true;
    this.tableData = data;
    // this.tableData = data.map(item => {
    //   item['dept_name'] = this.record.dept_name;
    //   item['respon_user_name'] = this.record.respon_user_name;
    //   return item;
    // });
  }

  close() {
    this.nzModal.destroy();
  }
}

