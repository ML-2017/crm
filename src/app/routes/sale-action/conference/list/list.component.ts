import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { BasisConferenceEditComponent } from '../edit/edit.component';
import { BasisConferenceHandleMeetingComponent } from '../handleMeeting/handleMeeting.component';
import { NzModalService } from 'ng-zorro-antd';
import { ConferenceService } from '../../../../service/conference.service';
@Component({
  selector: 'app-obtain-obtain-interest',
  templateUrl: './list.component.html',
})
export class BasisConferenceComponent extends TableBasis implements OnInit {
  url: string = '/sales_behavior/conferences_pc/list';
  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '会议名称',
        ui: {
          placeholder: '请输入会议名称',
        },
      },
      creator_name: {
        type: 'string',
        title: '申请人',
        ui: {
          placeholder: '请输入申请人',
        },
      },
      lecturer_name: {
        type: 'string',
        title: '授课人',
        ui: {
          placeholder: '请输入授课人',
        },
      },
      hospital_name: {
        type: 'string',
        title: '医院名称',
        ui: {
          placeholder: '请输入医院名称',
        },
      },
      province_name: {
        type: 'string',
        title: '省份',
        ui: {
          placeholder: '请输入省份',
        },
      },
      type: {
        type: 'string',
        title: '类型',
        enum: [
          { label: '学术会议', value: 0 },
          { label: '推广会议', value: 1 },
        ],
        ui: {
          placeholder: '请选择类型',
          widget: 'select',
          allowClear: true,
        },
      },
      participant_address: {
        type: 'string',
        title: '参会单位',
        ui: {
          placeholder: '请输入参会单位',
        },
      },
      meeting_time_start: {
        type: 'string',
        title: '会议时间',
        ui: { widget: 'date', end: 'meeting_time_end', format: 'YYYY-MM-DD' },
      },
      meeting_time_end: {
        type: 'string',
        title: '会议时间',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      status: {
        type: 'string',
        title: '会议状态',
        enum: [
          { label: '未提交OA', value: 0 },
          { label: '已提交待审批', value: 1 },
          { label: 'OA审批中', value: 2 },
          { label: '待开会', value: 3 },
          { label: '开会中', value: 4 },
          { label: '已结束', value: 5 },
        ],
        ui: {
          placeholder: '请选择审批状态',
          widget: 'select',
          allowClear: true,
        },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      type: 'link',
      index: 'id',
      width: '120px',
      fixed: 'left',
      render: 'id',
    },
    {
      title: '会议名称',
      index: 'name',
    },
    { title: '申请人', index: 'creator.name' },
    { title: '业务员', index: 'operator.name' },
    { title: '部门', index: 'creator.dept.name' },
    { title: '申请日期', index: 'apply_date' },
    { title: '会议主讲', index: 'lecturer.name' },
    { title: '会议费用', index: 'budget' },
    { title: '专家费用', index: 'expert_fees' },
    {
      title: '会议大类',
      index: 'type_text',
      filter: {
        key: 'type',
        menus: [
          { text: '学术会议', value: 0 },
          { text: '推广会议', value: 1 },
        ],
        multiple: false,
      },
    },
    { title: '会议类型', index: 'child_type_text' },
    {
      title: '会议状态',
      index: 'status_text',
      filter: {
        key: 'status',
        menus: [
          { text: '未提交OA', value: 0 },
          { text: '已提交待审批', value: 1 },
          { text: 'OA审批中', value: 2 },
          { text: '待开会', value: 3 },
          { text: '开会中', value: 4 },
          { text: '已结束', value: 5 },
        ],
        multiple: false,
      },
    },
    { title: '分线', index: 'branching_text' },
    {
      title: '操作',
      width: '100px',
      fixed: 'right',
      buttons: [
        {
          iif: item => item._auth.canEdit,
          text: '编辑',
          click: record => {
            this.modal
              .create(BasisConferenceEditComponent, { record }, { size: 'md' })
              .subscribe(() => this.reload());
          },
        },
        {
          iif: item => item._auth.canStart,
          text: '开始会议',
          click: record => {
            this.modal
              .create(
                BasisConferenceHandleMeetingComponent,
                { i: { id: 0 }, record, btnType: 'start' },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          iif: item => item._auth.canEnd,
          text: '结束会议',
          click: record => {
            this.modal
              .create(
                BasisConferenceHandleMeetingComponent,
                { i: { id: 0 }, record, btnType: 'end' },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '复制',
          pop: {
            title: '确认复制结算单吗?',
          },
          click: (item) => {
            this._conferenceService.copyConference(item.id).subscribe((res) => {
              if (res.code === 0) {
                this.reload();
                this.actionModalMsg(res.data.id, '已复制成功', res.data.messages);
              }
            });
          },
        }
      ],
    },
  ];

  constructor(private _injector: Injector,
    private _modalService: NzModalService,
    private _conferenceService: ConferenceService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add() {
    this.modal
      .createStatic(
        BasisConferenceEditComponent,
        { i: { id: 0 } },
        { size: 800 },
      )
      .subscribe(() => this.st.reload());
  }
  /**
   * 查看
   * @param {any} item
   */
  view(item): void {
    this.router.navigate(['/sale-action/conference', item.id], {
      queryParams: this.exportParams,
    });
  }

  /**
* 操作成功后模态框信息交互
* @param {number} id 销售单ID
* @param {string} title 模态框标题
* @param {any} msgList 模态框内容
*/
  actionModalMsg(id: number, title, msgList): void {
    if (!id) return;
    let showMsg = ''
    showMsg = `<b>是否打开-#${id}?</b>`
    this._modalService.confirm({
      nzTitle: `<i>${title}</i>`,
      nzContent: showMsg,
      nzBodyStyle: { padding: '32px 32px 24px' },
      nzOnCancel: () => { },
      nzOnOk: () => {
        this.router.navigate(['/sale-action/conference', id]);
      },
      nzOkText: '打开',
      nzCancelText: '返回列表',
    });
  }
}
