import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';
import { SFSchema, SFUISchema } from '@delon/form';

/**
 * 联系人选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
// 快递信息
export function contactConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/contact/select',
      modalSize: 'lg',
      rowClassName: (item, i) => {
        const isdisabled = item.status == 0 ? 'red' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
          width: '80px',
        },
        {
          title: '联系人',
          index: 'name',
          width: '150px',
        },
        {
          title: '电话',
          index: 'mobile',
          width: '100px',
        },
        {
          title: '地址',
          index: 'address',
          width: '220px',
        },
        {
          title: '通信地址',
          index: 'post_address',
          width: '220px',
          format: item => {
            return `${item.post_address} ${item.status == 0 ? '禁用' : ''}`;
          },
        },
      ],
    },
    config,
  );
}

// 备案表
export function salerecordContactConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/contact/select',
      modalSize: 800,
      rowClassName: (item, i) => {
        const isdisabled = item.status == 0 ? 'red' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '客户',
          index: 'customer.name',
        },
        {
          title: '联系人',
          index: 'name',
        },
        {
          title: '身份证号',
          index: 'id_card',
        },
        {
          title: '电话',
          index: 'mobile',
        },
        {
          title: '所属部门',
          index: 'dept_name',
        },
        {
          title: '职务',
          index: 'duty_name',
          format: item => {
            return `${item.duty_name} ${item.status == 0 ? '禁用' : ''}`;
          },
        },
      ],
    },
    config,
  );
}

// 客户联系人
export function reqContactConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/contact/select',
      modalSize: 'xl',
      rowClassName: (item, i) => {
        const isdisabled = item.status == 0 ? 'red' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
          width: '80px',
        },
        {
          title: '联系人',
          index: 'name',
        },
        {
          title: '联系电话',
          index: 'mobile',
        },
        {
          title: '邮箱',
          index: 'email',
        },
        {
          title: '送货地区',
          index: 'sendto_area',
        },
        {
          title: '送货地址',
          index: 'address',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '联系人',
          index: 'name',
        },
        {
          title: '联系电话',
          index: 'mobile',
          format: item => {
            return `${item.mobile} ${item.status == 0 ? '禁用' : ''}`;
          },
        },
      ],
    },
    config,
  );
}

// 销售申请单
export function saleRequestConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sale_request/search-list-for-express',
      modalSize: 'xl',
      checkboxTagPath: 'id',
      filterName: 'id',
      params: { _sort: 'id.descend' },
      tableConfig: {
        bordered: true,
      },
      searchSchema: <SFSchema>{
        properties: {
          id: {
            type: 'string',
            title: '销售申请单号',
            ui: {
              placeholder: '请填写销售申请单号',
            },
          },
          ddate: {
            type: 'string',
            title: '发货日期',
            ui: {
              widget: 'date',
              placeholder: '请选择发货日期',
            },
          },
          customer_name: {
            type: 'string',
            title: '客户名称',
            ui: {
              placeholder: '请填写客户名称',
            },
          },
          delivery_company_name: {
            type: 'string',
            title: '配送公司',
            ui: {
              placeholder: '请填写配送公司',
            },
          },
          sendto_name: {
            type: 'string',
            title: '收货人',
            ui: {
              placeholder: '请填写收货人',
            },
          },
          sendto_address: {
            type: 'string',
            title: '收货地址',
            ui: {
              placeholder: '请填写收货地址',
            },
          },
          // sendto_phone: {
          //   type: 'string',
          //   title: '收货电话',
          //   ui: {
          //     placeholder: '请填写收货电话',
          //   },
          // },
        },
      },
      searchUi: <SFUISchema>{
        '*': {
          spanLabelFixed: 80,
          grid: { span: 8 },
        },
      },
      scroll: {
        x: 'max-content',
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: '所属公司',
          index: 'sys_company.name',
          fixed: 'left',
          width: '110px',
        },
        {
          title: '销售申请单号',
          index: 'id',
        },
        {
          title: '发货日期',
          index: 'ddate',
          format: item => `${item.fhd[0].ddate}`,
        },
        {
          title: '客户名称',
          index: 'customer.name',
        },
        {
          title: '配送公司名称',
          index: 'company.name',
        },
        {
          title: '收货人',
          index: 'sendto_name',
        },
        {
          title: '收货地区',
          index: 'sendto_area',
        },
        {
          title: '收货地址',
          index: 'sendto_address',
        },
        // {
        //   title: '收货电话',
        //   index: 'sendto_phone',
        // },
        {
          title: '件数',
          index: 'amount',
        },
      ],
    },
    config,
  );
}

// 收款人
export function gatheringConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/promoter_cmaf/list',
      modalSize: 'xl',
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
          width: '80px',
        },
        {
          title: '开户人',
          index: 'name',
        },
        { title: '推广人', index: 'promoter_name' },
        { title: '推广人电话', index: 'promoter_phone' },
        { title: '推广公司全称', index: 'promoter_company' },
        { title: '法人代表姓名', index: 'legal_person' },
        { title: '微信', index: 'wechat' },

        { title: '公司电话', index: 'company_tel' },
        { title: '备注', index: 'remarks' },
      ],
      // showTable: [
      //   {
      //     title: 'ID',
      //     index: 'id',
      //   },
      //   {
      //     title: '联系人',
      //     index: 'name',
      //   },
      //   {
      //     title: '联系电话',
      //     index: 'mobile',
      //     format: item => {
      //       return `${item.mobile} ${item.status == 0 ? '禁用' : ''}`;
      //     },
      //   },
      // ],
    },
    config,
  );
}


/**
 * 任务单信息选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function centralizedProcurementConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/centralized_procurement/list',
    modalSize: 'lg',
    rowClassName: (item, i) => {
      const isdisabled = item.status == 0 ? 'red' : '';
      return i % 2 ? `${isdisabled} even` : isdisabled;
    },
    filterName: 'promoter.name',
    columns: [
      {
        type: type ? type : 'radio',
        title: '任务ID',
        index: 'id',
      },
      {
        title: '省份',
        index: 'province.name',
      },
      {
        title: '推广人',
        index: 'promoter.id',
        format: item => {
          return `${item.promoter_id} <span> ${item.promoter.name} </span>`;
        },
      },
      {
        title: '效期',
        index: 'effective_month',
        format: item => {
          return `${item.effective_month}<span>-</span><span> ${item.validated_month} </span>`;
        },
      },
      {
        title: '区域经理',
        index: 'creator_id',
        format: item => {
          return `${item.creator_id} <span> ${item.creator.name} </span>`;
        },
      },
      {
        title: '部门',
        index: 'creator.dept_id',
        format: item => {
          return `${item.creator.dept_id} <span> ${item.creator.dept_name} </span>`;
        },
      },
    ],
    showTable: [
      {
        title: 'ID',
        index: 'id',
      },
      {
        title: '省份',
        index: 'province.name',
      },
      {
        title: '推广人',
        index: 'promoter.id',
        format: item => {
          return `${item.promoter_id} <span> ${item.promoter.name} </span>`;
        },
      },
      {
        title: '效期',
        index: 'effective_month',
        format: item => {
          return `${item.effective_month}<span>-</span><span> ${item.validated_month} </span>`;
        },
      },
      {
        title: '区域经理',
        index: 'creator_id',
        format: item => {
          return `${item.creator_id} <span> ${item.creator.name} </span>`;
        },
      },
      {
        title: '部门',
        index: 'creator.dept_id',
        format: item => {
          return `${item.creator.dept_id} <span> ${item.creator.dept_name} </span>`;
        },
      },
    ],
  }, config);
}


/**
 * 任务单货品选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function centralizedProcurementTaskGoodsConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/centralized_procurement/task_goods/list',
    modalSize: 1200,
    rowClassName: (item, i) => {
      const isdisabled = item.status == 0 ? 'red' : '';
      return i % 2 ? `${isdisabled} even` : isdisabled;
    },
    filterName: 'id',
    columns: [
      {
        type: type ? type : 'radio',
        title: 'ID',
        index: 'id',
      },
      {
        title: '主表ID',
        index: 'task.id',
      },
      {
        title: '推广人',
        index: 'task',
        format: item => {
          return `${item.task.promoter_id} <span> ${item.task.promoter.name} </span>`;
        },
      },
      {
        title: '货品',
        index: 'goods',
        format: item => {
          return `${item.goods_id} <span> ${item.goods.name} </span>`;
        },
      },
      {
        title: '规格',
        index: 'goods.type',
      },
      {
        title: '商业配送价',
        index: 'delivery_price',
      },
      {
        title: '中标价',
        index: 'bid_price',
      },
      {
        title: '标准配送费率',
        index: 'delivery_rate',
      },
      {
        title: '基量内结算标准',
        index: 'basis_price',
      },
      {
        title: '基量外结算标准',
        index: 'outside_basis_price',
      }
    ],
    showTable: [],
  }, config);
}


// 推广人2.0新加的推广人接口
export function promoterConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/promoter/list',
      modalSize: 800,
      rowClassName: (item, i) => {
        const isdisabled = item.status == 0 ? 'red' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '客户',
          index: 'customer',
          format: item => {
            return item.customers.map(c => c.name).join(',');
          },
        },
        {
          title: '联系人',
          index: 'name',
        },
        {
          title: '身份证号',
          index: 'id_card',
        },
        {
          title: '电话',
          index: 'mobile',
        }
      ],
    },
    config,
  );
}
