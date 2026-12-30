/*! fingrid-card 2.0.1 | MIT License */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i7 = decorators.length - 1, decorator; i7 >= 0; i7--)
    if (decorator = decorators[i7])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t3, e7, o6) {
    if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t3, this.t = e7;
  }
  get styleSheet() {
    let t3 = this.o;
    const s4 = this.t;
    if (e && void 0 === t3) {
      const e7 = void 0 !== s4 && 1 === s4.length;
      e7 && (t3 = o.get(s4)), void 0 === t3 && ((this.o = t3 = new CSSStyleSheet()).replaceSync(this.cssText), e7 && o.set(s4, t3));
    }
    return t3;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t3) => new n("string" == typeof t3 ? t3 : t3 + "", void 0, s);
var i = (t3, ...e7) => {
  const o6 = 1 === t3.length ? t3[0] : e7.reduce((e8, s4, o7) => e8 + ((t4) => {
    if (true === t4._$cssResult$) return t4.cssText;
    if ("number" == typeof t4) return t4;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t3[o7 + 1], t3[0]);
  return new n(o6, t3, s);
};
var S = (s4, o6) => {
  if (e) s4.adoptedStyleSheets = o6.map((t3) => t3 instanceof CSSStyleSheet ? t3 : t3.styleSheet);
  else for (const e7 of o6) {
    const o7 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e7.cssText, s4.appendChild(o7);
  }
};
var c = e ? (t3) => t3 : (t3) => t3 instanceof CSSStyleSheet ? ((t4) => {
  let e7 = "";
  for (const s4 of t4.cssRules) e7 += s4.cssText;
  return r(e7);
})(t3) : t3;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t3, s4) => t3;
var u = { toAttribute(t3, s4) {
  switch (s4) {
    case Boolean:
      t3 = t3 ? l : null;
      break;
    case Object:
    case Array:
      t3 = null == t3 ? t3 : JSON.stringify(t3);
  }
  return t3;
}, fromAttribute(t3, s4) {
  let i7 = t3;
  switch (s4) {
    case Boolean:
      i7 = null !== t3;
      break;
    case Number:
      i7 = null === t3 ? null : Number(t3);
      break;
    case Object:
    case Array:
      try {
        i7 = JSON.parse(t3);
      } catch (t4) {
        i7 = null;
      }
  }
  return i7;
} };
var f = (t3, s4) => !i2(t3, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t3) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t3);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t3, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t3) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t3, s4), !s4.noAccessor) {
      const i7 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t3, i7, s4);
      void 0 !== h3 && e2(this.prototype, t3, h3);
    }
  }
  static getPropertyDescriptor(t3, s4, i7) {
    const { get: e7, set: r6 } = h(this.prototype, t3) ?? { get() {
      return this[s4];
    }, set(t4) {
      this[s4] = t4;
    } };
    return { get: e7, set(s5) {
      const h3 = e7?.call(this);
      r6?.call(this, s5), this.requestUpdate(t3, h3, i7);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t3) {
    return this.elementProperties.get(t3) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t3 = n2(this);
    t3.finalize(), void 0 !== t3.l && (this.l = [...t3.l]), this.elementProperties = new Map(t3.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t4 = this.properties, s4 = [...r2(t4), ...o2(t4)];
      for (const i7 of s4) this.createProperty(i7, t4[i7]);
    }
    const t3 = this[Symbol.metadata];
    if (null !== t3) {
      const s4 = litPropertyMetadata.get(t3);
      if (void 0 !== s4) for (const [t4, i7] of s4) this.elementProperties.set(t4, i7);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t4, s4] of this.elementProperties) {
      const i7 = this._$Eu(t4, s4);
      void 0 !== i7 && this._$Eh.set(i7, t4);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i7 = [];
    if (Array.isArray(s4)) {
      const e7 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e7) i7.unshift(c(s5));
    } else void 0 !== s4 && i7.push(c(s4));
    return i7;
  }
  static _$Eu(t3, s4) {
    const i7 = s4.attribute;
    return false === i7 ? void 0 : "string" == typeof i7 ? i7 : "string" == typeof t3 ? t3.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t3) => t3(this));
  }
  addController(t3) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
  }
  removeController(t3) {
    this._$EO?.delete(t3);
  }
  _$E_() {
    const t3 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i7 of s4.keys()) this.hasOwnProperty(i7) && (t3.set(i7, this[i7]), delete this[i7]);
    t3.size > 0 && (this._$Ep = t3);
  }
  createRenderRoot() {
    const t3 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t3, this.constructor.elementStyles), t3;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t3) => t3.hostConnected?.());
  }
  enableUpdating(t3) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t3) => t3.hostDisconnected?.());
  }
  attributeChangedCallback(t3, s4, i7) {
    this._$AK(t3, i7);
  }
  _$ET(t3, s4) {
    const i7 = this.constructor.elementProperties.get(t3), e7 = this.constructor._$Eu(t3, i7);
    if (void 0 !== e7 && true === i7.reflect) {
      const h3 = (void 0 !== i7.converter?.toAttribute ? i7.converter : u).toAttribute(s4, i7.type);
      this._$Em = t3, null == h3 ? this.removeAttribute(e7) : this.setAttribute(e7, h3), this._$Em = null;
    }
  }
  _$AK(t3, s4) {
    const i7 = this.constructor, e7 = i7._$Eh.get(t3);
    if (void 0 !== e7 && this._$Em !== e7) {
      const t4 = i7.getPropertyOptions(e7), h3 = "function" == typeof t4.converter ? { fromAttribute: t4.converter } : void 0 !== t4.converter?.fromAttribute ? t4.converter : u;
      this._$Em = e7;
      const r6 = h3.fromAttribute(s4, t4.type);
      this[e7] = r6 ?? this._$Ej?.get(e7) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t3, s4, i7, e7 = false, h3) {
    if (void 0 !== t3) {
      const r6 = this.constructor;
      if (false === e7 && (h3 = this[t3]), i7 ?? (i7 = r6.getPropertyOptions(t3)), !((i7.hasChanged ?? f)(h3, s4) || i7.useDefault && i7.reflect && h3 === this._$Ej?.get(t3) && !this.hasAttribute(r6._$Eu(t3, i7)))) return;
      this.C(t3, s4, i7);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t3, s4, { useDefault: i7, reflect: e7, wrapped: h3 }, r6) {
    i7 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t3) && (this._$Ej.set(t3, r6 ?? s4 ?? this[t3]), true !== h3 || void 0 !== r6) || (this._$AL.has(t3) || (this.hasUpdated || i7 || (s4 = void 0), this._$AL.set(t3, s4)), true === e7 && this._$Em !== t3 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t3));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t4) {
      Promise.reject(t4);
    }
    const t3 = this.scheduleUpdate();
    return null != t3 && await t3, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t5, s5] of this._$Ep) this[t5] = s5;
        this._$Ep = void 0;
      }
      const t4 = this.constructor.elementProperties;
      if (t4.size > 0) for (const [s5, i7] of t4) {
        const { wrapped: t5 } = i7, e7 = this[s5];
        true !== t5 || this._$AL.has(s5) || void 0 === e7 || this.C(s5, void 0, i7, e7);
      }
    }
    let t3 = false;
    const s4 = this._$AL;
    try {
      t3 = this.shouldUpdate(s4), t3 ? (this.willUpdate(s4), this._$EO?.forEach((t4) => t4.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t3 = false, this._$EM(), s5;
    }
    t3 && this._$AE(s4);
  }
  willUpdate(t3) {
  }
  _$AE(t3) {
    this._$EO?.forEach((t4) => t4.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t3)), this.updated(t3);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t3) {
    return true;
  }
  update(t3) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t4) => this._$ET(t4, this[t4]))), this._$EM();
  }
  updated(t3) {
  }
  firstUpdated(t3) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t3) => t3;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t3) => t3 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
