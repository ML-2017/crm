import { MockRequest, MockStatusError } from '@delon/mock';
// import { chunk, indexOf } from 'lodash';
// TIPS: mockjs 一些优化细节见：http://ng-alain.com/docs/mock
interface ddlMockData {
    id: number,
    name: string,
    key: string,
    value: number,
}
class SystemParamMock {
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

let paramData = [];
let paramData1 = [];
for(let i=0; i < 1000; i++) {
    paramData.push({
        id: 1 + i,
        name: `${i}KA`,
        create: '2018-06-03 17:35:33',
        update: '2018-06-03 17:35:33',
    });
}
for(let i=0; i < 500; i++) {
    paramData1.push({
        code: 1 + i,
        name: `结算申请`,
        paramName: '汇款方式 - 承兑',
        paramVal: Math.random() * 2,
        identifying: 'jssq_hkfs_2',
        create: '2018-06-03 17:35:33',
        update: '2018-06-03 17:35:33',
    });
}

let paramCate = new SystemParamMock(paramData);
let paramList = new SystemParamMock(paramData1);

export const SystemParamType = {
    // 获取数据(参数类别))
    'GET /sys/param/catetory': () => {
        return paramCate.getData();
    },
    // 获取数据
    'GET /sys/param/edit/:id': (req: MockRequest) => {
        return paramCate.edit(req.params.id);
    },
    // 添加数据列表
    'POST /sys/param/add': (req: MockRequest) => {
        console.log(req);
    },
    // 保存数据
    'POST /sys/param/save': (req: MockRequest) => {
        paramCate.save(req.body);
    },
    // 删除数据
    'POST /sys/param/remove': (req:MockRequest) => {
        if(req.body && req.body.id) {
            paramCate.remove(req.body.id);
        }
    },
};
export const SystemParamList = {
    // 获取数据(参数列表)
    'GET /sys/param/list': () => {
        return paramList.getData();
    },
    // 获取数据
    'GET /sys/param/edit/:id': (req: MockRequest) => {
        return paramCate.edit(req.params.id);
    },
    // 添加数据列表
    'POST /sys/param/add': (req: MockRequest) => {
        console.log(req);
    },
    // 保存数据
    'POST /sys/param/save': (req: MockRequest) => {
        paramCate.save(req.body);
    },
    // 删除数据
    'POST /sys/param/remove': (req:MockRequest) => {
        if(req.body && req.body.id) {
            paramCate.remove(req.body.id);
        }
    },
};