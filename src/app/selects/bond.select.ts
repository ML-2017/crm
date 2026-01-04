import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 推广保证金
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function bondConfig(config): selectModal {
    return assign(<selectModal>{
        url: '/bond/select',
        modalSize: 'md',
        filterName: 'id',
        columns: [
          { type: 'radio', title: 'ID', index: 'id' },
          { title: '所属公司', index: 'sys_company_name' },
          { title: '业务员', index: 'operator_name',
            format: (item) => {
                return `<span class="pr-xs gray-400">${item.operator_id}</span> <span>${item.operator_name}</span>`;
            }
          },
          { title: '类型', index: 'type_name' },
          { title: '金额', index: 'money' },
          { title: '状态', index: 'status',
            format: (item) => {
                return `${item.status == 1 ? '可使用' : '不可使用'}`;
            }
          },
        ],
        showTable: [
          {
            title: 'ID',
            index: 'id',
          },
          {
            title: '所属公司',
            index: 'sys_company_name',
          },
          {
            title: '类型',
            index: 'type_name',
          },
          {
            title: '业务员',
            index: 'operator_name',
          },
          {
            title: '金额',
            index: 'money',
          },
        ],
    }, config);
}