var u2 = Array.isArray;
var d2 = (t3) => u2(t3) || "function" == typeof t3?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t3) => (i7, ...s4) => ({ _$litType$: t3, strings: i7, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t3, i7) {
  if (!u2(t3) || !t3.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i7) : i7;
}
var N = (t3, i7) => {
  const s4 = t3.length - 1, e7 = [];
  let n5, l3 = 2 === i7 ? "<svg>" : 3 === i7 ? "<math>" : "", c4 = v;
  for (let i8 = 0; i8 < s4; i8++) {
    const s5 = t3[i8];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n5 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
    const x2 = c4 === p2 && t3[i8 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e7.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i8 : x2);
  }
  return [V(t3, l3 + (t3[s4] || "<?>") + (2 === i7 ? "</svg>" : 3 === i7 ? "</math>" : "")), e7];
};
var S2 = class _S {
  constructor({ strings: t3, _$litType$: i7 }, e7) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t3.length - 1, d3 = this.parts, [f3, v2] = N(t3, i7);
    if (this.el = _S.createElement(f3, e7), P.currentNode = this.el.content, 2 === i7 || 3 === i7) {
      const t4 = this.el.content.firstChild;
      t4.replaceWith(...t4.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t4 of r6.getAttributeNames()) if (t4.endsWith(h2)) {
          const i8 = v2[a3++], s4 = r6.getAttribute(t4).split(o3), e8 = /([.?@])?(.*)/.exec(i8);
          d3.push({ type: 1, index: l3, name: e8[2], strings: s4, ctor: "." === e8[1] ? I : "?" === e8[1] ? L : "@" === e8[1] ? z : H }), r6.removeAttribute(t4);
        } else t4.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t4));
        if (y2.test(r6.tagName)) {
          const t4 = r6.textContent.split(o3), i8 = t4.length - 1;
          if (i8 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i8; s4++) r6.append(t4[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t4[i8], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t4 = -1;
        for (; -1 !== (t4 = r6.data.indexOf(o3, t4 + 1)); ) d3.push({ type: 7, index: l3 }), t4 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t3, i7) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t3, s4;
  }
};
function M(t3, i7, s4 = t3, e7) {
  if (i7 === E) return i7;
  let h3 = void 0 !== e7 ? s4._$Co?.[e7] : s4._$Cl;
  const o6 = a2(i7) ? void 0 : i7._$litDirective$;
  return h3?.constructor !== o6 && (h3?._$AO?.(false), void 0 === o6 ? h3 = void 0 : (h3 = new o6(t3), h3._$AT(t3, s4, e7)), void 0 !== e7 ? (s4._$Co ?? (s4._$Co = []))[e7] = h3 : s4._$Cl = h3), void 0 !== h3 && (i7 = M(t3, h3._$AS(t3, i7.values), h3, e7)), i7;
}
var R = class {
  constructor(t3, i7) {
    this._$AV = [], this._$AN = void 0, this._$AD = t3, this._$AM = i7;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t3) {
    const { el: { content: i7 }, parts: s4 } = this._$AD, e7 = (t3?.creationScope ?? l2).importNode(i7, true);
    P.currentNode = e7;
    let h3 = P.nextNode(), o6 = 0, n5 = 0, r6 = s4[0];
    for (; void 0 !== r6; ) {
      if (o6 === r6.index) {
        let i8;
        2 === r6.type ? i8 = new k(h3, h3.nextSibling, this, t3) : 1 === r6.type ? i8 = new r6.ctor(h3, r6.name, r6.strings, this, t3) : 6 === r6.type && (i8 = new Z(h3, this, t3)), this._$AV.push(i8), r6 = s4[++n5];
      }
      o6 !== r6?.index && (h3 = P.nextNode(), o6++);
    }
    return P.currentNode = l2, e7;
  }
  p(t3) {
    let i7 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t3, s4, i7), i7 += s4.strings.length - 2) : s4._$AI(t3[i7])), i7++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t3, i7, s4, e7) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t3, this._$AB = i7, this._$AM = s4, this.options = e7, this._$Cv = e7?.isConnected ?? true;
  }
  get parentNode() {
    let t3 = this._$AA.parentNode;
    const i7 = this._$AM;
    return void 0 !== i7 && 11 === t3?.nodeType && (t3 = i7.parentNode), t3;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t3, i7 = this) {
    t3 = M(this, t3, i7), a2(t3) ? t3 === A || null == t3 || "" === t3 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t3 !== this._$AH && t3 !== E && this._(t3) : void 0 !== t3._$litType$ ? this.$(t3) : void 0 !== t3.nodeType ? this.T(t3) : d2(t3) ? this.k(t3) : this._(t3);
  }
  O(t3) {
    return this._$AA.parentNode.insertBefore(t3, this._$AB);
  }
  T(t3) {
    this._$AH !== t3 && (this._$AR(), this._$AH = this.O(t3));
  }
  _(t3) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t3 : this.T(l2.createTextNode(t3)), this._$AH = t3;
  }
  $(t3) {
    const { values: i7, _$litType$: s4 } = t3, e7 = "number" == typeof s4 ? this._$AC(t3) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e7) this._$AH.p(i7);
    else {
      const t4 = new R(e7, this), s5 = t4.u(this.options);
      t4.p(i7), this.T(s5), this._$AH = t4;
    }
  }
  _$AC(t3) {
    let i7 = C.get(t3.strings);
    return void 0 === i7 && C.set(t3.strings, i7 = new S2(t3)), i7;
  }
  k(t3) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i7 = this._$AH;
    let s4, e7 = 0;
    for (const h3 of t3) e7 === i7.length ? i7.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i7[e7], s4._$AI(h3), e7++;
    e7 < i7.length && (this._$AR(s4 && s4._$AB.nextSibling, e7), i7.length = e7);
  }
  _$AR(t3 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t3 !== this._$AB; ) {
      const s5 = i3(t3).nextSibling;
      i3(t3).remove(), t3 = s5;
    }
  }
  setConnected(t3) {
    void 0 === this._$AM && (this._$Cv = t3, this._$AP?.(t3));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t3, i7, s4, e7, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t3, this.name = i7, this._$AM = e7, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t3, i7 = this, s4, e7) {
    const h3 = this.strings;
    let o6 = false;
    if (void 0 === h3) t3 = M(this, t3, i7, 0), o6 = !a2(t3) || t3 !== this._$AH && t3 !== E, o6 && (this._$AH = t3);
    else {
      const e8 = t3;
      let n5, r6;
      for (t3 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r6 = M(this, e8[s4 + n5], i7, n5), r6 === E && (r6 = this._$AH[n5]), o6 || (o6 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t3 = A : t3 !== A && (t3 += (r6 ?? "") + h3[n5 + 1]), this._$AH[n5] = r6;
    }
    o6 && !e7 && this.j(t3);
  }
  j(t3) {
    t3 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t3 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t3) {
    this.element[this.name] = t3 === A ? void 0 : t3;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t3) {
    this.element.toggleAttribute(this.name, !!t3 && t3 !== A);
  }
};
var z = class extends H {
  constructor(t3, i7, s4, e7, h3) {
    super(t3, i7, s4, e7, h3), this.type = 5;
  }
  _$AI(t3, i7 = this) {
    if ((t3 = M(this, t3, i7, 0) ?? A) === E) return;
    const s4 = this._$AH, e7 = t3 === A && s4 !== A || t3.capture !== s4.capture || t3.once !== s4.once || t3.passive !== s4.passive, h3 = t3 !== A && (s4 === A || e7);
    e7 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t3), this._$AH = t3;
  }
  handleEvent(t3) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t3) : this._$AH.handleEvent(t3);
  }
};
var Z = class {
  constructor(t3, i7, s4) {
    this.element = t3, this.type = 6, this._$AN = void 0, this._$AM = i7, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t3) {
    M(this, t3);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t3, i7, s4) => {
  const e7 = s4?.renderBefore ?? i7;
  let h3 = e7._$litPart$;
  if (void 0 === h3) {
    const t4 = s4?.renderBefore ?? null;
    e7._$litPart$ = h3 = new k(i7.insertBefore(c3(), t4), t4, void 0, s4 ?? {});
  }
  return h3._$AI(t3), h3;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t3 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t3.firstChild), t3;
  }
  update(t3) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t3), this._$Do = D(r6, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t3 = o5, e7, r6) => {
  const { kind: n5, metadata: i7 } = r6;
  let s4 = globalThis.litPropertyMetadata.get(i7);
  if (void 0 === s4 && globalThis.litPropertyMetadata.set(i7, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t3 = Object.create(t3)).wrapped = true), s4.set(r6.name, t3), "accessor" === n5) {
    const { name: o6 } = r6;
    return { set(r7) {
      const n6 = e7.get.call(this);
      e7.set.call(this, r7), this.requestUpdate(o6, n6, t3, true, r7);
    }, init(e8) {
      return void 0 !== e8 && this.C(o6, void 0, t3, e8), e8;
    } };
  }
  if ("setter" === n5) {
    const { name: o6 } = r6;
    return function(r7) {
      const n6 = this[o6];
      e7.call(this, r7), this.requestUpdate(o6, n6, t3, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t3) {
  return (e7, o6) => "object" == typeof o6 ? r4(t3, e7, o6) : ((t4, e8, o7) => {
    const r6 = e8.hasOwnProperty(o7);
    return e8.constructor.createProperty(o7, t4), r6 ? Object.getOwnPropertyDescriptor(e8, o7) : void 0;
  })(t3, e7, o6);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

// node_modules/lit-html/directive.js
var e5 = (t3) => (...e7) => ({ _$litDirective$: t3, values: e7 });
var i5 = class {
  constructor(t3) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t3, e7, i7) {
    this._$Ct = t3, this._$AM = e7, this._$Ci = i7;
  }
  _$AS(t3, e7) {
    return this.update(t3, e7);
  }
  update(t3, e7) {
    return this.render(...e7);
  }
};

// node_modules/lit-html/directives/guard.js
var e6 = {};
var i6 = e5(class extends i5 {
  constructor() {
    super(...arguments), this.ot = e6;
  }
  render(r6, t3) {
    return t3();
  }
  update(t3, [s4, e7]) {
    if (Array.isArray(s4)) {
      if (Array.isArray(this.ot) && this.ot.length === s4.length && s4.every((r6, t4) => r6 === this.ot[t4])) return E;
    } else if (this.ot === s4) return E;
    return this.ot = Array.isArray(s4) ? Array.from(s4) : s4, this.render(s4, e7);
  }
});

// src/fingrid.ts
function fingridSensors(hass) {
  const found = {};
  for (const entry of Object.values(hass.entities ?? {})) {
    if (entry?.platform === "fingrid" && entry.translation_key) {
      found[entry.translation_key] = entry.entity_id;
    }
  }
  return found;
}
function value(hass, sensors, key) {
  const entity = sensors[key] ? hass.states[sensors[key]] : void 0;
  if (!entity || entity.state === "" || entity.state === "unavailable" || entity.state === "unknown") {
    return void 0;
  }
  const parsed = Number(entity.state);
  return Number.isFinite(parsed) ? parsed : void 0;
}
var BORDERS = [
  {
    key: "export_norway",
    name: "norway",
    from: [27.1, 70.15],
    to: [27.1, 71.3],
    out: "up",
    label: { top: 4, x: 154, align: "start" }
  },
  {
    key: "export_northern_sweden",
    name: "northern_sweden",
    from: [24, 65.95],
    to: [22.3, 65.95],
    out: "left",
    label: { top: 136, x: 110, align: "end" }
  },
  {
    key: "export_central_sweden",
    name: "central_sweden",
    from: [21.3, 61.75],
    to: [19.6, 61.75],
    out: "left",
    label: { top: 189, x: 78, align: "end" }
  },
  {
    key: "export_estonia",
    name: "estonia",
    from: [24.9, 60.05],
    to: [24.9, 58.95],
    out: "down",
    label: { top: 266, x: 131, align: "start" }
  }
];
var ALAND = {
  key: "export_aland_sweden",
  name: "aland_sweden",
  from: [19.6, 60.2],
  to: [18, 60.2],
  out: "left",
  label: { top: 268, x: 56, align: "middle" }
};
var ALAND_ISLAND = [
  [19.65, 60.08],
  [19.95, 59.98],
  [20.3, 60.06],
  [20.38, 60.22],
  [20.15, 60.4],
  [19.78, 60.38],
  [19.56, 60.24]
];
var MIX = ["nuclear", "hydro", "wind", "district_heating_cogeneration", "industrial_cogeneration", "reserve_and_small_scale"];
function mixShares(hass, sensors) {
  const readings = MIX.filter((key) => sensors[key]).map((key) => ({ key, value: value(hass, sensors, key) }));
  const total = readings.reduce((sum, reading) => sum + Math.max(0, reading.value ?? 0), 0);
  return readings.map((reading) => ({ ...reading, share: total > 0 ? Math.max(0, reading.value ?? 0) / total : 0 }));
}
function arrowWidth(megawatts) {
  return 2 + Math.min(Math.abs(megawatts), 1500) / 1500 * 6;
}
var FORECASTS = ["wind_forecast", "solar_forecast", "consumption_forecast"];
function forecastPoints(response) {
  const rows = response?.forecast;
  if (!Array.isArray(rows)) {
    return [];
  }
  return rows.map((row) => ({
    start: Date.parse(String(row?.start)),
    // Number(null) would be 0, a value no row has.
    value: typeof row?.value === "number" ? row.value : Number.NaN
  })).filter((point) => Number.isFinite(point.start) && Number.isFinite(point.value)).sort((a3, b3) => a3.start - b3.start);
}
function chartTop(series) {
  const highest = Math.max(0, ...series.flat().map((point) => point.value));
  return Math.max(2e3, Math.ceil(highest / 0.82 / 2e3) * 2e3);
}
function polyline(points, start, end, top, width, height) {
  const span = Math.max(1, end - start);
  return points.filter((point) => point.start >= start && point.start <= end).map((point) => `${round((point.start - start) / span * width)},${round(height - Math.max(0, point.value) / top * height)}`).join(" ");
}
var round = (n5) => Math.round(n5 * 10) / 10;
function severity(state) {
  switch (state) {
    case "normal":
      return "ok";
    case "weakened":
    case "possible":
      return "warning";
    case "endangered":
    case "blackout":
    case "high_risk":
    case "shortage":
      return "error";
    case "restoring":
      return "info";
    default:
      return "none";
  }
}
var STATUS_ICONS = { power_system_state: "mdi:transmission-tower", shortage_status: "mdi:flash-alert" };
var WORST_FIRST = ["error", "warning", "info"];
function gridStatus(hass, sensors) {
  const found = Object.entries(STATUS_ICONS).flatMap(([key, icon]) => {
    const entity = sensors[key];
    const state = entity ? hass.states[entity]?.state : void 0;
    return entity ? [{ entity, tone: severity(state), text: state ?? "", icon }] : [];
  });
  const problems = found.filter(({ tone }) => WORST_FIRST.includes(tone));
  if (problems.length) {
    return problems.sort((a3, b3) => WORST_FIRST.indexOf(a3.tone) - WORST_FIRST.indexOf(b3.tone));
  }
  const unknown = found.find(({ tone }) => tone === "none");
  return unknown ? [{ ...unknown, text: "unknown", icon: "mdi:help-circle-outline" }] : found.slice(0, 1).map((status) => ({ ...status, text: "normal", icon: "mdi:check-circle-outline" }));
}

// src/chart.ts
var WIDTH = 300;
var HEIGHT = 100;
var QUARTER = 9e5;
function chartOf(series, now, midnights) {
  const ahead = series.map((one) => ({ ...one, points: one.points.filter((point) => point.start + QUARTER > now) }));
  const times = [...new Set(ahead.flatMap((one) => one.points.map((point) => point.start)))].sort((a3, b3) => a3 - b3);
  if (times.length < 2) {
    return void 0;
  }
  const days = midnights(times[0], times[times.length - 1]).map((at) => ({ at, x: share(times, at) }));
  return { series: ahead, times, days, top: chartTop(ahead.map((one) => one.points)) };
}
function share(times, at) {
  const [start, end] = [times[0], times[times.length - 1]];
  return (at - start) / (end - start);
}
function timeAt({ times }, x2) {
  const [start, end] = [times[0], times[times.length - 1]];
  const at = start + Math.min(Math.max(x2, 0), 1) * (end - start);
  return times.reduce((best, time) => Math.abs(time - at) < Math.abs(best - at) ? time : best);
}
function curves({ series, times, days, top }) {
  const [start, end] = [times[0], times[times.length - 1]];
  return b2`<svg viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="none" aria-hidden="true">
        ${w`<line class="grid" x1="0" x2=${WIDTH} y1=${HEIGHT / 2} y2=${HEIGHT / 2}></line>
            ${days.map(({ x: x2 }) => w`<line class="grid" x1=${x2 * WIDTH} x2=${x2 * WIDTH} y1="0" y2=${HEIGHT}></line>`)}
            ${series.map(
    ({ points, color }) => w`<polyline class="series" style="stroke: ${color}" points=${polyline(points, start, end, top, WIDTH, HEIGHT)}></polyline>`
  )}`}
    </svg>`;
}

// src/editor-parts.ts
function helperOf(text, name, title = "") {
  const key = `editor.${name}_helper`;
  const helper = text(key);
  return helper === key ? void 0 : helper.replace("{title}", () => title);
}
function dropdown(name, values, text) {
  return {
    name,
    required: true,
    selector: { select: { mode: "dropdown", options: values.map((value2) => ({ value: value2, label: text(`editor.${name}_${value2}`) })) } }
  };
}
function layoutField(layouts, text) {
  return dropdown("layout", layouts, text);
}
function shownField(offered2, label) {
  return {
    name: "shown",
    selector: { select: { multiple: true, mode: "list", options: offered2.map((value2) => ({ value: value2, label: label(value2) })) } }
  };
}
var TYPING_MS = 350;
function typedOnly(after, before, texts) {
  const a3 = after ?? {};
  const b3 = before ?? {};
  const changed = [.../* @__PURE__ */ new Set([...Object.keys(a3), ...Object.keys(b3)])].filter((key) => JSON.stringify(a3[key]) !== JSON.stringify(b3[key]));
  return changed.length > 0 && changed.every((key) => texts.includes(key));
}
var Typing = class {
  constructor(host, send) {
    this.send = send;
    host.addEventListener("focusout", () => {
      if (this.pending !== void 0) this.now();
    });
  }
  /** A change made: a typed one waits, any other goes now. */
  changed(typed) {
    window.clearTimeout(this.pending);
    if (typed) this.pending = window.setTimeout(() => this.now(), TYPING_MS);
    else this.now();
  }
  now() {
    window.clearTimeout(this.pending);
    this.pending = void 0;
    this.send();
  }
};

// src/localize/languages/en.json
var en_default = {
  common: {
    name: "Fingrid",
    description: "Finland's electricity production, consumption, cross-border flows and grid state, from the Fingrid integration"
  },
  errors: {
    invalid_configuration: "Invalid configuration",
    removed_options: "These options are no longer used, {options}. Remove them. The README's upgrade section has more.",
    invalid_layout: "layout is either full or line",
    invalid_icon_color: "icon_color is either true or false",
    invalid_chart_rows: "chart_rows is a whole number from 2 to 8",
    invalid_height: "height is the card's height in pixels, a number above zero"
  },
  card: {
    not_found: "Fingrid integration not found",
    unavailable: "Fingrid's data is not available right now",
    close: "Close",
    map: "Finland's cross-border electricity flows"
  },
  status: {
    normal: "Normal",
    grid_normal: "Grid normal",
    unknown: "Status unknown",
    weakened: "Grid weakened",
    endangered: "Grid endangered",
    blackout: "Serious disturbance",
    restoring: "Grid recovering",
    possible: "Shortage possible",
    high_risk: "High shortage risk",
    shortage: "Electricity shortage"
  },
  totals: {
    production: "Production",
    consumption: "Consumption",
    net_export: "Net export",
    net_import: "Net import"
  },
  borders: {
    norway: "Norway",
    northern_sweden: "Northern Sweden",
    central_sweden: "Central Sweden",
    estonia: "Estonia",
    aland_sweden: "\xC5land\u2013Sweden",
    export: "export",
    import: "import"
  },
  mix: {
    nuclear: "Nuclear",
    hydro: "Hydro",
    wind: "Wind",
    district_heating_cogeneration: "District heating",
    industrial_cogeneration: "Industry",
    reserve_and_small_scale: "Other"
  },
  forecast: {
    label: "Forecasts of wind power, solar power and consumption",
    wind_forecast: "Wind",
    solar_forecast: "Solar",
    consumption_forecast: "Consumption",
    unavailable: "The forecasts are not available right now"
  },
  details: {
    emission_factor_consumption: "Emission factor",
    non_fossil_share: "Non-fossil",
    battery_charging: "Battery charging",
    battery_discharging: "Battery output"
  },
  editor: {
    layout: "Layout",
    layout_full: "Full",
    layout_line: "Line",
    layout_helper: "The line shows the grid's status, and a tap on it opens the whole card",
    title: "Title",
    title_helper: "Left empty, the title shown is {title}. If a space is set as its content, the title is hidden. With no title, icon or grid status the whole header is hidden.",
    icon: "Icon",
    icon_color: "Colour the icon by state",
    shown: "Details shown",
    show_status: "Grid status",
    show_totals: "Production, consumption and net flow",
    show_map: "Map of the cross-border flows",
    show_borders: "Cross-border flows as a list",
    show_aland: "Flow between \xC5land and Sweden",
    show_mix: "Production by type",
    show_forecast: "Forecasts for three days",
    show_details: "Emission factor, non-fossil share and batteries",
    chart_rows: "Height of the chart, in rows",
    chart_rows_helper: "Rows mean the rows of a sections view"
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    name: "Fingrid",
    description: "Suomen s\xE4hk\xF6n tuotanto, kulutus, rajasiirrot ja s\xE4hk\xF6j\xE4rjestelm\xE4n tila Fingrid-integraatiosta"
  },
  errors: {
    invalid_configuration: "Virheellinen m\xE4\xE4ritys",
    removed_options: "N\xE4m\xE4 asetukset eiv\xE4t ole en\xE4\xE4 k\xE4yt\xF6ss\xE4, {options}. Poista ne. Lis\xE4tietoja README:n p\xE4ivitysosiosta.",
    invalid_layout: "layout on joko full tai line",
    invalid_icon_color: "icon_color on joko true tai false",
    invalid_chart_rows: "chart_rows on kokonaisluku v\xE4lilt\xE4 2\u20138",
    invalid_height: "height on kortin korkeus pikselein\xE4, nollaa suurempi luku"
  },
  card: {
    not_found: "Fingrid-integraatiota ei l\xF6ydy",
    unavailable: "Fingridin tiedot eiv\xE4t ole juuri nyt saatavilla",
    close: "Sulje",
    map: "Suomen rajasiirrot"
  },
  status: {
    normal: "Normaali",
    grid_normal: "S\xE4hk\xF6verkko normaali",
    unknown: "Tila ei tiedossa",
    weakened: "Verkko heikentynyt",
    endangered: "Verkko vaarassa",
    blackout: "Vakava h\xE4iri\xF6",
    restoring: "Verkko palautumassa",
    possible: "S\xE4hk\xF6pula mahdollinen",
    high_risk: "S\xE4hk\xF6pulan riski suuri",
    shortage: "S\xE4hk\xF6pula"
  },
  totals: {
    production: "Tuotanto",
    consumption: "Kulutus",
    net_export: "Nettovienti",
    net_import: "Nettotuonti"
  },
  borders: {
    norway: "Norja",
    northern_sweden: "Pohjois-Ruotsi",
    central_sweden: "Keski-Ruotsi",
    estonia: "Viro",
    aland_sweden: "Ahvenanmaa\u2013Ruotsi",
    export: "vienti",
    import: "tuonti"
  },
  mix: {
    nuclear: "Ydinvoima",
    hydro: "Vesivoima",
    wind: "Tuulivoima",
    district_heating_cogeneration: "Kaukol\xE4mp\xF6",
    industrial_cogeneration: "Teollisuus",
    reserve_and_small_scale: "Muu"
  },
  forecast: {
    label: "Tuulivoiman, aurinkovoiman ja kulutuksen ennusteet",
    wind_forecast: "Tuuli",
    solar_forecast: "Aurinko",
    consumption_forecast: "Kulutus",
    unavailable: "Ennusteet eiv\xE4t ole juuri nyt saatavilla"
  },
  details: {
    emission_factor_consumption: "P\xE4\xE4st\xF6kerroin",
    non_fossil_share: "Fossiiliton",
    battery_charging: "Akkujen lataus",
    battery_discharging: "Akkujen purku"
  },
  editor: {
    layout: "Asettelu",
    layout_full: "T\xE4ysi",
    layout_line: "Rivi",
    layout_helper: "Rivi n\xE4ytt\xE4\xE4 s\xE4hk\xF6verkon tilan, ja sen napautus avaa koko kortin",
    title: "Otsikko",
    title_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 otsikkona n\xE4ytet\xE4\xE4n {title}. Jos sis\xE4ll\xF6ksi asetetaan v\xE4lily\xF6nti, otsikko piilotetaan. Ilman otsikkoa, kuvaketta ja s\xE4hk\xF6verkon tilaa koko otsikkorivi piilotetaan.",
    icon: "Kuvake",
    icon_color: "V\xE4rit\xE4 kuvake tilan mukaan",
    shown: "N\xE4ytett\xE4v\xE4t tiedot",
    show_status: "S\xE4hk\xF6verkon tila",
    show_totals: "Tuotanto, kulutus ja nettosiirto",
    show_map: "Rajasiirtojen kartta",
    show_borders: "Rajasiirrot listana",
    show_aland: "Ahvenanmaan ja Ruotsin v\xE4linen siirto",
    show_mix: "Tuotanto lajeittain",
    show_forecast: "Ennusteet kolmeksi p\xE4iv\xE4ksi",
    show_details: "P\xE4\xE4st\xF6kerroin, fossiiliton osuus ja akut",
    chart_rows: "Kaavion korkeus rivein\xE4",
    chart_rows_helper: "Riveill\xE4 tarkoitetaan osiot-n\xE4kym\xE4n rivej\xE4"
  }
};

// src/localize/localize.ts
var FILES = { "./languages/en.json": en_default, "./languages/fi.json": fi_default };
var LANGUAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, table]) => [path.replace(/^.*\/|\.json$/g, "").toLowerCase(), table])
);
var LANGUAGE_CODES = Object.keys(LANGUAGES).sort();
function translate(language, key, replacements = {}) {
  let text = own(language, key) ?? read(LANGUAGES.en, key) ?? key;
  for (const [name, value2] of Object.entries(replacements)) {
    text = text.replace(`{${name}}`, value2);
  }
  return text;
}
function own(language, key) {
  for (const code of languageCodes(language)) {
    const text = read(LANGUAGES[code], key);
    if (text !== void 0) {
      return text;
    }
  }
  return void 0;
}
function languageCodes(language) {
  const tag = (language ?? "en").trim().toLowerCase().replace(/_/g, "-");
  const base = tag.split("-")[0];
  return tag === base ? [base] : [tag, base];
}
function read(table, key) {
  let value2 = table;
  for (const part of key.split(".")) {
    if (value2 === null || typeof value2 !== "object") {
      return void 0;
    }
    value2 = value2[part];
  }
  return typeof value2 === "string" ? value2 : void 0;
}
function browserLanguage() {
  return document.documentElement.lang || navigator.language || "en";
}

