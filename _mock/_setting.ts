import { MockRequest, MockStatusError } from '@delon/mock';
// TIPS: mockjs 一些优化细节见：http://ng-alain.com/docs/mock

function genData(params?: any) {
    return {
        data: [{
             title: '同步数据',
             value: 'synchro',
             children: [{
                 label: '同步',
                 value: 'synchro',
                 children: [{
                    label: '同步订单',
                    value: '同步订单',
                    checked: false,
                }, {
                    label: '同步销售经理',
                    value: '同步销售经理',
                    checked: false,
                    num: 6320,
               }, {
                    label: '同步客户',
                    value: '同步客户',
                    checked: false,
                    num: 2548,
               }, {
                    label: '同步配送公司',
                    value: '同步配送公司',
                    checked: false,
                    num: 4564,
               }],
             }, {
                 label: '刷新',
                 value: 'refurbish',
                 children: [{
                    label: '独立用户缓存',
                    value: '独立用户缓存',
                    checked: false,
                }, {
                    label: '菜单',
                    value: '菜单',
                    checked: false,
                }, {
                    label: '权限',
                    value: '权限',
                    checked: false,
                }, {
                    label: '用户',
                    value: '用户',
                    checked: false,
                }, {
                    label: '部门',
                    value: '部门',
                    checked: false,
                }, {
                    label: '系统选项',
                    value: '系统选项',
                    checked: false,
                }, {
                    label: '系统参数',
                    value: '系统参数',
                    checked: false,
                }, {
                    label: '销售申请',
                    value: '销售申请',
                    checked: false,
                }, {
                    label: '货品',
                    value: '货品',
                    checked: false,
                }, {
                    label: '客户',
                    value: '客户',
                    checked: false,
                }, {
                    label: '配送公司',
                    value: '配送公司',
                    checked: false,
                }, {
                    label: '省份',
                    value: '省份',
                    checked: false,
                }, {
                    label: '市区',
                    value: '市区',
                    checked: false,
                }, {
                    label: '县区',
                    value: '县区',
                    checked: false,
                }, {
                    label: '工厂',
                    value: '工厂',
                    checked: false,
                }, {
                    label: '同步发货单',
                    value: '同步发货单',
                    checked: false,
                }, {
                    label: 'ERP发货单',
                    value: 'ERP发货单',
                    checked: false,
                }, {
                    label: '流程属性',
                    value: '流程属性',
                    checked: false,
                }, {
                    label: '流程数据',
                    value: '流程数据',
                    checked: false,
                }],
             }],
             
        }, {
            title: '缓存',
            value: 'cache',
        }]
    };
}

export const SYSSETING = {
    '/sys/setting': (req: MockRequest) => genData(),
    // 发送 Status 错误
    '/404': () => {
        throw new MockStatusError(404);
    },
};