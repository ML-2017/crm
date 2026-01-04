import { formatDate } from '@angular/common';
import { Component, OnInit, Injector, TemplateRef } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema, SFUISchema } from '@delon/form';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';
import { AchieService } from 'app/service/achie.service';
import { format } from 'date-fns';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { TableBasis } from '../../../table-basis';
import { AchieSettingEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-achie-edit-edit',
  templateUrl: './list.component.html',
})
export class AchieSettingListComponent extends TableBasis implements OnInit {
  url: string = '/goods/dgsa/list';

  exportUrl: string = '/goods/dgsa/export';

  tplModal: NzModalRef;

  searchSchema: SFSchema = {
    properties: {
      year: {
        type: 'string',
        title: '年度',
        ui: {
          widget: 'date',
          mode: 'year',
          format: 'YYYY',
        }
      },
      goods_name: {
        title: '货品名称',
        type: 'string',
      },
      dept_id: {
        title: '产品销售部门',
        type: 'string',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'tree-select',
          placeholder: '选择部门',
          dropdownStyle: { height: '52vh' },
          defaultExpandAll: true,
          allowClear: true,
        }
      },
    }
  }

  columns: STColumn[] = [
    { title: '编号', index: 'id', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px' },
    { title: '所属年份', index: 'year' },
    { title: '货品名称', index: 'goods.name' },
    { title: '规格', index: 'goods.type' },
    { title: '底限价', index: 'floor_price' },
    { title: '分值标准', index: 'score' },
    { title: '校准标准（元/盒）', index: 'calibration_standard' },
    { title: '分值校准（分/件）', index: 'score_standard' },
    { title: '部门业绩考核单价', index: 'assessment_unit_price' },
    { title: '是否使用考核单价(部门)', index: 'is_assessment', render: 'is_assessment' },
    { title: '中心考核单价', index: 'centre_assessment_unit_price' },
    { title: '是否使用考核单价(中心)', index: 'is_centre_assessment', render: 'is_centre_assessment' },
    { title: '折扣分值打折比例', index: 'score_discount', render: 'score_discount' },
    { title: '产品销售部门', index: 'dept.name' },
    { title: '商业公司', index: 'companys', render: 'companys' },
    {
      title: '生效计算周期',
      format: (item) => {
        return `${format(item.start_use_at, 'YYYY-MM-DD')} - ${format(item.end_use_at, 'YYYY-MM-DD')}`;
      },
    },
    {
      title: '状态',
      index: 'status',
      type: 'tag',
      tag: {
        0: { text: '失效', color: 'red' },
        1: { text: '生效', color: 'green' },
      }
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal
              .createStatic(AchieSettingEditComponent, { record }, { size: 'md' })
              .subscribe(() => {
                this.st.reload();
              });
          }
        },
        {
          text: '删除',
          click: (record) => {
            this._achieService.deleteAchieSetting([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          }
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _achieService: AchieService,
    private modalService: NzModalService) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 新增
   */
  add(tplContent: TemplateRef<{}>, tplFooter: TemplateRef<{}>): void {
    this.tplModal = this.modalService.create({
      nzWidth: '300px',
      nzTitle: null,
      nzContent: tplContent,
      nzFooter: tplFooter,
      nzMaskClosable: false,
      nzClosable: false,
    });
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '业绩指标配置',
        tempUrl: '/goods/dgsa/downloadTpl',
        fileName: '业绩指标配置模板',
        url: '/goods/dgsa/import'
      }, { size: 'sm' }).subscribe(() => {
        this.closeTplModal();
        this.reload()
      });
  }
  /** 新增 */
  addSetting(): void {
    this.modal
      .createStatic(AchieSettingEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => {
        this.st.reload();
      });
  }
  /** 失效 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._achieService.dgsaInvalid(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 关闭弹窗 */
  closeTplModal(): void {
    this.tplModal && this.tplModal.close();
  }
  getTrunc(value) {
    return Math.trunc(value);
  }
}
