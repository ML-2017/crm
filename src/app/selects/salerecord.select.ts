import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 备案列表
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function salerecordConfig(config): selectModal {
  return assign(<selectModal>{
    url: '/sale_record/dtl/list-for-sale-request',
    modalSize: 'xl',
    filterName: 'id',
    columns: [
      { type: 'radio', title: '行号', index: 'id' },
      { title: '备案ID', index: 'sale_record_id' },
      {
        title: '货品名称',
        format: item => {
          return `<span class="pr-xs gray-400">${item.goods_id}</span> <span>${item.goods_name}</span>`;
        },
      },
      { title: '货品规格', index: 'goods_type' },
      { title: '出票价', index: 'ticket_price' },
      { title: '与客户JS价', index: 'deal_price' },
      { title: '一级推广供价', index: 'price_1' },
      { title: '二级推广供价', index: 'price_2' },
    ],
    showTable: [],
  },
    config,
  );
}

/**
 * 查询货品发货单（ncc版本）
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function saleRequestoodsConfig(config): selectModal {
  return assign(<selectModal>{
    url: '/sale_request/list_by_goods',
    modalSize: 'xl',
    filterName: 'id',
    columns: [
      { type: 'radio', title: '销售申请单ID', index: 'id' },
      { title: '发货日期', index: 'ddate' },
      { title: '批号小号', index: 'package' },
      { title: '所属公司', index: 'sys_company_name' },
      {
        title: '客户',
        format: item => {
          return `<span class="pr-xs gray-400">${item.customer_id}</span> <span>${item.customer.name}</span>`;
        },
      },
      {
        title: '配送公司',
        format: item => {
          return `<span class="pr-xs gray-400">${item.delivery_company_id}</span> <span>${item.company.name}</span>`;
        },
      },
      { title: '收货人', index: 'sendto_name' },
      {
        title: '区域经理',
        format: item => {
          return `<span class="pr-xs gray-400">${item.creator_id}</span> <span>${item.creator.name}</span>`;
        },
      },
      {
        title: '部门',
        format: item => {
          return `<span class="pr-xs gray-400">${item.dept_id}</span> <span>${item.dept.name}</span>`;
        },
      },
    ],
  },
    config,
  );
}

/**
 * 获取药师帮订单
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function ysbangOrderConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/ysbang/list',
      modalSize: 1300,
      filterId: 'id',
      filterName: 'order_id',
      attr: 'goods',
      rowClassName: (i) => {
        return i % 2 ? 'even' : '';
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'id',
          index: 'id',
        },
        { title: '订单号', index: 'order_id' },
        { title: '店铺名称', index: 'order_data.providerName' },
        { title: '客户', index: 'order_data.drugstoreName' },
        { title: '收货人电话', index: 'order_data.recvPhone' },
        {
          title: '收货地址', index: 'order_data.address',
          format: item => {
            return `<span class="text-truncate" style="max-width: 160px;display: inline-block;">${item.order_data.address}</span>`;
          },
        },
        {
          title: '货品信息', index: 'order_data',
          format: item => {
            if (item.order_data.drugInfo.length > 0) {
              let list = []
              item.order_data.drugInfo.forEach(ele => {
                list.push(
                  `<span>${ele.appName}</span>`
                )
              });
              return list.join('</br>')
            } else {
              return ""
            }
          },
        },
        {
          title: '数量', index: 'order_data',
          format: item => {
            if (item.order_data.drugInfo.length > 0) {
              let list = []
              item.order_data.drugInfo.forEach(ele => {
                list.push(
                  `<span>${ele.newQty}</span>`
                )
              });
              return list.join('</br>')
            } else {
              return ""
            }
          },
        },
        {
          title: '单价', index: 'order_data',
          format: item => {
            if (item.order_data.drugInfo.length > 0) {
              let list = []
              item.order_data.drugInfo.forEach(ele => {
                list.push(
                  `<span>${ele.price}</span>`
                )
              });
              return list.join('</br>')
            } else {
              return ""
            }
          },
        },
        {
          title: '金额', index: 'order_data',
          format: item => {
            if (item.order_data.drugInfo.length > 0) {
              let list = []
              item.order_data.drugInfo.forEach(ele => {
                list.push(
                  `<span>${ele.newAmount}</span>`
                )
              });
              return list.join('</br>')
            } else {
              return ""
            }
          },
        },
      ],
      showTable: [],
    },
    config,
  );
}


/**
 * 调整推广供价变更备案
 * @param {any} config 请求参数
 * @returns {selectModal}
 */
export function adjustPromotionalPricesConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sale_record/dtl/get_list_by_area',
      modalSize: 1000,
      resProcess: (data) => {
        data.forEach((item) => {
          item.name = item.id
        });
        return data;
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        { title: '备案ID', index: 'sale_record_id' },
        {
          title: '推广人', index: 'promoter',
          format: item => {
            return `<span class="pr-xs gray-400">${item.promoter_id}</span> <span>${item.promoter_name}</span>`;
          },
        },
        {
          title: '货品名称', index: 'goods',
          format: item => {
            return `<span class="pr-xs gray-400">${item.goods_id}</span> <span>${item.goods_name}</span>`;
          },
        },
        { title: '货品规格', index: 'goods_type' },
        { title: '一级推广供价', index: 'price_1' },
      ],
    },
    config,
  );
}
