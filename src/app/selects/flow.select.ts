import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 流向选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function flowConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/drug_flow/formal/list_by_area',
      modalSize: 1200,
      filterName: 'id',
      resProcess: (data) => {
        data.forEach((item) => {
          item.name = item.id;
          item.flow_id = item.id;
          item.disabled = item.disabled || item.msg ? true : false
          item.id = `${item.id}${item.promoter_id}`
        });
        return data;
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: '主键ID',
          index: 'id',
          fixed: 'left',
          width: '110px',
        },
        {
          title: '流向ID',
          index: 'flow_id',
          width: '60px',
        },
        {
          title: '配送商业',
          index: 'delivery_company',
          format: item => {
            return `${item.delivery_company_id} ${item.delivery_company} ${item.msg ? `<span class="red">${item.msg}</span>` : ''}`;
          },
        },
        {
          title: '终端名称',
          index: 'terminal',
          format: item => {
            return `<span class="pr-xs gray-400">${item.terminal_id}</span> [${item.terminal_type_name}] ${item.terminal_name}`;
          },
        },
        {
          title: '推广人',
          index: 'promoter',
          format: item => {
            return item.promoter ? `${item.promoter_id} ${item.promoter.name}` : '无推广人';
          },
        },
        {
          title: '货品名称',
          index: 'goods',
          format: item => {
            return item.goods ? `${item.goods.id} ${item.goods.name}` : '无货品信息';
          },
        },
        {
          title: '货品规格',
          index: 'goods.type',
        },
        {
          title: '销售申请单号',
          index: 'sale_request_id',
        },
        {
          title: '销售日期',
          index: 'delivery_date',
          width: '100px',
        },
        {
          title: '批号',
          index: 'goods_package',
        },
        {
          title: '流向数量',
          index: 'quantity',
        },
        {
          title: '可结数量',
          index: 'settlement_qty',
        }
      ],
      showTable: [
        {
          title: 'ID',
          index: 'flow_id',
        },
        {
          title: '配送商业',
          index: 'delivery_company',
        },
        {
          title: '终端名称',
          index: 'terminal_name',
        },
        {
          title: '货品名称',
          index: 'goods.name',
        },
      ],
    },
    config,
  );
}
