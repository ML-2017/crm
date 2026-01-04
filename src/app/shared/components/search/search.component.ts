import {
    Component,
    OnInit,
    Input,
    Output,
    EventEmitter,
    ViewChild } from '@angular/core';
import {
    SFSchema,
    SFButton,
    ErrorData,
    SFUISchemaItem,
    SFComponent } from '@delon/form';
import { windowResize } from '../../../utils/utils';

@Component({
    selector: 'fs-search',
    templateUrl: './search.component.html',
    styleUrls: ['./search.component.less'],
})

export class SearchComponent implements OnInit {
    private _spanCol: number;
    data: SFSchema;
    objcss: string | string[];
    uiConfig: SFUISchemaItem | SFUISchemaItem[];
    isDeploy: boolean = false;

    @ViewChild('sf', { static: true })
    sf: SFComponent;
    @Input()
    spanCol: number;
    @Input()
    layout: string;
    @Input()
    schema: SFSchema;
    @Input()
    ui: SFUISchemaItem | SFUISchemaItem[];
    @Input()
    formData: any;
    @Input()
    mode: string;
    @Input()
    button: SFButton | 'none';
    @Input()
    firstVisual: boolean;
    @Input()
    liveValidate: boolean;
    @Input()
    autocomplete: string;
    @Output()
    formChange = new EventEmitter<{}>();
    @Output()
    formSubmit = new EventEmitter<{}>();
    @Output()
    formReset = new EventEmitter<{}>();
    @Output()
    formError = new EventEmitter<ErrorData[]>();

    constructor() {}

    ngOnInit() {
        this._spanCol = this.spanCol ? this.spanCol : this.setCol();
        this.data = this.schema;
        this.layout = 'horizontal';
        this.mode = 'edit';
        this.button = null;
        this.firstVisual = true;
        this.liveValidate = false;
        this.autocomplete = null;
        this.setObjcss();

        windowResize.subscribe(() => {
            this.packUp();
            this.isShowArr();
        });

        if (!this.ui) {
            this.uiConfig = {
                '*': {
                    spanLabel: 7,
                    spanControl: 17,
                    grid: {
                        xs: {
                            span: 24,
                        },
                        sm: {
                            span: 24,
                        },
                        md: {
                            span: 12,
                        },
                        lg: {
                            span: 8,
                        },
                        xl: {
                            span: 8,
                        },
                        xxl: {
                            span: 6,
                        },
                    }
                },
            };
        } else {
            this.uiConfig = this.ui;
        }
    }

    /**
     * 根据窗口大小返回显示列数
     * @returns {number}
     */
    setCol(): number {
        const w: number = window.innerWidth;
        let s: number;
        if (w < 576) {
            s = 1;
        } else if (w >= 576 && w < 768) {
            s = 1;
        } else if (w >= 768 && w < 992) {
            s = 2;
        } else if (w >= 992 && w < 1200) {
            s = 3;
        } else if (w >= 1200 && w < 1600) {
            s = 3;
        } else if (w >= 1600) {
            s = 4;
        }
        return s;
    }

    /**
     * 检测屏幕响应
     * @returns {boolean}
     */
    isShowArr(): boolean {
        const keys: string[] = Object.keys(this.schema.properties);
        return (keys.length - this.setCol()) > 0 ? true : false;
    }

    /**
     * 设置CSS
     */
    setObjcss() {
        this.objcss = this.isDeploy ? 'search deploy' : 'search';
    }

    /**
     * 展开
     */
    deploy() {
        this.isDeploy = true;
        this.setObjcss();
        this.setCol();
    }

    /**
     * 收起
     */
    packUp() {
        this.isDeploy = false;
        this.setObjcss();
        this.setCol();
    }

    /**
     * 提交表单回调
     */
    onSubmit(data: any) {
        this.formSubmit.emit(data);
    }

    /**
     * 数据变更时回调
     */
    onChange(data: any) {
        this.formChange.emit(data);
    }

    /**
     * 重置表单回调
     */
    onReset(data: any) {
        this.sf.reset();
        this.formReset.emit(data);
    }

    /**
     * 表单校验错误信息
     */
    onError(error: ErrorData[]) {
        this.formError.emit(error);
    }
}
