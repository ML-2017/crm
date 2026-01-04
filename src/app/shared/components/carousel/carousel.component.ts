import { Component, OnInit, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { listenKey } from '../../../utils/utils';
import { NzCarouselComponent } from 'ng-zorro-antd';

interface carouselInterface {
    file_name: string;
    show_path: string;
}

@Component({
    selector: 'fs-carousel',
    templateUrl: './carousel.component.html',
    styleUrls: ['./carousel.component.less'],
})

export class CarouselComponent implements OnInit {
    @Input() isAutoplay: boolean;
    @Input() images: carouselInterface[] = [];
    @ViewChild('carousel', { static: true }) carousel: NzCarouselComponent;
    @Output() colseChange: EventEmitter<any> = new EventEmitter();

    constructor(private _http: _HttpClient) {}

    ngOnInit(): void {
        listenKey(37).subscribe(() => {
            this.carousel.pre();
        });
        listenKey(39).subscribe(() => {
            this.carousel.next();
        });
        listenKey(27).subscribe(() => {
            this.colse();
        });
        // this.getImg(this.images[9].show_path);
    }

    /**
     * 请求图片
     * @param {string} path
     */
    getImg(path: string): any {
        this._http.get(path).subscribe((res) => {
            console.log(res);
        });
    }

    /** 关闭附件弹层 */
    colse(): void {
        this.colseChange.emit('colse');
        this.carousel.ngOnDestroy();
    }

    /** 上一张 */
    prev(): void {
        this.carousel.pre();
    }

    /** 暂停/播放 */
    autoplay(): void {
        this.isAutoplay = !this.isAutoplay;
    }

    /** 下一张 */
    next(): void {
        this.carousel.next();
    }
}
