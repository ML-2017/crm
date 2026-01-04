import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
    selector: 'fs-footer-layout',
    template: `<ng-content></ng-content>`,
    styles: [],
    host: {
        '[class.footer-layout]': 'true',
    },
})

export class FooterLayoutComponent implements OnInit, OnDestroy {
    constructor() {}

    ngOnInit(): void {}

    ngOnDestroy(): void {}
}