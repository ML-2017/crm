import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 还借支发货单选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function paymentJzdConfig(config): selectModal {
  return assign(<selectModal>{
    url: '/payment/jzd/list',
    modalSize: 1400,
    rowClassName: (item, i) => {
      return i % 2 ? `even` : '';
    },
    params: {},
    filterId: 'id',
    filterName: 'cfhsqh',
    columns: [
      {
        type: 'radio',
        title: 'ID',
        index: 'id',
      },
      {
        title: '申请单号',
        index: 'cfhsqh',
      },
      {
        title: '客户名称',
        index: 'ccusname',
        format: (item) => {
          return `<span class="gray-400 pr-xs">${item.ccuscode}</span> ${item.ccusname}`;
        }
      },
      {
        title: '业务员',
        index: 'cpersonname',
        format: (item) => {
          return `<span class="gray-400 pr-xs">${item.cpersoncode}</span> ${item.cpersonname}`;
        }
      },
      {
        title: '区域经理',
        index: 'cstname',
        format: (item) => {
          return `<span class="gray-400 pr-xs">${item.cstcode}</span> ${item.cstname}`;
        }
      },
      {
        title: '交易日期',
        index: 'ddate',
      },
      {
        title: '借支类型',
        index: 'cjztype',
      },
      {
        title: '审核人',
        index: 'cverifyer',
      },
      {
        title: '营销未认款金额',
        index: 'iwrkMoney',
      },
      {
        title: '未核销金额',
        index: 'iwcxmoney',
      },
    ],
    showTable: [
      {
        title: 'ID',
        index: 'id',
      },
      {
        title: '发货申请单号',
        index: 'cfhsqh',
      },
      {
        title: '客户名称',
        index: 'ccusname',
      },
    ],
  }, config);
}

/**
 * 发货单选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function fhdListConfig(config): selectModal {
  return assign(<selectModal>{
    url: '/uf/sync/fhd/list',
    modalSize: 1400,
    rowClassName: (item, i) => {
      return i % 2 ? `even` : '';
    },
    params: {},
    filterId: 'id',
    filterName: 'sale_request_id',
    columns: [
      {
        type: 'radio',
        title: 'ID',
        index: 'id',
      },
      {
        title: '手写单号',
        index: 'sale_request_id',
      },
      {
        title: '开单人',
        index: 'cpersonname',
        format: (item) => {
          return `<span class="gray-400 pr-xs">${item.cpersoncode}</span> <span class="gray-400 pr-xs">${item.cpersonname}</span> ${item.cdepname}`;
        }
      },
      {
        title: '客户',
        index: 'cstname',
      },
      {
        title: '商业公司',
        index: 'ccusname',
      },
      {
        title: '发货单',
        index: 'cdlcode',
      },
      {
        title: '产品名称',
        index: 'cinvname',
      },
      {
        title: '规格',
        index: 'cinvstd',
      },
      {
        title: '件数',
        index: 'iquantity',
      },
    ],
    showTable: [
      {
        title: '开单人',
        index: 'cpersonname',
        format: (item) => {
          return `<span class="gray-400 pr-xs">${item.cpersoncode}</span> <span class="gray-400 pr-xs">${item.cpersonname}</span> ${item.cdepname}`;
        }
      },
      {
        title: '客户',
        index: 'cstname',
      },
      {
        title: '商业公司',
        index: 'ccusname',
      },
      {
        title: '发货单',
        index: 'cdlcode',
      },
      {
        title: '产品名称',
        index: 'cinvname',
      },
      {
        title: '规格',
        index: 'cinvstd',
      },
    ],
  }, config);
}