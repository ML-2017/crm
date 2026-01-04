import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';
import { deepGet } from '../utils/utils-function';

/**
 * 票折金额选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
// 快递信息
export function discountConfig(config, type?: 'checkbox' | 'radio'): selectModal {
    return assign(<selectModal>{
        url: '/ticket_discount/select',
        modalSize: 1200,
        columns: [
            { type: type ? type : 'radio', title: 'ID', index: 'id', fixed: 'left', width: '80px' },
            {
              title: '推广人',
              index: 'promoter.name',
              format: (item) => item.promoter ?
              `<span class="gray-400 pr-xs">${deepGet(item, 'promoter.id')}</span><span>${deepGet(item, 'promoter.name')}</span>` : ''
            },
            {
              title: '配送公司',
              index: 'company.name',
              format: (item) => `
              <span class="gray-400 pr-xs">${deepGet(item, 'company.id')}</span><span>${deepGet(item, 'company.name')}</span>
              `
            },
            {
              title: '货品',
              index: 'goods.name',
              format: (item) => `
              <span class="gray-400 pr-xs">${deepGet(item, 'goods.id')}</span><span>${deepGet(item, 'goods.name')}</span>
              `
            },
            { title: '货品规格', index: 'goods.type' },
            { title: '终端', index: 'terminal.name', format: (item) => terminalTpl(item) },
            { title: '扣率', index: 'js_rate' },
            { title: '票折类型', index: 'type_name' },
            { title: '余额', index: 'balance', statistical: 'sum' },
        ],
        showTable: [
            { title: 'ID', index: 'id' },
            { title: '部门', index: 'dept.name' },
            { title: '客户', index: 'customer.name' },
        ],
    }, config);
}

function terminalTpl(item): string {
    if (item.terminal_type == 0) {
      return null;
    } else if (item.terminal_type == 1) { // 医院
      if (item.hospital) {
        return `
        <span class="gray-400 pr-xs">${deepGet(item, 'hospital.id')}</span>
        <span class="blue pr-xs">医院</span>
        <span>${deepGet(item, 'hospital.name')}</span>
        `;
      } else {
        return null;
      }
    } else if (item.terminal_type == 2) { // 药店
      if (item.drugstore) {
        return `
        <span class="gray-400 pr-xs">${deepGet(item, 'drugstore.id')}</span>
        <span class="blue pr-xs">药店</span>
        <span>${deepGet(item, 'drugstore.name')}</span>
        `;
      } else {
        return null;
      }
    } else {
      if (!item.terminal) return '';
      return `
      <span class="blue pr-xs">${deepGet(item, 'terminal.type_name')}</span>
      <span class="gray-400 pr-xs">${deepGet(item, 'terminal.id')}</span>
      <span>${deepGet(item, 'terminal.name')}</span>
      `;
    }
}
