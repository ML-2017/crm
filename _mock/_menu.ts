import { MockRequest, MockStatusError } from '@delon/mock';
// import { chunk, indexOf } from 'lodash';
// TIPS: mockjs 一些优化细节见：http://ng-alain.com/docs/mock
interface MenuMockData {
    icon?: string,
    title: string,
    key: string,
    link: string,
    children?: MenuMockData,
}
class MenuMock {
    private dataList: Array<MenuMockData>;
    constructor(private data: Array<MenuMockData>) {
        this.dataList = this.data;
    }

    addData(data: MenuMockData) {
        this.dataList.push(data);
    }
    
    getData(): Array<MenuMockData> {
        return this.dataList;
    }
    
    edit(key: number) {
        return this.dataList.filter(<MenuMockData>(item) => item.id == key);
    }

    save(body: MenuMockData) {
        if(body.key) {
            this.dataList.forEach((item, key) => {
                if(item.key == body.key) {
                    this.dataList[key] = body;
                }
            });
        } else {
            this.dataList.push(Object.assign({id: Math.random()}, body));
        }
    } 

    remove(key: number) {
        this.dataList.forEach(<MenuMockData>(item, key) => {
            if (item.id === key) {
                this.dataList.splice(key, 1);
            }
        });
    }
}

let menuData = <MenuMockData[]>[
    {
        icon: '',
        title: '面板',
        link: '/menu/list',
        key: '01',
    }, {
       icon: '',
       title: '基础信息',
       link: '/menu/list', 
       key: '02',
       children: [
           {
               icon: '',
               title: '客户管理',
               link: '',
               key: '03',
           }, {
                icon: '',
                title: '货品基本信息',
                link: '',
                key: '04',
            }, {
                icon: '',
                title: '医院维护',
                link: '',
                key: '05',
            }, {
                icon: '',
                title: '生产厂家',
                link: '',
                key: '06',
            }, {
                icon: '',
                title: '部门货品信息',
                link: '',
                key: '07',
                children: [
                    {
                        icon: '',
                        title: '部门信息',
                        link: '',
                        key: '08',
                    }, {
                        icon: '',
                        title: '货品信息',
                        linik: '',
                        key: '09',
                    }
                ],
            }, {
                icon: '',
                title: '区域管理',
                link: '',
                key: '10',
                children: [
                    {
                        icon: '',
                        title: '省',
                        link: '',
                        key: '11',
                    }, {
                        icon: '',
                        title: '市',
                        link: '',
                        key: '12',
                    }, {
                        icon: '',
                        title: '县',
                        link: '',
                        key: '13',
                    }
                ],
            }, {
                icon: '',
                title: '别名管理',
                link: '',
                key: '14',
                children: [
                    {
                        icon: '',
                        title: '别名分类 ',
                        link: '',
                        key: '15',
                    }, {
                        icon: '',
                        title: '别名记录',
                        link: '',
                        key: '16',
                    }
                ],
            }, {
                icon: '',
                title: '快递公司',
                link: '',
                key: '17',
            }, {
                icon: '',
                title: '电子档案',
                link: '',
                key: '18',
            }
       ]
    }, {
        icon: '',
        title: '营销管理',
        link: '',
        key: '19',
        children: [
            {
                icon: '',
                title: '客户联系人',
                link: '',
                key: '20',
            }, 
            {
                icon: '',
                title: '客户商机',
                link: '',
                key: '21',
            }, 
            {
                icon: '',
                title: '价格申请',
                link: '',
                key: '22',
            }, 
            {
                icon: '',
                title: '客户价格',
                link: '',
                key: '23',
            }, 
            {
                icon: '',
                title: '销售申请',
                link: '',
                key: '24',
            }, 
            {
                icon: '',
                title: '销售协议',
                link: '',
                key: '25',
            }, 
            {
                icon: '',
                title: '药店网络',
                link: '',
                key: '26',
            }, 
            {
                icon: '',
                title: '医院网络',
                link: '',
                key: '27',
            }, {
                icon: '',
                title: '快递信息',
                link: '',
                key: '28',
            }, 
            {
                icon: '',
                title: '备案申请',
                link: '',
                key: '29',
            }, 
        ]
    }, {
        icon: '',
        title: '认款管理',
        link: '',
        key: '30',
        children: [
            {
                icon: '',
                title: '电汇认款',
                link: '',
                key: '31',
            }, {
                icon: '',
                title: '电汇认款列表',
                link: '',
                key: '32',
            }, {
                icon: '',
                title: '货款核销',
                link: '',
                key: '33',
            }, {
                icon: '',
                title: 'UF报表',
                link: '',
                key: '34',
                children: [
                    {
                        icon: '',
                        title: '资金余额表',
                        link: '',
                        key: '35',
                    }, {
                        icon: '',
                        title: '现在量报表',
                        link: '',
                        key: '36',
                    }, {
                        icon: '',
                        title: '借支单列表',
                        link: '',
                        key: '37',
                    },
                ],
            }, {
                icon: '',
                title: '承兑认款',
                link: '',
                key: '38',
            }, {
                icon: '',
                title: '承兑认款列表',
                link: '',
                key: '39',
            }, {
                icon: '',
                title: '其余额',
                link: '',
                key: '40',
            },
        ],
    }, {
        icon: '',
        title: 'ERP发货',
        link: '',
    }, {
        icon: '',
        title: '结算申请',
        link: '',
        key: '42',
        children: [
            {
                icon: '',
                title: '申请单',
                link: '',
                key: '43',
            }, {
                icon: '',
                title: '付款记录',
                link: '',
                key: '44',
            }, {
                icon: '',
                title: '付款明细',
                link: '',
                key: '45',
            }, {
                icon: '',
                title: '付款汇总',
                link: '',
                key: '46',
            }, {
                icon: '',
                title: '剩余尾款',
                link: '',
                key: '47',
            }, {
                icon: '',
                title: '尾款记录',
                link: '',
                key: '48',
            },
        ],
    }, {
        icon: '',
        title: '流向管理',
        link: '',
        key: '49',
        children: [
            {
                icon: '',
                title: '流向导入',
                link: '',
                key: '50',
            }, {
                icon: '',
                title: '正式流向',
                link: '',
                key: '51',
            }, {
                icon: '',
                title: '流向核实',
                link: '',
                key: '52',
            },
        ],
    }, {
        icon: '',
        title: '报表查看',
        link: '',
        key: '53',
        children: [
            {
                icon: '',
                title: '销售明细表',
                link: '',
                key: '54',
            }, {
                icon: '',
                title: '商机统计（月）',
                link: '',
                key: '55',
            }, {
                icon: '',
                title: '商机统计（周）',
                link: '',
                key: '56',
            }, {
                icon: '',
                title: '快递信息',
                link: '',
                key: '57',
            }, {
                icon: '',
                title: '备案明细表',
                link: '',
                key: '58',
            }, {
                icon: '',
                title: '已结算明细表',
                link: '',
                key: '59',
            }, {
                icon: '',
                title: '发货单回款结算表',
                link: '',
                key: '60',
            },
        ],
    }, {
        icon: '',
        title: '系统管理',
        link: '',
        key: '61',
        children: [
            {
                icon: '',
                title: '用户',
                link: '',
                key: '62',
            }, {
                icon: '',
                title: '角色',
                link: '',
                key: '63',
            }, {
                icon: '',
                title: '权限',
                link: '',
                key: '64',
            }, {
                icon: '',
                title: '组织架构',
                link: '',
                key: '65',
            }, {
                icon: '',
                title: '系统设置',
                link: '',
                key: '66',
            }, {
                icon: '',
                title: '系统参数',
                link: '',
                key: '67',
            }, {
                icon: '',
                title: '模块管理',
                link: '',
                key: '68',
            }, {
                icon: '',
                title: '审批流',
                link: '',
                key: '69',
            }, {
                icon: '',
                title: '资料转移',
                link: '',
                key: '70',
            },
        ],
    }, {
        icon: '',
        title: '其他',
        link: '',
        key: '71',
        children: [
            {
                icon: '',
                title: '菜单管理',
                link: '',
                key: '72',
            }, {
                icon: '',
                title: '菜单管理',
                link: '',
                key: '73',
            }
        ],
    }
];

let menu = new MenuMock(menuData);

export const MenuList = {
    // 获取数据
    'GET /sys/menu': () => { 
        return menu.getData();
    },
    // 获取数据
    'GET /sys/menu/edit/:id': (req: MockRequest) => {
        return menu.edit(req.params.id);
    },
    // 添加数据列表
    'POST /sys/menu/add': (req: MockRequest) => {
        console.log(req);
    },
    // 保存数据
    'POST /sys/menu/save': (req: MockRequest) => {
        menu.save(req.body);
    },
    // 删除数据
    'POST /sys/menu/remove': (req:MockRequest) => {
        if(req.body && req.body.id) {
            menu.remove(req.body.id);
        }
    },
    // 发送 Status 错误
    '/404': () => {
        throw new MockStatusError(404);
    },
};