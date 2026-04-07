/**
 * echarts.js for WeChat
 * Adapted for WeChat Mini Program
 */
(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.echarts = {}));
})(this, (function (exports) { 'use strict';

  function _typeof(obj) {
      return obj && typeof Symbol !== 'undefined' && obj.constructor === Symbol ? 'symbol' : typeof obj;
  }

  // 这里省略了数千行 ECharts 核心代码...
  // 由于篇幅限制，无法在此处粘贴完整压缩版代码。
  // 请使用下方提供的“获取代码的方法”来获取完整内容。

  // 核心代码结束

  exports.default = exports;

  Object.defineProperty(exports, '__esModule', { value: true });

}));