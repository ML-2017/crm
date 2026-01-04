import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzFormatEmitEvent, NzTreeNode, NzTreeNodeOptions } from 'ng-zorro-antd';
import { AchieService } from 'app/service/achie.service';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';
import { AchieDevDtlListComponent } from '../dtl-list/dtl-list.component';


@Component({
  selector: 'app-achie-dev-list-list',
  templateUrl: './list.component.html',
  styleUrls: ['../../list/list.component.less'],
})

export class AchieDevListListComponent extends TableBasis implements OnInit {
  url: string = null;

  /**判断为顶级 */
  isTop: boolean = true;

  /** 查询参数 */
  dept_id: string = null;

  /** 部门 */
  depts: NzTreeNodeOptions[] = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      dept_id: {
        title: '产品销售部门',
        type: 'string',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'tree-select',
          placeholder: '选择部门',
          dropdownStyle: { height: '52vh' },
          defaultExpandAll: true,
        }
      },
    }
  }

  columns: STColumn[] = [
    { title: '部门', index: 'dept_name' },
    { title: '指标年月', index: 'year' },
    { title: '省份', index: 'provinces' },
    { title: '责任人', index: 'respon_user_name' },
    { title: '产品线', index: 'goods_dept_name' },
    { title: '等级医院开发', index: 'level_hospital_development' },
    { title: '基层医院开发', index: 'basic_hospital_development' },
    { title: '学术会议（不含依折）', index: 'academic_conference_no_discount' },
    { title: '学术会议（依折）', index: 'academic_conference' },
    { title: '目标客户储备', index: 'target_customer_reserve' },
    { title: '医院协访', index: 'hospital_interview' },
    {
      title: '详情',
      buttons: [
        {
          text: '显示月份',
          click: (item: any) => {
            this.modal.create(AchieDevDtlListComponent, { record: item }, { size: 'lg' }).subscribe();
          }
        },
      ]
    },
    {
      title: '操作',
      buttons: [
        {
          iif: (item) => {
            return item.status == 0;
          },
          acl: {
            ability: ['development_target.confirm']
          },
          text: () => `<span class='red'>确认</span>`,
          click: (item: any) => {
            this._achieService.developmentConfirm(item.id).subscribe((res) => {
              if (res.code === 0) {
                this.reload();
              }
            });
          }
        },
        {
          iif: (item) => {
            return item.status == 1;
          },
          acl: {
            ability: ['development_target.import']
          },
          text: '下达',
          click: (item: any) => {
            this.importFile(item.dept_id);
            // 待开发内容
            // this.modal.create(AchieListReleaseComponent, {}, { size: 'sm' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _achieService: AchieService,
  ) {
    super(_injector);
    if (this.depts.length) {
      this.dept_id = this.depts[0].key;
      this.url = `/cabin/development_target/list?dept_id=${this.dept_id}`;
    }
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.importFile(this.dept_id);
  }

  /** 点击选择部门 */
  changeDept(node: NzTreeNode): void {
    if (node && node.key && node.key != this.dept_id) {
      this.dept_id = node.key;
      this.isTop = node.level == 0;
      this.url = `/cabin/development_target/list?dept_id=${node.key}`;
    }
  }

  /** 导入 */
  importFile(deptId: string): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '下达开发指标',
        tempUrl: '/cabin/development_target/downloadTpl',
        fileName: '下达开发指标配置模板',
        url: `/cabin/development_target/import`,
        uploadParams: { 'dept_id': deptId }
      }, { size: 'sm' }).subscribe(() => {
        this.reload();
      });
  }
}