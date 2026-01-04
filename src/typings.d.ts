
// G2
declare var G2: any;
declare var DataSet: any;
declare var Slider: any;

declare module 'qrious' {
  export default class QRious {
    constructor(options?: {
      value?: string;
      size?: number;
      background?: string;
      foreground?: string;
      level?: string;
      mime?: string;
      padding?: number | null;
    });
    toDataURL(mime?: string): string;
  }
}