// src/format.ts
function languageOf(hass) {
  return hass?.locale?.language ?? hass?.language ?? browserLanguage();
}
function numberLocale(format, language) {
  switch (format) {
    case "comma_decimal":
      return ["en-US", "en"];
    case "decimal_comma":
      return ["de", "es", "it"];
    case "space_comma":
      return ["fr", "sv", "cs"];
    case "quote_decimal":
      return ["de-CH"];
    case "none":
      return "en-US";
    case "system":
      return void 0;
    default:
      return language;
  }
}
var made = /* @__PURE__ */ new Map();
function once(key, make) {
  const known = made.get(key) ?? make();
  made.set(key, known);
  return known;
}
function formatNumber(hass, value2) {
  const language = languageOf(hass);
  const format = hass?.locale?.number_format;
  return once(
    `${language}|${format}`,
    () => new Intl.NumberFormat(numberLocale(format, language), {
      maximumFractionDigits: 0,
      useGrouping: format === "none" ? false : void 0
    })
  ).format(Math.round(value2) + 0);
}
function percentSign(hass) {
  return ["cs", "de", "fi", "fr", "sk", "sv"].includes(languageOf(hass)) ? " %" : "%";
}
function timeZone(hass) {
  return hass?.locale?.time_zone === "server" ? hass.config?.time_zone : void 0;
}
function formatTime(hass, at, kind, options) {
  const language = languageOf(hass);
  const zone = timeZone(hass);
  return once(`${language}|${zone}|${kind}`, () => new Intl.DateTimeFormat(language, { ...options, timeZone: zone })).format(at);
}
var DAY = { weekday: "short", day: "numeric", month: "numeric" };
function formatDay(hass, at) {
  return formatTime(hass, at, "day", DAY);
}
function formatMoment(hass, at) {
  const clock = hass?.locale?.time_format;
  const hour12 = clock === "12" ? true : clock === "24" ? false : void 0;
  return formatTime(hass, at, `moment|${clock}`, { ...DAY, hour: "numeric", minute: "2-digit", hour12 });
}
var QUARTER2 = 9e5;
function dayStarts(hass, start, end) {
  const zone = timeZone(hass);
  const date = once(
    `date|${zone}`,
    () => new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: zone })
  );
  const starts = [];
  let previous = date.format(start);
  for (let at = Math.ceil(start / QUARTER2) * QUARTER2; at <= end; at += QUARTER2) {
    const today = date.format(at);
    if (today !== previous) {
      starts.push(at);
      previous = today;
    }
  }
  return starts;
}

