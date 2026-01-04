import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzFormatEmitEvent, NzTreeNode, NzTreeNodeOptions } from 'ng-zorro-antd';
import { AchieService } from 'app/service/achie.service';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';
import { AchieEditEditComponent } from '../../list/edit/edit.component';

@Component({
  selector: 'app-achie-dev-reach',
  templateUrl: './reach.component.html',
  styleUrls: ['../../list/list.component.less'],
})
export class AchieDevReachComponent extends TableBasis implements OnInit {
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
    { title: '年度', index: 'year' },
    {
      title: '指标类型',
      index: 'type',
      render: 'type'
    },
    { title: '1月', index: 'month_1' },
    { title: '2月', index: 'month_2' },
    { title: '3月', index: 'month_3' },
    { title: '4月', index: 'month_4' },
    { title: '5月', index: 'month_5' },
    { title: '6月', index: 'month_6' },
    { title: '7月', index: 'month_7' },
    { title: '8月', index: 'month_8' },
    { title: '9月', index: 'month_9' },
    { title: '10月', index: 'month_10' },
    { title: '11月', index: 'month_11' },
    { title: '12月', index: 'month_12' },
    {
      title: '操作',
      buttons: [
        {
          iif: (item) => {
            return item.status == 0;
          },
          text: () => `<span class='red'>确认</span>`,
          click: (item: any) => {
            this._achieService.confirm(item.id).subscribe((res) => {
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
          text: '下达', click: (item: any) => {
            this.importFile();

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
      this.url = `/cabin/index_release/list?dept_id=${this.dept_id}`;
    }
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal.create(AchieEditEditComponent, {
      record: {
        dept_id: this.dept_id,
        //预留字段公司id 暂时默认为1
        sys_company_id: 1,
      }
    }, { size: 'md' }).subscribe(() => this.reload());
  }


  /** 点击选择部门 */
  changeDept(node: NzTreeNode): void {
    if (node && node.key && node.key != this.dept_id) {
      const id = node.key;
      this.isTop = node.level == 0;
      this.dept_id = id;
      this.url = `/cabin/index_release/list?dept_id=${id}`;
    }
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '下达业绩指标',
        tempUrl: '/cabin/index_release/downloadTpl',
        fileName: '下达业绩指标配置模板',
        url: '/cabin/index_release/import'
      }, { size: 'sm' }).subscribe(() => {
        this.reload();
      });
  }
}
