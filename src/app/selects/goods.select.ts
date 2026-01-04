import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 货品基本信息选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function goodsDataConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/goods/data/select',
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
        },
        {
          title: '货品名称',
          index: 'name',
        },
        {
          title: '规格',
          index: 'type',
        },
        {
          title: '所属公司',
          index: 'sys_company_name',
        },
        {
          title: '包装量',
          index: 'rel',
        },
        {
          title: '单位',
          index: 'unit',
          format: item => {
            return `${item.unit} ${item.status == 0 ? '禁用' : ''}`;
          },
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '货品名称',
          index: 'name',
        },
        {
          title: '规格',
          index: 'type',
        },
        {
          title: '所属公司',
          index: 'sys_company_name',
        },
      ],
    },
    config,
  );
}

/**
 * ncc 物料选择(货品)
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function nccMaterailConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/ncc/material/select',
    modalSize: 1100,
    columns: [
      { type: type ? type : 'checkbox', title: 'ID', index: 'id' },
      { title: '物料名称', index: 'name' },
      { title: '物料编码', index: 'ncc.code' },
      { title: '规格', index: 'type' },
      { title: '单位', index: 'unit' },
      { title: '备注', index: 'memo' },
    ],
    showTable: [
      { title: '名称', index: 'name' },
      { title: '编码', index: 'ncc.code' },
      { title: '规格', index: 'type' },
    ],
  }, config);
};

/**
 * 部门货品信息选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function goodsDgConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/goods/dg/select',
      modalSize: 'lg',
      filterId: 'goods.id',
      filterName: 'goods.name',
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'goods.id',
        },
        {
          title: '货品名称',
          index: 'goods.name',
        },
        {
          title: '规格',
          index: 'goods.type',
        },
        {
          title: '所属公司',
          index: 'goods.sys_company_name',
        },
        {
          title: '部门信息',
          index: 'goods_dept.name',
        },
        {
          title: '包装量',
          index: 'goods.rel',
        },
        {
          title: '单位',
          index: 'goods.unit',
          format: item => {
            return `${item.goods.unit} ${item.goods.status == 0 ? '禁用' : ''}`;
          },
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'goods.id',
        },
        {
          title: '货品名称',
          index: 'goods.name',
        },
        {
          title: '规格',
          index: 'goods.type',
        },
        {
          title: '所属公司',
          index: 'goods.sys_company_name',
        },
      ],
    },
    config,
  );
}

/**
 * 货品价格选择
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function goodsPriceConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/price/select',
      modalSize: 1000,
      attr: 'goods',
      rowClassName: (item, i) => {
        item.disabled = item.goods.status == 0 || item.dept_goods.status == 0 || item.goods.delivery_company_is_lock || item.dept_goods.disable_tips != ''
        const isdisabled = item.goods.status == 0 || item.dept_goods.status == 0 || item.goods.delivery_company_is_lock || item.dept_goods.disable_tips != '' ? 'gray-400' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '货品ID',
          index: 'goods.id',
          format: item => {
            return `${item.goods.id} <span class="red">${item.dept_goods.disable_tips} ${item.goods.delivery_company_is_lock ? '商业公司中锁定该货品不可发货' : ''} </span>`;
          },
        },
        {
          title: '货品名称',
          index: 'goods.name',
        },
        {
          title: '规格',
          index: 'goods.type',
        },
        {
          title: '申请价',
          index: 'price',
        },
        {
          title: 'JS价',
          index: 'deal_price',
        },
        {
          title: '创建人',
          index: 'creator.name',
        },
      ],
      showTable: [
        {
          title: '货品ID',
          index: 'goods.id',
        },
        {
          title: '货品名称',
          index: 'goods.name',
        },
        {
          title: '规格',
          index: 'goods.type',
        },
        {
          title: '包装量',
          index: 'goods.rel',
        },
      ],
    },
    config,
  );
}

/**
 * 学术会议货品信息选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function goodsListConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/conferences_pc/goods_list',
      modalSize: 500,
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
          title: '货品名称',
          index: 'name',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '货品名称',
          index: 'name',
        },
      ],
    },
    config,
  );
}


/**
 * 医院开发货品信息选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function hospitalDevGoodsListConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/hospital_dev_pc/goods_list',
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
          title: '所属公司',
          index: 'sys_company.name',
        },
        {
          title: '产品名称',
          index: 'name',
        },
        {
          title: '规格',
          index: 'type',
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
          title: '产品名称',
          index: 'name',
        },
        {
          title: '规格',
          index: 'type',
        },
      ],
    },
    config,
  );
}

/**
 * 医院开发部门货品信息选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function deptGoodsSelectConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/customer_visit/pc/get_dept_goods',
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
          title: '产品名称',
          index: 'name',
        },
        {
          title: '规格',
          index: 'type',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '产品名称',
          index: 'name',
        },
        {
          title: '规格',
          index: 'type',
        },
      ],
    },
    config,
  );
}


/**
 * 窜货处理选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function fleeingGoodsConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/fleeing-goods/apply/select?name=1',
      modalSize: 'lg',
      filterId: 'id',
      filterName: 'id',
      rowClassName: (i) => {
        return i % 2 ? 'even' : "";
      },
      columns: [
        {
          type: type ? type : 'checkbox',
          title: 'ID',
          index: 'id',
        },
        {
          title: '窜货申请ID',
          index: 'apply_id',
        },
        {
          title: '序号',
          index: 'id',
        },
        {
          title: '货品名称', index: 'goods',
          format: (item) => {
            return `<span class="pr-xs gray-400">${item.goods_id}</span> <span>${item.goods.name}</span>`;
          }
        },
        {
          title: '货品规格',
          index: 'goods.name',
        },
        {
          title: '批号',
          index: 'batch_no',
        },
        {
          title: '箱码',
          index: 's_batch_no',
        },
        {
          title: '盒码',
          index: 'box_code',
        },
        {
          title: '发货单号',
          index: 'sale_request_id',
        },
        {
          title: '发货日期',
          index: 'ddate',
        },
      ],
      showTable: [],
    },
    config,
  );
}

/**
 * 货品基本信息选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function goodsClassConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/goods/class/list',
      modalSize: 'md',
      rowClassName: (i) => {
        return i % 2 ? `even` : '';
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '所属公司',
          index: 'sys_company.name',
        },
        {
          title: '名称',
          index: 'name',
        },
        {
          title: '剂型',
          index: 'type_text',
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
          title: '名称',
          index: 'name',
        },
        {
          title: '剂型',
          index: 'type_text',
        },
      ],
    },
    config,
  );
}

/**
 * pc货品基本信息选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function goodsDataListConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/goods/data/list',
      modalSize: 'md',
      rowClassName: (i) => {
        return i % 2 ? `even` : '';
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '名称',
          index: 'name',
        },
        {
          title: '规格',
          index: 'type',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '名称',
          index: 'name',
        },
        {
          title: '规格',
          index: 'type',
        },
      ],
    },
    config,
  );
}


/**
 * 货品库存list
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function goodsStockConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/goods/stock/select',
    modalSize: 1200,
    resProcess: (data) => {
      data.forEach((item) => {
        item.name = item.material.name
        item.id = item.material.id
      });
      return data;
    },
    attr: 'material',
    columns: [
      { type: type ? type : 'checkbox', title: 'ID', index: 'material.id' },
      { title: '所属公司', index: 'organize.name' },
      { title: '仓库编码', index: 'stocode' },
      { title: '仓库名称', index: 'storehouse.name' },
      { title: '存货编码', index: 'material.ncc.code' },
      { title: '存货名称', index: 'material.name' },
      { title: '规格型号', index: 'material.type' },
      { title: '单位', index: 'material.unit' },
      { title: '批号', index: 'vbatchcode' },
      { title: '生产日期', index: 'dproducedate' },
      { title: '失效日期', index: 'dvalidate' },
      { title: '现存量', index: 'onhandnum' },
      { title: '可用量', index: 'atpnum' },
    ],
  }, config);
};

/**
 * 客户价格货品信息选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function priceGoodsDgConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/goods/dg/select',
      modalSize: 1000,
      filterName: 'goods.name',
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'goods.id',
        },
        {
          title: '货品名称',
          index: 'goods.name',
        },
        {
          title: '规格',
          index: 'goods.type',
        },
        {
          title: '所属公司',
          index: 'goods.sys_company_name',
        },
        {
          title: '部门信息',
          index: 'goods_dept.name',
        },
        {
          title: '包装量',
          index: 'goods.rel',
        },
        {
          title: '单位',
          index: 'goods.unit',
          format: item => {
            return `${item.goods.unit} ${item.goods.status == 0 ? '禁用' : ''}`;
          },
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'goods.id',
        },
        {
          title: '货品名称',
          index: 'goods.name',
        },
        {
          title: '规格',
          index: 'goods.type',
        },
        {
          title: '部门信息',
          index: 'goods_dept.name',
        },
        {
          title: '所属公司',
          index: 'goods.sys_company_name',
        },
      ],
    },
    config,
  );
}
/**
 * 货品品类信息选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function goodsClassSelectConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/goods/class/select',
      modalSize: 'md',
      rowClassName: (i) => {
        return i % 2 ? `even` : '';
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '所属公司',
          index: 'sys_company.name',
        },
        {
          title: '名称',
          index: 'name',
        },
        {
          title: '剂型',
          index: 'type_text',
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
          title: '名称',
          index: 'name',
        },
        {
          title: '剂型',
          index: 'type_text',
        },
      ],
    },
    config,
  );
}