// src/types.ts
var LAYOUTS = ["full", "line"];
var DEFAULTS = {
  /** The power system state and the shortage status in the header. */
  show_status: true,
  /** Production, consumption and net export. */
  show_totals: true,
  show_map: true,
  /** The cross-border flows as a list. */
  show_borders: false,
  /** Sweden–Åland on the map and in the list. */
  show_aland: true,
  show_mix: true,
  show_forecast: true,
  /** The emission factor, the non-fossil share and the batteries. */
  show_details: true
};
var PARTS = Object.keys(DEFAULTS);
var CHART_ROWS = { least: 2, most: 8, preferred: 2 };
var DEFAULT_ICON = "mdi:transmission-tower";
function shows(config, part) {
  const value2 = config?.[part];
  return typeof value2 === "boolean" ? value2 : DEFAULTS[part];
}
function iconOf(config) {
  return String(config?.icon ?? DEFAULT_ICON).trim();
}
function showsStatus(config) {
  return config.layout === "line" || shows(config, "show_status");
}

// src/editor.ts
var FORM_DEFAULTS = { layout: "full", icon: DEFAULT_ICON, icon_color: true, chart_rows: CHART_ROWS.preferred };
function offered(config) {
  const flows = shows(config, "show_map") || shows(config, "show_borders");
  return PARTS.filter((part) => part !== "show_aland" || flows);
}
var FingridCardEditor = class extends i4 {
  constructor() {
    super(...arguments);
    this.config = { type: "custom:fingrid-card" };
    this.typing = new Typing(this, () => this.send());
  }
  setConfig(config) {
    this.config = { ...config };
  }
  render() {
    if (!this.hass) {
      return A;
    }
    const text = (key) => this.text(key);
    const parts = offered(this.config);
    const schema = [
      layoutField(LAYOUTS, text),
      { name: "title", selector: { text: {} } },
      { name: "icon", selector: { icon: {} } },
      // The colour is the status's, so a card that doesn't show the status has none to give.
      ...iconOf(this.config) && showsStatus(this.config) ? [{ name: "icon_color", selector: { boolean: {} } }] : [],
      shownField(parts, (part) => text(`editor.${part}`)),
      ...shows(this.config, "show_forecast") ? [{ name: "chart_rows", selector: { number: { min: CHART_ROWS.least, max: CHART_ROWS.most, step: 1, mode: "box" } } }] : []
    ];
    return b2`<ha-form
            .hass=${this.hass}
            .data=${{ ...FORM_DEFAULTS, ...this.config, shown: parts.filter((part) => shows(this.config, part)) }}
            .schema=${schema}
            .computeLabel=${(entry) => text(`editor.${entry.name}`)}
            .computeHelper=${(entry) => helperOf(text, entry.name, text("common.name"))}
            @value-changed=${this.valueChanged}
        ></ha-form>`;
  }
  valueChanged(event) {
    event.stopPropagation();
    const { shown, ...value2 } = event.detail.value;
    const order = [...Object.keys(this.config).filter((key) => key in value2), ...Object.keys(value2)];
    const config = Object.fromEntries(order.map((key) => [key, value2[key]]));
    for (const part of offered(this.config)) {
      config[part] = (shown ?? []).includes(part);
    }
    config.icon ?? (config.icon = "");
    const defaults = { ...FORM_DEFAULTS, ...DEFAULTS };
    for (const [key, set] of Object.entries(config)) {
      if (set === void 0 || set === null || set === "" && key !== "icon" || set === defaults[key]) {
        delete config[key];
      }
    }
    const waits = typedOnly(config, this.config, ["title", "chart_rows"]);
    this.config = config;
    this.typing.changed(waits);
  }
  send() {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
  }
  text(key) {
    return translate(languageOf(this.hass), key);
  }
};
__decorateClass([
  n4({ attribute: false })
], FingridCardEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], FingridCardEditor.prototype, "config", 2);
if (!customElements.get("fingrid-card-editor")) {
  customElements.define("fingrid-card-editor", FingridCardEditor);
}

