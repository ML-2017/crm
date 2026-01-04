import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { EvectionService } from '../../../../service/evection.service';
import { BasisEvectionViewComponent } from '../view/view.component';
import { format, isBefore } from 'date-fns';
import { transformSFSchemaEnumType } from '../../../../utils/utils-function';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';
import { NzMessageService } from 'ng-zorro-antd';
import { NzResizeEvent } from 'ng-zorro-antd/resizable';
import { cloneDeep } from 'lodash';
@Component({
  selector: 'app-basis-evection-detail-list',
  templateUrl: './detail-list.component.html',
  styleUrls: ['./detail-list.component.less'],
})
export class BasisEvectionDetailListComponent extends TableBasis
  implements OnInit {
  @ViewChild('doctor', { static: false }) doctor; // 静态
  url: string = '';
  /** 父级实例 */
  parentInstance: BasisEvectionViewComponent;
  /** 省市区数据 */
  oaCityList: any[] = this.cacheService.getNone('oa_city_list');
  selectOaCityList: any[] = [];
  nzFilterOption = () => true;
  /** 主单数据 */
  record: any;
  /** 客户拜访 */
  customerList: any[] = [];
  /** 医院拜访 */
  hospitalList: any[] = [];
  /** 商业拜访 */
  businessList: any[] = [];
  /** 终端拜访 */
  drugstoreList: any[] = [];
  /** 非拜访 */
  notVisitList: any[] = [];
  /** 客户拜访新增序号 */
  customerNum: number = 1;
  /** 医院拜访新增序号 */
  hospitalNum: number = 1;
  /** 商业拜访新增序号 */
  businessNum: number = 1;
  /** 终端拜访新增序号 */
  drugstoreNum: number = 1;
  /** 商业拜访新增序号 */
  notVisitNum: number = 1;
  /** 拜访新增序号 */
  visitNum: number = 1;
  /** 客户拜访 */
  customerCheckedId: { [key: string]: boolean } = {};
  isCustomerAllChecked: boolean = false;
  isCustomerIndeterminate: boolean = false;
  /** 医院拜访 */
  hospitalCheckedId: { [key: string]: boolean } = {};
  isHospitalAllChecked: boolean = false;
  isHospitalIndeterminate: boolean = false;
  /** 商业拜访 */
  businessCheckedId: { [key: string]: boolean } = {};
  isBusinessAllChecked: boolean = false;
  isBusinessIndeterminate: boolean = false;
  /** 终端拜访 */
  drugstoreCheckedId: { [key: string]: boolean } = {};
  isDrugstoreAllChecked: boolean = false;
  isDrugstoreIndeterminate: boolean = false;
  /** 非拜访 */
  notVisitCheckedId: { [key: string]: boolean } = {};
  isNotVisitAllChecked: boolean = false;
  isNotVisitIndeterminate: boolean = false;
  selectTableCustomerColumns = [
    { type: 'radio', title: 'ID', index: 'id' },
    { title: '客户名', index: 'name' },
    { title: '业务省份', index: 'reg_province_name' },
    { title: '业务城市', index: 'city_name' },
    { title: '公司省份', index: 'province_name' },
  ];

  selectTableContactColumns = [
    { type: 'radio', title: 'ID', index: 'id' },
    { title: '客户名', index: 'customer.name' },
    { title: '业务省份', index: 'customer.province_name' },
    { title: '业务城市', index: 'customer.city_name' },
  ];

  selectTableHispitalColumns = [
    { type: 'radio', title: 'ID', index: 'id' },
    { title: '医院名称', index: 'name' },
  ];

  selectTableDoctorColumns = [
    { type: 'checkbox', title: 'ID', index: 'id' },
    { title: '医生名称', index: 'doctor_name' },
    { title: '科室', index: 'depart_name' },
  ];

  selectTableDeliveryCompanyColumns = [
    { type: 'radio', title: 'ID', index: 'id' },
    { title: '是否我的', index: 'is_my_txt' },
    { title: '商业公司编码', index: 'code' },
    { title: '商业公司名称', index: 'name' },
    { title: '所属公司', index: 'company.full_name' },
    { title: '物流标签公司简称', index: 'short_name_of_express' },
  ];

  selectTableDrugstoreColumns = [
    { type: 'radio', title: 'ID', index: 'id' },
    { title: '药店名称', index: 'name' },
    { title: '是否标杆', index: 'is_benchmark_txt' },
  ];

  /** 客户列配置 */
  customerColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '时间', index: 'time', widget: 'date' },
    {
      title: '出发城市', index: 'departure_oa_city_id',
      widget: 'select_area',
      width: '100px'
    },
    {
      title: '目的城市', index: 'destination_oa_city_id',
      widget: 'select_area',
      width: '100px'
    },
    {
      title: '客户类型',
      index: 'customer_type',
      widget: 'select',
      options: this.cacheService.getNone('ddl')['CUSTOMER_VISIT_CUSTOMER_TYPE'],
      width: '110px'
    },
    { title: '目标客户', index: 'customer_id', widget: 'select-modal', width: '100px' },
    {
      title: '是否预约',
      index: 'is_appointment',
      widget: 'select',
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
      width: '70px'
    },
    {
      title: '预期目的',
      index: 'intended_purpose',
      widget: 'textarea',
    },
    {
      title: '行动计划',
      index: 'action_plan',
      widget: 'textarea',
    },
    { title: '拜访状态', index: 'visit_status_txt' },
    {
      title: '拜访内容',
      index: 'visit_content',
      widget: 'textarea',
    },
    {
      title: '未达成目的原因',
      index: 'unreached_reason',
      widget: 'textarea',
    },
    { title: '后续措施', index: 'measure', widget: 'textarea' },
    { title: '操作', index: '', widget: 'operation' },
  ];

  /** 医院列配置 */
  hospitalColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '时间', index: 'time', widget: 'date' },
    {
      title: '出发城市', index: 'departure_oa_city_id',
      widget: 'select_area',
      width: '100px'
    },
    {
      title: '目的城市', index: 'destination_oa_city_id',
      widget: 'select_area',
      width: '100px'
    },
    { title: '目标医院', index: 'hospital_id', widget: 'select-modal' },
    { title: '目标医生', index: 'doctors', widget: 'select-modal' },
    {
      title: '是否预约',
      index: 'is_appointment',
      widget: 'select',
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
      width: '70px'
    },
    {
      title: '预期目的',
      index: 'intended_purpose',
      widget: 'textarea',
    },
    {
      title: '行动计划',
      index: 'action_plan',
      widget: 'textarea',
    },
    { title: '拜访状态', index: 'visit_status_txt' },
    {
      title: '拜访内容',
      index: 'visit_content',
      widget: 'textarea',
    },
    {
      title: '未达成目的原因',
      index: 'unreached_reason',
      widget: 'textarea',
    },
    { title: '后续措施', index: 'measure', widget: 'textarea' },
    { title: '操作', index: '', widget: 'operation' },
  ];

  /** 商业列配置 */
  businessColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '时间', index: 'time', widget: 'date' },
    {
      title: '出发城市', index: 'departure_oa_city_id',
      widget: 'select_area',
      width: '100px'
    },
    {
      title: '目的城市', index: 'destination_oa_city_id',
      widget: 'select_area',
      width: '100px'
    },
    { title: '目标商业', index: 'delivery_company_id', widget: 'select-modal' },
    {
      title: '是否预约',
      index: 'is_appointment',
      widget: 'select',
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
      width: '70px'
    },
    {
      title: '预期目的',
      index: 'intended_purpose',
      widget: 'textarea',
    },
    {
      title: '行动计划',
      index: 'action_plan',
      widget: 'textarea',
    },
    { title: '拜访状态', index: 'visit_status_txt' },
    {
      title: '拜访内容',
      index: 'visit_content',
      widget: 'textarea',
    },
    {
      title: '未达成目的原因',
      index: 'unreached_reason',
      widget: 'textarea',
    },
    { title: '后续措施', index: 'measure', widget: 'textarea', },
    { title: '操作', index: '', widget: 'operation' },
  ];

  businessSearchSchema: SFSchema = {
    properties: {
      keyword: {
        type: 'string',
        title: '关键字',
        ui: { placeholder: '请输入关键字', allowClear: true, width: 230 }
      },
      is_my: {
        type: 'string',
        title: '是否我的',
        enum: [
          { label: '我的商业', value: 1 },
          { label: '全部商业', value: 0 },
        ],
        ui: { widget: 'select', placeholder: '请选择是否我的', allowClear: true, width: 230 }
      },
    }
  };

  /** 药店列配置 */
  drugstoreColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '时间', index: 'time', widget: 'date' },
    {
      title: '出发城市', index: 'departure_oa_city_id',
      widget: 'select_area',
      width: '100px'
    },
    {
      title: '目的城市', index: 'destination_oa_city_id',
      widget: 'select_area',
      width: '100px'
    },
    {
      title: '拜访终端类型',
      index: 'terminal_type',
      widget: 'select',
      options: this.cacheService.getNone('ddl')['DRUGSTORE_TYPE'],
      width: '100px'
    },
    { title: '目标药店', index: 'terminal_id', widget: 'select-modal' },
    {
      title: '是否预约',
      index: 'is_appointment',
      widget: 'select',
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
      width: '70px'
    },
    {
      title: '预期目的',
      index: 'intended_purpose',
      widget: 'textarea',
    },
    {
      title: '行动计划',
      index: 'action_plan',
      widget: 'textarea',
    },
    { title: '拜访状态', index: 'visit_status_txt' },
    {
      title: '拜访内容',
      index: 'visit_content',
      widget: 'textarea',
    },
    {
      title: '未达成目的原因',
      index: 'unreached_reason',
      widget: 'textarea',
    },
    { title: '后续措施', index: 'measure', widget: 'textarea' },
    { title: '操作', index: '', widget: 'operation' },
  ];

  drugstoreSearchSchema: SFSchema = {
    properties: {
      keyword: {
        type: 'string',
        title: '关键字',
        ui: { placeholder: '请输入关键字', allowClear: true, width: 230 }
      },
      is_benchmark: {
        type: 'string',
        title: '是否标杆',
        enum: this.cacheService.getNone('ddl')['SETTLEMENT.LXJZ'],
        ui: { widget: 'select', placeholder: '请选择是否标杆', allowClear: true, width: 230 }
      },
    }
  };

  /** 非拜访配置 */
  notVisitColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '时间', index: 'work_time', widget: 'date' },
    {
      title: '出发城市', index: 'departure_oa_city_id',
      widget: 'select_area',
      width: '100px'
    },
    {
      title: '目的城市', index: 'destination_oa_city_id',
      widget: 'select_area',
      width: '100px'
    },
    { title: '目标客户', index: 'company', widget: 'input', width: '100px' },
    {
      title: '是否预约',
      index: 'is_appointment',
      widget: 'select',
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
      width: '70px'
    },
    {
      title: '预期目的',
      index: 'intended_purpose',
      widget: 'textarea',
    },
    {
      title: '行动计划',
      index: 'action_plan',
      widget: 'textarea',
    },
    { title: '总结状态', index: 'summarize_status_txt', },
    {
      title: '目标结果',
      index: 'result',
      widget: 'textarea',
    },
    {
      title: '未达成目的原因',
      index: 'unexecuted_reason',
      widget: 'textarea',
    },
    { title: '后续措施', index: 'measure', widget: 'textarea', },
    { title: '操作', index: '', widget: 'operation' },
  ];

  constructor(
    private _injector: Injector,
    public evectionService: EvectionService,
    public msg: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.backFill(this.deepGet(this.parentInstance, 'i.plan_type'));
  }
  /** 导入 */
  importFile(type): void {
    if (type == 'customer') {
      this.modal
        .createStatic(
          ImportFileComponent,
          {
            title: '客户拜访',
            tempUrl: '/sales_behavior/evection_plan/pc/downloadTpl/1',
            fileName: '客户拜访导入模板.xlsx',
            url: '/sales_behavior/evection_plan/pc/import_customer_visit',
            uploadParams: { evection_id: this.record.id },
            showResult: true,
            resultParams: {
              successTitle: '客户拜访导入成功',
              failTitle: '客户拜访导入失败',
              downloadTitle: '失败客户拜访',
              url: '/sales_behavior/evection_plan/pc/export_customer_visit/',
            },
          },
          { size: 'sm' },
        )
        .subscribe(() => this.parentInstance.refresh());
    } else if (type == 'hospital') {
      this.modal
        .createStatic(
          ImportFileComponent,
          {
            title: '医院拜访',
            tempUrl: '/sales_behavior/evection_plan/pc/downloadTpl/2',
            fileName: '医院拜访导入模板.xlsx',
            url: '/sales_behavior/evection_plan/pc/import_hospital_visit',
            uploadParams: { evection_id: this.record.id },
            showResult: true,
            resultParams: {
              successTitle: '医院拜访导入成功',
              failTitle: '医院拜访导入失败',
              downloadTitle: '失败医院拜访',
              url: '/sales_behavior/evection_plan/pc/export_hospital_visit/',
            },
          },
          { size: 'sm' },
        )
        .subscribe(() => this.parentInstance.refresh());
    } else if (type == 'business') {
      this.modal
        .createStatic(
          ImportFileComponent,
          {
            title: '商业拜访',
            tempUrl: '/sales_behavior/evection_plan/pc/downloadTpl/3',
            fileName: '商业拜访导入模板.xlsx',
            url:
              '/sales_behavior/evection_plan/pc/import_delivery_company_visit',
            uploadParams: { evection_id: this.record.id },
            showResult: true,
            resultParams: {
              successTitle: '商业拜访导入成功',
              failTitle: '商业拜访导入失败',
              downloadTitle: '失败商业拜访',
              url:
                '/sales_behavior/evection_plan/pc/export_delivery_company_visit/',
            },
          },
          { size: 'sm' },
        )
        .subscribe(() => this.parentInstance.refresh());
    } else if (type == 'drugstore') {
      this.modal
        .createStatic(
          ImportFileComponent,
          {
            title: '终端拜访',
            tempUrl: '/sales_behavior/evection_plan/pc/downloadTpl/4',
            fileName: '终端拜访导入模板.xlsx',
            url: '/sales_behavior/evection_plan/pc/import_drugstore_visit',
            uploadParams: { evection_id: this.record.id },
            showResult: true,
            resultParams: {
              successTitle: '终端拜访导入成功',
              failTitle: '终端拜访导入失败',
              downloadTitle: '失败终端拜访',
              url: '/sales_behavior/evection_plan/pc/export_drugstore_visit/',
            },
          },
          { size: 'sm' },
        )
        .subscribe(() => this.parentInstance.refresh());
    } else if (type == 'notVisit') {
      this.modal
        .createStatic(
          ImportFileComponent,
          {
            title: '非拜访事项',
            tempUrl: '/sales_behavior/evection_plan/pc/downloadTpl/5',
            fileName: '非拜访事项导入模板.xlsx',
            url: '/sales_behavior/evection_plan/pc/import_unvisit_matter',
            uploadParams: { evection_id: this.record.id },
            showResult: true,
            resultParams: {
              successTitle: '非拜访事项导入成功',
              failTitle: '非拜访事项导入失败',
              downloadTitle: '失败非拜访事项导',
              url: '',
            },
          },
          { size: 400 },
        )
        .subscribe(() => this.parentInstance.refresh());
    }
  }

  /** 复制 */
  copyConfirm(item, type): void {
    let list = cloneDeep(item)
    delete list.id
    if (type == 'customer') {
      list.delId = this.customerNum++,
        this.customerList.push(JSON.parse(JSON.stringify(list)));
    } else if (type == 'hospital') {
      list.delId = this.hospitalNum++,
        this.hospitalList.push(JSON.parse(JSON.stringify(list)));
    } else if (type == 'business') {
      list.delId = this.businessNum++,
        this.businessList.push(JSON.parse(JSON.stringify(list)));
    } else if (type == 'drugstore') {
      list.delId = this.drugstoreNum++,
        this.drugstoreList.push(JSON.parse(JSON.stringify(list)));
    } else if (type == 'notVisit') {
      list.delId = this.notVisitNum++,
        this.notVisitList.push(JSON.parse(JSON.stringify(list)));
    }
  }

  /** 客户选择回调 */
  customerChange(item, idx): void {
    if (item.length > 0 && item[0].id) {
      this.customerList[idx].customer_name = item[0].name;
      this.customerList[idx].customer = {
        id: item[0].id,
        name: item[0].name,
      };
    }
  }

  /** 医院选择回调 */
  hospitalChange(item, idx): void {
    if (item.length > 0 && item[0].id) {
      this.hospitalList[idx].hospital = {
        id: item[0].id,
        name: item[0].name,
      };
      this.hospitalList[idx].doctor = [];
      this.hospitalList[idx].doctors = [];
    }
    this.doctor.clear();
  }

  /** 医生选择回调 */
  doctorsChange(item, idx): void {
    if (item.length > 0 && item[0].id) {
      this.hospitalList[idx].doctor = item.map(m => ({
        id: m.id,
        name: m.name,
      }));
    }
  }

  /** 商业选择回调 */
  businessChange(_item, _idx): void { }

  /** 药店选择回调 */
  drugstoreChange(_item, _idx): void { }

  /** 格式化日期 */
  dateChange(date: Date, row: any, field: string, type: string): void {
    row[field] = format(date, 'YYYY-MM-DD HH:mm:ss');
    const nearestData = this.getNearestDataByTime(type, row[field], row.delId);
    if (nearestData) {
      row.departure_oa_city_id = nearestData.departure_oa_city_id;
      row.departure = nearestData.departure;
      row.departureItem = nearestData.departureItem;
      row.destination_oa_city_id = nearestData.destination_oa_city_id;
      row.destination = nearestData.destination;
      row.destinationItem = nearestData.destinationItem;
    }
  }

  /**
* 获取与指定日期同一天且出发城市或目的城市存在数据的明细数据
* @param type 类型 customer | hospital | business | drugstore | notVisit
* @param selectData 当前选择的数据时间（Date 或字符串）
* @returns 同一天且城市数据存在的那条数据
*/
  getNearestDataByTime(type: string, selectData: string | Date, delId: number): any {
    let list: any[] = [];
    switch (type) {
      case 'customer':
        list = this.customerList;
        break;
      case 'hospital':
        list = this.hospitalList;
        break;
      case 'business':
        list = this.businessList;
        break;
      case 'drugstore':
        list = this.drugstoreList;
        break;
      case 'notVisit':
        list = this.notVisitList;
        break;
      default:
        return null;
    }
    // 过滤掉delId相同的那条数据
    list = list.filter(item => item.delId !== delId);
    if (!list.length) return null;

    // 获取目标日期（年月日）
    const targetDate = new Date(selectData);
    const targetYear = targetDate.getFullYear();
    const targetMonth = targetDate.getMonth();
    const targetDay = targetDate.getDate();

    // 先筛选出同一天的数据
    const sameDayItems = list.filter(item => {
      if (!item.time) return false;
      const itemDate = new Date(item.time);
      const itemYear = itemDate.getFullYear();
      const itemMonth = itemDate.getMonth();
      const itemDay = itemDate.getDate();

      // 检查是否为同一天
      const isSameDay = targetYear === itemYear && targetMonth === itemMonth && targetDay === itemDay;
      return isSameDay;
    });

    // 在同一天的数据中查找存在出发城市或目的城市数据的记录
    const matchedItem = sameDayItems.find(item => {
      // 检查出发城市或目的城市是否存在数据
      const hasCityData = (item.departure_oa_city_id && item.departure) ||
        (item.destination_oa_city_id && item.destination);
      return hasCityData;
    });

    return matchedItem || null;
  }



  /**
   * 终端拜访终端类型
   * @param {number} value
   * @param {any} row
   * @param {any} column
   */
  terminalTypeChange(value: number, row: any, column: any): void {
    row[column.index] = value;
    if (column.index == 'terminal_type') {
      row.terminal_id = null;
      row.drugstore = {};
    }
  }

  /**
   * 返回明细数据总和(客户|医院)
   * @returns {any[]}
   */
  get returnDtlData(): any[] {
    return [...this.customerList, ...this.hospitalList, ...this.businessList, ...this.drugstoreList, ...this.notVisitList];
  }

  /**
   * 客户全选
   * @param {boolean} vlaue
   */
  customerCheckAll(value: boolean): void {
    this.customerList.forEach(ele => {
      if (ele.visit_status != 1) {
        this.customerCheckedId[ele.delId] = value;
      }
    });
  }

  /**
   * 医院全选
   * @param {boolean} value
   */
  hospitalCheckAll(value: boolean): void {
    this.hospitalList.forEach(ele => {
      if (ele.visit_status != 1) {
        this.hospitalCheckedId[ele.delId] = value;
      }
    });
  }

  /**
   * 商业全选
   * @param {boolean} value
   */
  businessCheckAll(value: boolean): void {
    this.businessList.forEach(ele => {
      if (ele.visit_status != 1) {
        this.businessCheckedId[ele.delId] = value;
      }
    });
  }

  /**
   * 药店全选
   * @param {boolean} value
   */
  drugstoreCheckAll(value: boolean): void {
    this.drugstoreList.forEach(ele => {
      if (ele.visit_status != 1) {
        this.drugstoreCheckedId[ele.delId] = value;
      }
    });
  }

  /**
 * 药店全选
 * @param {boolean} value
 */
  notVisitCheckAll(value: boolean): void {
    this.notVisitList.forEach(ele => {
      if (ele.visit_status != 1) {
        this.notVisitCheckedId[ele.delId] = value;
      }
    });
  }

  /**
   * 复选框状态更新
   * @param {'customer'|'hospital'} type
   */
  refreshStatus(type: 'customer' | 'hospital'): void {
    if (type == 'customer') {
      this.isCustomerAllChecked = this.customerList.every(
        item => this.customerCheckedId[item.delId],
      );
      this.isCustomerIndeterminate =
        this.customerList.some(item => this.customerCheckedId[item.delId]) &&
        !this.isCustomerAllChecked;
    } else if (type == 'hospital') {
      this.isHospitalAllChecked = this.hospitalList.every(
        item => this.hospitalCheckedId[item.delId],
      );
      this.isHospitalIndeterminate =
        this.hospitalList.some(item => this.hospitalCheckedId[item.delId]) &&
        !this.isHospitalAllChecked;
    } else if (type == 'business') {
      this.isBusinessAllChecked = this.businessList.every(
        item => this.businessCheckedId[item.delId],
      );
      this.isBusinessIndeterminate =
        this.businessList.some(item => this.businessCheckedId[item.delId]) &&
        !this.isBusinessAllChecked;
    }
  }

  /** 客户选择接口数据预处理 */
  customerRes = (data: any[]): any[] => {
    data.forEach(item => {
      if (!item.name) {
        item.name = item.customer.name;
      }
    });
    return data;
  };

  /** 医生选择接口数据预处理 */
  doctorRes = (data: any[]): any[] => {
    data.forEach(item => {
      item.name = item.doctor_name;
    });
    return data;
  };

  /**
   * 明细日期范围限制
   * @param {Date} current
   * @returns {boolean}
   */
  disabledVisitDate = (current: Date) => {
    return (isBefore(current, format(this.record.start_date, 'YYYY-MM-DD')) ||
      new Date(format(current, 'YYYY-MM-DD')) > new Date(this.record.end_date))
  };

  /**
   * 明细日期时间范围限制
   * @param {Date} current
   */
  disabledVisitTime = (current: Date) => {
    if (!current) return;
    let h = current.getHours();
    let m = current.getMinutes();
    let s = current.getSeconds();
    const fun = (num: number) => {
      let result: number[];
      for (let i = 0; i < num; i++) {
        result.push(i);
      }
      return result;
    };
    return {
      nzDisabledHours: () => fun(24).filter(v => v < h),
      nzDisabledMinutes: () => fun(60).filter(v => v < m),
      nzDisabledSeconds: () => fun(60).filter(v => v < s),
    };
  };

  /**
   * 回填明细(客户|医院|商业)数据，plan_type 1 => 客户 2 => 医院 3 => 商业 4 => 终端 5 => 医院 5 => 非拜访
   * @param {any[]} data 已保存的拜访数据(详情接口)
   */
  backFill(data: any[]): void {
    const commonFields = (item: any) => ({
      id: item.visit_info.id,
      delId: item.visit_info.id,
      mainId: item.id,
      time: item.visit_info.visit_status === 0 ? item.visit_info.intended_visit_time : item.visit_info.visit_time,
      departure_oa_city_id: item.visit_info.departure_oa_city_id,
      destination_oa_city_id: item.visit_info.destination_oa_city_id,
      departure: item.visit_info.departure,
      destination: item.visit_info.destination,
      is_appointment: item.visit_info.is_appointment,
      intended_purpose: item.visit_info.intended_purpose,
      action_plan: item.visit_info.action_plan,
      visit_status: item.visit_info.visit_status,
      visit_status_txt: item.visit_info.visit_main && item.visit_info.visit_main.is_cancel == 1 ? '已取消' : item.visit_info.visit_status_txt,
      visit_content: item.visit_info.visit_content,
      unreached_reason: item.visit_info.unreached_reason,
      measure: item.visit_info.measure,
      adcode: item.visit_info.adcode,
      visit_address: item.visit_info.visit_address,
      longitude: item.visit_info.gis.length > 0 ? item.visit_info.gis[0] : 0,
      latitude: item.visit_info.gis.length > 0 ? item.visit_info.gis[1] : 0,
      is_cancel: item.visit_info.visit_main && item.visit_info.visit_main.is_cancel == 1 ? true : false,
      departureItem: this.getOaCityListById(item.visit_info.departure_oa_city_id),
      destinationItem: this.getOaCityListById(item.visit_info.destination_oa_city_id),
    });

    data.forEach(item => {
      if (item.plan_type == 1) {
        const customerSpecificFields = {
          customer_type: item.visit_info.customer_type,
          customer_id: item.visit_info.customer_id,
          customer: {
            id: item.visit_info.customer_id,
            name: item.visit_info.customer_name
          },
          customer_name: item.visit_info.customer_name,
          num: this.visitNum++,
        };
        const currentCustomerList = this.customerList;
        const newObject = { ...commonFields(item), ...customerSpecificFields };
        const sortedList = [
          ...currentCustomerList,
          newObject
        ].sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());
        this.customerList = sortedList;
      }

      if (item.plan_type == 2) {
        const hospitalSpecificFields = {
          customer_type: item.visit_info.customer_type,
          hospital_id: item.visit_info.hospital_id,
          hospital: {
            id: item.visit_info.hospital_id,
            name: item.visit_info.hospital_name
          },
          doctors: item.visit_info.doctor.map(m => m.id),
          doctor: item.visit_info.doctor.map(m => ({ id: m.id, name: m.doctor_name })),
          num: this.visitNum++,
        };
        const currentHospitalList = this.hospitalList;
        const newObject = { ...commonFields(item), ...hospitalSpecificFields };
        const sortedList = [
          ...currentHospitalList,
          newObject
        ].sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());
        this.hospitalList = sortedList;
      }

      if (item.plan_type == 3) {
        const businessSpecificFields = {
          delivery_company_id: item.visit_info.delivery_company_id,
          delivery_company: item.visit_info.delivery_company,
          num: this.visitNum++,
        };
        const currentBusinessList = this.businessList;
        const newObject = { ...commonFields(item), ...businessSpecificFields };
        const sortedList = [
          ...currentBusinessList,
          newObject
        ].sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());
        this.businessList = sortedList;
      }

      if (item.plan_type == 4) {
        const drugstoreSpecificFields = {
          terminal_type: item.visit_info.terminal_type,
          terminal_id: item.visit_info.terminal_id,
          drugstore: {
            id: item.visit_info.terminal_id,
            name: item.visit_info.terminal_name
          },
          num: this.visitNum++,
        };
        const currentDrugstoreList = this.drugstoreList;
        const newObject = { ...commonFields(item), ...drugstoreSpecificFields };
        const sortedList = [
          ...currentDrugstoreList,
          newObject
        ].sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());
        this.drugstoreList = sortedList;
      }

      if (item.plan_type == 5) {
        const notVisitSpecificFields = {
          work_time: item.visit_info.work_time,
          company: item.visit_info.company,
          summarize_status: item.visit_info.summarize_status,
          summarize_status_txt: item.visit_info.summarize_status === 0 ? '未总结' : '已总结',
          result: item.visit_info.result,
          unexecuted_reason: item.visit_info.unexecuted_reason,
          num: this.visitNum++,
        };
        const currentNotVisitList = this.notVisitList;
        const newObject = { ...commonFields(item), ...notVisitSpecificFields };
        const sortedList = [
          ...currentNotVisitList,
          newObject
        ].sort((a, b) => new Date(a.work_time).getTime() - new Date(b.work_time).getTime());
        this.notVisitList = sortedList;
      }
    });
  }

  /**
   * 保存
   * @param {Function} callback
   * @returns {viod}
   */
  save(flag?: Boolean, callback?: Function): void {
    this.customerList.forEach(ele => {
      if (ele.visit_status == 0) {
        ele.intended_visit_time = ele.time;
      } else {
        ele.visit_time = ele.time;
      }
    });

    this.hospitalList.forEach(ele => {
      if (ele.visit_status == 0) {
        ele.intended_visit_time = ele.time;
      } else {
        ele.visit_time = ele.time;
      }
    });

    this.businessList.forEach(ele => {
      if (ele.visit_status == 0) {
        ele.intended_visit_time = ele.time;
      } else {
        ele.visit_time = ele.time;
      }
    });

    this.drugstoreList.forEach(ele => {
      if (ele.visit_status == 0) {
        ele.intended_visit_time = ele.time;
      } else {
        ele.visit_time = ele.time;
      }
    });

    let params = {
      plan_name: this.record.plan_name,
      start_date: this.record.start_date,
      end_date: this.record.end_date,
      visit_means: this.record.visit_means,
      is_self_drive_reimburse: this.record.is_self_drive_reimburse,
      is_contractor_settle_deduct: this.record.is_contractor_settle_deduct,
      customer: this.customerList,
      hospital: this.hospitalList,
      delivery_company: this.businessList,
      drugstore: this.drugstoreList,
      unvisit_matter: this.notVisitList,
      is_submit_oa_summarise: flag ? 1 : 0
    };
    this.evectionService
      .updateEvectionPlan(this.record.id, params)
      .subscribe(res => {
        if (res.code === 0) {
          if (typeof callback === 'function') {
            callback();
          } else {
            this.parentInstance.refresh();
          }
        }
      });
  }

  /** 新增客户拜访 */
  createCustomer(): void {
    this.customerList = [
      ...this.customerList,
      {
        num: this.visitNum++,
        delId: this.customerNum++,
        visit_status: 0,
        visit_status_txt: '未打卡',
        is_appointment: 1,
        departureItem: [],
        destinationItem: [],
      },
    ];
  }

  /** 删除客户拜访 */
  removeCustomer(): void {
    let ids = Object.keys(this.customerCheckedId)
      .filter(v => this.customerCheckedId[v])
      .map(m => Number(m));
    this.customerList = this.customerList.filter(v => !ids.includes(v.delId));
  }

  /** 新增医院拜访 */
  createHospital(): void {
    this.hospitalList = [
      ...this.hospitalList,
      {
        num: this.visitNum++,
        delId: this.hospitalNum++,
        visit_status: 0,
        visit_status_txt: '未打卡',
        is_appointment: 1,
        departureItem: [],
        destinationItem: [],
      },
    ];
  }

  /** 删除医院拜访 */
  removeHospital(): void {
    let ids = Object.keys(this.hospitalCheckedId)
      .filter(v => this.hospitalCheckedId[v])
      .map(m => Number(m));
    this.hospitalList = this.hospitalList.filter(v => !ids.includes(v.delId));
  }

  /** 新增商业拜访 */
  createBusiness(): void {
    this.businessList = [
      ...this.businessList,
      {
        num: this.visitNum++,
        delId: this.businessNum++,
        visit_status: 0,
        visit_status_txt: '未打卡',
        is_appointment: 1,
        departureItem: [],
        destinationItem: [],
      },
    ];
  }

  /** 新增终端拜访 */
  createDrugstore(): void {
    this.drugstoreList = [
      ...this.drugstoreList,
      {
        num: this.visitNum++,
        delId: this.drugstoreNum++,
        visit_status: 0,
        visit_status_txt: '未打卡',
        is_appointment: 1,
        departureItem: [],
        destinationItem: [],
      },
    ];
  }
  /** 新增非拜访 */
  createNotVisit(): void {
    this.notVisitList = [
      ...this.notVisitList,
      {
        num: this.visitNum++,
        delId: this.notVisitNum++,
        visit_status: 0,
        visit_status_txt: '待总结',
        is_appointment: 1,
        departureItem: [],
        destinationItem: [],
      },
    ];
  }

  /** 删除商业拜访 */
  removeBusiness(): void {
    let ids = Object.keys(this.businessCheckedId)
      .filter(v => this.businessCheckedId[v])
      .map(m => Number(m));
    this.businessList = this.businessList.filter(v => !ids.includes(v.delId));
  }

  /** 删除终端拜访 */
  removeDrugstore(): void {
    let ids = Object.keys(this.drugstoreCheckedId)
      .filter(v => this.drugstoreCheckedId[v])
      .map(m => Number(m));
    this.drugstoreList = this.drugstoreList.filter(v => !ids.includes(v.delId));
  }

  /** 删除非拜访 */
  removeNotVisit(): void {
    let ids = Object.keys(this.notVisitCheckedId)
      .filter(v => this.notVisitCheckedId[v])
      .map(m => Number(m));
    this.notVisitList = this.notVisitList.filter(v => !ids.includes(v.delId));
  }

  onResizeCustomer({ width }: NzResizeEvent, col: string): void {
    this.customerColumns.map(e => {
      if (e.title === col) {
        e.width = `${width}px`;
        this.customerList.map((item: any) => {
          item.width = `${width}px`;
        });
      }
    });
  }

  onResizeHospital({ width }: NzResizeEvent, col: string): void {
    this.hospitalColumns.map(e => {
      if (e.title === col) {
        e.width = `${width}px`;
        this.hospitalList.map((item: any) => {
          item.width = `${width}px`;
        });
      }
    });
  }

  onResizeBusiness({ width }: NzResizeEvent, col: string): void {
    this.businessColumns.map(e => {
      if (e.title === col) {
        e.width = `${width}px`;
        this.businessList.map((item: any) => {
          item.width = `${width}px`;
        });
      }
    });
  }

  onResizeDrugstore({ width }: NzResizeEvent, col: string): void {
    this.drugstoreColumns.map(e => {
      if (e.title === col) {
        e.width = `${width}px`;
        this.drugstoreList.map((item: any) => {
          item.width = `${width}px`;
        });
      }
    });
  }

  onResizeNotVisit({ width }: NzResizeEvent, col: string): void {
    this.notVisitColumns.map(e => {
      if (e.title === col) {
        e.width = `${width}px`;
        this.notVisitList.map((item: any) => {
          item.width = `${width}px`;
        });
      }
    });
  }

  onoaCityChange(event: string, col: any, data: any): void {
    if (col.index === 'departure_oa_city_id') {
      this.oaCityList.forEach(item => {
        if (item.id === event) {
          data.departure = item.name;
        }
      });
    }
    if (col.index === 'destination_oa_city_id') {
      this.oaCityList.forEach(item => {
        if (item.id === event) {
          data.destination = item.name;
        }
      });
    }
  }

  areaSearch(event: string, col: any, data: any): void {
    if (event && event.length > 1 && col.index == 'departure_oa_city_id') {
      data.departureItem = this.oaCityList.filter(item => item.pcd_name.includes(event));
      if (data.departureItem.length > 0) {
        data.departure_oa_city_id = data.departureItem[0].id;
        data.departure = data.departureItem[0].name;
      }
    }
    if (event && event.length > 1 && col.index == 'destination_oa_city_id') {
      data.destinationItem = this.oaCityList.filter(item => item.pcd_name.includes(event));
      if (data.destinationItem.length > 0) {
        data.destination_oa_city_id = data.destinationItem[0].id;
        data.destination = data.destinationItem[0].name;
      }
    }
  }

  /**
   * 通过id获取oaCityList
   * @param {number} id
   * @returns {any}
   */
  getOaCityListById(id: number): any {
    const item = this.oaCityList.find(item => item.id === id);
    if (item) {
      return [item];
    }
    return [];
  }
}
