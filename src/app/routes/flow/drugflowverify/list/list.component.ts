import { Component, OnInit, Injector } from '@angular/core';
import { DrugFlowService } from '../../../../service/drugflow.service';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { FlowDrugflowverifyEditComponent } from '../edit/edit.component';
import { TableBasis } from '../../../table-basis';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { transformUploadFile } from '../../../../utils/utils-function';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';

@Component({
  selector: 'app-flow-drugflowverify-list',
  templateUrl: './list.component.html',
})
export class FlowDrugflowverifyListComponent extends TableBasis implements OnInit {
  url = `/drug_flow/verify/list`;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: '编号',
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 3).map((m) => {
          return { label: m.name, value: m.id };
        }),
        ui: {
          placeholder: '请选择流程步骤',
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
        }
      },
      creator_id: {
        type: 'string',
        title: '区域经理ID',
      },
      creator_name: {
        type: 'string',
        title: '区域经理',
      },
      customer_id: {
        type: 'string',
        title: '客户ID',
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
      },
      con_id: {
        type: 'string',
        title: '销售申请单号',
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
      },
      lot_no: {
        type: 'string',
        title: '批号小号',
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', render: 'id', width: '80px', fixed: 'left' },
    {
      title: '审批状态', index: 'flow_status', render: 'flow_status',
      filter: {
        key: 'flow_process',
        menus: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 3).map((m) => {
          return { text: m.name, value: m.id };
        }),
        multiple: true,
      },
    },
    { title: '附件', render: 'attachment' },
    { title: '客户', index: 'customer.name', render: 'customer' },
    { title: '货品名称', index: 'goods.name' },
    { title: '规格', index: 'goods.type' },
    { title: '核实时间', sort: true, index: 'verify_date', renderTitle: 'verify_date' },
    { title: '核实方式', index: 'verify_type_name' },
    { title: '需核实的终端', index: 'terminal', render: 'terminal' },
    { title: '对应发货单号', index: 'con_id' },
    { title: '初步定论', index: 'init_conc_name' },
    { title: '零售价格', index: 'retail_price' },
    { title: '产品批号及箱号', index: 'lot_no' },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '最后修改人', index: 'updater.name', render: 'updater' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      className: 'text-center text-nowrap',
      acl: {
        ability: ['drugflowverify.edit']
      },
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(FlowDrugflowverifyEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '上传附件',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.uploadFile(record);
          }
        },
      ]
    }
  ];

  constructor(
    private _drugFlowVerify: DrugFlowService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    this.dataSend.listen.subscribe((param) => {
      if (param.event === 'drugflowverifyRes') {
        this.st.reload();
      }
    });
  }

  /**
   * 新增
   */
  add(): void {
    this.modal
      .createStatic(FlowDrugflowverifyEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal.createStatic(ApproveFlowWarpComponent, { flowId: 3, data: rowData }, { size: 480 }).subscribe(() => this.reload());
  }

  /**
   * 附件上传
   * @param {any} data 行数据
   * @param {FUnction} removeCallback 删除附件成功后的回调
   * @param {Function} callback 上传成功后的回调
   */
  uploadFile(data: any, removeCallback?: Function, callback?: Function): void {
    const files = transformUploadFile(data.attach_files);
    this.modal
      .createStatic(AttachUploadComponent, {
        pkid: data.id,
        opid: '67022',
        fileLists: files,
        removeCallback: removeCallback
      }, {
        size: 'md', modalOptions: {
          nzOnCancel: () => {
            this.reload();
          }
        }
      }).subscribe(() => {
        this.reload();
        if (typeof callback === 'function') {
          callback();
        }
      });
  }

  /**
   * 查看
   * @param {any} data 行数据
   */
  viewPage(data): void {
    this.router.navigate(['/flows/drugflowverify', data.id], { queryParams: this.exportParams });
  }

  /**
   * 查看协议附件
   * @param {any[]} files 附件列表
   */
  viewAttach(files: any[], i, file: any,): void {
    this.initImagesIndex = i;
    this.imagesList = files
      .map(m => {
        return this.isImg(m.file_name)
          ? { title: m.file_name, src: m.show_path }
          : null;
      })
      .filter(v => !!v);
    if (files.length != this.imagesList.length) {
      const matchedFile = this.imagesList.findIndex(img => img.title === file.file_name);
      this.initImagesIndex = matchedFile !== -1 ? matchedFile : 0; // 如果没有找到，默认赋值为0
    }
  }

  /** 当退出浏览附件时 */
  viewerHide(): void {
    this.imagesList = [];
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._drugFlowVerify.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