// src/look.ts
var lookHeader = /* @__PURE__ */ (() => i`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();
var lookLine = /* @__PURE__ */ (() => i`
    .look-line {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: 56px;
        padding: 12px;
    }

    /* A line inside a card of 56 px, rather than the card itself, has what the card's border leaves, or it runs past the
       card's inside and its content sits below the middle. A panel view and some themes set the border's width to a 0
       without a unit, which makes the sum invalid, so the least height fills the card where a line has no disc. */
    .look-line.look-line-inset {
        height: calc(56px - 2 * var(--ha-card-border-width, 1px));
        min-height: min(56px, 100%);
    }

    .look-line-main {
        flex: 0 1 auto;
        min-width: 0;
        font-size: 16px;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* Its basis is 0, so the main text has the first claim on the room. The words and the icons lie in one cell, the
       hidden one keeping its width, so each can be measured whichever is shown. */
    .look-line-rest {
        flex: 1 1 0;
        min-width: 0;
        display: grid;
        justify-items: end;
        font-size: 13px;
        line-height: 20px;
        color: var(--secondary-text-color);
    }

    .look-rest-long,
    .look-rest-short {
        grid-area: 1 / 1;
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .look-rest-short {
        display: flex;
        align-items: center;
        gap: 10px;
        visibility: hidden;
    }

    .look-fit-icons .look-rest-long,
    .look-fit-none .look-rest-long {
        visibility: hidden;
    }

    .look-fit-icons .look-rest-short {
        visibility: visible;
    }

    .look-rest-item {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 16px;
    }

    .look-rest-item ha-icon {
        display: flex;
    }

    /* A part that is only an icon, in the words before the rest. */
    .look-rest-icon {
        display: inline-flex;
        vertical-align: -3px;
        margin-inline-end: 6px;
        --mdc-icon-size: 16px;
    }

    .look-rest-short .look-rest-icon {
        margin-inline-end: 0;
    }

    /* Hidden but still laid out, out of the flow at the row's end, so measureLine() can read the room it needs. */
    .look-line-iconic .look-line-label {
        position: absolute;
        inset-inline-end: 0;
        visibility: hidden;
        white-space: nowrap;
        pointer-events: none;
    }
`)();
function lineRest(parts, fit) {
  const icon = (part) => {
    const title = part.title ?? part.long ?? "";
    return b2`<ha-icon
            class="look-rest-icon ${part.tone ?? ""}"
            icon=${part.icon ?? ""}
            title=${title}
            aria-label=${title}
        ></ha-icon>`;
  };
  const worded = parts.filter((part) => part.long);
  return b2`<span class="look-line-rest">
        <span class="look-rest-long" aria-hidden=${fit.rest === "words" ? "false" : "true"}
            >${parts.filter((part) => !part.long && part.icon).map(icon)}${worded.map(
    (part, index) => b2`${index ? " \xB7 " : ""}<span class=${part.tone ?? ""} title=${part.title ?? A}>${part.long}</span>`
  )}</span
        >
        <span class="look-rest-short" aria-hidden=${fit.rest === "icons" ? "false" : "true"}>
            ${parts.filter((part) => part.icon && !part.minor).map(
    (part) => part.long || part.short !== void 0 ? b2`<span
                              class="look-rest-item ${part.tone ?? ""}"
                              title=${part.title ?? part.long ?? ""}
                              aria-label=${part.title ?? part.long ?? ""}
                              ><ha-icon icon=${part.icon}></ha-icon>${part.short ?? A}</span
                          >` : icon(part)
  )}
        </span>
    </span>`;
}
var SLACK_PX = 0.01;
var LABEL_ROOM_PX = 24;
function measureLine(root, drawn) {
  const cut = (part) => !!part && part.scrollWidth > part.clientWidth + SLACK_PX;
  const empty = (part) => !part || !part.textContent?.trim() && !part.childElementCount;
  const main = root.querySelector(".look-line-main");
  const text = root.querySelector(".look-line-label");
  let label = true;
  if (text && main) {
    if (drawn.label) {
      label = !cut(main);
    } else {
      const free = root.querySelector(".look-line-rest")?.clientWidth ?? 0;
      label = !cut(main) && free >= text.offsetWidth + LABEL_ROOM_PX;
    }
  }
  const long = root.querySelector(".look-rest-long");
  const short = root.querySelector(".look-rest-short");
  const rest = empty(long) || !cut(long) ? "words" : !empty(short) && !cut(short) ? "icons" : "none";
  return { rest, label };
}
var lookPlot = /* @__PURE__ */ (() => i`
    .look-plot {
        position: relative;
        box-sizing: border-box;
        overflow: hidden;
        border: 1px solid var(--plot-border, color-mix(in srgb, var(--secondary-text-color) 22%, transparent));
        border-radius: var(--plot-radius, 7px);
        background: var(--plot-ground, color-mix(in srgb, var(--secondary-text-color) 6%, transparent));
    }

    .look-plate {
        position: absolute;
        padding: 0 3px;
        border-radius: 3px;
        font-size: 10.5px;
        line-height: 15px;
        white-space: nowrap;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--card-background-color, #fff) 85%, transparent);
        pointer-events: none;
    }

    .look-plate.look-legend {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 5px;
        font-size: 11px;
        line-height: 18px;
    }

    .look-axis-in {
        position: absolute;
        inset: auto 3px 3px;
        height: 15px;
        pointer-events: none;
    }

    .look-axis-in > .look-plate {
        bottom: 0;
        transform: translateX(-50%);
    }

    .look-axis-in > .look-plate:first-child {
        transform: none;
    }

    .look-axis-in > .look-plate:last-child {
        transform: translateX(-100%);
    }
`)();
var lookTip = /* @__PURE__ */ (() => i`
    .look-tip {
        position: absolute;
        z-index: 2;
        box-sizing: border-box;
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        white-space: nowrap;
        pointer-events: none;
    }

    .look-tip[hidden] {
        display: none;
    }
`)();
var PROBLEM_ICONS = {
  /** Nothing has been chosen in the card's settings yet. */
  setup: "mdi:cog-outline",
  /** What is chosen doesn't exist, or the card can't draw it. */
  missing: "mdi:help-circle-outline",
  /** It exists, but has no data right now. */
  unavailable: "mdi:cloud-off-outline"
};
var IDS_GAP_PX = 6;
var IDS_EDGE_PX = 8;
var lookMessage = /* @__PURE__ */ (() => i`
    .look-message {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }

    .look-message > ha-icon {
        flex: none;
        display: flex;
    }

    .look-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .look-header + .look-message:not(.look-middle) {
        margin-top: 8px;
    }

    .look-message.look-middle {
        flex: 1 1 auto;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
    }

    .look-message.look-middle:not(.look-beside) {
        flex-direction: column;
        gap: 6px;
        --mdc-icon-size: 24px;
    }

    .look-plot > .look-message.look-middle {
        position: absolute;
        inset: 0;
        padding: 0 12px;
    }

    /* Beside its icon the text has one line, and the button after it stays whole. */
    .look-message.look-beside .look-message-text {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .look-message.look-beside .look-message-words {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* A 24 px target that leaves the line 18 px high. */
    .look-ids-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        margin: -3px 0;
        padding: 0;
        border: 0;
        border-radius: 50%;
        vertical-align: middle;
        line-height: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-ids-button ha-icon {
        display: flex;
    }

    .look-ids-button.look-pinned {
        background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    .look-ids-button:focus-visible {
        outline: 2px solid var(--primary-color);
    }

    @media (hover: hover) {
        .look-ids-button:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
        }
    }

    /* The tooltip's box, in the top layer, where no card clips it. */
    .look-ids {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        text-align: start;
        overflow-wrap: anywhere;
        user-select: text;
    }
`)();
var shownIds;
function hideIds() {
  shownIds?.togglePopover(false);
}
function showIds(button) {
  const popup = button.nextElementSibling;
  popup.togglePopover(true);
  const at = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const left = Math.min(at.left + at.width / 2 - width / 2, window.innerWidth - width - IDS_EDGE_PX);
  const above = at.top - IDS_GAP_PX - height;
  popup.style.left = `${Math.max(left, IDS_EDGE_PX)}px`;
  popup.style.top = `${above >= IDS_EDGE_PX ? above : at.bottom + IDS_GAP_PX}px`;
  shownIds = popup;
  window.addEventListener("scroll", hideIds, true);
}
function enterIds(event) {
  const button = event.currentTarget;
  button.popoverTargetElement = button.nextElementSibling;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) showIds(button);
}
function leaveIds(event) {
  const button = event.currentTarget;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) {
    button.nextElementSibling.togglePopover(false);
  }
}
function pinIds(event) {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  if (button.classList.toggle("look-pinned")) showIds(button);
  else button.nextElementSibling.togglePopover(false);
}
function closingIds(event) {
  if (event.newState !== "closed") return;
  const popup = event.currentTarget;
  popup.previousElementSibling?.classList.remove("look-pinned");
  if (shownIds === popup) {
    shownIds = void 0;
    window.removeEventListener("scroll", hideIds, true);
  }
}
function idsInfo(ids) {
  return b2`<button
            class="look-ids-button"
            type="button"
            aria-label=${ids.join(", ")}
            @pointerenter=${enterIds}
            @pointerleave=${leaveIds}
            @click=${pinIds}
        >
            <ha-icon icon="mdi:information-outline"></ha-icon>
        </button>
        <div class="look-ids" popover="auto" @beforetoggle=${closingIds} @click=${(event) => event.stopPropagation()}>
            ${ids.map((id) => b2`<div>${id}</div>`)}
        </div>`;
}
function message(classes, icon, text, ids) {
  return b2`<div class="look-message ${classes}">
        <ha-icon icon=${icon}></ha-icon>
        <div class="look-message-text">
            <span class="look-message-words" title=${classes.includes("look-beside") ? text : A}>${text}</span>
            ${ids.length ? idsInfo(ids) : A}
        </div>
    </div>`;
}
function problem(kind, text, { ids = [], beside = false } = {}) {
  return message(beside ? "look-middle look-beside" : "look-middle", PROBLEM_ICONS[kind], text, ids);
}
var DIALOG_MIN_PX = 320;
var DIALOG_EDGE_PX = 8;
var lookDialog = /* @__PURE__ */ (() => i`
    .look-dialog {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        flex-direction: column;
        /* The browser's own limit leaves a dialog narrower than its card in a narrow window. */
        max-width: none;
        max-height: min(70vh, 480px);
        border: 1px solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, 12px);
        background:
            linear-gradient(
                var(--ha-card-background, var(--card-background-color, #fff)),
                var(--ha-card-background, var(--card-background-color, #fff))
            ),
            var(--primary-background-color, #fff);
        color: var(--primary-text-color);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        /* The dialog itself takes the focus after a press on nothing in it, and a key then outlines all of it. */
        outline: none;
        animation: look-dialog-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    .look-dialog[open] {
        display: flex;
    }

    .look-dialog::backdrop {
        background: rgba(0, 0, 0, 0.2);
    }

    /* A dialog over a whole card dims that card alone. The backdrop stays, clear, as it takes the clicks beside it. */
    .look-dims {
        position: relative;
    }

    .look-dims dialog::backdrop {
        background: none;
    }

    .look-dims:has(dialog:modal)::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 10;
        border-radius: inherit;
        background: rgba(0, 0, 0, 0.6);
        animation: look-dim-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    @keyframes look-dim-in {
        from {
            opacity: 0;
        }
    }

    @keyframes look-dialog-in {
        from {
            opacity: 0;
            transform: scale(0.97);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .look-dialog,
        .look-dims:has(dialog:modal)::after {
            animation: none;
        }
    }
`)();
function placeDialog(dialog, line) {
  const box = line.getBoundingClientRect();
  const width = Math.min(Math.max(box.width, DIALOG_MIN_PX), window.innerWidth - 2 * DIALOG_EDGE_PX);
  dialog.style.width = `${width}px`;
  dialog.style.left = `${Math.min(Math.max(box.left, DIALOG_EDGE_PX), window.innerWidth - width - DIALOG_EDGE_PX)}px`;
  const lowest = window.innerHeight - dialog.offsetHeight - DIALOG_EDGE_PX;
  dialog.style.top = `${Math.max(Math.min(box.top, lowest), DIALOG_EDGE_PX)}px`;
}
var pressedBeside = /* @__PURE__ */ new WeakSet();
function closeBeside(event) {
  const dialog = event.currentTarget;
  const { clientX: x2, clientY: y3 } = event;
  const box = dialog.getBoundingClientRect();
  const beside = event.target === dialog && (x2 < box.left || x2 > box.right || y3 < box.top || y3 > box.bottom);
  if (event.type === "pointerdown") {
    pressedBeside[beside ? "add" : "delete"](dialog);
  } else if (beside && pressedBeside.has(dialog)) {
    dialog.close();
  }
}

// src/finland.ts
var FINLAND = [
  [24.16, 65.81],
  [23.91, 66.15],
  [23.7, 66.25],
  [23.7, 66.48],
  [23.87, 66.58],
  [23.99, 66.81],
  [23.64, 67.13],
  [23.63, 67.23],
  [23.77, 67.33],
  [23.73, 67.42],
  [23.45, 67.46],
  [23.54, 67.61],
  [23.5, 67.88],
  [23.64, 67.95],
  [23.32, 68.13],
  [23.18, 68.14],
  [23.1, 68.26],
  [22.85, 68.37],
  [22, 68.52],
  [20.92, 68.91],
  [20.9, 68.98],
  [20.62, 69.04],
  [20.68, 69.07],
  [21.07, 69.04],
  [21.07, 69.21],
  [21.27, 69.27],
  [21.59, 69.27],
  [22.3, 68.86],
  [22.41, 68.72],
  [23.32, 68.65],
  [23.71, 68.71],
  [23.85, 68.81],
  [24.94, 68.59],
  [25.09, 68.64],
  [25.25, 68.82],
  [25.58, 68.89],
  [25.75, 68.99],
  [25.77, 69.28],
  [26.01, 69.65],
  [26.53, 69.92],
  [27.13, 69.91],
  [27.59, 70.04],
  [27.89, 70.06],
  [28.41, 69.82],
  [29.14, 69.67],
  [29.33, 69.47],
  [28.85, 69.18],
  [28.97, 69.02],
  [28.41, 68.9],
  [28.78, 68.81],
  [28.47, 68.49],
  [28.69, 68.19],
  [29.34, 68.06],
  [29.99, 67.67],
  [29.94, 67.55],
  [29.24, 67.1],
  [29.07, 66.89],
  [29.9, 66.09],
  [30.09, 65.79],
  [30.1, 65.68],
  [29.72, 65.62],
  [29.82, 65.57],
  [29.61, 65.25],
  [29.81, 65.2],
  [29.83, 65.15],
  [29.6, 64.97],
  [29.78, 64.8],
  [30.11, 64.73],
  [29.99, 64.52],
  [30.11, 64.37],
  [30.49, 64.24],
  [30.53, 64.08],
  [30.21, 63.8],
  [29.99, 63.74],
  [31.18, 63.21],
  [31.53, 62.89],
  [31.19, 62.48],
  [29.25, 61.29],
  [27.8, 60.54],
  [27.46, 60.46],
  [27.21, 60.54],
  [26.53, 60.41],
  [26.57, 60.62],
  [26.38, 60.42],
  [26.2, 60.41],
  [25.96, 60.47],
  [26.04, 60.34],
  [25.76, 60.27],
  [25.66, 60.33],
  [25.16, 60.19],
  [24.6, 60.11],
  [24.45, 60.02],
  [23.46, 59.99],
  [23.02, 59.82],
  [23.2, 60.02],
  [22.99, 60.1],
  [22.91, 60.21],
  [22.75, 60.06],
  [22.46, 60.03],
  [22.58, 60.38],
  [22.26, 60.4],
  [21.85, 60.51],
  [21.81, 60.59],
  [21.61, 60.53],
  [21.44, 60.6],
  [21.36, 60.97],
  [21.57, 61.48],
  [21.5, 61.55],
  [21.61, 61.59],
  [21.26, 61.99],
  [21.34, 62.28],
  [21.17, 62.41],
  [21.1, 62.62],
  [21.47, 63.03],
  [21.65, 63.04],
  [21.55, 63.2],
  [21.9, 63.21],
  [22.32, 63.31],
  [22.24, 63.44],
  [22.35, 63.44],
  [22.32, 63.5],
  [22.4, 63.49],
  [22.53, 63.65],
  [22.76, 63.68],
  [23.6, 64.04],
  [24.28, 64.52],
  [24.56, 64.8],
  [24.94, 64.88],
  [25.29, 64.86],
  [25.23, 64.95],
  [25.37, 65.01],
  [25.26, 65.14],
  [25.35, 65.48],
  [25.24, 65.55],
  [24.67, 65.67],
  [24.58, 65.76],
  [24.63, 65.86],
  [24.4, 65.78],
  [24.16, 65.81]
];

// src/size.ts
var ROW = 56;
var ROW_GAP = 8;
var SIDES = 34;
var HEADER = 32;
var TOTALS = 62;
var MAP = { width: 190, height: 296 };
var BORDER_ROW = 30;
var MIX2 = 80;
var DETAILS = 48;
var GAP = 12;
var WIDEST_GAP = 24;
function hasHeader(config) {
  return config.title?.trim() !== "" || iconOf(config) !== "" || shows(config, "show_status");
}
function partHeights(config, header) {
  const part = (name, height) => shows(config, name) ? [height] : [];
  return [
    ...header ? [HEADER] : [],
    // The totals are beside the map when both show.
    ...shows(config, "show_map") ? [MAP.height] : part("show_totals", TOTALS),
    ...part("show_borders", BORDER_ROW * (BORDERS.length + (shows(config, "show_aland") ? 1 : 0))),
    ...part("show_mix", MIX2),
    ...part("show_forecast", (config.chart_rows ?? CHART_ROWS.preferred) * (ROW + ROW_GAP)),
    ...part("show_details", DETAILS)
  ];
}
function leastHeight(config, header = hasHeader(config)) {
  const parts = partHeights(config, header);
  return SIDES + parts.reduce((sum, height) => sum + height, 0) + GAP * Math.max(0, parts.length - 1);
}
function rowsOf(config, header = hasHeader(config)) {
  if (config.layout === "line") {
    return 1;
  }
  return Math.ceil((Math.max(config.height ?? 0, leastHeight(config, header)) + ROW_GAP) / (ROW + ROW_GAP));
}
function heightOf(rows) {
  return rows * (ROW + ROW_GAP) - ROW_GAP;
}
function heightPx(config, inSections, header = hasHeader(config)) {
  return config.height && !inSections && config.layout !== "line" ? Math.max(config.height, leastHeight(config, header)) : heightOf(rowsOf(config, header));
}
function gapOf(config, height, header = hasHeader(config)) {
  const gaps = partHeights(config, header).length - 1;
  const grows = ["show_totals", "show_map", "show_borders", "show_forecast"].some((part) => shows(config, part));
  return grows || gaps < 1 ? GAP : Math.min(WIDEST_GAP, GAP + Math.floor((height - leastHeight(config, header)) / gaps));
}
function validChartRows(rows) {
  return rows === void 0 || rows === null || Number.isInteger(rows) && Number(rows) >= CHART_ROWS.least && Number(rows) <= CHART_ROWS.most;
}
function validHeight(height) {
  return height === void 0 || height === null || typeof height === "number" && Number.isFinite(height) && height > 0;
}
var REMOVED_OPTIONS = ["height_mode", "max_height", "row_step"];
function removedOptions(config) {
  return REMOVED_OPTIONS.filter((name) => name in config);
}

// src/map.ts
var LON_SCALE = 10.35;
var LAT_SCALE = 23;
var WEST = 13.466;
var NORTH = 71.446;
var project = ([lon, lat]) => [round2((lon - WEST) * LON_SCALE), round2((NORTH - lat) * LAT_SCALE)];
var round2 = (n5) => Math.round(n5 * 10) / 10;
var outline = (points) => points.map((point) => project(point).join(",")).join(" ");
var MAINLAND = outline(FINLAND);
var ISLAND = outline(ALAND_ISLAND);
function direction(reading) {
  const whole = Math.round(reading ?? 0);
  return whole > 0 ? "export" : whole < 0 ? "import" : "still";
}
function drawMap(flows) {
  return w`<svg width=${MAP.width} height=${MAP.height} aria-hidden="true">
        <polygon class="land" points=${MAINLAND}></polygon>
        ${flows.some(({ border }) => border === ALAND) ? w`<polygon class="land" points=${ISLAND}></polygon>` : A}
        ${flows.map(arrow)}
    </svg>`;
}
function arrow({ border, reading }) {
  const way = direction(reading);
  const ends = [project(border.from), project(border.to)];
  const [[x1, y1], [x2, y22]] = way === "import" ? ends.reverse() : ends;
  const width = arrowWidth(reading ?? 0);
  if (way === "still") {
    return w`<line class="still" x1=${x1} y1=${y1} x2=${x2} y2=${y22} stroke-width=${width}></line>`;
  }
  const length = Math.hypot(x2 - x1, y22 - y1);
  const [ux, uy] = [(x2 - x1) / length, (y22 - y1) / length];
  const head = 1.5 * width + 2;
  const half = 0.75 * width + 2.5;
  const [bx, by] = [x2 - ux * head, y22 - uy * head];
  const corner = (side) => `${round2(bx - side * uy * half)},${round2(by + side * ux * half)}`;
  return w`<g class=${way}>
        <line x1=${x1} y1=${y1} x2=${round2(bx)} y2=${round2(by)} stroke-width=${width}></line>
        <path d="M${x2},${y22}L${corner(1)}L${corner(-1)}z"></path>
    </g>`;
}

// src/styles.ts
var styles = [
  lookHeader,
  lookPlot,
  lookTip,
  lookLine,
  lookDialog,
  lookMessage,
  i`
        :host {
            display: block;
        }

        ha-card {
            --import: var(--fingrid-import-color, #cf4a8c);
            --export: var(--fingrid-export-color, #12998a);
            /* ha-card's own transition covers every property, so a change in the card's height would slide. */
            transition: none;
            box-sizing: border-box;
            overflow: hidden;
            container: fingrid / inline-size;
        }
        ha-card.dark {
            --import: var(--fingrid-import-color, #f07fb4);
            --export: var(--fingrid-export-color, #2fc4b2);
        }

        /* The parts' heights and gaps are what size.ts adds up. What the rows leave over goes to the parts that grow, and
           with none of them evenly above and below the parts. */
        .card {
            --pad: 16px;
            box-sizing: border-box;
            height: 100%;
            padding: var(--pad);
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
        .card > * {
            flex: none;
            min-width: 0;
        }
        .card:not(.charted) > .overview,
        .card:not(.charted) > .borders {
            flex: 1 0 auto;
        }

        .cut {
            min-width: 0;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        .ok {
            --tone: var(--success-color, #43a047);
        }
        .warning {
            --tone: var(--warning-color, #ffa600);
        }
        .error {
            --tone: var(--error-color, #db4437);
        }
        .info {
            --tone: var(--info-color, #039be5);
        }
        .none {
            --tone: var(--secondary-text-color);
        }

        button {
            font: inherit;
            color: inherit;
            background: none;
            border: 0;
            padding: 0;
            margin: 0;
            cursor: pointer;
        }

        [role="button"] {
            cursor: pointer;
        }

        button:focus-visible,
        [role="button"]:focus-visible,
        .plot:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
        }

        /* ---- The header ---- */

        .look-disc {
            --look-state: var(--tone);
        }
        .pill {
            flex: none;
            display: flex;
            align-items: center;
            gap: 4px;
            box-sizing: border-box;
            height: 26px;
            padding: 0 10px 0 8px;
            border: 1px solid transparent;
            border-radius: 999px;
            font-size: 12px;
            line-height: 18px;
            white-space: nowrap;
            background: color-mix(in srgb, var(--tone) 15%, transparent);
            --mdc-icon-size: 16px;
        }
        .pill ha-icon {
            display: flex;
            color: var(--tone);
        }

        .close {
            flex: none;
            display: grid;
            place-items: center;
            width: 40px;
            height: 40px;
            margin: -4px -8px -4px 0;
            border-radius: 50%;
            color: var(--secondary-text-color);
            --mdc-icon-size: 20px;
            line-height: 0;
        }

        /* ---- The map and the totals ---- */

        .overview {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 16px;
        }
        .totals {
            align-self: stretch;
            flex: 1 1 0;
            min-width: 0;
            display: grid;
            grid-auto-flow: column;
            grid-auto-columns: minmax(0, 1fr);
            gap: 8px;
        }
        /* Beside the map the tiles are a column at the card's right edge, no wider than they need to be. */
        .mapped .totals {
            max-width: 173px;
            margin-inline-start: auto;
            grid-auto-flow: row;
            grid-auto-rows: minmax(0, 1fr);
        }
        .tile {
            box-sizing: border-box;
            min-width: 0;
            /* The value in the middle, with the name from where it starts. */
            display: grid;
            grid-template-columns: fit-content(100%);
            place-content: center;
            padding: 8px 10px;
            border-radius: 12px;
            background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
        }
        .tile-name {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }
        .tile-value {
            font-size: 24px;
            line-height: 30px;
        }
        .unit {
            font-size: 13px;
            /* A smaller font on the line would otherwise make the line taller. */
            line-height: 0;
            color: var(--secondary-text-color);
        }

        .map {
            position: relative;
            flex: none;
            width: ${MAP.width}px;
            height: ${MAP.height}px;
        }
        .map svg {
            display: block;
        }
        .land {
            fill: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
            stroke: color-mix(in srgb, var(--primary-text-color) 30%, transparent);
            stroke-width: 0.8;
        }
        .import {
            stroke: var(--import);
            fill: var(--import);
            color: var(--import);
        }
        .export {
            stroke: var(--export);
            fill: var(--export);
            color: var(--export);
        }
        .still {
            stroke: var(--disabled-text-color, #8f8f8f);
            color: var(--disabled-text-color, #8f8f8f);
        }
        .map path {
            stroke: none;
        }
        .place {
            position: absolute;
            /* Its place is its text's, which the lit area reaches past. */
            margin: -2px -4px;
        }
        .place.end {
            transform: translateX(-100%);
            margin-inline: 4px;
        }
        .place.middle {
            transform: translateX(-50%);
            margin-inline: 0;
        }
        .flow {
            display: flex;
            flex-direction: column;
            padding: 2px 4px;
            border-radius: 6px;
            font-size: 11px;
            line-height: 12px;
            white-space: nowrap;
            color: var(--secondary-text-color);
        }
        .flow b {
            font-size: 13px;
            font-weight: 600;
            color: var(--primary-text-color);
        }
        .end .flow {
            text-align: end;
        }
        .middle .flow {
            text-align: center;
        }

        /* ---- The flows as a list ---- */

        .borders {
            display: flex;
            flex-direction: column;
        }
        .border {
            position: relative;
            box-sizing: border-box;
            flex: 1 0 ${BORDER_ROW}px;
            max-height: ${BORDER_ROW + 12}px;
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            line-height: 20px;
            white-space: nowrap;
            --mdc-icon-size: 18px;
        }
        .border + .border {
            border-top: 1px solid var(--divider-color);
        }
        .border ha-icon {
            display: flex;
            stroke: none;
        }
        /* The lit area, 4 px past the row's texts and 2 px off the rules. */
        .border::after {
            content: "";
            position: absolute;
            inset: 2px -4px;
            border-radius: 8px;
            pointer-events: none;
        }
        .border:focus-visible {
            outline: none;
        }
        .border:focus-visible::after {
            outline: 2px solid var(--primary-color);
        }

        /* ---- The production by type and the details ---- */

        .bar {
            display: flex;
            height: 14px;
            border-radius: 7px;
            overflow: hidden;
            background: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
        }
        .bar span {
            flex-basis: 0;
            transition: flex-grow 0.6s ease-out;
        }
        .kinds,
        .details {
            display: grid;
            /* Equal, unless a name in one needs more than its half. */
            grid-template-columns: repeat(2, minmax(max-content, 1fr));
            grid-auto-flow: column;
            column-gap: 24px;
            font-size: 12px;
        }
        .kinds {
            margin-top: 6px;
            grid-template-rows: repeat(3, 20px);
        }
        .details {
            grid-template-rows: repeat(2, 24px);
        }
        .cell {
            display: flex;
            align-items: center;
            gap: 6px;
            min-width: 0;
            margin: 0 -4px;
            padding: 0 4px;
            border-radius: 6px;
            white-space: nowrap;
        }
        .cell:focus-visible {
            outline-offset: -2px;
        }
        .name {
            flex: 1 1 auto;
        }
        .cell .name {
            color: var(--secondary-text-color);
        }
        .swatch {
            flex: none;
            display: inline-block;
            width: 9px;
            height: 9px;
            border-radius: 2px;
        }

        /* ---- The forecasts ---- */

        .card > .chart {
            position: relative;
            flex: 1 0 calc(var(--chart-rows) * 64px);
            display: flex;
            flex-direction: column;
        }
        .plot {
            flex: 1 1 0;
            min-height: 0;
            cursor: crosshair;
            /* A finger drawn sideways moves along the chart, up and down it still scrolls the page. */
            touch-action: pan-y;
        }
        .plot svg {
            position: absolute;
            inset: 0;
            display: block;
            width: 100%;
            height: 100%;
        }
        .grid {
            stroke: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
            vector-effect: non-scaling-stroke;
        }
        .series {
            fill: none;
            stroke-width: 2;
            stroke-linejoin: round;
            vector-effect: non-scaling-stroke;
        }
        .plot .top {
            left: 3px;
            top: 3px;
        }
        .plot .half {
            left: 3px;
            top: calc(50% + 2px);
        }
        .plot .look-legend {
            top: 3px;
            right: 3px;
        }
        .look-legend > span {
            display: flex;
            align-items: center;
            gap: 4px;
        }
        .cursor {
            position: absolute;
            top: 0;
            bottom: 0;
            width: 1px;
            background: var(--secondary-text-color);
            opacity: 0.6;
            pointer-events: none;
        }
        .axis {
            flex: none;
            position: relative;
            height: 18px;
            font-size: 10.5px;
            line-height: 18px;
            color: var(--secondary-text-color);
        }
        .axis span {
            position: absolute;
            padding-inline-start: 4px;
            white-space: nowrap;
        }
        .look-tip b {
            font-weight: 600;
        }
        .look-tip > span {
            display: flex;
            justify-content: space-between;
            gap: 12px;
        }
        .look-tip .swatch {
            margin-inline-end: 5px;
        }

        /* ---- The line and the whole card over it ---- */

        .look-line:focus-visible {
            outline-offset: -2px;
            border-radius: var(--ha-card-border-radius, 12px);
        }
        /* Only a second problem has a colour here, set on its own part. */
        .look-line-rest {
            --tone: var(--secondary-text-color);
        }
        .look-line-rest ha-icon {
            color: var(--tone);
        }

        /* As wide as the card and as high as the window lets it be. */
        .look-dialog {
            padding: 0;
            max-height: calc(100dvh - 16px);
            overflow: auto;
        }
        .look-dialog > * {
            flex: none;
            width: 100%;
        }
        /* The dialog is its card's frame. Set on the card, as the dialog's own background reads the same variable. */
        :host([in-dialog]) ha-card {
            --ha-card-border-width: 0;
            --ha-card-box-shadow: none;
            --ha-card-background: transparent;
        }

        /* ---- Narrower cards. A container query measures the card inside its border. ---- */

        /* Under 450 px a second problem is its icon alone, as two don't fit beside the title. */
        @container fingrid (max-width: 447px) {
            .pill ~ .pill {
                width: 24px;
                height: 24px;
                padding: 0;
                justify-content: center;
            }
            .pill ~ .pill span {
                display: none;
            }
            /* Three side by side. */
            .overview:not(.mapped) .tile-value {
                font-size: 20px;
            }
        }
        /* Under 400 px. */
        @container fingrid (max-width: 397px) {
            .card {
                --pad: 12px;
            }
            .overview {
                gap: 10px;
            }
            .tile {
                padding: 8px;
            }
            .tile-value,
            .overview:not(.mapped) .tile-value {
                font-size: 16px;
            }
            .unit {
                font-size: 10.5px;
            }
            .kinds,
            .details {
                column-gap: 14px;
            }
        }
        /* Under 320 px two columns don't fit their texts, and the names give way. */
        @container fingrid (max-width: 317px) {
            .kinds,
            .details {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                column-gap: 10px;
            }
        }

        @media (hover: hover) {
            .close:hover {
                color: var(--primary-text-color);
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
            .pill[role="button"]:hover {
                border-color: var(--secondary-text-color);
            }
            .tile[role="button"]:hover,
            .flow[role="button"]:hover,
            .cell[role="button"]:hover,
            .border[role="button"]:hover::after,
            .look-line[role="button"]:hover {
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .bar span {
                transition: none;
            }
        }
    `
];

// src/fingrid-card.ts
var CARD_VERSION = "2.0.1";
var MIX_COLOURS = {
  nuclear: "var(--fingrid-nuclear-color, #a58bff)",
  hydro: "var(--fingrid-hydro-color, #4fa8f0)",
  wind: "var(--fingrid-wind-color, #45c779)",
  district_heating_cogeneration: "var(--fingrid-district-heating-color, #f0b440)",
  industrial_cogeneration: "var(--fingrid-industry-color, #f08a40)",
  reserve_and_small_scale: "var(--fingrid-other-color, #8fa0bd)"
};
var FORECAST_COLOURS = {
  consumption_forecast: "var(--primary-text-color)",
  wind_forecast: MIX_COLOURS.wind,
  solar_forecast: "var(--fingrid-solar-color, #ffd54f)"
};
var OPPOSITE = { up: "down", down: "up", left: "right", right: "left" };
var LAST_DAY_LABEL = 0.8;
var LINE_OPTIONS = ["layout", "grid_options", "layout_options", "visibility"];
var FingridCard = class extends i4 {
  constructor() {
    super(...arguments);
    this.forecasts = {};
    this.asking = false;
    this.lineFit = { rest: "words", label: true };
    /** The forecast sensors' last updates when the forecast was last asked for, so it is asked again only when one moves on. */
    this.forecastKey = "";
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.measure());
    this.pointAt = (event) => {
      if (this.chart) {
        const box = event.currentTarget.getBoundingClientRect();
        this.hover = timeAt(this.chart, (event.clientX - box.left) / box.width);
      }
    };
    /** The arrow keys move along the chart's times, Home and End to their ends. */
    this.moveAlong = (event) => {
      const times = this.chart?.times ?? [];
      const last = times.length - 1;
      const at = Math.max(0, times.indexOf(this.hover ?? times[0]));
      const next = { ArrowLeft: at - 1, ArrowRight: this.hover === void 0 ? 0 : at + 1, Home: 0, End: last }[event.key];
      if (next !== void 0 && last >= 0) {
        event.preventDefault();
        this.hover = times[Math.min(Math.max(next, 0), last)];
      }
    };
    this.openWhole = () => {
      const dialog = this.renderRoot.querySelector(".look-dialog");
      if (!dialog || dialog.open || !this.config) {
        return;
      }
      const inner = document.createElement("fingrid-card");
      inner.toggleAttribute("in-dialog", true);
      inner.setConfig(
        Object.fromEntries(Object.entries(this.config).filter(([key]) => !LINE_OPTIONS.includes(key)))
      );
      inner.hass = this.hass;
      this.inner = inner;
      dialog.replaceChildren(inner);
      dialog.showModal();
      this.place();
      this.dialogResizes?.observe(dialog);
      window.addEventListener("resize", this.place);
      window.addEventListener("scroll", this.place, true);
      void inner.updateComplete.then(this.place);
    };
    /** Over the card, where it stays through scrolls and resizes. */
    this.place = () => {
      const dialog = this.renderRoot.querySelector("dialog[open]");
      const card = this.renderRoot.querySelector("ha-card");
      if (dialog && card) {
        placeDialog(dialog, card);
      }
    };
    this.dialogResizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(this.place);
    this.wholeClosed = () => {
      this.stopFollowing();
      this.renderRoot.querySelector(".look-dialog")?.replaceChildren();
      this.inner = void 0;
      this.renderRoot.querySelector(".look-line")?.focus();
    };
  }
  static getConfigElement() {
    return document.createElement("fingrid-card-editor");
  }
  static getStubConfig() {
    return {};
  }
  setConfig(config) {
    const fail = (key, replacements) => {
      throw new Error(translate(browserLanguage(), `errors.${key}`, replacements));
    };
    if (!config) {
      fail("invalid_configuration");
    }
    const removed = removedOptions(config);
    if (removed.length) {
      fail("removed_options", { options: removed.join(", ") });
    }
    if (!LAYOUTS.includes(config.layout ?? "full")) {
      fail("invalid_layout");
    }
    if (config.icon_color !== void 0 && config.icon_color !== null && typeof config.icon_color !== "boolean") {
      fail("invalid_icon_color");
    }
    if (!validChartRows(config.chart_rows)) {
      fail("invalid_chart_rows");
    }
    if (!validHeight(config.height)) {
      fail("invalid_height");
    }
    this.config = { ...config, title: config.title === void 0 || config.title === null ? void 0 : String(config.title) };
  }
  // ---- The height ----
  /** In units of 50 px, for a masonry view. */
  getCardSize() {
    return Math.ceil(heightPx(this.config ?? {}, false) / 50);
  }
  /** The rows follow from the configuration, and a card wider than one section would only have more air in it. */
  getGridOptions() {
    const rows = rowsOf(this.config ?? {});
    return { columns: 12, min_columns: 12, max_columns: 12, rows, min_rows: rows, max_rows: rows };
  }
  inDialog() {
    return this.hasAttribute("in-dialog");
  }
  // ---- The card's life ----
  connectedCallback() {
    super.connectedCallback();
    if (this.hass) {
      this.requestUpdate();
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.resizes?.disconnect();
    this.observed = void 0;
    this.stopFollowing();
    this.renderRoot.querySelector("dialog[open]")?.close();
  }
  /** Home Assistant hands over a new `hass` at every change of any state, and few of them are the integration's. */
  shouldUpdate(changed) {
    const previous = changed.get("hass");
    const hass = this.hass;
    if (!previous || !hass || [...changed.keys()].some((key) => key !== "hass")) {
      return true;
    }
    return previous.entities !== hass.entities || previous.locale !== hass.locale || previous.language !== hass.language || previous.config?.time_zone !== hass.config?.time_zone || previous.themes?.darkMode !== hass.themes?.darkMode || Object.values(this.sensors()).some((id) => previous.states[id] !== hass.states[id]);
  }
  willUpdate(changed) {
    if (changed.size === 1 && changed.has("hover")) {
      return;
    }
    if (changed.has("hass") || changed.has("config")) {
      this.readForecasts();
    }
    this.chart = this.isLine() || !shows(this.config, "show_forecast") ? void 0 : this.forecastChart();
    if (this.hover !== void 0 && !this.chart?.times.includes(this.hover)) {
      this.hover = void 0;
    }
  }
  updated(changed) {
    super.updated(changed);
    if (this.inner && changed.has("hass")) {
      this.inner.hass = this.hass;
    }
    const line = this.renderRoot.querySelector(".look-line") ?? void 0;
    if (line !== this.observed) {
      this.resizes?.disconnect();
      if (line) {
        this.resizes?.observe(line);
      }
      this.observed = line;
    }
    this.measure();
  }
  isLine() {
    return this.config?.layout === "line";
  }
  measure() {
    if (this.isLine()) {
      const fit = measureLine(this.renderRoot, this.lineFit);
      if (fit.rest !== this.lineFit.rest) {
        this.lineFit = fit;
      }
    }
  }
  sensors() {
    const from = this.hass?.entities;
    if (!this.found || this.found.from !== from) {
      this.found = { from, sensors: this.hass ? fingridSensors(this.hass) : {} };
    }
    return this.found.sensors;
  }
  // ---- Drawing ----
  render() {
    if (!this.hass || !this.config) {
      return A;
    }
    const { config, hass } = this;
    const sensors = this.sensors();
    const header = hasHeader(config) || this.inDialog();
    const height = heightPx(config, this.layout === "grid", header);
    const card = (content) => b2`<ha-card class=${hass.themes?.darkMode ? "dark" : ""} style="height: ${height}px">${content}</ha-card>`;
    const trouble = this.trouble(hass, sensors);
    if (this.isLine()) {
      return b2`${card(trouble ? b2`<div class="look-line look-line-inset">${trouble}</div>` : this.line(hass, sensors))}
                <dialog
                    class="look-dialog"
                    aria-label=${this.heading()}
                    @close=${this.wholeClosed}
                    @pointerdown=${closeBeside}
                    @click=${closeBeside}
                ></dialog>`;
    }
    if (trouble) {
      return card(b2`<div class="card">${this.ownHeader()} ${trouble}</div>`);
    }
    const totals = shows(config, "show_totals");
    const map = shows(config, "show_map");
    return card(
      b2`<div class="card ${shows(config, "show_forecast") ? "charted" : ""}" style="gap: ${gapOf(config, height, header)}px">
                ${header ? this.header(hass, sensors) : A}
                ${map || totals ? b2`<div class="overview ${map ? "mapped" : ""}">
                              ${map ? this.map(hass, sensors) : A} ${totals ? this.totals(hass, sensors) : A}
                          </div>` : A}
                ${shows(config, "show_borders") ? this.borders(hass, sensors) : A}
                ${shows(config, "show_mix") ? this.mix(hass, sensors) : A}
                ${shows(config, "show_forecast") ? this.forecast(sensors) : A}
                ${shows(config, "show_details") ? this.details(hass, sensors) : A}
            </div>`
    );
  }
  /** Why there is nothing to show: no sensors, or none of them has a reading. */
  trouble(hass, sensors) {
    const beside = this.isLine();
    const ids = Object.values(sensors);
    if (ids.length === 0) {
      return problem("missing", this.text("card.not_found"), { beside });
    }
    const silent = ids.every((id) => ["unavailable", "unknown"].includes(hass.states[id]?.state ?? "unavailable"));
    return silent ? problem("unavailable", this.text("card.unavailable"), { beside }) : void 0;
  }
  /** The header over a problem, with only the icon and the title that the configuration itself has, and a dialog's button. */
  ownHeader() {
    const title = this.config?.title?.trim();
    const disc = this.config?.icon ? this.disc() : A;
    return title || disc !== A || this.inDialog() ? b2`<div class="look-header">
                  ${disc} <span class="look-title" title=${title ?? A}>${title}</span> ${this.closeButton()}
              </div>` : A;
  }
  closeButton() {
    return this.inDialog() ? b2`<button
                  class="close"
                  title=${this.text("card.close")}
                  aria-label=${this.text("card.close")}
                  @click=${() => this.closest("dialog")?.close()}
              >
                  <ha-icon icon="mdi:close"></ha-icon>
              </button>` : A;
  }
  /** The icon, in the status's colour when there is a status and it is known. */
  disc(status) {
    const icon = iconOf(this.config);
    const tone = status && status.tone !== "none" && this.config?.icon_color !== false ? status.tone : "";
    return icon ? b2`<div class="look-disc ${tone}"><ha-icon .icon=${icon}></ha-icon></div>` : A;
  }
  header(hass, sensors) {
    const title = this.heading();
    const statuses = showsStatus(this.config) ? gridStatus(hass, sensors) : [];
    return b2`<div class="look-header">
            ${this.disc(statuses[0])}
            <span class="look-title" title=${title}>${title}</span>
            ${statuses.map((status) => {
      const text = this.text(`status.${status.text}`);
      const content = b2`<ha-icon .icon=${status.icon}></ha-icon><span>${text}</span>`;
      return this.tappable(status.entity, `pill ${status.tone}`, content, text);
    })}
            ${this.closeButton()}
        </div>`;
  }
  totals(hass, sensors) {
    const tile = (key, name, reading) => {
      if (!sensors[key]) {
        return A;
      }
      const label = this.text(`totals.${name}`);
      const shown = reading === void 0 ? "\u2013" : this.megawatts(reading);
      return this.tappable(
        sensors[key],
        "tile",
        b2`<span class="cut tile-name" title=${label}>${label}</span>
                    <span class="cut tile-value" title=${shown}
                        >${reading === void 0 ? shown : b2`${this.number(reading)}<span class="unit"> MW</span>`}</span
                    >`
      );
    };
    const net = value(hass, sensors, "net_export");
    return b2`<div class="totals">
            ${tile("production", "production", value(hass, sensors, "production"))}
            ${tile("consumption", "consumption", value(hass, sensors, "consumption"))}
            ${tile("net_export", this.netName(net), net === void 0 ? void 0 : Math.abs(net))}
        </div>`;
  }
  /** The net flow is named by the way it goes, so its number needs no sign. */
  netName(net) {
    return direction(net) === "import" ? "net_import" : "net_export";
  }
  flows(hass, sensors) {
    return [...BORDERS, ...shows(this.config, "show_aland") ? [ALAND] : []].filter((border) => sensors[border.key]).map((border) => ({ border, reading: value(hass, sensors, border.key) }));
  }
  map(hass, sensors) {
    const flows = this.flows(hass, sensors);
    return b2`<div class="map" role="group" aria-label=${this.text("card.map")}>
            ${drawMap(flows)}
            ${flows.map(({ border, reading }) => {
      const { top, x: x2, align } = border.label;
      const name = this.text(`borders.${border.name}`);
      return b2`<div class="place ${align}" style="top: ${top}px; left: ${x2}px">
                    ${this.tappable(
        sensors[border.key],
        "flow",
        b2`<b>${reading === void 0 ? "\u2013" : this.number(Math.abs(reading))}</b><span>${name}</span>`,
        `${name}, ${this.flowText(reading)}`
      )}
                </div>`;
    })}
        </div>`;
  }
  flowText(reading) {
    const way = direction(reading);
    const shown = reading === void 0 ? "\u2013" : this.megawatts(Math.abs(reading));
    return way === "still" ? shown : `${this.text(`borders.${way}`)} ${shown}`;
  }
  borders(hass, sensors) {
    return b2`<div class="borders">
            ${this.flows(hass, sensors).map(({ border, reading }) => {
      const way = direction(reading);
      const icon = way === "still" ? "mdi:minus" : `mdi:arrow-${way === "export" ? border.out : OPPOSITE[border.out]}-bold`;
      const name = this.text(`borders.${border.name}`);
      return this.tappable(
        sensors[border.key],
        "border",
        b2`<ha-icon class=${way} .icon=${icon}></ha-icon><span class="cut name" title=${name}>${name}</span
                        ><span>${this.flowText(reading)}</span>`
      );
    })}
        </div>`;
  }
  mix(hass, sensors) {
    const shares = mixShares(hass, sensors);
    return b2`<div>
            <div class="bar">
                ${shares.map((one) => b2`<span style="flex-grow: ${one.share}; background: ${MIX_COLOURS[one.key]}"></span>`)}
            </div>
            <div class="kinds">
                ${shares.map(
      (one) => this.cell(
        sensors[one.key],
        this.text(`mix.${one.key}`),
        one.value === void 0 ? "\u2013" : this.megawatts(one.value),
        MIX_COLOURS[one.key]
      )
    )}
            </div>
        </div>`;
  }
  details(hass, sensors) {
    const units = {
      emission_factor_consumption: " g/kWh",
      non_fossil_share: percentSign(hass),
      battery_charging: " MW",
      battery_discharging: " MW"
    };
    return b2`<div class="details">
            ${Object.entries(units).filter(([key]) => sensors[key]).map(([key, unit]) => {
      const reading = value(hass, sensors, key);
      const shown = reading === void 0 ? "\u2013" : `${this.number(reading)}${unit}`;
      return this.cell(sensors[key], this.text(`details.${key}`), shown);
    })}
        </div>`;
  }
  /** A reading with its name, half as wide as the card. */
  cell(entity, name, reading, color) {
    return this.tappable(
      entity,
      "cell",
      b2`${color ? b2`<i class="swatch" style="background: ${color}"></i>` : A}<span class="cut name" title=${name}
                    >${name}</span
                ><span>${reading}</span>`
    );
  }
  /** A part that stands for a sensor, which a tap opens. A disabled sensor has none. */
  tappable(entity, classes, content, label) {
    if (!entity) {
      return b2`<div class=${classes} title=${label ?? A}>${content}</div>`;
    }
    const open = () => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: entity }, bubbles: true, composed: true }));
    return b2`<div
            class=${classes}
            role="button"
            tabindex="0"
            title=${label ?? A}
            aria-label=${label ?? A}
            @click=${open}
            @keydown=${(event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    }}
        >
            ${content}
        </div>`;
  }
  // ---- The forecasts ----
  forecastChart() {
    const sensors = this.sensors();
    const series = Object.entries(FORECAST_COLOURS).filter(([key]) => sensors[key]).map(([key, color]) => ({ key, color, points: this.forecasts[key] ?? [] }));
    return chartOf(series, Date.now(), (start, end) => dayStarts(this.hass, start, end));
  }
  forecast(sensors) {
    const chart = this.chart;
    const keys = Object.keys(FORECAST_COLOURS).filter((key) => sensors[key]);
    const rows = this.config?.chart_rows ?? CHART_ROWS.preferred;
    return b2`<div class="chart" style="--chart-rows: ${rows}">
            <div
                class="plot look-plot"
                tabindex="0"
                role="img"
                aria-label=${this.text("forecast.label")}
                @pointerdown=${this.pointAt}
                @pointermove=${this.pointAt}
                @pointerleave=${(event) => {
      if (event.pointerType !== "touch") {
        this.hover = void 0;
      }
    }}
                @keydown=${this.moveAlong}
                @blur=${() => this.hover = void 0}
            >
                ${i6([chart], () => chart ? curves(chart) : A)}
                ${chart ? b2`<span class="look-plate top">${this.megawatts(chart.top)}</span>
                              <span class="look-plate half">${this.number(chart.top / 2)}</span>
                              <div class="look-plate look-legend">
                                  ${keys.map(
      (key) => b2`<span
                                              ><i class="swatch" style="background: ${FORECAST_COLOURS[key]}"></i
                                              >${this.text(`forecast.${key}`)}</span
                                          >`
    )}
                              </div>` : this.asking ? A : problem("unavailable", this.text("forecast.unavailable"))}
                ${chart && this.hover !== void 0 ? b2`<i class="cursor" style="left: ${(share(chart.times, this.hover) * 100).toFixed(2)}%"></i>` : A}
            </div>
            <div class="axis">
                ${chart?.days.filter(({ x: x2 }) => x2 < LAST_DAY_LABEL).map(({ at, x: x2 }) => b2`<span style="left: ${(x2 * 100).toFixed(2)}%">${formatDay(this.hass, at)}</span>`)}
            </div>
            ${chart && this.hover !== void 0 ? this.tip(chart, this.hover) : A}
        </div>`;
  }
  /** The forecasts for the time pointed at. */
  tip(chart, at) {
    const x2 = share(chart.times, at);
    const place = x2 < 0.5 ? `left: calc(${(x2 * 100).toFixed(2)}% + 12px)` : `right: calc(${((1 - x2) * 100).toFixed(2)}% + 12px)`;
    return b2`<div class="look-tip" style="${place}; top: 26px" aria-hidden="true">
            <b>${formatMoment(this.hass, at)}</b>
            ${chart.series.map(({ key, color, points }) => {
      const point = points.find(({ start }) => start === at);
      return point ? b2`<span
                          ><span><i class="swatch" style="background: ${color}"></i>${this.text(`forecast.${key}`)}</span
                          ><span>${this.megawatts(point.value)}</span></span
                      >` : A;
    })}
        </div>`;
  }
  /** Asks for the forecasts again when one of the forecast sensors has moved on, which it does each quarter of an hour. */
  readForecasts() {
    if (!this.hass?.callWS || this.isLine() || !shows(this.config, "show_forecast")) {
      return;
    }
    const sensors = this.sensors();
    const ids = FORECASTS.map((key2) => sensors[key2]).filter((id) => Boolean(id));
    const key = ids.map((id) => this.hass.states[id]?.last_updated ?? "").join("|");
    if (ids.length === 0 || key === this.forecastKey) {
      return;
    }
    this.forecastKey = key;
    this.asking = true;
    this.hass.callWS({
      type: "call_service",
      domain: "fingrid",
      service: "get_forecast",
      target: { entity_id: ids },
      return_response: true
    }).then((result) => {
      const read2 = FORECASTS.map((name) => [name, forecastPoints(result.response?.[sensors[name]])]);
      this.forecasts = { ...this.forecasts, ...Object.fromEntries(read2.filter(([, points]) => points.length)) };
    }).catch((error) => console.error("fingrid-card: the forecasts couldn't be read", error)).finally(() => {
      if (key === this.forecastKey) {
        this.asking = false;
      }
    });
  }
  // ---- The line ----
  /** The grid's status on one row, with the consumption and the net flow, which opens the whole card. */
  line(hass, sensors) {
    const [status, ...others] = gridStatus(hass, sensors);
    const text = !status ? this.heading() : this.text(status.text === "normal" ? "status.grid_normal" : `status.${status.text}`);
    const consumption = value(hass, sensors, "consumption");
    const net = value(hass, sensors, "net_export");
    const rest = [
      ...others.map((other) => ({ long: this.text(`status.${other.text}`), icon: other.icon, tone: other.tone })),
      ...consumption === void 0 ? [] : [
        {
          long: `${this.text("totals.consumption")} ${this.megawatts(consumption)}`,
          short: this.number(consumption),
          icon: "mdi:home-lightning-bolt-outline"
        }
      ],
      ...net === void 0 ? [] : [
        {
          long: `${this.text(`totals.${this.netName(net)}`)} ${this.megawatts(Math.abs(net))}`,
          short: this.number(Math.abs(net)),
          icon: direction(net) === "import" ? "mdi:transmission-tower-import" : "mdi:transmission-tower-export",
          minor: true
        }
      ]
    ];
    const label = [text, ...rest.map((part) => part.long)].filter(Boolean).join(", ");
    return b2`<div
            class="look-line look-line-inset look-fit-${this.lineFit.rest}"
            role="button"
            tabindex="0"
            aria-haspopup="dialog"
            aria-label=${label}
            title=${label}
            @click=${this.openWhole}
            @keydown=${(event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        this.openWhole();
      }
    }}
        >
            ${this.disc(status)}
            <span class="look-line-main">${text}</span>
            ${lineRest(rest, this.lineFit)}
        </div>`;
  }
  stopFollowing() {
    this.dialogResizes?.disconnect();
    window.removeEventListener("resize", this.place);
    window.removeEventListener("scroll", this.place, true);
  }
  // ---- Texts ----
  /** A title of only spaces is none. */
  heading() {
    return this.config?.title?.trim() ?? this.text("common.name");
  }
  megawatts(reading) {
    return `${this.number(reading)} MW`;
  }
  number(reading) {
    return formatNumber(this.hass, reading);
  }
  text(key) {
    return translate(languageOf(this.hass), key);
  }
};
FingridCard.styles = styles;
__decorateClass([
  n4({ attribute: false })
], FingridCard.prototype, "hass", 2);
__decorateClass([
  n4({ attribute: false })
], FingridCard.prototype, "layout", 2);
__decorateClass([
  r5()
], FingridCard.prototype, "config", 2);
__decorateClass([
  r5()
], FingridCard.prototype, "forecasts", 2);
__decorateClass([
  r5()
], FingridCard.prototype, "asking", 2);
__decorateClass([
  r5()
], FingridCard.prototype, "hover", 2);
__decorateClass([
  r5()
], FingridCard.prototype, "lineFit", 2);
if (!customElements.get("fingrid-card")) {
  console.info(
    `%c  FINGRID-CARD 
%c  ${CARD_VERSION}    `,
    "color: lightblue; font-weight: bold; background: black",
    "color: white; font-weight: bold; background: dimgray"
  );
  const registry = window;
  registry.customCards = registry.customCards ?? [];
  registry.customCards.push({
    type: "fingrid-card",
    name: translate(browserLanguage(), "common.name"),
    description: translate(browserLanguage(), "common.description"),
    documentationURL: "https://github.com/jesmak/fingrid#fingrid-card",
    preview: true
  });
  customElements.define("fingrid-card", FingridCard);
}
export {
  FingridCard
};
