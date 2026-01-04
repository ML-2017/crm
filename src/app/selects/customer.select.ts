import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 客户选择
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function customerConfig(config,
  type?: 'checkbox' | 'radio',): selectModal {
  return assign(<selectModal>{
    url: '/customer/select',
    modalSize: 'md',
    columns: [
      {
        type: type ? type : 'radio',
        title: 'ID',
        index: 'id',
      },
      {
        title: '开户人名',
        index: 'name',
        icon: {
          iconName: 'idcard',
          isShow: item => item.formal == 1,
        },
      },
      {
        title: '业务省份',
        index: 'reg_province_name',
      },
      {
        title: '业务城市',
        index: 'city_name',
      },
      {
        title: '公司省份',
        index: 'province_name',
      }
    ],
    showTable: [
      {
        title: 'ID',
        index: 'id',
      },
      {
        title: '开户人名',
        index: 'name',
      },
      {
        title: '业务省份',
        index: 'reg_province_name',
      },
      {
        title: '业务城市',
        index: 'city_name',
      }
    ],
  }, config);
}

/**
 * ERP客户选择
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function ufCustomerConfig(config): selectModal {
  return assign(<selectModal>{
    url: '/uf/sync/customer/list',
    modalSize: 'xl',
    resProcess: (data) => {
      data.forEach((item) => {
        item.province_name = []
        if (item.customers.length > 0) {
          item.customers.forEach(ele => {
            item.province_name.push(ele.province_name)
          });
        }
      });
      return data;
    },
    columns: [
      {
        type: 'radio',
        title: 'ID',
        index: 'id'
      },
      {
        title: '业务员名称',
        index: 'name',
      },
      {
        title: '身份证号码',
        index: 'idcard',
      },
      {
        title: '省份',
        index: 'provinces_text',
      },
      {
        title: 'NCC编码',
        index: 'ncc.code',
      },
    ],
  }, config);
}

/**
 * 授课人
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function lecturerConfig(config): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/conferences_pc/get_lecturer_list',
      modalSize: 'md',
      columns: [
        {
          type: 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '姓名',
          index: 'name',
          icon: {
            iconName: 'idcard',
            isShow: item => item.formal == 1,
          },
        },
        {
          title: '部门',
          index: 'dept_name',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '姓名',
          index: 'name',
        },
        {
          title: '部门',
          index: 'dept_name',
        },
      ],
    },
    config,
  );
}

/**
 * 授课人
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function marketConfig(config): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/conferences_pc/get_user_list',
      modalSize: 'md',
      columns: [
        {
          type: 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '姓名',
          index: 'name',
          icon: {
            iconName: 'idcard',
            isShow: item => item.formal == 1,
          },
        },
        {
          title: '部门',
          index: 'dept_name',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '姓名',
          index: 'name',
        },
        {
          title: '部门',
          index: 'dept_name',
        },
      ],
    },
    config,
  );
}

/**
 * 拜访客户选择 类型1
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function customerVisitConfig(config): selectModal {
  return assign(<selectModal>{
    url: '/sales_behavior/customer_visit/pc/customer?is_my=1',
    modalSize: 'md',
    columns: [
      {
        type: 'radio',
        title: 'ID',
        index: 'id',
      },
      {
        title: '客户姓名',
        index: 'name',
        icon: {
          iconName: 'idcard',
          isShow: item => item.formal == 1,
        },
      },
      {
        title: '业务省份',
        index: 'reg_province_name',
      },
      {
        title: '业务城市',
        index: 'city_name',
      },
      {
        title: '公司省份',
        index: 'province_name',
      }
    ],
    showTable: [
      {
        title: 'ID',
        index: 'id',
      },
      {
        title: '开户人名',
        index: 'name',
      },
      {
        title: '业务省份',
        index: 'province_name',
      },
      {
        title: '业务城市',
        index: 'city_name',
      }
    ],
  }, config);
}
/**
 * 拜访客户选择 类型2
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function contactVisitConfig(config): selectModal {
  return assign(<selectModal>{
    url: '/sales_behavior/customer_visit/pc/contact',
    modalSize: 'md',
    columns: [
      {
        type: 'radio',
        title: 'ID',
        index: 'id',
      },
      {
        title: '推广人',
        index: 'name',
        icon: {
          iconName: 'idcard',
          isShow: item => item.formal == 1,
        },
      },
      {
        title: '业务省份',
        index: 'customer.province_name',
      },
      {
        title: '业务城市',
        index: 'customer.city_name',
      },
    ],
    showTable: [
      {
        title: 'ID',
        index: 'id',
      },
      {
        title: '开户人名',
        index: 'name',
      },
      {
        title: '业务省份',
        index: 'customer.province_name',
      },
      {
        title: '业务城市',
        index: 'customer.city_name',
      },
    ],
  }, config);
}

/**
 * 医院协访 区域负责人
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function collaborativeVisitConfig(config): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/hospital_collaborative_visit/pc/user_list',
      modalSize: 'md',
      columns: [
        {
          type: 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '姓名',
          index: 'name',
          icon: {
            iconName: 'idcard',
            isShow: item => item.formal == 1,
          },
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '姓名',
          index: 'name',
        },
      ],
    },
    config,
  );
}

/**
 * SG认款 打款人列表
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function payerListConfig(config): selectModal {
  return assign(
    <selectModal>{
      url: '/sg/payer/list',
      modalSize: 'md',
      columns: [
        {
          type: 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '所属公司',
          index: 'sys_company.name',
        },
        {
          title: '打款人',
          index: 'name',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '所属公司',
          index: 'sys_company.name',
        },
        {
          title: '打款人',
          index: 'name',
        },
      ],
    },
    config,
  );
}
/**
 * 打款人项目单元选择
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function projectUnitConfig(config): selectModal {
  return assign(<selectModal>{
    url: '/ncc/project-unit/select',
    modalSize: 'md',
    columns: [
      {
        type: 'radio',
        title: 'ID',
        index: 'id',
      },
      {
        title: '名称',
        index: 'name',
      }
    ]
  }, config);
}


/**
 * 获取可选流向列表
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function getDrugFlowConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/centralized_procurement/settlement/get_drug_flow_list',
    modalSize: 1400,
    rowClassName: (item, i) => {
      return i % 2 ? `even` : '';
    },
    resProcess: (data) => {
      data.forEach((item) => {
        item.name = item.id
      });
      return data;
    },
    params: {},
    filterName: 'id',
    columns: [
      {
        type: type ? type : 'radio',
        title: 'ID',
        index: 'id',
      },
      {
        title: '流向ID',
        index: 'id',
      },
      {
        title: '区域经理',
        index: 'creator.name',
      },
      {
        title: '部门',
        index: 'creator.dept_name',
      },
      {
        title: '业务员',
        index: 'customer.name',
      },
      {
        title: '省份',
        index: 'province',
      },
      {
        title: '城市',
        index: 'city',
      },
      {
        title: '流向',
        index: 'flow_type_name',
      },
      {
        title: '配送公司',
        index: 'delivery_company',
        format: (item) => {
          return `<span class="gray-400 pr-xs">${item.delivery_company_id}</span> ${item.delivery_company}`;
        }
      },
      {
        title: '配送日期',
        index: 'delivery_date',
      },
      {
        title: '终端名称',
        index: 'terminal_name',
        format: (item) => {
          return `<span class="gray-400 pr-xs">${item.terminal_id}</span> ${item.terminal_name}`;
        }
      },
      {
        title: '货品ID',
        index: 'goods_id',
      },
      {
        title: '货品名称',
        index: 'goods_name',
      },
      {
        title: '货品规格',
        index: 'goods_type',
      },
      {
        title: '货品批号',
        index: 'fhd.cbatch',
      },
      {
        title: '流向数量',
        index: 'quantity',
      },
      {
        title: '销售申请单号',
        index: 'sale_request_id',
      }
    ],
    showTable: [
      {
        title: '终端ID',
        index: 'terminal_id',
      },
      {
        title: '终端名称',
        index: 'terminal_name',
      },
    ],
  }, config);
}
/**
 * 获取历史结算单向列表
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function getSettlementDtlConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/centralized_procurement/settlement/get_js_settlement_dtl_list',
    modalSize: 1400,
    rowClassName: (item, i) => {
      return i % 2 ? `even` : '';
    },
    resProcess: (data) => {
      data.forEach((item) => {
        item.name = item.id
      });
      return data;
    },
    params: {},
    filterName: 'id',
    columns: [
      {
        type: type ? type : 'radio',
        title: 'ID',
        index: 'id',
      },
      {
        title: '结算主单ID',
        index: 'settlement_id',
      },
      {
        title: '流向ID',
        index: 'drug_flow_formal_id',
      },
      {
        title: '配送日期',
        index: 'drug_flow.delivery_date',
      },
      {
        title: '配送公司',
        index: 'delivery_company',
        format: (item) => {
          return `<span class="gray-400 pr-xs">${item.drug_flow.delivery_company_id}</span> ${item.drug_flow.delivery_company}`;
        }
      },
      {
        title: '终端名称',
        index: 'terminal_name',
        format: (item) => {
          return `<span class="gray-400 pr-xs">${item.drug_flow.terminal_id}</span> ${item.drug_flow.terminal_name}`;
        }
      },
      {
        title: '货品ID',
        index: 'drug_flow.goods_id',
      },
      {
        title: '货品名称',
        index: 'drug_flow.goods_name',
      },
      {
        title: '货品规格',
        index: 'drug_flow.goods_type',
      },
      {
        title: '发货单ID',
        index: 'drug_flow.fhd.id',
      },
      {
        title: '销售申请单号',
        index: 'drug_flow.sale_request_id',
      },
      {
        title: '货品批号',
        index: 'drug_flow.fhd.cbatch',
      },
      {
        title: '未达量JS系数',
        index: 'task_terminal.rat',
      },
      {
        title: '基外价',
        index: 'task_terminal.task_goods.outside_basis_price',
      },
      {
        title: '基外JS数量',
        index: 'promotion_sales',
      },
    ],
    showTable: [
      {
        title: '终端ID',
        index: 'drug_flow.terminal_id',
      },
      {
        title: '终端名称',
        index: 'drug_flow.terminal_name',
      },
    ],
  }, config);
}
