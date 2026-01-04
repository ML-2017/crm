import { MockRequest, MockStatusError } from '@delon/mock';
// import { chunk, indexOf } from 'lodash';
// TIPS: mockjs 一些优化细节见：http://ng-alain.com/docs/mock
interface ddlMockData {
    id: number,
    name: string,
    key: string,
    value: number,
}
class ddlMock {
    private dataList: Array<ddlMockData>;
    constructor(private data: Array<ddlMockData>) {
        this.dataList = this.data;
    }

    addData(data: ddlMockData) {
        this.dataList.push(data);
    }
    
    getData(): Array<ddlMockData> {
        return this.dataList;
    }
    
    edit(id: number) {
        return this.dataList.filter(item => item.id == id);
    }

    save(body: ddlMockData) {
        if(body.id) {
            this.dataList.forEach((item, key) => {
                if(item.id == body.id) {
                    this.dataList[key] = body;
                }
            });
        } else {
            this.dataList.push(Object.assign({id: Math.random()}, body));
        }
    } 

    remove(id: number) {
        this.dataList.forEach((item, key) => {
            if (item.id === id) {
                this.dataList.splice(key, 1);
            }
        });
    }
}

let ddlData = [{
    id: 13,
    name: '主动来电',
    key: 'CUSTOMER.SOURCE',
    value: 1,
}, {
    id: 12,
    name: '客户转介绍',
    key: 'CUSTOMER.SOURCE',
    value: 7,
}, {
    id: 19,
    name: '商业公司挖掘',
    key: 'CUSTOMER.SOURCE',
    value: 3,
}, {
    id: 81,
    name: '药交会',
    key: 'CUSTOMER.SOURCE',
    value: 6,
}, {
    id: 71,
    name: '朋友介绍',
    key: 'CUSTOMER.SOURCE',
    value: 5,
}, {
    id: 16,
    name: '其它',
    key: 'CUSTOMER.SOURCE',
    value: 3,
}, {
    id: 15,
    name: '未确定',
    key: 'CUSTOMER.TERMINAL',
    value: 4,
}, {
    id: 14,
    name: 'OTC',
    key: 'CUSTOMER.TERMINAL',
    value: 3,
}, {
    id: 56,
    name: 'KA',
    key: 'CUSTOMER.TERMINAL',
    value: 3,
}, {
    id: 21,
    name: '临床',
    key: 'CUSTOMER.TERMINAL',
    value: 3,
}];
for(let i=0; i < 100; i++) {
    ddlData.push({
        id: 113 + i,
        name: `${i}KA`,
        key: `${i}CUSTOMER.TERMINAL`,
        value: 3 + i,
    });
}

let ddl = new ddlMock(ddlData);

export const DDL = {
    // 获取数据
    'GET /sys/ddl': () => { 
        return ddl.getData();
    },
    // 获取数据
    'GET /sys/ddl/edit/:id': (req: MockRequest) => {
        return ddl.edit(req.params.id);
    },
    // 添加数据列表
    'POST /sys/ddl/add': (req: MockRequest) => {
        console.log(req);
    },
    // 保存数据
    'POST /sys/ddl/save': (req: MockRequest) => {
        ddl.save(req.body);
    },
    // 删除数据
    'POST /sys/ddl/remove': (req:MockRequest) => {
        if(req.body && req.body.id) {
            ddl.remove(req.body.id);
        }
    },
    // 发送 Status 错误
    '/404': () => {
        throw new MockStatusError(404);
    },
};