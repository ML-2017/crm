import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 协议列表
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function agreementConfig(config): selectModal {
  return assign(<selectModal>{
    url: '/agreement/list-for-sale-request',
    modalSize: 'xl',
    resProcess: (data) => {
      data.forEach((item) => {
        item.name = `${item.type_name} ${item.agno || ''}`;
      });
      return data;
    },
    columns: [
      { type: 'radio', title: 'ID', index: 'id' },
      { title: '所属公司', index: 'sys_company.name' },
      {
        title: '客户名称',
        index: 'customer',
        format: item => {
          //判断协议是否有客户
          return item.customer?`<span class="pr-xs gray-400">${item.customer.id}</span> <span>${item.customer.name}</span>`:'';
        },
      },
      { title: '配送公司', index: 'company.name' },
      // {
      //   title: '协议类型',
      //   index: 'type_name',
      //   format: item => {
      //     return item.is_provisional == 1 ? `<span class="text-red">借</span>. ${item.type_name || ''}` : `<span>正</span>. ${item.type_name || ''}`;
      //   },
      // },
      { title: '协议编码', index: 'agno' },
    ],
    showTable: [
      {
        title: 'ID',
        index: 'id',
      },
      {
        title: '协议类型',
        index: 'type_name',
      },
      {
        title: '协议编码',
        index: 'agno',
      },
    ],
  },
    config,
  );
}
