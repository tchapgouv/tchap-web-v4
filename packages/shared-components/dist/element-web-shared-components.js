import { clamp as e, defaultNumber as t, percentageOf as n, percentageWithin as r, sum as i } from "./numbers.js";
import * as a from "react";
import o, { Children as s, cloneElement as c, createContext as l, createElement as u, forwardRef as d, isValidElement as f, memo as p, startTransition as m, useCallback as h, useContext as g, useEffect as _, useId as v, useImperativeHandle as y, useInsertionEffect as b, useLayoutEffect as x, useMemo as S, useReducer as C, useRef as w, useState as T, useSyncExternalStore as ee, version as te } from "react";
import { Fragment as E, jsx as D, jsxs as O } from "react/jsx-runtime";
import { Avatar as ne, AvatarStack as k, Badge as re, Button as A, ChatFilter as j, CheckboxMenuItem as ie, ContextMenu as ae, Dropdown as oe, ErrorMessage as se, Field as ce, Form as le, H1 as M, H2 as ue, H3 as de, Heading as fe, HelpMessage as pe, IconButton as N, IndicatorIcon as me, InlineSpinner as he, Label as ge, Link as _e, Menu as ve, MenuItem as P, MenuTitle as ye, RadioMenuItem as be, ReleaseAnnouncement as xe, Root as Se, Separator as Ce, SubMenu as we, Submit as Te, Text as F, TextControl as Ee, Toast as De, ToggleMenuItem as Oe, Tooltip as ke, Unread as Ae, UnreadCounter as je, useIdColorHash as Me } from "@vector-im/compound-web";
import { DATA_BY_CATEGORY as Ne, getEmojiFromUnicode as Pe } from "@matrix-org/emojibase-bindings";
import { Virtuoso as Fe, VirtuosoMockContext as Ie } from "react-virtuoso";
import Le, { Text as Re } from "html-react-parser";
import { flushSync as ze } from "react-dom";
import { Group as Be, Group as Ve, Panel as He, Panel as Ue, Separator as We, Separator as Ge, usePanelCallbackRef as Ke } from "react-resizable-panels";
// \0rolldown/runtime.js
var qe = Object.create, Je = Object.defineProperty, Ye = Object.getOwnPropertyDescriptor, Xe = Object.getOwnPropertyNames, Ze = Object.getPrototypeOf, Qe = Object.prototype.hasOwnProperty, I = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), $e = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = Xe(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !Qe.call(e, s) && s !== n && Je(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = Ye(t, s)) || r.enumerable
	});
	return e;
}, et = (e, t, n) => (n = e == null ? {} : qe(Ze(e)), $e(t || !e || !e.__esModule || !Qe.call(e, "default") ? Je(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), tt = globalThis.Temporal, nt = (e, t) => `Non-positive ${e}: ${t}`, rt = (e, t) => `Non-finite ${e}: ${t}`, it = (e) => `Cannot convert bigint to ${e}`, at = "Invalid object", ot = (e, t, n, r) => st(e, t) + `; must be between ${n}-${r}`, st = (e, t) => `Invalid ${e}: ${t}`, ct = 1e3, lt = 1e6, ut = 1e9, dt = 6e10, ft = 36e11;
function pt(e) {
	return e === void 0 ? Object.create(null) : bt(e);
}
function mt(e, t = "number") {
	if (typeof e == "bigint") throw TypeError(it(t));
	if (e = Number(e), !Number.isFinite(e)) throw RangeError(rt(t, e));
	return e;
}
function ht(e, t) {
	return Math.trunc(mt(e, t)) || 0;
}
function gt(e, t) {
	return _t(ht(e, t), t);
}
function _t(e, t = "number") {
	if (e <= 0) throw RangeError(nt(t, e));
	return e;
}
function vt(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function yt(e) {
	return e !== null && (typeof e == "object" || typeof e == "function");
}
function bt(e) {
	if (!yt(e)) throw TypeError(at);
	return e;
}
// ../../node_modules/.pnpm/temporal-polyfill@1.0.8/node_modules/temporal-polyfill/chunks/internal.js
var xt = st, St = (e) => `Missing ${e}`, Ct = (e, t, n) => st(e, t) + "; must be " + Object.keys(n).join(), wt = "Cannot use valueOf", Tt = "Invalid calling context", Et = (e) => "Missing year" + (e ? "/era/eraYear" : ""), Dt = "Invalid leap month", Ot = (e) => st("Calendar", e), kt = (e, t) => `Unknown calendar ${e}; might need ${t}`, At = (e) => st("TimeZone", e), jt = (e) => `Cannot parse: ${e}`, Mt = vt, Nt = yt;
function L(e) {
	throw RangeError(e);
}
function Pt(e) {
	throw TypeError(e);
}
function Ft(e, t, n, r, i) {
	return It(t, ((e, t) => {
		let n = e[t];
		return n === void 0 && Pt(St(t)), n;
	})(e, t), n, r, i);
}
function It(e, t, n, r, i, a) {
	let o = Mt(t, n, r);
	return i && t !== o && L(((e, t, n, r, i) => i ? ot(e, i[t], i[n], i[r]) : ot(e, t, n, r))(e, t, n, r, a)), o;
}
function Lt(e, t = Map, n = 1e4) {
	let r = new t();
	return (t, ...i) => {
		if (r.has(t)) return r.get(t);
		r.size >= n && r.clear();
		let a = e(t, ...i);
		return r.set(t, a), a;
	};
}
var Rt = (e) => zt({ name: e }, 1), zt = (e, t) => Vt((e) => ({
	value: e,
	configurable: 1,
	writable: !t
}), e), Bt = (e) => ({ [Symbol.toStringTag]: {
	value: e,
	configurable: 1
} });
function Vt(e, t) {
	let n = {};
	for (let r in t) n[r] = e(t[r], r);
	return n;
}
function Ht(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
function Ut(e) {
	let t = {};
	for (let n of e) t[n] = (e) => e[n];
	return t;
}
function Wt(e, t, n = Object.create(null)) {
	for (let r of e) n[r] = t[r];
	return n;
}
function Gt(e, t, n) {
	for (let r of e) if (t[r] !== n[r]) return 0;
	return 1;
}
function Kt(e, t, n) {
	let r = { ...n };
	for (let n = 0; n < t; n++) r[e[n]] = 0;
	return r;
}
function qt(e, ...t) {
	return (...n) => e(...t, ...n);
}
function Jt() {}
function Yt(e) {
	return e[0].toUpperCase() + e.substring(1);
}
function Xt(...e) {
	return [].concat(...e).sort();
}
function Zt(e) {
	return RegExp(`^${e}$`);
}
function Qt(e) {
	return parseInt(e.padEnd(9, "0"));
}
function $t(e) {
	return e === void 0 ? 0 : parseInt(e);
}
function en(e, t) {
	return String(t).padStart(e, "0");
}
var tn = /*@__PURE__*/ qt(en, 2);
function nn(e, t) {
	return Math.sign(e - t);
}
function rn(e, t) {
	return e < t ? -1 : +(e > t);
}
function an(e, t) {
	let n = e / t;
	return e % t < 0n ? n - 1n : n;
}
function on(e, t) {
	let n = an(e, t);
	return [n, e - n * t];
}
function sn(e, t) {
	return [Math.floor(e / t), cn(e, t)];
}
function cn(e, t) {
	return (e % t + t) % t;
}
function ln(e, t) {
	return Math.trunc(e / t) || 0;
}
function un(e, t) {
	return e % t || 0;
}
function dn(e, t = 1) {
	return t * (.5 + e / 5);
}
function fn(e) {
	return Math.abs(e % 1) === .5;
}
var pn = "iso8601", mn = {
	bce: -1,
	ce: 0
};
function hn(e) {
	let t = e.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, "");
	return t === "bc" || t === "b" ? "bce" : t === "ad" || t === "a" ? "ce" : t;
}
function gn(e) {
	return e === void 0 ? "iso8601" : e === 0 ? "gregory" : e.id;
}
var _n = /^M(\d{2})(L?)$/;
function vn(e) {
	let t = _n.exec(e);
	return t || L(((e) => `Invalid monthCode: ${e}`)(e)), [parseInt(t[1]), !!t[2]];
}
function yn(e, t) {
	return "M" + tn(e) + (t ? "L" : "");
}
function bn(e, t, n) {
	return e + (t || n && e >= n ? 1 : 0);
}
var xn = {
	nanosecond: 0,
	microsecond: 1,
	millisecond: 2,
	second: 3,
	minute: 4,
	hour: 5,
	day: 6,
	week: 7,
	month: 8,
	year: 9
}, Sn = /*@__PURE__*/ Object.keys(xn), Cn = ct, wn = lt, Tn = ut, En = dt, Dn = ft, On = 864e11, kn = [
	1,
	Cn,
	wn,
	Tn,
	En,
	Dn,
	On
], An = /*@__PURE__*/ BigInt(Cn), jn = /*@__PURE__*/ BigInt(wn), Mn = /*@__PURE__*/ BigInt(Tn), Nn = /*@__PURE__*/ BigInt(En), Pn = /*@__PURE__*/ BigInt(Dn), Fn = /*@__PURE__*/ BigInt(On);
function In(e, t) {
	let n = Number(e / Fn), r = Number(e % Fn);
	return On / t * n + (Math.trunc(r / t) + r % t / t);
}
var Ln = /*@__PURE__*/ Sn.slice(0, 6), Rn = /*@__PURE__*/ Ut(Ln), zn = ["year"], Bn = ["day"], Vn = [
	"day",
	"month",
	"year"
], Hn = ["offset"], Un = ["timeZone"], Wn = ["era", "eraYear"], Gn = [
	"era",
	"eraYear",
	"year"
], Kn = ["month", "monthCode"], qn = [
	"day",
	"month",
	"monthCode"
], Jn = /*@__PURE__*/ Xt(Ln), Yn = /*@__PURE__*/ Xt(Wn, zn), Xn = /*@__PURE__*/ Xt(Kn, zn), Zn = /*@__PURE__*/ Xt(Wn, Xn), Qn = /*@__PURE__*/ Xt(["monthCode"], zn), $n = /*@__PURE__*/ Xt(Wn, Qn), er = /*@__PURE__*/ Xt(Bn, ["monthCode"]), tr = /*@__PURE__*/ Xt(Bn, Xn), nr = /*@__PURE__*/ Xt(Bn, Wn, Xn), rr = /*@__PURE__*/ Xt(tr, Ln), ir = /*@__PURE__*/ Xt(nr, Ln), ar = /*@__PURE__*/ Xt(tr, Ln, Hn), or = /*@__PURE__*/ Xt(nr, Ln, Hn), sr = /*@__PURE__*/ Xt(tr, Ln, Hn, Un), cr = /*@__PURE__*/ Xt(nr, Ln, Hn, Un), lr = /*@__PURE__*/ Xt(Bn, Qn), ur = /*@__PURE__*/ Xt(Bn, Wn, Qn), dr = /*@__PURE__*/ Ht(Ln, 0);
function fr(e) {
	return mr(e, 1), e;
}
var pr = {
	hour: 23,
	minute: 59,
	second: 59
};
function mr(e, t) {
	let n = {};
	for (let r of Ln) n[r] = It(r, e[r], 0, pr[r] || 999, t);
	return n;
}
function hr(e) {
	return _r(e) * Tn + vr(e);
}
function gr(e) {
	return 1e3 * _r(e) + e.millisecond;
}
function _r(e) {
	return 3600 * e.hour + 60 * e.minute + e.second;
}
function vr(e) {
	return e.millisecond * wn + e.microsecond * Cn + e.nanosecond;
}
function yr(e) {
	let [t, n] = sn(e, On);
	return [br(n), t];
}
function br(e) {
	let [t, n] = sn(e, wn), [r, i] = sn(n, Cn);
	return xr(t, r, i);
}
function xr(e, t = 0, n = 0) {
	let [r, i] = sn(e, 36e5), [a, o] = sn(i, 6e4), [s, c] = sn(o, 1e3);
	return {
		hour: r,
		minute: a,
		second: s,
		millisecond: c,
		microsecond: t,
		nanosecond: n
	};
}
function Sr(e) {
	let [t, n] = on(e, Mn);
	return [Number(t), Number(n)];
}
function Cr(e) {
	return Number(an(e, jn));
}
function wr(e) {
	return Er(e) + BigInt(hr(e));
}
function Tr(e) {
	return Dr(e) + gr(e);
}
function Er(e) {
	return BigInt(Or(e)) * Fn;
}
function Dr(e) {
	return 864e5 * Or(e);
}
function Or(e) {
	return kr(e.year, e.month, e.day);
}
function kr(e, t = 1, n = 1) {
	let r = t - 1;
	return e += Math.floor(r / 12), t = cn(r, 12), Date.UTC(e % 400 - 400, t, 0) / 864e5 + 146097 * (ln(e, 400) + 1) + n;
}
function Ar(e) {
	let [t, n] = on(e, Fn);
	return {
		...jr(Number(t)),
		...br(Number(n))
	};
}
function jr(e) {
	let t = /* @__PURE__ */ new Date(864e5 * cn(e, 146097));
	return {
		year: t.getUTCFullYear() + 400 * Math.floor(e / 146097),
		month: t.getUTCMonth() + 1,
		day: t.getUTCDate()
	};
}
function Mr(e) {
	return [e, 0];
}
function Nr(e, t) {
	if (!t) return {
		year: 1972,
		month: e
	};
}
function Pr(e, t, n) {
	return {
		year: e,
		month: t,
		day: n
	};
}
function Fr(e, t) {
	switch (t) {
		case 2: return Lr(e) ? 29 : 28;
		case 4:
		case 6:
		case 9:
		case 11: return 30;
	}
	return 31;
}
function Ir(e) {
	return Lr(e) ? 366 : 365;
}
function Lr(e) {
	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
}
function Rr(e, t, n) {
	return e += ln(n, 12), (t += un(n, 12)) < 1 ? (e--, t += 12) : t > 12 && (e++, t -= 12), {
		year: e,
		month: t
	};
}
function zr(e, t, n, r) {
	return 12 * (n - e) + r - t;
}
function Br(e) {
	return cn(kr(e.year, e.month, e.day) + 4, 7) || 7;
}
function Vr(e) {
	return kr(e.year, e.month, e.day) - kr(e.year) + 1;
}
function Hr(e) {
	let t = e.year, n = Math.floor((Vr(e) - Br(e) + 10) / 7), r = Ur(t);
	return n < 1 ? n = r = Ur(--t) : n > r && (n = 1, r = Ur(++t)), {
		weekOfYear: n,
		yearOfWeek: t,
		De: r
	};
}
function Ur(e) {
	let t = Br({
		year: e,
		month: 1,
		day: 1
	});
	return t === 4 || t === 3 && Lr(e) ? 53 : 52;
}
function Wr({ year: e }) {
	return e < 1 ? {
		era: "bce",
		eraYear: 1 - e
	} : {
		era: "ce",
		eraYear: e
	};
}
function Gr(e) {
	return Kr(e), fr(e);
}
function Kr(e) {
	return qr(e, 1), e;
}
function qr(e, t) {
	let { year: n } = e, r = Ft(e, "month", 1, 12, t);
	return {
		year: n,
		month: r,
		day: Ft(e, "day", 1, Fr(n, r), t)
	};
}
function Jr(e, t) {
	return e ? e.de(t) : t;
}
function Yr(e, t, n) {
	return e ? e.L(t, n) : Mr(n);
}
function Xr(e, t) {
	return e === 0 ? Wr(t) : e && e.h?.(t) || {};
}
function Zr(e, t, n, r) {
	return e ? e.fe(t, n, r) : Pr(t, n, r);
}
function Qr(e, t) {
	return e ? e.j(t) : 12;
}
function $r(e, t, n) {
	return e ? e.o(t, n) : Fr(t, n);
}
function ei(e, t) {
	let { year: n, month: r } = Jr(e, t), [i, a] = Yr(e, n, r);
	return yn(i, a);
}
function ti(e, t) {
	let { year: n } = Jr(e, t);
	return e ? e.q(n) : Lr(n);
}
function ni(e, t) {
	let { year: n } = Jr(e, t);
	return Qr(e, n);
}
function ri(e, t) {
	let { year: n, month: r } = Jr(e, t);
	return $r(e, n, r);
}
function ii(e, t) {
	let { year: n } = Jr(e, t);
	return e ? e.i(n) : Ir(n);
}
function ai(e, t) {
	if (!e) return Vr(t);
	let { year: n } = Jr(e, t), r = Zr(e, n, 1, 1);
	return Or(t) - Or(r) + 1;
}
function oi(e, t) {
	return e === void 0 ? Hr(t).weekOfYear : void 0;
}
function si(e, t) {
	return e === void 0 ? Hr(t).yearOfWeek : void 0;
}
var ci = /*@__PURE__*/ Sn.map((e) => e + "s"), li = /*@__PURE__*/ Ut(ci), ui = /*@__PURE__*/ Xt(ci), di = /*@__PURE__*/ ci.slice(0, 6), fi = /*@__PURE__*/ ci.slice(6), pi = /*@__PURE__*/ fi.slice(1), mi = /*@__PURE__*/ Ht(ci, 0), hi = /*@__PURE__*/ Ht(di, 0), gi = /*@__PURE__*/ qt(Kt, ci);
function _i(e, t) {
	return t ?? L(St(e)), t;
}
var vi = /*@__PURE__*/ qt(yi, "string");
function yi(e, t, n = e) {
	return typeof t !== e && Pt(xt(n, t)), t;
}
function bi(e, t = "number") {
	return Number.isInteger(e) || L(((e, t) => `Non-integer ${e}: ${t}`)(t, e)), e || 0;
}
function xi(e) {
	return typeof e == "symbol" && Pt("Cannot convert Symbol to string"), String(e);
}
function Si(e) {
	if (!yt(e)) return e;
	let t = e[Symbol.toPrimitive];
	if (t != null) {
		typeof t != "function" && Pt();
		let n = Reflect.apply(t, e, ["string"]);
		return yt(n) && Pt(), n;
	}
	return Date.prototype[Symbol.toPrimitive].call(e, "string");
}
function Ci(e) {
	return typeof e == "boolean" ? BigInt(+!!e) : typeof e == "string" ? BigInt(e) : (typeof e != "bigint" && Pt(`Invalid bigint: ${e}`), e);
}
function wi(e, t) {
	return bi(mt(e, t), t);
}
var Ti = "smallestUnit", Ei = {
	constrain: 0,
	reject: 1
}, Di = {
	compatible: 0,
	reject: 1,
	earlier: 2,
	later: 3
}, Oi = {
	reject: 0,
	use: 1,
	prefer: 2,
	ignore: 3
}, ki = {
	auto: 0,
	never: 1,
	critical: 2,
	always: 3
}, Ai = {
	auto: 0,
	never: 1,
	critical: 2
}, ji = {
	auto: 0,
	never: 1
}, Mi = {
	floor: 0,
	halfFloor: 1,
	ceil: 2,
	halfCeil: 3,
	trunc: 4,
	halfTrunc: 5,
	expand: 6,
	halfExpand: 7,
	halfEven: 8
}, Ni = [
	Math.floor,
	(e) => fn(e) ? Math.floor(e) : Math.round(e),
	Math.ceil,
	(e) => fn(e) ? Math.ceil(e) : Math.round(e),
	Math.trunc,
	(e) => fn(e) ? Math.trunc(e) || 0 : Math.round(e),
	(e) => e < 0 ? Math.floor(e) : Math.ceil(e),
	(e) => Math.sign(e) * Math.round(Math.abs(e)) || 0,
	(e) => fn(e) ? (e = Math.trunc(e) || 0) + e % 2 : Math.round(e)
], Pi = {
	previous: -1,
	next: 1
};
function Fi(e) {
	let t = e.roundingIncrement;
	if (t === void 0) return 1;
	let n = ht(t, "roundingIncrement");
	return (n < 1 || n > 10 ** 9) && L(xt("roundingIncrement", n)), n;
}
function Ii(e) {
	let t = e.fractionalSecondDigits;
	if (t !== void 0) {
		if (typeof t != "number") {
			if (xi(t) === "auto") return;
			L(xt("fractionalSecondDigits", t));
		}
		t = It("fractionalSecondDigits", Math.floor(t), 0, 9, 1);
	}
	return t;
}
function Li(e, t, n = 0, r) {
	let i = t[e];
	if (i === void 0) return r ? n : void 0;
	if (i = xi(i), i === "auto") return r ? n : null;
	let a = xn[i];
	return a === void 0 && (a = ci.indexOf(i)), a < 0 && L(Ct(e, i, xn)), a;
}
function Ri(e, t, n, r = 0) {
	let i = n[e];
	if (i === void 0) return r;
	let a = xi(i), o = t[a];
	return o === void 0 && L(Ct(e, a, t)), o;
}
var zi = /*@__PURE__*/ qt(Li, Ti), Bi = /*@__PURE__*/ qt(Li, "largestUnit"), Vi = /*@__PURE__*/ qt(Li, "unit"), Hi = /*@__PURE__*/ qt(Ri, "overflow", Ei), Ui = /*@__PURE__*/ qt(Ri, "disambiguation", Di), Wi = /*@__PURE__*/ qt(Ri, "offset", Oi), Gi = /*@__PURE__*/ qt(Ri, "calendarName", ki), Ki = /*@__PURE__*/ qt(Ri, "timeZoneName", Ai), qi = /*@__PURE__*/ qt(Ri, "offset", ji), Ji = /*@__PURE__*/ qt(Ri, "roundingMode", Mi), Yi = /*@__PURE__*/ qt(Ri, "direction", Pi);
function Xi(e, t) {
	return typeof e == "string" ? ((e, t) => {
		let n = Object.create(null);
		return n[e] = t, n;
	})(t, e) : bt(e);
}
function Zi(e, t, n, r) {
	let i = r ? On : kn[t + 1];
	if (i) {
		let n = e * kn[t];
		(i % n || !r && n === i) && L(xt("roundingIncrement", e));
	} else !n && e > 1 && L(xt("roundingIncrement", e));
	return e;
}
function Qi(e, t, n, r) {
	return t != null && It(e, t, n, r, 1, Sn), t;
}
function $i(e, t) {
	t > e && L("smallestUnit > largestUnit");
}
function ea(e, t, n, r = 9, i = 0, a = 4) {
	t = pt(t);
	let o = Bi(t, i), s = Fi(t), c = Ji(t, a), l = zi(t, i, 1);
	return o = Qi("largestUnit", o, i, r), l = Qi(Ti, l, i, r), o == null ? o = Math.max(n, l) : $i(o, l), s = Zi(s, l, 1), e && (c = ((e) => e < 4 ? (e + 2) % 4 : e)(c)), [
		o,
		l,
		s,
		c
	];
}
function ta(e, t = 6, n) {
	let r = Fi(e = Xi(e, Ti)), i = Ji(e, 7), a = zi(e);
	return a = _i(Ti, a), a = Qi(Ti, a, 0, t), r = Zi(r, a, void 0, n), [
		a,
		r,
		i
	];
}
function na(e, t) {
	return Wt(Vn, e, Wt(Ln, t));
}
var ra = /*@__PURE__*/ BigInt(1e8) * Fn, ia = /*@__PURE__*/ BigInt(-1e8) * Fn, aa = ia - Fn;
function oa(e) {
	let t = 12 * e.year + e.month;
	return (t < -3261848 || t > 3309129) && L("Out-of-bounds date"), e;
}
function sa(e, t = 1) {
	let n = Er(e);
	return (n < (t ? aa : ia) || n > ra) && L("Out-of-bounds date"), e;
}
function ca(e) {
	return la(wr(e)), e;
}
function la(e) {
	return (e <= aa || e >= ra + Fn) && L("Out-of-bounds date"), e;
}
function ua(e) {
	return (e < ia || e > ra) && L("Out-of-bounds date"), e;
}
function da(e, t) {
	return ua(Er(e) + BigInt(hr(e) - t));
}
function fa(e, t, n) {
	return pa(e / t, n) * t || 0;
}
function pa(e, t) {
	return Ni[t](e);
}
function ma(e, t, n, r) {
	let i = ga(e, t, r, n);
	return va(i, Number(n - i.N) / Number(i.te - i.N));
}
function ha(e, t, n, r) {
	return fa(va(e, ya(t, e.N, e.te)), n, r);
}
function ga(e, t, n, r) {
	let i = _a(e, t, n);
	return ((e, t, n, r) => r > 0 ? t <= e && e <= n : n <= e && e <= t)(r, i.N, i.te, Math.sign(t)) || (i = _a(e + t, t, n)), i;
}
function _a(e, t, n) {
	let r = e + t;
	return {
		ve: e,
		pe: r,
		N: n(e),
		te: n(r)
	};
}
function va(e, t) {
	return e.ve + t * (e.pe - e.ve);
}
function ya(e, t, n) {
	let r = n - t, i = e - t;
	if (!i) return 0;
	let a = i < 0n ? -i : i, o = r < 0n ? -r : r, s = rn(i, 0n) === rn(r, 0n) ? 1 : -1;
	return rn(a, o) <= 0 ? a === o ? s : dn(rn(2n * a, o), s) : Number(i) / Number(r);
}
function ba(e) {
	return { epochNanoseconds: e };
}
function xa(e, t, n) {
	return {
		calendar: n,
		timeZone: t,
		epochNanoseconds: e
	};
}
function Sa(e, t) {
	return Wt(Ln, e, Ca(e, t));
}
function Ca(e, t) {
	return Wt(Vn, e, { calendar: t });
}
function wa(e) {
	return Wt(Ln, e);
}
function Ta(e) {
	return Wt(ci, e, { sign: Go(e) });
}
function Ea(e, t, n, r) {
	return xa(t === 6 ? ja(e, r) : Ma(e, t, n, r), e.timeZone, e.calendar);
}
function Da(e) {
	let [t, n] = Ba(e);
	return In(n - t, Dn);
}
function Oa(e) {
	let { timeZone: t, calendar: n } = e;
	return xa($a(t, na(Ja(e), dr)), t, n);
}
function ka(e, t, n, r, i, a, o, s) {
	if (r === 0 && i === 1) return e;
	let c = Go(e) || 1, [l, u, d] = (Lo(r, s) ? s && r < 6 && n >= 6 ? Ra : za : La)(c, e, t, n, r, i, a, o);
	return d && r !== 7 && (l = ((e, t, n, r, i, a) => {
		for (let o = r + 1; o <= n; o++) {
			if (o === 7 && n !== 7) continue;
			let r = gi(o, e);
			r[ci[o]] += i;
			let s = rn(t, No(a, r));
			if (s && s !== i) break;
			e = r;
		}
		return e;
	})(l, u, n, Math.max(6, r), c, o)), l;
}
function Aa(e, t, n) {
	let r = Math.max(Math.min(ts(e), 6), 3);
	return Qo(Ua(Yo(e), BigInt(t), n), r);
}
function ja(e, t) {
	let [n, r] = Ba(e);
	return Va(e.epochNanoseconds, n, r, t);
}
function Ma(e, t, n, r) {
	if (t === 0 && n === 1) return e.epochNanoseconds;
	let i = Ja(e);
	return Xa(e.timeZone, Na(i, t, n, r), i.offsetNanoseconds);
}
function Na(e, t, n, r) {
	return Fa(e, Ka(t, n), r, kn[t + 1]);
}
function Pa(e, t, n, r) {
	return Ia(e, Ka(t, n), r, kn[t + 1]);
}
function Fa(e, t, n, r) {
	let [i, a] = Ia(e, t, n, r), o = na(po(e, a), i);
	return ca(o), o;
}
function Ia(e, t, n, r = On) {
	let i = hr(e), a = i % r;
	return yr(i - a + fa(a, t, n));
}
function La(e, t, n, r, i, a, o, s) {
	let c = ci[i], l = gi(i, t);
	i === 7 && (t = {
		...t,
		weeks: t.weeks + Math.trunc(t.days / 7)
	});
	let u = ln(t[c], a) * a, d = ga(u, a * e, (e) => (l[c] = e, No(s, l)), n), f = ha(d, n, a, o);
	return l[c] = f, [
		l,
		f === d.pe ? d.te : d.N,
		f !== u
	];
}
function Ra(e, t, n, r, i, a, o, s) {
	let c = Number(Xo(t)), l = Ka(i, a), u = fa(c, l, o), d = {
		...t,
		...hi
	}, f = s.X(d), p = s.X({
		...d,
		days: d.days + e
	}), m = Number(p - f);
	Math.sign(m) !== e && L("Out-of-bounds TimeZone gap");
	let h = u - m, g = 0, _;
	h && Math.sign(h) !== e ? _ = f + BigInt(u) : (g += e, u = fa(h, l, o), _ = p + BigInt(u));
	let v = $o(u);
	return [
		{
			...t,
			...v,
			days: t.days + g
		},
		_,
		!!g
	];
}
function za(e, t, n, r, i, a, o) {
	let s = Yo(t), c = Ua(s, qa(i, a), o), l = c - s, u = Math.sign(Number(c / Fn) - Number(s / Fn)) === e, d = Qo(c, Math.min(r, 6));
	return [
		{
			...t,
			...d
		},
		n + l,
		u
	];
}
function Ba(e) {
	let { timeZone: t } = e, n = na(Ja(e), dr), r = na(po(n, 1), dr);
	return [$a(t, n), $a(t, r)];
}
function Va(e, t, n, r) {
	return pa(ya(e < n ? e : n - 1n, t, n), r) ? n : t;
}
function Ha(e) {
	return fa(e, En, 7);
}
function Ua(e, t, n) {
	return Ga(e, t, n, e / t % 2n);
}
function Wa(e, t, n) {
	let [r, i] = on(e, Fn), a = r * Fn;
	return a + Ga(i, t, n, a / t + i / t & 1n);
}
function Ga(e, t, n, r) {
	let i = e / t, a = e % t, o = 0;
	a && (o = dn(rn(2n * (a < 0n ? -a : a), t), Math.sign(Number(a))));
	let s = pa(Number(r) + o, n);
	return (i - r + BigInt(s)) * t;
}
function Ka(e, t) {
	return kn[e] * t;
}
function qa(e, t) {
	return BigInt(kn[e]) * BigInt(t);
}
var Ja = /*@__PURE__*/ Lt(Ya, WeakMap);
function Ya(e) {
	let { epochNanoseconds: t, timeZone: n } = e, r = n.B(t);
	return {
		...Ar(t + BigInt(r)),
		offsetNanoseconds: r
	};
}
function Xa(e, t, n) {
	return Za(e, t, n, 2, 0);
}
function Za(e, t, n, r = 0, i = 0, a, o) {
	if (o || n !== void 0 && r === 1) return da(t, n || 0);
	let s = e.O(t);
	if (n !== void 0 && r !== 3) {
		sa(t, 0);
		let e = ((e, t, n, r) => {
			let i = wr(t);
			r && (n = Ha(n));
			for (let t of e) {
				let e = Number(i - t);
				if (r && (e = Ha(e)), e === n) return t;
			}
		})(s, t, n, a);
		if (e !== void 0) return e;
		r === 0 && L("Invalid TimeZone offset");
	}
	return Qa(e, t, i, s);
}
function Qa(e, t, n = 0, r = e.O(t)) {
	if (r.length === 1) return r[0];
	if (n === 1 && L("Ambiguous offset"), r.length) return r[+(n === 3)];
	let i = wr(t), a = ((e, t) => {
		let n = e.B(t - Fn);
		return ((e) => (e > On && L("Out-of-bounds TimeZone gap"), e))(e.B(t + Fn) - n);
	})(e, i), o = Ar(i + BigInt(a * (n === 2 ? -1 : 1)));
	return (r = e.O(o))[n === 2 ? 0 : r.length - 1];
}
function $a(e, t) {
	let n = e.O(t);
	if (n.length) return n[0];
	let r = wr(t) - Fn;
	return e.C(r, 1);
}
function eo(e, t, n, r = 0) {
	return Go(n) && It("unit", ts(n), 8, 9, 1, ci), oo(e, ao(e, sa(oo(e, t)), n, r));
}
function to(e, t, n = 0) {
	let { calendar: r, epochNanoseconds: i, timeZone: a } = e, o = Xo(t), s = i;
	if (es(t)) {
		let i = Ja(e);
		s = Qa(a, na(ao(r, i, {
			...t,
			...hi
		}, n), i)) + o;
	} else s += o;
	return {
		...e,
		epochNanoseconds: ua(s)
	};
}
function no(e, t, n, r = 0) {
	let [i, a] = ro(t, n);
	return ca(na(ao(e, t, {
		...n,
		...hi,
		days: n.days + a
	}, r), i));
}
function ro(e, t) {
	return uo(e, Xo(t));
}
function io(e, t) {
	return fo(e, (It("unit", ts(n = t), 0, 5, 1, ci), Xo(n)));
	var n;
}
function ao(e, t, n, r = 0) {
	let { years: i, months: a, weeks: o, days: s } = n, c;
	if (s += Number(Xo(n) / Fn), i || a) c = so(e, t, i, a, r);
	else {
		if (!o && !s) return t;
		c = t;
	}
	return (o || s) && (c = po(c, 7 * o + s)), sa(c);
}
function oo(e, t) {
	return po(t, 1 - Jr(e, t).day);
}
function so(e, t, n, r, i) {
	let { year: a, month: o, day: s } = Jr(e, t);
	if (n) {
		let [t, r] = Yr(e, a, o);
		a += n, o = lo(e, t, r, e ? e.p(a) : void 0, i), o = It("month", o, 1, Qr(e, a), i);
	}
	if (r) {
		let t = co(e, a, o, r);
		({year: a, month: o} = t);
	}
	return s = It("day", s, 1, $r(e, a, o), i), Zr(e, a, o, s);
}
function co(e, t, n, r) {
	return e ? e.ae(t, n, r) : Rr(t, n, r);
}
function lo(e, t, n, r, i) {
	if (n) {
		let n = e ? e.l : void 0;
		if (r !== void 0 && (n < 0 || r === t + 1)) return r;
		if (i === 1 && L(Dt), n < 0) return -n;
	}
	return bn(t, 0, r);
}
function uo(e, t) {
	let n = Number(t / Fn), r = Number(t % Fn), [i, a] = yr(hr(e) + r);
	return [i, n + a];
}
function fo(e, t) {
	return ua(e + t);
}
function po(e, t) {
	return t ? jr(Or(e) + t) : e;
}
function mo(e, t) {
	return gn(e) !== gn(t) && L("Mismatching Calendars"), e;
}
function ho(e, t) {
	return e.m !== t.m && L("Mismatching TimeZones"), e;
}
function go(e) {
	return e.timeZone.id;
}
function _o(e, t, n, r, i, a, o) {
	return r < 6 ? Co(t.epochNanoseconds, n.epochNanoseconds, r, i, a, o) : ((e, t, n, r, i, a, o) => {
		let s = ho(t.timeZone, n.timeZone), c = n.epochNanoseconds;
		if (c === t.epochNanoseconds) return mi;
		let l;
		return l = wo(s, e, t, n, r), l = ka(l, c, r, i, a, o, Po(e, s, t), 1), l;
	})(e, t, n, r, i, a, o);
}
function vo(e, t, n, r, i, a, o) {
	return r <= 6 ? Co(wr(t), wr(n), r, i, a, o) : ((e, t, n, r, i, a, o) => {
		let s = wr(n), c = rn(s, wr(t));
		if (!c) return mi;
		let l;
		return l = Eo(e, t, n, c, r), l = ka(l, s, r, i, a, o, ((e, t) => ({
			ne: wr(t),
			X: (n) => wr(na(ao(e, t, n), t))
		}))(e, t)), l;
	})(e, t, n, r, i, a, o);
}
function yo(e, t, n, r, i, a, o) {
	let s = oo(e, t), c = oo(e, n);
	return ko(s, c) ? So(e, sa(s), sa(c), r, i, a, o, 8) : mi;
}
function bo(e, t, n, r, i, a, o, s = 6) {
	return r === 6 ? Co(Er(t), Er(n), r, i, a, o) : So(e, t, n, r, i, a, o, s);
}
function xo(e, t, n, r, i, a) {
	let o = fa(hr(t) - hr(e), Ka(r, i), a);
	return {
		...mi,
		...$o(o, n)
	};
}
function So(e, t, n, r, i, a, o, s = 6) {
	let c = Er(n);
	if (!ko(t, n)) return mi;
	let l;
	return l = Oo(e, t, n, r), i === s && a === 1 || (l = ka(l, c, r, i, a, o, Fo(e, t))), l;
}
function Co(e, t, n, r, i, a) {
	return {
		...mi,
		...Qo(Ua(t - e, qa(r, i), a), n)
	};
}
function wo(e, t, n, r, i) {
	return i < 6 ? {
		...mi,
		...Qo(r.epochNanoseconds - n.epochNanoseconds, i)
	} : ((e, n, r) => {
		let a = rn(r.epochNanoseconds, n.epochNanoseconds);
		if (!a) return mi;
		if (!ko(Ja(n), Ja(r))) return {
			...mi,
			...Qo(r.epochNanoseconds - n.epochNanoseconds, 5)
		};
		let [o, s, c] = Do(e, n, r, a);
		return {
			...(l = o, u = s, Oo(t, l, u, i)),
			...$o(c)
		};
		var l, u;
	})(e, n, r);
}
function To(e, t, n, r) {
	let i = wr(t), a = wr(n), o = rn(a, i);
	return o ? r <= 6 ? {
		...mi,
		...Qo(a - i, r)
	} : Eo(e, t, n, o, r) : mi;
}
function Eo(e, t, n, r, i) {
	let a = n, o = hr(n) - hr(t);
	return Math.sign(o) === -r && (a = po(n, -r), o += On * r), {
		...Oo(e, t, a, i),
		...$o(o)
	};
}
function Do(e, t, n, r) {
	let i = Ja(t), a = Ja(n), o = n.epochNanoseconds, s = 0, c = hr(a) - hr(i);
	Math.sign(c) === -r && s++;
	let l = r > 0 ? 2 : 1;
	for (;; s++) {
		let t = po(a, s * -r), n = Qa(e, na(t, i));
		if (s === l || rn(o, n) !== -r) return [
			i,
			t,
			Number(o - n)
		];
	}
}
function Oo(e, t, n, r) {
	if (r <= 7) return ((e, t, n) => {
		let r = Ao(t, n);
		return e ? {
			...mi,
			weeks: ln(r, 7),
			days: un(r, 7)
		} : {
			...mi,
			days: r
		};
	})(r === 7, t, n);
	let i = Jr(e, t), a = Jr(e, n);
	if (r === 8) {
		let { year: r, month: o, day: s } = i, { year: c, month: l, day: u } = a, d = Math.sign(nn(c, r) || nn(l, o) || Ao(t, n)), f = 0, p = 0;
		if (d) {
			f = e ? e.ee(r, o, c, l) : zr(r, o, c, l);
			let i = so(e, t, 0, f, 0);
			d * nn(s, u) > 0 && (f -= d, i = so(e, t, 0, f, 0)), p = Ao(i, n);
		}
		return {
			...mi,
			months: f,
			days: p
		};
	}
	let { year: o, month: s, day: c } = i, { year: l, month: u, day: d } = a, f = l - o, p = u - s, m = d - c;
	if (f || p) {
		let t = Math.sign(f || p), n = $r(e, l, u), r = 0;
		if (Math.sign(d - c) === -t) {
			let i = n, a = co(e, l, u, -t);
			({year: l, month: u} = a), f = l - o, p = u - s, n = $r(e, l, u), r = t < 0 ? -i : n;
		}
		if (m = d - Math.min(c, n) + r, f) {
			let [n, r] = Yr(e, o, s), [i, a] = Yr(e, l, u), c = e ? e.l : void 0;
			if (p = c !== void 0 && r && !a && (c < 0 ? t > 0 && i === -c : t < 0 && i === n) ? 0 : i - n || Number(a) - Number(r), Math.sign(p) === -t) {
				let i = t < 0 && -Qr(e, l);
				l -= t, f = l - o, p = u - lo(e, n, r, e ? e.p(l) : void 0, 0) + (i || Qr(e, l));
			} else if (e) {
				let t = lo(e, n, r, e.p(l), 0);
				p = e.ee(l, t, l, u);
			}
		}
	}
	return {
		...mi,
		years: f,
		months: p,
		days: m
	};
}
function ko(e, t) {
	return nn(e.year, t.year) || nn(e.month, t.month) || nn(e.day, t.day);
}
function Ao(e, t) {
	return Or(t) - Or(e);
}
function jo(e, t, n) {
	return Io(e) ? ((e, t, n) => {
		let { calendar: r, timeZone: i } = e, a = to(e, t);
		return [
			wo(i, r, e, a, n),
			a.epochNanoseconds,
			Po(r, i, e)
		];
	})(e, t, n) : ((e, t, n) => {
		let { calendar: r } = e, i = ca(na(e, dr)), a = no(r, i, t);
		return [
			To(r, i, a, n),
			wr(a),
			Fo(r, e)
		];
	})(e, t, n);
}
function Mo(e, t) {
	return Io(e) ? to(e, t).epochNanoseconds : wr(no(e.calendar, na(e, dr), t));
}
function No(e, t) {
	return es(t) ? e.X(t) : e.ne;
}
function Po(e, t, n) {
	let r = Ja(n);
	return {
		ne: n.epochNanoseconds,
		X: (n) => Qa(t, na(ao(e, r, n), r))
	};
}
function Fo(e, t) {
	return {
		ne: Er(t),
		X: (n) => Er(ao(e, t, n))
	};
}
function Io(e) {
	return "timeZone" in e;
}
function Lo(e, t) {
	return e <= 6 - !!t;
}
function Ro(e, t, n) {
	let r = {};
	for (let i = t; i >= 0; i--) {
		let t = kn[i];
		r[n[i]] = ln(e, t), e = un(e, t);
	}
	return r;
}
var zo = 2 ** 53;
function Bo(e, t, n) {
	let r = Math.max(ts(t), ts(n));
	return It("unit", r, 0, 6, 1, ci), ((e, t, n, r) => Ta(Ko(((e, t, n, r) => {
		let i = Yo(e) + Yo(t) * BigInt(r ? -1 : 1);
		return Number.isFinite(Number(i / Fn)) || L("Out-of-bounds date"), {
			...mi,
			...Qo(i, n)
		};
	})(t, n, r, e))))(e, t, n, r);
}
function Vo(e, t, n) {
	let r = ts(t), [i, a, o, s, c] = ((e, t, n) => {
		e = Xi(e, Ti);
		let r = Bi(e), i = n(e.relativeTo), a = Fi(e), o = Ji(e, 7), s = zi(e);
		return r === void 0 && s === void 0 && L("Required smallestUnit or largestUnit"), s ??= 0, r ??= Math.max(s, t), $i(r, s), a = Zi(a, s, 1), a > 1 && s > 5 && r !== s && L("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit"), [
			r,
			s,
			a,
			o,
			i
		];
	})(n, r, e);
	if (!c && Math.max(r, i) <= 6) return Ta(Ko(((e, t, n, r, i) => {
		let a = Ua(Yo(e), qa(n, r), i);
		return {
			...mi,
			...Qo(a, t)
		};
	})(t, i, a, o, s)));
	c || L("Missing relativeTo");
	let l = Io(c);
	if (!t.sign && (!l || i < 6)) return t;
	let [u, d, f] = jo(c, t, i);
	return Ta(ka(u, d, i, a, o, s, f, l));
}
function Ho(e) {
	return e.sign === -1 ? Uo(e) : e;
}
function Uo(e) {
	return Ta(Wo(e));
}
function Wo(e) {
	let t = {};
	for (let n of ci) t[n] = -1 * e[n] || 0;
	return t;
}
function Go(e, t = ci) {
	let n = 0;
	for (let r of t) {
		let t = Math.sign(e[r]);
		t && (n && n !== t && L("Cannot mix duration signs"), n = t);
	}
	return n;
}
function Ko(e) {
	for (let t of pi) qo(t, e[t]);
	let t = Yo(e);
	return Jo(Number(t / Mn)), e;
}
function qo(e, t) {
	return It(e, t, -4294967295, 4294967295, 1);
}
function Jo(e) {
	Number.isSafeInteger(e) || L("Out-of-bounds duration");
}
function Yo(e) {
	return BigInt(e.days) * Fn + Xo(e);
}
function Xo(e) {
	return BigInt(e.hours) * Pn + BigInt(e.minutes) * Nn + Zo(e);
}
function Zo(e) {
	return BigInt(e.seconds) * Mn + BigInt(e.milliseconds) * jn + BigInt(e.microseconds) * An + BigInt(e.nanoseconds);
}
function Qo(e, t = 6) {
	let n = Number(e / Fn), r = Number(e % Fn), i = kn[t], a = t <= 3 ? Number(e / BigInt(i)) : On / i * n + ln(r, i);
	Number.isFinite(a) || L("Out-of-bounds date"), t <= 3 && Math.abs(a) / (Tn / kn[t]) >= zo && L("Out-of-bounds date");
	let o = Ro(r, t, ci);
	return o[ci[t]] = a, o;
}
function $o(e, t = 5) {
	return Ro(e, t, ci);
}
function es(e) {
	return !!Go(e, fi);
}
function ts(e) {
	let t = 9;
	for (; t > 0 && !e[ci[t]]; t--);
	return t;
}
function ns(e, t) {
	return rn(e.epochNanoseconds, t.epochNanoseconds);
}
function rs(e, t, n, r) {
	let i = e(pt(r).relativeTo), a = Math.max(ts(t), ts(n));
	return Gt(ci, t, n) ? 0 : Lo(a, i && Io(i)) ? rn(Yo(t), Yo(n)) : (i || L("Missing relativeTo"), rn(Mo(i, t), Mo(i, n)));
}
function is(e, t) {
	return as(e, t) || os(e, t);
}
function as(e, t) {
	return nn(Or(e), Or(t));
}
function os(e, t) {
	return nn(hr(e), hr(t));
}
function ss(e, t) {
	return !ns(e, t);
}
function cs(e, t) {
	return !ns(e, t) && e.timeZone.m === t.timeZone.m && e.calendar === t.calendar;
}
function ls(e, t) {
	return !is(e, t) && e.calendar === t.calendar;
}
function us(e, t) {
	return !as(e, t) && e.calendar === t.calendar;
}
function ds(e, t) {
	return !as(e, t) && e.calendar === t.calendar;
}
function fs(e, t) {
	return !as(e, t) && e.calendar === t.calendar;
}
function ps(e, t) {
	return !os(e, t);
}
function ms(e) {
	return e === 0 ? mn : e ? e.k : void 0;
}
function hs(e, t, n = t) {
	return ms(e) ? n : t;
}
function gs(e, t) {
	let n = t || void 0, r = ms(t), { era: i, eraYear: a, year: o } = e;
	if (o !== void 0 && (o = ht(o, "year")), a !== void 0 && (a = ht(a, "eraYear")), i !== void 0 || a !== void 0) {
		i !== void 0 && a !== void 0 || Pt("Mismatching era/eraYear"), r || L("Forbidden era/eraYear");
		let e = hn(i), t = r[e];
		t === void 0 && L(((e) => `Invalid era: ${e}`)(i));
		let s = n?._ ? n._(a, e, t) : ys(a, t);
		o !== void 0 && o !== s && L("Mismatching year/eraYear"), o = s;
	} else o === void 0 && Pt(Et(r));
	return o;
}
function _s(e, t, n, r, i) {
	let { month: a, monthCode: o } = e;
	if (o !== void 0) {
		let e = ((e, t, n, r, i = vn(t)) => {
			let a = e ? e.p(n) : void 0, [o, s] = i, c = bn(o, s, a);
			if (s) {
				let t = e ? e.l : void 0;
				t === void 0 && L(Dt), t > 0 ? (c > t && L(Dt), a !== c && (r === 1 && L(Dt), c = bn(o, 0, a))) : (c !== -t && L(Dt), a === void 0 && r === 1 && L(Dt));
			}
			return c;
		})(t, o, n, i, r);
		a !== void 0 && a !== e && L("Mismatching month/monthCode"), a = e, i = 1;
	} else a === void 0 && Pt("Missing month/monthCode");
	return It("month", a, 1, Qr(t, n), i);
}
function vs(e, t, n, r, i) {
	return Ft(e, "day", 1, $r(t, n, r), i);
}
function ys(e, t) {
	return (t + e) * (Math.sign(t) || 1) || 0;
}
function bs(e, t) {
	return mr(Wt(Ln, {
		...dr,
		...e
	}), t);
}
var xs = /^([+-])([01]\d|2[0-3])(?:(:?)([0-5]\d)(?:\3([0-5]\d)(?:[.,](\d{1,9}))?)?)?$/;
function Ss(e) {
	let t = Cs(e);
	return t === void 0 && L(jt(e)), t;
}
function Cs(e, t) {
	let n = xs.exec(e);
	if (n) return t && n[5] && L(jt(e)), ((e) => e && e !== "+" ? -1 : 1)(n[1]) * (parseInt(n[2]) * Dn + $t(n[4]) * En + $t(n[5]) * Tn + Qt(n[6] || ""));
}
var ws = {
	era: xi,
	month: gt,
	monthCode(e, t) {
		return vi(Si(e), t);
	},
	day: gt
}, Ts = /*@__PURE__*/ Ht(Ln, ht), Es = /*@__PURE__*/ Ht(ci, wi), Ds = /*@__PURE__*/ Object.assign({}, ws, Ts), Os = {
	offset(e) {
		return Ss(vi(Si(e)));
	},
	...Ds
};
function ks(e, t, n, r, i = !r) {
	let a = {}, o = 0;
	for (let i of t) {
		let t = e[i];
		if (t !== void 0) {
			o = 1;
			let e = n[i];
			e && (t = e(t, i)), a[i] = t;
		} else r && r.includes(i) && Pt(St(i));
	}
	return i && !o && Pt("No valid fields: " + t.join()), a;
}
function R(e) {
	return e === void 0 ? 0 : Hi(bt(e));
}
function As(e, t = 0) {
	e = pt(e);
	let n = Ui(e), r = Wi(e, t);
	return [
		Hi(e),
		r,
		n
	];
}
function js(e) {
	return Ui(pt(e));
}
function Ms(e, t, n) {
	let r = ms(t);
	e.year !== void 0 || e.era !== void 0 && e.eraYear !== void 0 || Pt(Et(r)), e.monthCode === void 0 && e.month === void 0 && Pt("Missing month/monthCode"), n || e.day !== void 0 || Pt(St("day"));
	let i = Bs(e);
	return [gs(e, t), i];
}
function Ns(e, t) {
	let n = t === void 0, r = ms(t);
	e.day === void 0 && Pt(St("day")), n || e.month === void 0 || e.year !== void 0 || e.era !== void 0 && e.eraYear !== void 0 || Pt(Et(r));
	let i = Bs(e);
	return [e.eraYear !== void 0 || e.year !== void 0 ? gs(e, t) : void 0, i];
}
function Ps(e, t = dr, n) {
	let r = na(e, t);
	return ca(r), Sa(r, n);
}
function Fs(e, t, n, r, i) {
	let a = _s(e, t, n, r, i);
	return Ca(sa(Zr(t, n, a, vs(e, t, n, a, i))), t);
}
function Is(e, t, n, r, i) {
	return Rs(t, n, _s(e, t, n, r, i));
}
function Ls(e, t, n, r, i) {
	let a = t === void 0, o = n, s, c, l;
	if (o === void 0 && a && (o = 1972), o !== void 0) {
		a || sa(Zr(t, o, 1, 1));
		let n = _s(e, t, o, r, i);
		s = vs(e, t, o, n, i), [c, l] = Yr(t, o, n);
	} else {
		e.monthCode === void 0 && Pt("Missing month/monthCode"), [c, l] = r;
		let n = t ? t.re : 1972;
		if (n !== void 0) s = vs(e, t, n, _s(e, t, n, r, i), i);
		else {
			let n = i === 0 && t ? t.ge?.(c, l, e.day) : void 0;
			s = n === void 0 ? e.day : n;
		}
	}
	return zs(t, c, l, s, e.day, i);
}
function Rs(e, t, n) {
	return Ca(oa(Zr(e, t, n, 1)), e);
}
function zs(e, t, n, r, i, a) {
	let o = n;
	o && ((e && e.U?.[t]) ?? 1 / 0) < i && (a === 1 && L(Dt), o = 0, r = Mt(i, 1, (e && e.R) ?? 1 / 0));
	let s = e ? e.u(t, !!o, r) : Nr(t, !!o);
	for (; !s && a === 0 && r > 1;) r--, s = e ? e.u(t, !!o, r) : Nr(t, !!o);
	s || L("Cannot guess year");
	let { year: c, month: l } = s;
	return Ca(sa(Zr(e, c, l, r)), e);
}
function Bs(e) {
	if (e.monthCode !== void 0) return vn(e.monthCode);
}
var Vs = Intl.DateTimeFormat;
function Hs(e, t) {
	t < -864e13 && L("Out-of-bounds date");
	let n = e.formatToParts(t), r = {};
	for (let e of n) r[e.type] = e.value;
	return r;
}
var Us = {
	El_Aaiun: 16,
	Tucuman: 12,
	Tirane: 11,
	Riga: 10,
	Simferopol: 9,
	Vienna: 9,
	Tunis: 8,
	Boa_Vista: 6,
	Fortaleza: 6,
	Maceio: 6,
	Noronha: 6,
	Recife: 6,
	Gaza: 6,
	Hebron: 6,
	DeNoronha: 6
}, Ws = -4e9;
function Gs(e, t = 4) {
	let n = Ii(e);
	return [Ji(e, 4), ...Js(Qi(Ti, zi(e), 0, t), n)];
}
function Ks(e) {
	return Gi(pt(e));
}
function qs(e, t) {
	return Gs(pt(e), t);
}
function Js(e, t) {
	return e == null ? [t === void 0 ? 1 : 10 ** (9 - t), t] : [kn[e], e < 4 ? 9 - 3 * e : -1];
}
function Ys(e, t, n) {
	let [r, i, a, o] = ((e) => {
		let t = Ii(e = pt(e)), n = Ji(e, 4), r = zi(e);
		return [
			e.timeZone,
			n,
			...Js(Qi(Ti, r, 0, 4), t)
		];
	})(n), s = r !== void 0;
	return ((e, t, n, r, i, a) => {
		n = Wa(n, BigInt(i), r);
		let o = t.B(n);
		return sc(Ar(n + BigInt(o)), a) + (e ? fc(Ha(o)) : "Z");
	})(s, Tc(s ? e(r) : "UTC"), t.epochNanoseconds, i, a, o);
}
function Xs(e, t) {
	let n = ((e) => {
		e = pt(e);
		let t = Gi(e), n = Ii(e), r = qi(e), i = Ji(e, 4), a = zi(e);
		return [
			t,
			Ki(e),
			r,
			i,
			...Js(Qi(Ti, a, 0, 4), n)
		];
	})(t);
	return ((e, t, n, r, i, a, o, s, c, l) => {
		r = Wa(r, BigInt(c), s);
		let u = n.B(r);
		return sc(Ar(r + BigInt(u)), l) + fc(Ha(u), o) + pc(t, a) + mc(e, i);
	})(e.calendar, e.timeZone.id, e.timeZone, e.epochNanoseconds, ...n);
}
function Zs(e, t) {
	let n = ((e) => (e = pt(e), [Gi(e), ...Gs(e)]))(t);
	return ((e, t, n, r, i, a) => sc(Fa(t, i, r), a) + mc(e, n))(e.calendar, e, ...n);
}
function Qs(e, t) {
	return n = e.calendar, r = e, i = Ks(t), cc(r) + mc(n, i);
	var n, r, i;
}
function $s(e, t) {
	return tc(e.calendar, lc, e, Ks(t));
}
function ec(e, t) {
	return tc(e.calendar, uc, e, Ks(t));
}
function tc(e, t, n, r) {
	return r === 1 ? e === void 0 ? t(n) : cc(n) : r > 1 || r === 0 && e !== void 0 ? cc(n) + hc(gn(e), r === 2) : t(n);
}
function nc(e, t) {
	return ((e, t, n, r) => dc(Ia(e, n, t)[0], r))(e, ...qs(t));
}
function rc(e, t) {
	let [n, r, i] = qs(t, 3);
	return r > 1 && ((e = {
		...e,
		...Aa(e, r, n)
	}).sign = Go(e), Ko(e)), ic(e, i);
}
function ic(e, t) {
	let { sign: n } = e, r = n === -1 ? Wo(e) : e, { hours: i, minutes: a } = r, o = Zo(r), s = Number(o / Mn), c = Number(o % Mn);
	Jo(s);
	let l = _c(c, t), u = t >= 0 || !n || l;
	return (n < 0 ? "-" : "") + "P" + ac({
		Y: oc(r.years),
		M: oc(r.months),
		W: oc(r.weeks),
		D: oc(r.days)
	}) + (i || a || s || u ? "T" + ac({
		H: oc(i),
		M: oc(a),
		S: oc(s, u) + l
	}) : "");
}
function ac(e) {
	let t = [];
	for (let n in e) {
		let r = e[n];
		r && t.push(r, n);
	}
	return t.join("");
}
function oc(e, t) {
	if (!e && !t) return "";
	let n = Object.create(null);
	return n.useGrouping = 0, e.toLocaleString("fullwide", n);
}
function sc(e, t) {
	return cc(e) + "T" + dc(e, t);
}
function cc(e) {
	return lc(e) + "-" + tn(e.day);
}
function lc(e) {
	let { year: t } = e;
	return (t < 0 || t > 9999 ? vc(t) + en(6, Math.abs(t)) : en(4, t)) + "-" + tn(e.month);
}
function uc(e) {
	return tn(e.month) + "-" + tn(e.day);
}
function dc(e, t) {
	let n = [tn(e.hour), tn(e.minute)];
	return t !== -1 && n.push(tn(e.second) + ((e, t, n, r) => _c(e * wn + t * Cn + n, r))(e.millisecond, e.microsecond, e.nanosecond, t)), n.join(":");
}
function fc(e, t = 0) {
	if (t === 1) return "";
	let [n, r] = sn(Math.abs(e), Dn), [i, a] = sn(r, En), [o, s] = sn(a, Tn);
	return vc(e) + tn(n) + ":" + tn(i) + (o || s ? ":" + tn(o) + _c(s) : "");
}
function pc(e, t) {
	return t === 1 ? "" : "[" + (t === 2 ? "!" : "") + e + "]";
}
function mc(e, t) {
	return t > 1 || t === 0 && e !== void 0 ? hc(gn(e), t === 2) : "";
}
function hc(e, t) {
	return "[" + (t ? "!" : "") + "u-ca=" + e + "]";
}
var gc = /0+$/;
function _c(e, t) {
	let n = en(9, e);
	return n = t === void 0 ? n.replace(gc, "") : n.slice(0, t), n ? "." + n : "";
}
function vc(e) {
	return e < 0 ? "-" : "+";
}
var yc = /^(AC|AE|AG|AR|AS|BE|BS|CA|CN|CS|CT|EA|EC|IE|IS|JS|MI|NE|NS|PL|PN|PR|PS|SS|VS)T$/, bc = /[^\w\/:+-]+/;
function xc(e) {
	return Sc(vi(e));
}
function Sc(e) {
	return Cc(e).id;
}
var Cc = /*@__PURE__*/ Lt((e) => {
	let t = e.toUpperCase(), n = ((e) => {
		let t = Cs(e, 1);
		if (t !== void 0) return {
			id: fc(t),
			Z: t,
			m: t
		};
	})(t);
	return n ? {
		kind: "fixed",
		...n
	} : wc(t === "UTC" ? "UTC" : ((e) => (bc.test(e) && L(At(e)), yc.test(e) && L("Forbidden ICU TimeZone"), e.toLowerCase().split("/").map((e, t) => (e.length <= 3 || /\d/.test(e)) && !/etc|yap/.test(e) ? e.toUpperCase() : e.replace(/baja|dumont|[a-z]+/g, (e, n) => e.length <= 2 && !t || e === "in" || e === "chat" ? e.toUpperCase() : e.length > 2 || !n ? Yt(e).replace(/island|noronha|murdo|rivadavia|urville/, Yt) : e)).join("/")))(e));
}), wc = /*@__PURE__*/ Lt((e) => {
	if (e === "UTC") return {
		kind: "utc",
		id: e,
		m: e
	};
	let t = (n = e.toUpperCase(), new Vs("en-u-hc-h23", {
		calendar: "iso8601",
		timeZone: n,
		era: "short",
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	}));
	var n;
	return {
		kind: "named",
		id: e,
		format: t,
		m: t.resolvedOptions().timeZone
	};
});
function Tc(e) {
	let t = Cc(e);
	return Ec(t.id, t);
}
var Ec = /*@__PURE__*/ Lt((e, t) => t.kind === "named" ? new Oc(e, t.m, t.format) : new Dc(e, t.m, t.kind === "fixed" ? t.Z : 0)), Dc = class {
	constructor(e, t, n) {
		this.id = e, this.m = t, this.Z = n;
	}
	B() {
		return this.Z;
	}
	O(e) {
		return [da(e, this.Z)];
	}
	C() {}
}, Oc = class {
	constructor(e, t, n) {
		this.id = e, this.m = t, this.me = ((e, t) => {
			let n = Lt(e), r = Lt(kc), i = 86400 * t;
			function a(e) {
				let [t, a] = Ac(e, i), o = jc(t), c = jc(a), l = n(o), u = n(c);
				return l === u ? l : s(r(o, c), l, u, e);
			}
			function o(e, t, a, o = e) {
				let [c, l] = Ac(e, i), u = i * t, d = () => t < 0 ? l > a : c < a;
				for (; d();) {
					let e = jc(c), i = jc(l), a = n(e), d = n(i);
					if (a !== d) {
						let n = r(e, i);
						s(n, a, d);
						let c = n[0];
						if ((nn(c, o) || 1) === t) return c;
					}
					c += u, l += u;
				}
			}
			function s(t, n, r, i) {
				let a, o;
				for (; (i === void 0 || (a = i < t[0] ? n : i >= t[1] ? r : void 0) === void 0) && (o = t[1] - t[0]);) {
					let n = t[0] + Math.floor(o / 2);
					e(n) === r ? t[1] = n : t[0] = n + 1;
				}
				return a;
			}
			return {
				Ae(e) {
					let t = a(e - 86400), n = a(e + 86400), r = e - t, i = e - n;
					if (t === n) return [r];
					let o = a(r);
					return o === a(i) ? [e - o] : t > n ? [r, i] : [];
				},
				ze: a,
				C(e, t) {
					if (!(t > 0 && e >= 864e10)) return t < 0 ? e <= Ws ? void 0 : e > 4e9 ? o(e, -1, e - 94867200) ?? o(4e9, -1, Ws) : o(e, -1, Ws) : o(Math.max(e, Ws) - 1, 1, Math.max(e, Math.floor(Date.now() / 1e3)) + 94867200, e);
				}
			};
		})(((e) => (t) => {
			let n = Hs(e, 1e3 * t);
			return 86400 * kr(((e) => {
				let t = e.relatedYear;
				if (t !== void 0) return parseInt(t);
				let n = parseInt(e.year);
				return e.era !== void 0 && hn(e.era) === "bce" ? 1 - n : n;
			})(n), parseInt(n.month), parseInt(n.day)) + 3600 * parseInt(n.hour) + 60 * parseInt(n.minute) + parseInt(n.second) - t;
		})(n), ((e) => Us[e.split("/").pop()] || 19)(e));
	}
	B(e) {
		return this.me.ze(((e) => Sr(e)[0])(e)) * Tn;
	}
	O(e) {
		let t = 86400 * Or(e) + _r(e), n = vr(e);
		return this.me.Ae(t).map((e) => ua(BigInt(e) * Mn + BigInt(n)));
	}
	C(e, t) {
		let [n, r] = Sr(e), i = this.me.C(n + (t > 0 || r ? 1 : 0), t);
		if (i !== void 0) return BigInt(i) * Mn;
	}
};
function kc(e, t) {
	return [e, t];
}
function Ac(e, t) {
	let n = Math.floor(e / t) * t;
	return [n, n + t];
}
function jc(e) {
	return Mt(e, -1e10, 864e10);
}
function Mc(e, t, n) {
	let r = ks(n, hs(t, sr, cr), Os, [], 0), i = r.timeZone !== void 0, [a, o] = Ms(r, t), s = Fs(r, t, a, o, 0);
	if (i) {
		let n = bs(r), i = Tc(e(r.timeZone));
		return {
			epochNanoseconds: Za(i, na(s, n), r.offset),
			timeZone: i,
			calendar: t
		};
	}
	return s;
}
function Nc(e, t, n, r) {
	let i = ks(n, hs(t, sr, cr), Os, Un, 0), a = e(i.timeZone), [o, s] = Ms(i, t), [c, l, u] = As(r), d = Fs(i, t, o, s, c), f = bs(i, c), p = Tc(a);
	return xa(Za(p, na(d, f), i.offset, l, u), p, t);
}
function Pc(e, t, n) {
	let r = ks(t, hs(e, rr, ir), Ds, [], 0), [i, a] = Ms(r, e), o = R(n);
	return Ps(Fs(r, e, i, a, o), bs(r, o), e);
}
function Fc(e, t, n, r = []) {
	let i = ks(t, hs(e, tr, nr), ws, r), [a, o] = Ms(i, e);
	return Fs(i, e, a, o, R(n));
}
function Ic(e, t, n, r) {
	let i = ks(t, hs(e, Xn, Zn), ws, r), [a, o] = Ms(i, e, 1);
	return Is(i, e, a, o, R(n));
}
function Lc(e, t, n, r) {
	let i = ks(n, hs(e, tr, nr), ws, Bn, 0);
	t && i.month !== void 0 && i.monthCode === void 0 && i.year === void 0 && (i.year = 1972);
	let [a, o] = Ns(i, e);
	return Ls(i, e, a, o, R(r));
}
function Rc(e, t) {
	return bs(ks(e, Jn, Ts, [], 1), R(t));
}
function zc(e) {
	let t = ks(e, ui, Es);
	return Ta(Ko({
		...mi,
		...t
	}));
}
function Bc(e) {
	L(jt(e));
}
function Vc(e) {
	let t = ll(e = vi(Si(e))), n;
	return t || Bc(e), t.I ? n = 0 : t.offset ? n = Ss(t.offset) : Bc(e), ba(da(t, n));
}
function Hc(e, t) {
	let n = ll(vi(e));
	return n && n.timeZoneId ? $c(n, t, void 0) : el(Qc(e), t);
}
function Uc(e, t, n) {
	let r = ll(vi(e));
	return r && r.timeZoneId || Bc(e), $c(r, t, n);
}
function Wc(e, t) {
	let n = Qc(e);
	return ca(n), {
		...na(n, n),
		calendar: t(n.calendarId)
	};
}
function Gc(e, t) {
	return el(Qc(e), t);
}
function Kc(e, t) {
	let n = ul(vi(e)) || Qc(e), r = t(n.calendarId);
	return Ca(oa(oo(r, oa(n))), r);
}
function qc(e, t) {
	let n = dl(vi(e)) || Qc(e);
	if (n.calendarId === "iso8601") return Ca({
		...n,
		year: 1972
	}, t("iso8601"));
	let { calendar: r } = el(n, t), { year: i, month: a, day: o } = Jr(r, n), [s, c] = Yr(r, i, a), l = r ? r.u(s, c, o) : Nr(s, c);
	return l || L("Cannot guess year"), Ca(sa(Zr(r, l.year, l.month, o)), r);
}
function Jc(e) {
	let t = ll(e = vi(e)) || pl(e);
	return (!t || !t.qe || t.I || ul(e) || dl(e)) && Bc(e), wa(t);
}
function Yc(e) {
	let t = sl.exec(vi(e));
	t && !cl.test(e) || Bc(e);
	let n = Ro(3600 * Qt(t[7] || "") + 60 * Qt(t[9] || "") + Qt(t[11] || ""), 4, ci), r = {
		...n,
		years: $t(t[2]),
		months: $t(t[3]),
		weeks: $t(t[4]),
		days: $t(t[5]),
		hours: $t(t[6]),
		minutes: $t(t[8]) + n.minutes,
		seconds: $t(t[10]) + n.seconds
	};
	return Ta(Ko(t[1] === "-" ? Wo(r) : r));
}
function Xc(e) {
	let t = ll(e) || ul(e) || dl(e) || pl(e);
	return t ? t.calendarId : e;
}
function Zc(e) {
	let t = ll(e);
	return t && (t.timeZoneId || t.I && "UTC" || t.offset) || e;
}
function Qc(e) {
	let t = ll(vi(e));
	return t && !t.I || Bc(e), t;
}
function $c(e, t, n) {
	let r = Tc(Sc(e.timeZoneId)), i;
	if (e.qe) {
		let t = e.offset ? Ss(e.offset) : void 0, [, o, s] = As(n);
		i = Za(r, e, t, o, s, !(r.Z || e.offset === void 0 || (a = e.offset, a.length > 6)), e.I);
	} else As(n), i = $a(r, e);
	var a;
	return ua(i), xa(i, r, t(e.calendarId));
}
function el(e, t) {
	return Ca(sa(e), t(e.calendarId));
}
function tl(e, t = "") {
	return `([01]\\d|2[0-3])(?:(:?)([0-5]\\d)(?:\\${e}([0-5]\\d${t})(?:[.,](\\d{1,9}))?)?)?`;
}
var nl = "((?!-0{6})[+-]\\d{6}|\\d{4})(-?)(0[1-9]|1[0-2])\\2(0[1-9]|[12]\\d|3[01])(?:[Tt ]" + tl(6, "|60") + "(?:([Zz])|(([+-])" + tl(14) + "))?)?", rl = /*@__PURE__*/ Zt("((?!-0{6})[+-]\\d{6}|\\d{4})-?(0[1-9]|1[0-2])(?:\\[!?([+-](?:[01]\\d|2[0-3])(?::?[0-5]\\d)?|[a-zA-Z._][\\w.+-]*(?:/[a-zA-Z._][\\w.+-]*)*)\\])?((?:\\[!?[a-z_][a-z\\d_-]*=[a-zA-Z\\d]+(?:-[a-zA-Z\\d]+)*\\])*)"), il = /*@__PURE__*/ Zt("(?:--)?(0[1-9]|1[0-2])-?(0[1-9]|[12]\\d|3[01])(?:\\[!?([+-](?:[01]\\d|2[0-3])(?::?[0-5]\\d)?|[a-zA-Z._][\\w.+-]*(?:/[a-zA-Z._][\\w.+-]*)*)\\])?((?:\\[!?[a-z_][a-z\\d_-]*=[a-zA-Z\\d]+(?:-[a-zA-Z\\d]+)*\\])*)"), al = /*@__PURE__*/ Zt(nl + "(?:\\[!?([+-](?:[01]\\d|2[0-3])(?::?[0-5]\\d)?|[a-zA-Z._][\\w.+-]*(?:/[a-zA-Z._][\\w.+-]*)*)\\])?((?:\\[!?[a-z_][a-z\\d_-]*=[a-zA-Z\\d]+(?:-[a-zA-Z\\d]+)*\\])*)"), ol = /\[(!?)([^=]+)=([^\]]+)/g, sl = /^([+-])?P(\d+Y)?(\d+M)?(\d+W)?(\d+D)?(?:T(?:(\d+)(?:[.,](\d{1,9}))?H)?(?:(\d+)(?:[.,](\d{1,9}))?M)?(?:(\d+)(?:[.,](\d{1,9}))?S)?)?$/i, cl = /[PT]$|[.,]\d+[HMS]./i;
function ll(e) {
	let t = al.exec(e);
	if (t) return Kr(((e) => ({
		year: parseInt(e[1]),
		month: parseInt(e[3]),
		day: parseInt(e[4]),
		...yr(Qt(e[9] || ""))[0],
		hour: $t(e[5]),
		minute: $t(e[7]),
		second: Math.min($t(e[8]), 59),
		...ml(e[18], e[19]),
		qe: !!e[5],
		I: !!e[10],
		offset: e[11]
	}))(t));
}
function ul(e) {
	let t = rl.exec(e);
	return t ? fl(((e) => ({
		year: parseInt(e[1]),
		month: parseInt(e[2]),
		day: 1,
		...ml(e[3], e[4])
	}))(t)) : void 0;
}
function dl(e) {
	let t = il.exec(e);
	if (t) {
		let e = ((e) => ({
			year: 1972,
			month: parseInt(e[1]),
			day: parseInt(e[2]),
			...ml(e[3], e[4])
		}))(t);
		if (Gt(Vn, n = e, qr(n))) return fl(e);
	}
	var n;
}
function fl(e) {
	return e.calendarId !== "iso8601" && Bc(e.calendarId), e;
}
function pl(e) {
	let t = ll(e.replace(/^t?/i, "0000-01-01T"));
	return t && !t.I ? t : void 0;
}
function ml(e, t) {
	let n, r = [];
	return t.replace(ol, (e, t, i, a) => (i === "u-ca" ? (r.push(a.toLowerCase()), n ||= t) : t && Bc(e), "")), r.length > 1 && n && Bc(t), {
		timeZoneId: e,
		calendarId: r[0] || "iso8601"
	};
}
function hl(e, t, n) {
	let r = Object.assign(Object.create(null), t);
	return gl(r, n, Kn), ms(e) && (gl(r, n, Gn), e && e.je && gl(r, n, qn, Wn)), r;
}
function gl(e, t, n, r) {
	let i = 0, a = [];
	for (let e of n) t[e] === void 0 ? a.push(e) : i = 1;
	if (Object.assign(e, t), i) for (let t of r || a) delete e[t];
}
function _l(e, t, n) {
	let r = hs(e, ar, or), i = Ja(t), { year: a, month: o, day: s } = Jr(e, i), c = {
		year: a,
		monthCode: El(e, a, o),
		day: s,
		hour: i.hour,
		minute: i.minute,
		second: i.second,
		millisecond: i.millisecond,
		microsecond: i.microsecond,
		nanosecond: i.nanosecond,
		offset: i.offsetNanoseconds
	}, l = ks(n, r, Os), u = hl(e, c, l);
	return [{
		...c,
		...l
	}, u];
}
function vl(e, t, n) {
	let r = hs(e, rr, ir), { year: i, month: a, day: o } = Jr(e, t), s = {
		year: i,
		monthCode: El(e, i, a),
		day: o,
		hour: t.hour,
		minute: t.minute,
		second: t.second,
		millisecond: t.millisecond,
		microsecond: t.microsecond,
		nanosecond: t.nanosecond
	}, c = ks(n, r, Ds), l = hl(e, s, c);
	return [{
		...s,
		...c
	}, l];
}
function yl(e, t, n) {
	let r = hs(e, tr, nr), { year: i, month: a, day: o } = Jr(e, t);
	return hl(e, {
		year: i,
		monthCode: El(e, i, a),
		day: o
	}, ks(n, r, ws));
}
function bl(e, t, n) {
	let r = hs(e, Xn, Zn), { year: i, month: a } = Jr(e, t);
	return hl(e, {
		year: i,
		monthCode: El(e, i, a)
	}, ks(n, r, ws));
}
function xl(e, t, n) {
	let r = hs(e, tr, nr), { year: i, month: a, day: o } = Jr(e, t);
	return hl(e, {
		monthCode: El(e, i, a),
		day: o
	}, ks(n, r, ws));
}
function Sl(e, t, n, r, i, a, o, s) {
	let { calendar: c, timeZone: l } = e;
	return xa(Za(l, na(Fs(n, c, r, i, a), mr(t, a)), t.offset, o, s), l, c);
}
function Cl(e, t, n, r, i, a) {
	return Ps(Fs(t, n, r, i, a), mr(e, a), n);
}
function wl(e, t) {
	return {
		...Wt(Jn, e),
		...ks(t, Jn, Ts)
	};
}
function Tl(e, t) {
	return Ta((n = e, r = t, Ko({
		...n,
		...ks(r, ui, Es)
	})));
	var n, r;
}
function El(e, t, n) {
	let [r, i] = Yr(e, t, n);
	return yn(r, i);
}
function Dl(e, t, n) {
	let [r, i] = ((e, t) => {
		let n = t((e = Xi(e, "unit")).relativeTo), r = Vi(e);
		return r = _i("unit", r), [r, n];
	})(n, e), a = ts(t), o = Math.max(r, a), s = i && Io(i);
	if (!i && Lo(o, s)) return Ol(t, r);
	if (i || L("Missing relativeTo"), !t.sign && (!s || r < 6)) return 0;
	let [c, l, u] = jo(i, t, r);
	return Lo(r, s) ? Ol(c, r) : ((e, t, n, r) => {
		let i = ci[n], a = gi(n, e);
		return ma(e[i], Go(e) || 1, t, (e) => (a[i] = e, No(r, a)));
	})(c, l, r, u);
}
function Ol(e, t) {
	return In(Yo(e), kn[t]);
}
function kl(e, t, n) {
	return xa(e.epochNanoseconds, t, n);
}
function Al(e) {
	return ba(e.epochNanoseconds);
}
function jl(e) {
	return Sa(Ja(e), e.calendar);
}
function Ml(e) {
	return Ca(Ja(e), e.calendar);
}
function Nl(e) {
	return wa(Ja(e));
}
function Pl(e, t, n) {
	return xa(ua(Qa(t, e, n)), t, e.calendar);
}
function Fl(e, t, n) {
	let r;
	return r = n ? Qa(t, na(e, n)) : $a(t, na(e, dr)), xa(r, t, e.calendar);
}
function Il(e, t, n) {
	return Bl(e, Wt(hs(e, Qn, $n), t), ks(bt(n), Bn, ws, []));
}
function Ll(e, t, n) {
	let r = hs(e, zn, Yn);
	return Bl(e, Wt(er, t), ks(bt(n), r, ws, []));
}
function Rl(e, t) {
	let n = ks(t, er, ws), [r, i] = Ns(n, e);
	return Ls(n, e, r, i, 0);
}
function zl(e, t) {
	let n = ks(t, hs(e, Qn, $n), ws), [r, i] = Ms(n, e, 1);
	return Is(n, e, r, i, 0);
}
function Bl(e, t, n) {
	let r = hs(e, lr, ur), i = hl(e, t, n);
	i = ks(i, r, ws, []);
	let [a, o] = Ms(i, e);
	return Fs(i, e, a, o, 0);
}
function Vl(e) {
	return ba(ua(BigInt(wi(e)) * jn));
}
function Hl(e) {
	return ba(ua(Ci(e)));
}
function Ul(e) {
	return e.timeZone = "UTC", ["full", "long"].includes(e.timeStyle) && (e.timeStyle = "medium"), e;
}
function Wl(e, t) {
	return e.timeZone !== void 0 && Pt("Cannot specify TimeZone"), e.timeZone = t, e;
}
function Gl(e, t, n) {
	let r = e.resolvedOptions().calendar;
	!n && t.calendar === void 0 || gn(t.calendar) === r || L("Mismatching Calendars");
}
function Kl(e, t, n, r, i) {
	let a = new Set(e), o = new Set(t), s = new Set(n);
	return (e, t) => {
		let n, c, l = {}, u = {}, d = {}, f = 0, p = 0;
		for (let t of Object.keys(e)) {
			let r = e[t];
			r === void 0 || s.has(t) || (a.has(t) ? t === "dateStyle" ? n = r : t === "timeStyle" ? c = r : l[t] = r : t === "era" ? u[t] = r : o.has(t) ? t === "dateStyle" || t === "timeStyle" ? p = 1 : f = 1 : d[t] = r);
		}
		let m = n !== void 0, h = c !== void 0, g = m || h, _ = Object.keys(l).length > 0, v = f || p, y = _ || m || h, b = Object.keys(u).length > 0;
		(!t && v || t && v && !y || g && (_ || b || f)) && Pt("Invalid formatting options");
		let x = {};
		return g || y || Object.assign(x, r), Object.assign(x, l, u, d), m && (i ? Object.assign(x, i[n]) : x.dateStyle = n), h && (x.timeStyle = c), x;
	};
}
var ql = {
	year: "numeric",
	month: "numeric",
	day: "numeric"
}, Jl = {
	hour: "numeric",
	minute: "numeric",
	second: "numeric"
}, Yl = /*@__PURE__*/ Object.assign({}, ql, Jl), Xl = [
	"weekday",
	"year",
	"month",
	"day",
	"dateStyle"
], Zl = [
	"dayPeriod",
	"hour",
	"minute",
	"second",
	"fractionalSecondDigits",
	"timeStyle"
], Ql = /*@__PURE__*/ Xl.concat(Zl), $l = /*@__PURE__*/ ["weekday", "day"].concat(Zl), eu = /*@__PURE__*/ ["weekday", "year"].concat(Zl), tu = /*@__PURE__*/ Kl(Ql, [], [], Yl), nu = /*@__PURE__*/ Kl(Ql, [], [], {
	...Yl,
	timeZoneName: "short"
}), ru = /*@__PURE__*/ Kl(Ql, [], ["timeZoneName"], Yl), iu = /*@__PURE__*/ Kl(Xl, Zl, ["timeZoneName"], ql), au = /*@__PURE__*/ Kl(Zl, Xl, ["timeZoneName", "era"], Jl), ou = /*@__PURE__*/ Kl([
	"year",
	"month",
	"dateStyle"
], $l, ["timeZoneName"], {
	year: "numeric",
	month: "numeric"
}, {
	full: {
		year: "numeric",
		month: "long"
	},
	long: {
		year: "numeric",
		month: "long"
	},
	medium: {
		year: "numeric",
		month: "short"
	},
	short: {
		year: "2-digit",
		month: "numeric"
	}
}), su = /*@__PURE__*/ Kl([
	"month",
	"day",
	"dateStyle"
], eu, ["timeZoneName", "era"], {
	month: "numeric",
	day: "numeric"
}, {
	full: {
		month: "long",
		day: "numeric"
	},
	long: {
		month: "long",
		day: "numeric"
	},
	medium: {
		month: "short",
		day: "numeric"
	},
	short: {
		month: "numeric",
		day: "numeric"
	}
});
function cu(e, t) {
	let { timeZone: n } = e, r = na(Ja(e), t || dr);
	return xa(t ? Qa(n, r) : $a(n, r), n, e.calendar);
}
function lu(e) {
	let t = Yi(Xi(e, "direction"), 0);
	return t || L(xt("direction", t)), t;
}
function uu(e) {
	let t = du(), n = e.B(t);
	return Ar(t + BigInt(n));
}
function du() {
	return BigInt(Date.now()) * jn;
}
function fu() {
	return new Vs().resolvedOptions().timeZone || "UTC";
}
// ../../node_modules/.pnpm/temporal-polyfill@1.0.8/node_modules/temporal-polyfill/chunks/apiHelpers.js
var pu = "PlainYearMonth", mu = "PlainMonthDay", hu = "PlainDate", gu = "PlainDateTime", _u = "PlainTime", vu = "ZonedDateTime", yu = "Instant", bu = "Duration";
function xu(e, t, n, ...r) {
	return Object.defineProperties(t, Rt(e)), Object.defineProperties(t.prototype, Bt("Temporal." + e)), Object.defineProperties(t.prototype, Vt((e) => ({
		get() {
			return e(n(this));
		},
		configurable: 1
	}), Object.assign({}, ...r))), t;
}
var Su = Jt.name !== "noop" || globalThis.process ? Jt : (e) => {
	Object.defineProperty(e, "_str_", { value: e.toJSON() });
};
function Cu() {
	Pt(Tt);
}
function wu() {
	Pt(wt);
}
var Tu = {
	era(e) {
		return Xr(e.calendar, e).era;
	},
	eraYear(e) {
		return Xr(e.calendar, e).eraYear;
	},
	year(e) {
		return Jr(e.calendar, e).year;
	},
	month(e) {
		return Jr(e.calendar, e).month;
	},
	monthCode(e) {
		return ei(e.calendar, e);
	}
}, Eu = {
	era(e) {
		return Xr(e.calendar, e).era;
	},
	eraYear(e) {
		return Xr(e.calendar, e).eraYear;
	},
	year(e) {
		return Jr(e.calendar, e).year;
	},
	month(e) {
		return Jr(e.calendar, e).month;
	},
	monthCode(e) {
		return ei(e.calendar, e);
	},
	day(e) {
		return Jr(e.calendar, e).day;
	}
}, Du = {
	monthCode(e) {
		return ei(e.calendar, e);
	},
	day(e) {
		return Jr(e.calendar, e).day;
	}
}, Ou = {
	daysInMonth(e) {
		return ri(e.calendar, e);
	},
	daysInYear(e) {
		return ii(e.calendar, e);
	},
	monthsInYear(e) {
		return ni(e.calendar, e);
	},
	inLeapYear(e) {
		return ti(e.calendar, e);
	}
}, ku = {
	dayOfWeek(e) {
		return Br(e);
	},
	dayOfYear(e) {
		return ai(e.calendar, e);
	},
	weekOfYear(e) {
		return oi(e.calendar, e);
	},
	yearOfWeek(e) {
		return si(e.calendar, e);
	},
	daysInWeek() {
		return 7;
	},
	daysInMonth(e) {
		return ri(e.calendar, e);
	},
	daysInYear(e) {
		return ii(e.calendar, e);
	},
	monthsInYear(e) {
		return ni(e.calendar, e);
	},
	inLeapYear(e) {
		return ti(e.calendar, e);
	}
};
function Au(e, t, n, r) {
	let [i, a, o, s] = ea(e, r, 3, 5);
	return Iu(e, Co(t.epochNanoseconds, n.epochNanoseconds, i, a, o, s));
}
function ju(e, t, n, r) {
	let i = mo(t.calendar, n.calendar), [a, o, s, c] = ea(e, r, 5);
	return Iu(e, _o(i, t, n, a, o, s, c));
}
function Mu(e, t, n, r) {
	let i = mo(t.calendar, n.calendar), [a, o, s, c] = ea(e, r, 6);
	return Iu(e, vo(i, t, n, a, o, s, c));
}
function Nu(e, t, n, r) {
	let i = mo(t.calendar, n.calendar), [a, o, s, c] = ea(e, r, 6, 9, 6);
	return Iu(e, bo(i, t, n, a, o, s, c));
}
function Pu(e, t, n, r) {
	let i = mo(t.calendar, n.calendar), [a, o, s, c] = ea(e, r, 9, 9, 8);
	return Iu(e, yo(i, t, n, a, o, s, c));
}
function Fu(e, t, n, r) {
	let [i, a, o, s] = ea(e, r, 5, 5);
	return Iu(e, xo(t, n, i, a, o, s));
}
function Iu(e, t) {
	return Ta(e ? Wo(t) : t);
}
function Lu(e, t, n) {
	let { calendar: r } = e, i = yl(r, e, t), [a, o] = Ms(i, r);
	return Fs(i, r, a, o, R(n));
}
function Ru(e, t, n) {
	let { calendar: r } = e, [i, a] = vl(r, e, t), [o, s] = Ms(a, r);
	return Cl(i, a, r, o, s, R(n));
}
function zu(e, t, n) {
	let { calendar: r } = e, i = bl(r, e, t), [a, o] = Ms(i, r, 1);
	return Is(i, r, a, o, R(n));
}
function Bu(e, t, n) {
	let { calendar: r } = e, i = xl(r, e, t), [a, o] = Ns(i, r);
	return Ls(i, r, a, o, R(n));
}
function Vu(e, t, n) {
	return bs(wl(e, t), R(n));
}
function Hu(e, t, n) {
	let { calendar: r } = e, [i, a] = _l(r, e, t), [o, s] = Ms(a, r), [c, l, u] = As(n, 2);
	return Sl(e, i, a, o, s, c, l, u);
}
// ../../node_modules/.pnpm/temporal-polyfill@1.0.8/node_modules/temporal-polyfill/chunks/classApi-basic.js
function Uu(e) {
	let t = vi(e).toLowerCase();
	return t === "iso8601" ? void 0 : t === "gregory" ? 0 : void L(kt(e, "temporal-polyfill/full"));
}
function Wu(e = pn) {
	return Uu(e);
}
var Gu = /*@__PURE__*/ new WeakMap(), Ku = /*@__PURE__*/ xu(vu, class {
	constructor(e, t, n = void 0) {
		let r = ua(Ci(e)), i = Tc(xc(t)), a = Wu(n);
		Qu(this, xa(r, i, a));
	}
	static from(e, t = void 0) {
		return qu(Zu(e, t));
	}
	static compare(e, t) {
		return ns(Zu(e), Zu(t));
	}
	get calendarId() {
		return gn(Ju(this).calendar);
	}
	get timeZoneId() {
		return Ju(this).timeZone.id;
	}
	get epochMilliseconds() {
		return Cr(Ju(this).epochNanoseconds);
	}
	get epochNanoseconds() {
		return Ju(this).epochNanoseconds;
	}
	get offset() {
		return fc(Ja(Ju(this)).offsetNanoseconds);
	}
	get offsetNanoseconds() {
		return Ja(Ju(this)).offsetNanoseconds;
	}
	get hoursInDay() {
		return Da(Ju(this));
	}
	with(e, t = void 0) {
		return qu(Hu(Ju(this), Cd(e), t));
	}
	withCalendar(e) {
		return qu({
			...Ju(this),
			calendar: Jd(e)
		});
	}
	withTimeZone(e) {
		return qu({
			...Ju(this),
			timeZone: Tc($u(e))
		});
	}
	withPlainTime(e = void 0) {
		return qu(cu(Ju(this), Ad(e)));
	}
	add(e, t = void 0) {
		return qu(to(Ju(this), ef(e), R(t)));
	}
	subtract(e, t = void 0) {
		return qu(to(Ju(this), Wo(ef(e)), R(t)));
	}
	until(e, t = void 0) {
		return Zd(ju(0, Ju(this), Zu(e), t));
	}
	since(e, t = void 0) {
		return Zd(ju(1, Ju(this), Zu(e), t));
	}
	round(e) {
		let t = Ju(this), [n, r, i] = ta(e);
		return qu(Ea(t, n, r, i));
	}
	startOfDay() {
		return qu(Oa(Ju(this)));
	}
	equals(e) {
		return cs(Ju(this), Zu(e));
	}
	toInstant() {
		return nd(Al(Ju(this)));
	}
	toPlainDateTime() {
		return Pd(jl(Ju(this)));
	}
	toPlainDate() {
		return Vd(Ml(Ju(this)));
	}
	toPlainTime() {
		return Ed(Nl(Ju(this)));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = Ju(this), r = new Vs(e, Wl(nu(t), go(n)));
		return Gl(r, n), r.format(Cr(n.epochNanoseconds));
	}
	toString(e = void 0) {
		return Xs(Ju(this), e);
	}
	toJSON() {
		return Xs(Ju(this));
	}
	getTimeZoneTransition(e) {
		let t = Ju(this), n = t.timeZone.C(t.epochNanoseconds, lu(e));
		return n === void 0 ? null : qu({
			...t,
			epochNanoseconds: n
		});
	}
	valueOf() {
		return wu();
	}
}, Yu, Eu, ku, Rn);
function qu(e) {
	return Qu(Object.create(Ku.prototype), e);
}
function Ju(e) {
	return Xu(e) || Cu();
}
function Yu(e) {
	let t = Ju(e);
	return {
		...Ja(t),
		calendar: t.calendar
	};
}
function Xu(e) {
	return Gu.get(e);
}
function Zu(e, t) {
	if (Nt(e)) {
		let n = Xu(e);
		return n ? (As(t), n) : Nc($u, Kd(e), e, t);
	}
	return Uc(e, Uu, t);
}
function Qu(e, t) {
	return Gu.set(e, t), Su(e), e;
}
function $u(e) {
	if (Nt(e)) {
		let t = Xu(e);
		return t || Pt(At(e)), t.timeZone.id;
	}
	return ((e) => Sc(Zc(vi(e))))(e);
}
var ed = /*@__PURE__*/ new WeakMap(), td = /*@__PURE__*/ xu(yu, class {
	constructor(e) {
		let t = ua(Ci(e));
		sd(this, ba(t));
	}
	static from(e) {
		return nd(ad(e));
	}
	static fromEpochMilliseconds(e) {
		return nd(Vl(e));
	}
	static fromEpochNanoseconds(e) {
		return nd(Hl(e));
	}
	static compare(e, t) {
		return ns(ad(e), ad(t));
	}
	get epochMilliseconds() {
		return Cr(rd(this).epochNanoseconds);
	}
	get epochNanoseconds() {
		return rd(this).epochNanoseconds;
	}
	add(e) {
		return nd(ba(io(rd(this).epochNanoseconds, ef(e))));
	}
	subtract(e) {
		return nd(ba(io(rd(this).epochNanoseconds, Wo(ef(e)))));
	}
	until(e, t = void 0) {
		return Zd(Au(0, rd(this), ad(e), t));
	}
	since(e, t = void 0) {
		return Zd(Au(1, rd(this), ad(e), t));
	}
	round(e) {
		let t = rd(this), [n, r, i] = ta(e, 5, 1);
		return nd(ba(Wa(t.epochNanoseconds, qa(n, r), i)));
	}
	equals(e) {
		return ss(rd(this), ad(e));
	}
	toZonedDateTimeISO(e) {
		return qu(kl(rd(this), Tc($u(e))));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = rd(this);
		return new Vs(e, tu(t)).format(Cr(n.epochNanoseconds));
	}
	toString(e = void 0) {
		return Ys($u, rd(this), e);
	}
	toJSON() {
		return Ys($u, rd(this));
	}
	valueOf() {
		return wu();
	}
});
function nd(e) {
	return sd(Object.create(td.prototype), e);
}
function rd(e) {
	return id(e) || Cu();
}
function id(e) {
	return ed.get(e);
}
function ad(e) {
	if (Nt(e)) {
		let t = id(e);
		if (t) return t;
		let n = Xu(e);
		if (n) return ba(n.epochNanoseconds);
	}
	return Vc(e);
}
var { toTemporalInstant: od } = { toTemporalInstant() {
	let e = Date.prototype.valueOf.call(this);
	return nd(ba(BigInt(bi(e)) * jn));
} };
function sd(e, t) {
	return ed.set(e, t), Su(e), e;
}
var cd = /*@__PURE__*/ new WeakMap(), ld = /*@__PURE__*/ xu(mu, class {
	constructor(e, t, n = void 0, r) {
		let i = ht(e), a = ht(t), o = Wu(n), s = sa(Kr({
			year: ht(r ?? 1972),
			month: i,
			day: a
		}));
		md(this, Ca(s, o));
	}
	static from(e, t = void 0) {
		return ud(pd(e, t));
	}
	get calendarId() {
		return gn(dd(this).calendar);
	}
	with(e, t = void 0) {
		return ud(Bu(dd(this), Cd(e), t));
	}
	equals(e) {
		return fs(dd(this), pd(e));
	}
	toPlainDate(e) {
		return Vd(Ll(dd(this).calendar, this, e));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = dd(this), r = new Vs(e, Ul(su(t)));
		return Gl(r, n, 1), r.format(Dr(n));
	}
	toString(e = void 0) {
		return ec(dd(this), e);
	}
	toJSON() {
		return ec(dd(this));
	}
	valueOf() {
		return wu();
	}
}, dd, Du);
function ud(e) {
	return md(Object.create(ld.prototype), e);
}
function dd(e) {
	return fd(e) || Cu();
}
function fd(e) {
	return cd.get(e);
}
function pd(e, t) {
	if (Nt(e)) {
		let n = fd(e);
		if (n) return R(t), n;
		let r = qd(e);
		return Lc(r === void 0 ? void 0 : r, r === void 0, e, t);
	}
	let n = qc(e, Uu);
	return R(t), n;
}
function md(e, t) {
	return cd.set(e, t), Su(e), e;
}
var hd = /*@__PURE__*/ new WeakMap(), gd = /*@__PURE__*/ xu(pu, class {
	constructor(e, t, n = void 0, r) {
		let i = ht(e), a = ht(t), o = Wu(n), s = oa(Kr({
			year: i,
			month: a,
			day: ht(r ?? 1)
		}));
		xd(this, Ca(s, o));
	}
	static from(e, t = void 0) {
		return _d(bd(e, t));
	}
	static compare(e, t) {
		return as(bd(e), bd(t));
	}
	get calendarId() {
		return gn(vd(this).calendar);
	}
	with(e, t = void 0) {
		return _d(zu(vd(this), Cd(e), t));
	}
	add(e, t = void 0) {
		let n = vd(this);
		return _d(Ca(eo(n.calendar, n, ef(e), R(t)), n.calendar));
	}
	subtract(e, t = void 0) {
		let n = vd(this);
		return _d(Ca(eo(n.calendar, n, Wo(ef(e)), R(t)), n.calendar));
	}
	until(e, t = void 0) {
		return Zd(Pu(0, vd(this), bd(e), t));
	}
	since(e, t = void 0) {
		return Zd(Pu(1, vd(this), bd(e), t));
	}
	equals(e) {
		return ds(vd(this), bd(e));
	}
	toPlainDate(e) {
		return Vd(Il(vd(this).calendar, this, e));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = vd(this), r = new Vs(e, Ul(ou(t)));
		return Gl(r, n, 1), r.format(Dr(n));
	}
	toString(e = void 0) {
		return $s(vd(this), e);
	}
	toJSON() {
		return $s(vd(this));
	}
	valueOf() {
		return wu();
	}
}, vd, Tu, Ou);
function _d(e) {
	return xd(Object.create(gd.prototype), e);
}
function vd(e) {
	return yd(e) || Cu();
}
function yd(e) {
	return hd.get(e);
}
function bd(e, t) {
	if (Nt(e)) {
		let n = yd(e);
		return n ? (R(t), n) : Ic(Kd(e), e, t);
	}
	let n = Kc(e, Uu);
	return R(t), n;
}
function xd(e, t) {
	return hd.set(e, t), Su(e), e;
}
function Sd(e) {
	if (!Nt(e)) return;
	let t = id(e);
	return t ? [yu, t] : (t = Xu(e), t ? [vu, t] : (t = Id(e), t ? [gu, t] : (t = Ud(e), t ? [hu, t] : (t = Od(e), t ? [_u, t] : (t = yd(e), t ? [pu, t] : (t = fd(e), t ? [mu, t] : (t = $d(e), t ? [bu, t] : void 0)))))));
}
function Cd(e) {
	return (Sd(e) || e.calendar !== void 0 || e.timeZone !== void 0) && Pt("Invalid bag"), e;
}
var wd = /*@__PURE__*/ new WeakMap(), Td = /*@__PURE__*/ xu(_u, class {
	constructor(e = 0, t = 0, n = 0, r = 0, i = 0, a = 0) {
		let o = fr(Vt(ht, {
			hour: e,
			minute: t,
			second: n,
			millisecond: r,
			microsecond: i,
			nanosecond: a
		}));
		jd(this, wa(o));
	}
	static from(e, t = void 0) {
		return Ed(kd(e, t));
	}
	static compare(e, t) {
		return os(kd(e), kd(t));
	}
	with(e, t = void 0) {
		return Ed(Vu(Dd(this), Cd(e), t));
	}
	add(e) {
		return Ed(ro(Dd(this), ef(e))[0]);
	}
	subtract(e) {
		return Ed(ro(Dd(this), Wo(ef(e)))[0]);
	}
	until(e, t = void 0) {
		return Zd(Fu(0, Dd(this), kd(e), t));
	}
	since(e, t = void 0) {
		return Zd(Fu(1, Dd(this), kd(e), t));
	}
	round(e) {
		let t = Dd(this), [n, r, i] = ta(e, 5);
		return Ed(Pa(t, n, r, i)[0]);
	}
	equals(e) {
		return ps(Dd(this), kd(e));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = Dd(this);
		return new Vs(e, Ul(au(t))).format(gr(n));
	}
	toString(e = void 0) {
		return nc(Dd(this), e);
	}
	toJSON() {
		return nc(Dd(this));
	}
	valueOf() {
		return wu();
	}
}, Dd, Rn);
function Ed(e) {
	return jd(Object.create(Td.prototype), e);
}
function Dd(e) {
	return Od(e) || Cu();
}
function Od(e) {
	return wd.get(e);
}
function kd(e, t) {
	if (Nt(e)) {
		let n = Od(e);
		if (n) return R(t), n;
		let r = Id(e);
		if (r) return R(t), wa(r);
		let i = Xu(e);
		return i ? (R(t), Nl(i)) : Rc(e, t);
	}
	let n = Jc(e);
	return R(t), n;
}
function Ad(e) {
	return e === void 0 ? void 0 : kd(e);
}
function jd(e, t) {
	return wd.set(e, t), Su(e), e;
}
var Md = /*@__PURE__*/ new WeakMap(), Nd = /*@__PURE__*/ xu(gu, class {
	constructor(e, t, n, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = void 0) {
		let u = ca(Gr(Vt(ht, {
			year: e,
			month: t,
			day: n,
			hour: r,
			minute: i,
			second: a,
			millisecond: o,
			microsecond: s,
			nanosecond: c
		}))), d = Wu(l);
		Rd(this, Sa(u, d));
	}
	static from(e, t = void 0) {
		return Pd(Ld(e, t));
	}
	static compare(e, t) {
		return is(Ld(e), Ld(t));
	}
	get calendarId() {
		return gn(Fd(this).calendar);
	}
	with(e, t = void 0) {
		return Pd(Ru(Fd(this), Cd(e), t));
	}
	withCalendar(e) {
		return Pd(Sa(Fd(this), Jd(e)));
	}
	withPlainTime(e = void 0) {
		let t = Fd(this);
		return Pd(Ps(t, Ad(e), t.calendar));
	}
	add(e, t = void 0) {
		let n = Fd(this);
		return Pd(Sa(no(n.calendar, n, ef(e), R(t)), n.calendar));
	}
	subtract(e, t = void 0) {
		let n = Fd(this);
		return Pd(Sa(no(n.calendar, n, Wo(ef(e)), R(t)), n.calendar));
	}
	until(e, t = void 0) {
		return Zd(Mu(0, Fd(this), Ld(e), t));
	}
	since(e, t = void 0) {
		return Zd(Mu(1, Fd(this), Ld(e), t));
	}
	round(e) {
		let t = Fd(this), [n, r, i] = ta(e);
		return Pd(Sa(Na(t, n, r, i), t.calendar));
	}
	equals(e) {
		return ls(Fd(this), Ld(e));
	}
	toZonedDateTime(e, t = void 0) {
		return qu(Pl(Fd(this), Tc($u(e)), js(t)));
	}
	toPlainDate() {
		let e = Fd(this);
		return Vd(Ca(e, e.calendar));
	}
	toPlainTime() {
		return Ed(wa(Fd(this)));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = Fd(this), r = new Vs(e, Ul(ru(t)));
		return Gl(r, n), r.format(Tr(n));
	}
	toString(e = void 0) {
		return Zs(Fd(this), e);
	}
	toJSON() {
		return Zs(Fd(this));
	}
	valueOf() {
		return wu();
	}
}, Fd, Eu, ku, Rn);
function Pd(e) {
	return Rd(Object.create(Nd.prototype), e);
}
function Fd(e) {
	return Id(e) || Cu();
}
function Id(e) {
	return Md.get(e);
}
function Ld(e, t) {
	if (Nt(e)) {
		let n = Id(e);
		if (n) return R(t), n;
		let r = Ud(e);
		if (r) return R(t), Sa(na(r, dr), r.calendar);
		let i = Xu(e);
		return i ? (R(t), jl(i)) : Pc(Kd(e), e, t);
	}
	let n = Wc(e, Uu);
	return R(t), n;
}
function Rd(e, t) {
	return Md.set(e, t), Su(e), e;
}
var zd = /*@__PURE__*/ new WeakMap(), Bd = /*@__PURE__*/ xu(hu, class {
	constructor(e, t, n, r = void 0) {
		let i = sa(Kr(Vt(ht, {
			year: e,
			month: t,
			day: n
		}))), a = Wu(r);
		Gd(this, Ca(i, a));
	}
	static from(e, t = void 0) {
		return Vd(Wd(e, t));
	}
	static compare(e, t) {
		return as(Wd(e), Wd(t));
	}
	get calendarId() {
		return gn(Hd(this).calendar);
	}
	with(e, t = void 0) {
		return Vd(Lu(Hd(this), Cd(e), t));
	}
	withCalendar(e) {
		return Vd(Ca(Hd(this), Jd(e)));
	}
	add(e, t = void 0) {
		let n = Hd(this);
		return Vd(Ca(ao(n.calendar, n, ef(e), R(t)), n.calendar));
	}
	subtract(e, t = void 0) {
		let n = Hd(this);
		return Vd(Ca(ao(n.calendar, n, Wo(ef(e)), R(t)), n.calendar));
	}
	until(e, t = void 0) {
		return Zd(Nu(0, Hd(this), Wd(e), t));
	}
	since(e, t = void 0) {
		return Zd(Nu(1, Hd(this), Wd(e), t));
	}
	equals(e) {
		return us(Hd(this), Wd(e));
	}
	toZonedDateTime(e) {
		let t = Nt(e) ? {
			timeZone: e.timeZone,
			plainTime: e.plainTime
		} : { timeZone: e }, n = Hd(this), r = $u(t.timeZone), i = t.plainTime, a = i === void 0 ? void 0 : kd(i);
		return qu(Fl(n, Tc(r), a));
	}
	toPlainDateTime(e = void 0) {
		let t = Hd(this);
		return Pd(Ps(t, Ad(e), t.calendar));
	}
	toPlainYearMonth() {
		return _d(zl(Hd(this).calendar, this));
	}
	toPlainMonthDay() {
		return ud(Rl(Hd(this).calendar, this));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = Hd(this), r = new Vs(e, Ul(iu(t)));
		return Gl(r, n), r.format(Dr(n));
	}
	toString(e = void 0) {
		return Qs(Hd(this), e);
	}
	toJSON() {
		return Qs(Hd(this));
	}
	valueOf() {
		return wu();
	}
}, Hd, Eu, ku);
function Vd(e) {
	return Gd(Object.create(Bd.prototype), e);
}
function Hd(e) {
	return Ud(e) || Cu();
}
function Ud(e) {
	return zd.get(e);
}
function Wd(e, t) {
	if (Nt(e)) {
		let n = Ud(e);
		if (n) return R(t), n;
		let r = Id(e);
		if (r) return R(t), Ca(r, r.calendar);
		let i = Xu(e);
		return i ? (R(t), Ml(i)) : Fc(Kd(e), e, t);
	}
	let n = Gc(e, Uu);
	return R(t), n;
}
function Gd(e, t) {
	return zd.set(e, t), Su(e), e;
}
function Kd(e) {
	let t = qd(e);
	return t === void 0 ? void 0 : t;
}
function qd(e) {
	let { calendar: t } = e;
	if (t !== void 0) return Jd(t);
}
function Jd(e) {
	if (Nt(e)) {
		let t = Ud(e) || Id(e) || Xu(e) || fd(e) || yd(e);
		return t || Pt(Ot(e)), t.calendar;
	}
	return ((e) => Uu(Xc(vi(e))))(e);
}
var Yd = /*@__PURE__*/ new WeakMap(), Xd = /*@__PURE__*/ xu(bu, class {
	constructor(e = 0, t = 0, n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0) {
		let u = Ko(Vt(wi, {
			years: e,
			months: t,
			weeks: n,
			days: r,
			hours: i,
			minutes: a,
			seconds: o,
			milliseconds: s,
			microseconds: c,
			nanoseconds: l
		}));
		nf(this, Ta(u));
	}
	static from(e) {
		return Zd(ef(e));
	}
	static compare(e, t, n = void 0) {
		return rs(tf, ef(e), ef(t), n);
	}
	get sign() {
		return Qd(this).sign;
	}
	get blank() {
		return !Qd(this).sign;
	}
	with(e) {
		return Zd(Tl(Qd(this), e));
	}
	negated() {
		return Zd(Uo(Qd(this)));
	}
	abs() {
		return Zd(Ho(Qd(this)));
	}
	add(e) {
		return Zd(Bo(0, Qd(this), ef(e)));
	}
	subtract(e) {
		return Zd(Bo(1, Qd(this), ef(e)));
	}
	round(e) {
		return Zd(Vo(tf, Qd(this), e));
	}
	total(e) {
		return Dl(tf, Qd(this), e);
	}
	toLocaleString(e = void 0, t) {
		let n = Qd(this);
		return Intl.DurationFormat ? new Intl.DurationFormat(e, t).format(n) : rc(n, t);
	}
	toString(e = void 0) {
		return rc(Qd(this), e);
	}
	toJSON() {
		return rc(Qd(this));
	}
	valueOf() {
		return wu();
	}
}, Qd, li);
function Zd(e) {
	return nf(Object.create(Xd.prototype), e);
}
function Qd(e) {
	return $d(e) || Cu();
}
function $d(e) {
	return Yd.get(e);
}
function ef(e) {
	return Nt(e) ? $d(e) || zc(e) : Yc(e);
}
function tf(e) {
	if (e !== void 0) {
		if (Nt(e)) {
			let t = Xu(e);
			if (t) return t;
			let n = Ud(e);
			if (n) return n;
			let r = Id(e);
			return r ? Ca(r, r.calendar) : Mc($u, Kd(e), e);
		}
		return Hc(e, Uu);
	}
}
function nf(e, t) {
	return Yd.set(e, t), Su(e), e;
}
var rf = /*@__PURE__*/ Object.defineProperties({}, {
	...Bt("Temporal.Now"),
	...zt({
		timeZoneId() {
			return fu();
		},
		instant() {
			return nd(ba(du()));
		},
		zonedDateTimeISO(e = fu()) {
			let t = Tc($u(e));
			return qu(xa(du(), t));
		},
		plainDateTimeISO(e = fu()) {
			return Pd(Sa(uu(Tc($u(e)))));
		},
		plainDateISO(e = fu()) {
			return Vd(Ca(uu(Tc($u(e)))));
		},
		plainTimeISO(e = fu()) {
			return Ed(wa(uu(Tc($u(e)))));
		}
	})
}), af = /*@__PURE__*/ Object.defineProperties({}, {
	...Bt("Temporal"),
	...zt({
		PlainYearMonth: gd,
		PlainMonthDay: ld,
		PlainDate: Bd,
		PlainTime: Td,
		PlainDateTime: Nd,
		ZonedDateTime: Ku,
		Instant: td,
		Duration: Xd,
		Now: rf
	})
}), of = tt || af;
tt && Date.prototype.toTemporalInstant;
// src/core/utils/DateUtils.ts
var z = /* @__PURE__ */ et((/* @__PURE__ */ I(((e, t) => {
	(function() {
		var e = {}.hasOwnProperty;
		function n() {
			for (var e = "", t = 0; t < arguments.length; t++) {
				var n = arguments[t];
				n && (e = i(e, r(n)));
			}
			return e;
		}
		function r(t) {
			if (typeof t == "string" || typeof t == "number") return t;
			if (typeof t != "object") return "";
			if (Array.isArray(t)) return n.apply(null, t);
			if (t.toString !== Object.prototype.toString && !t.toString.toString().includes("[native code]")) return t.toString();
			var r = "";
			for (var a in t) e.call(t, a) && t[a] && (r = i(r, a));
			return r;
		}
		function i(e, t) {
			return t ? e ? e + " " + t : e + t : e;
		}
		t !== void 0 && t.exports ? (n.default = n, t.exports = n) : typeof define == "function" && typeof define.amd == "object" && define.amd ? define("classnames", [], function() {
			return n;
		}) : window.classNames = n;
	})();
})))(), 1);
function sf(e, t) {
	let n = e < 0;
	e = Math.abs(e);
	let r = t?.hoursMinLength ?? 2, i = Math.floor(e / 3600), a = i.toFixed(0).padStart(r, "0"), o = i > 0 ? 2 : t?.minutesMinLength ?? 2, s = Math.floor(e % 3600 / 60).toFixed(0).padStart(o, "0"), c = Math.round(e % 3600 % 60).toFixed(0).padStart(2, "0"), l = "";
	return i > 0 && (l += `${a}:`), l += `${s}:${c}`, n && (l = "-" + l), l;
}
function cf(e) {
	return `${`${e.getFullYear()}`.padStart(4, "0")}-${`${e.getMonth() + 1}`.padStart(2, "0")}-${`${e.getDate()}`.padStart(2, "0")}`;
}
// src/audio/Clock/Clock.tsx
function lf({ seconds: e, className: t, minutesMinLength: n, hoursMinLength: r, ...i }) {
	let a = S(() => Math.floor(e), [e]), o = S(() => uf(a), [a]);
	return /* @__PURE__ */ D("time", {
		dateTime: o,
		className: (0, z.default)("mx_Clock", t),
		...i,
		children: sf(e, {
			minutesMinLength: n,
			hoursMinLength: r
		})
	});
}
function uf(e) {
	if (!isNaN(e)) return new of.Duration(0, 0, 0, 0, 0, 0, Math.round(e)).round({
		smallestUnit: "seconds",
		largestUnit: "hours"
	}).toString();
}
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/play-solid.js
function df(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m8.98 4.677 9.921 5.58c1.36.764 1.36 2.722 0 3.486l-9.92 5.58C7.647 20.073 6 19.11 6 17.58V6.42c0-1.53 1.647-2.493 2.98-1.743" })
	});
}
df.displayName = "PlaySolidIcon";
var ff = d(df);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/pause-solid.js
function pf(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M8 4a2 2 0 0 0-2 2v12a2 2 0 1 0 4 0V6a2 2 0 0 0-2-2m8 0a2 2 0 0 0-2 2v12a2 2 0 1 0 4 0V6a2 2 0 0 0-2-2" })
	});
}
pf.displayName = "PauseSolidIcon";
var mf = d(pf), hf = { button: "_button_13syj_8" }, gf = l(null);
gf.displayName = "I18nContext";
function B() {
	let e = g(gf);
	if (!e) throw Error("useI18n must be used within an I18nContext.Provider");
	return e;
}
// src/audio/PlayPauseButton/PlayPauseButton.tsx
function _f({ disabled: e = !1, playing: t = !1, togglePlay: n, className: r, ...i }) {
	let { translate: a } = B(), o = a(t ? "action|pause" : "action|play");
	return /* @__PURE__ */ D(N, {
		size: "32px",
		"aria-label": o,
		tooltip: o,
		onClick: n,
		className: (0, z.default)(hf.button, r),
		disabled: e,
		...i,
		children: D(t ? mf : ff, {})
	});
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_freeGlobal.js
var vf = typeof global == "object" && global && global.Object === Object && global, yf = typeof self == "object" && self && self.Object === Object && self, bf = vf || yf || Function("return this")(), xf = bf.Symbol, Sf = Object.prototype, Cf = Sf.hasOwnProperty, wf = Sf.toString, Tf = xf ? xf.toStringTag : void 0;
function Ef(e) {
	var t = Cf.call(e, Tf), n = e[Tf];
	try {
		e[Tf] = void 0;
		var r = !0;
	} catch {}
	var i = wf.call(e);
	return r && (t ? e[Tf] = n : delete e[Tf]), i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_objectToString.js
var Df = Object.prototype.toString;
function Of(e) {
	return Df.call(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetTag.js
var kf = "[object Null]", Af = "[object Undefined]", jf = xf ? xf.toStringTag : void 0;
function Mf(e) {
	return e == null ? e === void 0 ? Af : kf : jf && jf in Object(e) ? Ef(e) : Of(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObjectLike.js
function Nf(e) {
	return typeof e == "object" && !!e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSymbol.js
var Pf = "[object Symbol]";
function Ff(e) {
	return typeof e == "symbol" || Nf(e) && Mf(e) == Pf;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayMap.js
function If(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArray.js
var Lf = Array.isArray, Rf = 1 / 0, zf = xf ? xf.prototype : void 0, Bf = zf ? zf.toString : void 0;
function Vf(e) {
	if (typeof e == "string") return e;
	if (Lf(e)) return If(e, Vf) + "";
	if (Ff(e)) return Bf ? Bf.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -Rf ? "-0" : t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_trimmedEndIndex.js
var Hf = /\s/;
function Uf(e) {
	for (var t = e.length; t-- && Hf.test(e.charAt(t)););
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseTrim.js
var Wf = /^\s+/;
function Gf(e) {
	return e && e.slice(0, Uf(e) + 1).replace(Wf, "");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObject.js
function Kf(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toNumber.js
var qf = NaN, Jf = /^[-+]0x[0-9a-f]+$/i, Yf = /^0b[01]+$/i, Xf = /^0o[0-7]+$/i, Zf = parseInt;
function Qf(e) {
	if (typeof e == "number") return e;
	if (Ff(e)) return qf;
	if (Kf(e)) {
		var t = typeof e.valueOf == "function" ? e.valueOf() : e;
		e = Kf(t) ? t + "" : t;
	}
	if (typeof e != "string") return e === 0 ? e : +e;
	e = Gf(e);
	var n = Yf.test(e);
	return n || Xf.test(e) ? Zf(e.slice(2), n ? 2 : 8) : Jf.test(e) ? qf : +e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/identity.js
function $f(e) {
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isFunction.js
var ep = "[object AsyncFunction]", tp = "[object Function]", np = "[object GeneratorFunction]", rp = "[object Proxy]";
function ip(e) {
	if (!Kf(e)) return !1;
	var t = Mf(e);
	return t == tp || t == np || t == ep || t == rp;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_coreJsData.js
var ap = bf["__core-js_shared__"], op = function() {
	var e = /[^.]+$/.exec(ap && ap.keys && ap.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function sp(e) {
	return !!op && op in e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toSource.js
var cp = Function.prototype.toString;
function lp(e) {
	if (e != null) {
		try {
			return cp.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsNative.js
var up = /[\\^$.*+?()[\]{}|]/g, dp = /^\[object .+?Constructor\]$/, fp = Function.prototype, pp = Object.prototype, mp = fp.toString, hp = pp.hasOwnProperty, gp = RegExp("^" + mp.call(hp).replace(up, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function _p(e) {
	return !Kf(e) || sp(e) ? !1 : (ip(e) ? gp : dp).test(lp(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getValue.js
function vp(e, t) {
	return e?.[t];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getNative.js
function yp(e, t) {
	var n = vp(e, t);
	return _p(n) ? n : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_WeakMap.js
var bp = yp(bf, "WeakMap"), xp = Object.create, Sp = function() {
	function e() {}
	return function(t) {
		if (!Kf(t)) return {};
		if (xp) return xp(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}();
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_apply.js
function Cp(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyArray.js
function wp(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_shortOut.js
var Tp = 800, Ep = 16, Dp = Date.now;
function Op(e) {
	var t = 0, n = 0;
	return function() {
		var r = Dp(), i = Ep - (r - n);
		if (n = r, i > 0) {
			if (++t >= Tp) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/constant.js
function kp(e) {
	return function() {
		return e;
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_defineProperty.js
var Ap = function() {
	try {
		var e = yp(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}(), jp = Op(Ap ? function(e, t) {
	return Ap(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: kp(t),
		writable: !0
	});
} : $f);
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayEach.js
function Mp(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isIndex.js
var Np = 9007199254740991, Pp = /^(?:0|[1-9]\d*)$/;
function Fp(e, t) {
	var n = typeof e;
	return t ??= Np, !!t && (n == "number" || n != "symbol" && Pp.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignValue.js
function Ip(e, t, n) {
	t == "__proto__" && Ap ? Ap(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/eq.js
function Lp(e, t) {
	return e === t || e !== e && t !== t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assignValue.js
var Rp = Object.prototype.hasOwnProperty;
function zp(e, t, n) {
	var r = e[t];
	(!(Rp.call(e, t) && Lp(r, n)) || n === void 0 && !(t in e)) && Ip(e, t, n);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyObject.js
function Bp(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? Ip(n, s, c) : zp(n, s, c);
	}
	return n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overRest.js
var Vp = Math.max;
function Hp(e, t, n) {
	return t = Vp(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = Vp(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), Cp(e, this, s);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isLength.js
var Up = 9007199254740991;
function Wp(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Up;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArrayLike.js
function Gp(e) {
	return e != null && Wp(e.length) && !ip(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isPrototype.js
var Kp = Object.prototype;
function qp(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Kp);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseTimes.js
function Jp(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsArguments.js
var Yp = "[object Arguments]";
function Xp(e) {
	return Nf(e) && Mf(e) == Yp;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArguments.js
var Zp = Object.prototype, Qp = Zp.hasOwnProperty, $p = Zp.propertyIsEnumerable, em = Xp(function() {
	return arguments;
}()) ? Xp : function(e) {
	return Nf(e) && Qp.call(e, "callee") && !$p.call(e, "callee");
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubFalse.js
function tm() {
	return !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isBuffer.js
var nm = typeof exports == "object" && exports && !exports.nodeType && exports, rm = nm && typeof module == "object" && module && !module.nodeType && module, im = rm && rm.exports === nm ? bf.Buffer : void 0, am = (im ? im.isBuffer : void 0) || tm, om = "[object Arguments]", sm = "[object Array]", cm = "[object Boolean]", lm = "[object Date]", um = "[object Error]", dm = "[object Function]", fm = "[object Map]", pm = "[object Number]", mm = "[object Object]", hm = "[object RegExp]", gm = "[object Set]", _m = "[object String]", vm = "[object WeakMap]", ym = "[object ArrayBuffer]", bm = "[object DataView]", xm = "[object Float32Array]", Sm = "[object Float64Array]", Cm = "[object Int8Array]", wm = "[object Int16Array]", Tm = "[object Int32Array]", Em = "[object Uint8Array]", Dm = "[object Uint8ClampedArray]", Om = "[object Uint16Array]", km = "[object Uint32Array]", Am = {};
Am[xm] = Am[Sm] = Am[Cm] = Am[wm] = Am[Tm] = Am[Em] = Am[Dm] = Am[Om] = Am[km] = !0, Am[om] = Am[sm] = Am[ym] = Am[cm] = Am[bm] = Am[lm] = Am[um] = Am[dm] = Am[fm] = Am[pm] = Am[mm] = Am[hm] = Am[gm] = Am[_m] = Am[vm] = !1;
function jm(e) {
	return Nf(e) && Wp(e.length) && !!Am[Mf(e)];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnary.js
function Mm(e) {
	return function(t) {
		return e(t);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nodeUtil.js
var Nm = typeof exports == "object" && exports && !exports.nodeType && exports, Pm = Nm && typeof module == "object" && module && !module.nodeType && module, Fm = Pm && Pm.exports === Nm && vf.process, Im = function() {
	try {
		return Pm && Pm.require && Pm.require("util").types || Fm && Fm.binding && Fm.binding("util");
	} catch {}
}(), Lm = Im && Im.isTypedArray, Rm = Lm ? Mm(Lm) : jm, zm = Object.prototype.hasOwnProperty;
function Bm(e, t) {
	var n = Lf(e), r = !n && em(e), i = !n && !r && am(e), a = !n && !r && !i && Rm(e), o = n || r || i || a, s = o ? Jp(e.length, String) : [], c = s.length;
	for (var l in e) (t || zm.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || Fp(l, c))) && s.push(l);
	return s;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overArg.js
function Vm(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeys.js
var Hm = Vm(Object.keys, Object), Um = Object.prototype.hasOwnProperty;
function Wm(e) {
	if (!qp(e)) return Hm(e);
	var t = [];
	for (var n in Object(e)) Um.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keys.js
function Gm(e) {
	return Gp(e) ? Bm(e) : Wm(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeysIn.js
function Km(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseKeysIn.js
var qm = Object.prototype.hasOwnProperty;
function Jm(e) {
	if (!Kf(e)) return Km(e);
	var t = qp(e), n = [];
	for (var r in e) (r != "constructor" || !t && qm.call(e, r)) && n.push(r);
	return n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keysIn.js
function Ym(e) {
	return Gp(e) ? Bm(e, !0) : Jm(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKey.js
var Xm = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Zm = /^\w*$/;
function Qm(e, t) {
	if (Lf(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || Ff(e) ? !0 : Zm.test(e) || !Xm.test(e) || t != null && e in Object(t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeCreate.js
var $m = yp(Object, "create");
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashClear.js
function eh() {
	this.__data__ = $m ? $m(null) : {}, this.size = 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashDelete.js
function th(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashGet.js
var nh = "__lodash_hash_undefined__", rh = Object.prototype.hasOwnProperty;
function ih(e) {
	var t = this.__data__;
	if ($m) {
		var n = t[e];
		return n === nh ? void 0 : n;
	}
	return rh.call(t, e) ? t[e] : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashHas.js
var ah = Object.prototype.hasOwnProperty;
function oh(e) {
	var t = this.__data__;
	return $m ? t[e] !== void 0 : ah.call(t, e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashSet.js
var sh = "__lodash_hash_undefined__";
function ch(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = $m && t === void 0 ? sh : t, this;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Hash.js
function lh(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
lh.prototype.clear = eh, lh.prototype.delete = th, lh.prototype.get = ih, lh.prototype.has = oh, lh.prototype.set = ch;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheClear.js
function uh() {
	this.__data__ = [], this.size = 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assocIndexOf.js
function dh(e, t) {
	for (var n = e.length; n--;) if (Lp(e[n][0], t)) return n;
	return -1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheDelete.js
var fh = Array.prototype.splice;
function ph(e) {
	var t = this.__data__, n = dh(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : fh.call(t, n, 1), --this.size, !0);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheGet.js
function mh(e) {
	var t = this.__data__, n = dh(t, e);
	return n < 0 ? void 0 : t[n][1];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheHas.js
function hh(e) {
	return dh(this.__data__, e) > -1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheSet.js
function gh(e, t) {
	var n = this.__data__, r = dh(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_ListCache.js
function _h(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
_h.prototype.clear = uh, _h.prototype.delete = ph, _h.prototype.get = mh, _h.prototype.has = hh, _h.prototype.set = gh;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Map.js
var vh = yp(bf, "Map");
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheClear.js
function yh() {
	this.size = 0, this.__data__ = {
		hash: new lh(),
		map: new (vh || _h)(),
		string: new lh()
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKeyable.js
function bh(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getMapData.js
function xh(e, t) {
	var n = e.__data__;
	return bh(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheDelete.js
function Sh(e) {
	var t = xh(this, e).delete(e);
	return this.size -= +!!t, t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheGet.js
function Ch(e) {
	return xh(this, e).get(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheHas.js
function wh(e) {
	return xh(this, e).has(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheSet.js
function Th(e, t) {
	var n = xh(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_MapCache.js
function Eh(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Eh.prototype.clear = yh, Eh.prototype.delete = Sh, Eh.prototype.get = Ch, Eh.prototype.has = wh, Eh.prototype.set = Th;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/memoize.js
var Dh = "Expected a function";
function Oh(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(Dh);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (Oh.Cache || Eh)(), n;
}
Oh.Cache = Eh;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_memoizeCapped.js
var kh = 500;
function Ah(e) {
	var t = Oh(e, function(e) {
		return n.size === kh && n.clear(), e;
	}), n = t.cache;
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stringToPath.js
var jh = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Mh = /\\(\\)?/g, Nh = Ah(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(jh, function(e, n, r, i) {
		t.push(r ? i.replace(Mh, "$1") : n || e);
	}), t;
});
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toString.js
function Ph(e) {
	return e == null ? "" : Vf(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_castPath.js
function Fh(e, t) {
	return Lf(e) ? e : Qm(e, t) ? [e] : Nh(Ph(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toKey.js
var Ih = 1 / 0;
function Lh(e) {
	if (typeof e == "string" || Ff(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -Ih ? "-0" : t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGet.js
function Rh(e, t) {
	t = Fh(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[Lh(t[n++])];
	return n && n == r ? e : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayPush.js
function zh(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isFlattenable.js
var Bh = xf ? xf.isConcatSpreadable : void 0;
function Vh(e) {
	return Lf(e) || em(e) || !!(Bh && e && e[Bh]);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseFlatten.js
function Hh(e, t, n, r, i) {
	var a = -1, o = e.length;
	for (n ||= Vh, i ||= []; ++a < o;) {
		var s = e[a];
		t > 0 && n(s) ? t > 1 ? Hh(s, t - 1, n, r, i) : zh(i, s) : r || (i[i.length] = s);
	}
	return i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/flatten.js
function Uh(e) {
	return e != null && e.length ? Hh(e, 1) : [];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_flatRest.js
function Wh(e) {
	return jp(Hp(e, void 0, Uh), e + "");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getPrototype.js
var Gh = Vm(Object.getPrototypeOf, Object), Kh = "[object Object]", qh = Function.prototype, Jh = Object.prototype, Yh = qh.toString, Xh = Jh.hasOwnProperty, Zh = Yh.call(Object);
function Qh(e) {
	if (!Nf(e) || Mf(e) != Kh) return !1;
	var t = Gh(e);
	if (t === null) return !0;
	var n = Xh.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && Yh.call(n) == Zh;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseSlice.js
function $h(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_castSlice.js
function eg(e, t, n) {
	var r = e.length;
	return n = n === void 0 ? r : n, !t && n >= r ? e : $h(e, t, n);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hasUnicode.js
var tg = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
function ng(e) {
	return tg.test(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_asciiToArray.js
function rg(e) {
	return e.split("");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_unicodeToArray.js
var ig = "\\ud800-\\udfff", ag = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", og = "\\ufe0e\\ufe0f", sg = "[" + ig + "]", cg = "[" + ag + "]", lg = "\\ud83c[\\udffb-\\udfff]", ug = "(?:" + cg + "|" + lg + ")", dg = "[^" + ig + "]", fg = "(?:\\ud83c[\\udde6-\\uddff]){2}", pg = "[\\ud800-\\udbff][\\udc00-\\udfff]", mg = "\\u200d", hg = ug + "?", gg = "[" + og + "]?", _g = "(?:" + mg + "(?:" + [
	dg,
	fg,
	pg
].join("|") + ")" + gg + hg + ")*", vg = gg + hg + _g, yg = "(?:" + [
	dg + cg + "?",
	cg,
	fg,
	pg,
	sg
].join("|") + ")", bg = RegExp(lg + "(?=" + lg + ")|" + yg + vg, "g");
function xg(e) {
	return e.match(bg) || [];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stringToArray.js
function Sg(e) {
	return ng(e) ? xg(e) : rg(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_createCaseFirst.js
function Cg(e) {
	return function(t) {
		t = Ph(t);
		var n = ng(t) ? Sg(t) : void 0, r = n ? n[0] : t.charAt(0), i = n ? eg(n, 1).join("") : t.slice(1);
		return r[e]() + i;
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/upperFirst.js
var wg = Cg("toUpperCase");
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/capitalize.js
function Tg(e) {
	return wg(Ph(e).toLowerCase());
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackClear.js
function Eg() {
	this.__data__ = new _h(), this.size = 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackDelete.js
function Dg(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackGet.js
function Og(e) {
	return this.__data__.get(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackHas.js
function kg(e) {
	return this.__data__.has(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackSet.js
var Ag = 200;
function jg(e, t) {
	var n = this.__data__;
	if (n instanceof _h) {
		var r = n.__data__;
		if (!vh || r.length < Ag - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new Eh(r);
	}
	return n.set(e, t), this.size = n.size, this;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Stack.js
function Mg(e) {
	var t = this.__data__ = new _h(e);
	this.size = t.size;
}
Mg.prototype.clear = Eg, Mg.prototype.delete = Dg, Mg.prototype.get = Og, Mg.prototype.has = kg, Mg.prototype.set = jg;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssign.js
function Ng(e, t) {
	return e && Bp(t, Gm(t), e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignIn.js
function Pg(e, t) {
	return e && Bp(t, Ym(t), e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneBuffer.js
var Fg = typeof exports == "object" && exports && !exports.nodeType && exports, Ig = Fg && typeof module == "object" && module && !module.nodeType && module, Lg = Ig && Ig.exports === Fg ? bf.Buffer : void 0, Rg = Lg ? Lg.allocUnsafe : void 0;
function zg(e, t) {
	if (t) return e.slice();
	var n = e.length, r = Rg ? Rg(n) : new e.constructor(n);
	return e.copy(r), r;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayFilter.js
function Bg(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubArray.js
function Vg() {
	return [];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbols.js
var Hg = Object.prototype.propertyIsEnumerable, Ug = Object.getOwnPropertySymbols, Wg = Ug ? function(e) {
	return e == null ? [] : (e = Object(e), Bg(Ug(e), function(t) {
		return Hg.call(e, t);
	}));
} : Vg;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbols.js
function Gg(e, t) {
	return Bp(e, Wg(e), t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbolsIn.js
var Kg = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) zh(t, Wg(e)), e = Gh(e);
	return t;
} : Vg;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbolsIn.js
function qg(e, t) {
	return Bp(e, Kg(e), t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetAllKeys.js
function Jg(e, t, n) {
	var r = t(e);
	return Lf(e) ? r : zh(r, n(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeys.js
function Yg(e) {
	return Jg(e, Gm, Wg);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeysIn.js
function Xg(e) {
	return Jg(e, Ym, Kg);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_DataView.js
var Zg = yp(bf, "DataView"), Qg = yp(bf, "Promise"), $g = yp(bf, "Set"), e_ = "[object Map]", t_ = "[object Object]", n_ = "[object Promise]", r_ = "[object Set]", i_ = "[object WeakMap]", a_ = "[object DataView]", o_ = lp(Zg), s_ = lp(vh), c_ = lp(Qg), l_ = lp($g), u_ = lp(bp), d_ = Mf;
(Zg && d_(new Zg(/* @__PURE__ */ new ArrayBuffer(1))) != a_ || vh && d_(new vh()) != e_ || Qg && d_(Qg.resolve()) != n_ || $g && d_(new $g()) != r_ || bp && d_(new bp()) != i_) && (d_ = function(e) {
	var t = Mf(e), n = t == t_ ? e.constructor : void 0, r = n ? lp(n) : "";
	if (r) switch (r) {
		case o_: return a_;
		case s_: return e_;
		case c_: return n_;
		case l_: return r_;
		case u_: return i_;
	}
	return t;
});
var f_ = d_, p_ = Object.prototype.hasOwnProperty;
function m_(e) {
	var t = e.length, n = new e.constructor(t);
	return t && typeof e[0] == "string" && p_.call(e, "index") && (n.index = e.index, n.input = e.input), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Uint8Array.js
var h_ = bf.Uint8Array;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneArrayBuffer.js
function g_(e) {
	var t = new e.constructor(e.byteLength);
	return new h_(t).set(new h_(e)), t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneDataView.js
function __(e, t) {
	var n = t ? g_(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneRegExp.js
var v_ = /\w*$/;
function y_(e) {
	var t = new e.constructor(e.source, v_.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneSymbol.js
var b_ = xf ? xf.prototype : void 0, x_ = b_ ? b_.valueOf : void 0;
function S_(e) {
	return x_ ? Object(x_.call(e)) : {};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneTypedArray.js
function C_(e, t) {
	var n = t ? g_(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneByTag.js
var w_ = "[object Boolean]", T_ = "[object Date]", E_ = "[object Map]", D_ = "[object Number]", O_ = "[object RegExp]", k_ = "[object Set]", A_ = "[object String]", j_ = "[object Symbol]", M_ = "[object ArrayBuffer]", N_ = "[object DataView]", P_ = "[object Float32Array]", F_ = "[object Float64Array]", I_ = "[object Int8Array]", L_ = "[object Int16Array]", R_ = "[object Int32Array]", z_ = "[object Uint8Array]", B_ = "[object Uint8ClampedArray]", V_ = "[object Uint16Array]", H_ = "[object Uint32Array]";
function U_(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case M_: return g_(e);
		case w_:
		case T_: return new r(+e);
		case N_: return __(e, n);
		case P_:
		case F_:
		case I_:
		case L_:
		case R_:
		case z_:
		case B_:
		case V_:
		case H_: return C_(e, n);
		case E_: return new r();
		case D_:
		case A_: return new r(e);
		case O_: return y_(e);
		case k_: return new r();
		case j_: return S_(e);
	}
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneObject.js
function W_(e) {
	return typeof e.constructor == "function" && !qp(e) ? Sp(Gh(e)) : {};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsMap.js
var G_ = "[object Map]";
function K_(e) {
	return Nf(e) && f_(e) == G_;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isMap.js
var q_ = Im && Im.isMap, J_ = q_ ? Mm(q_) : K_, Y_ = "[object Set]";
function X_(e) {
	return Nf(e) && f_(e) == Y_;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSet.js
var Z_ = Im && Im.isSet, Q_ = Z_ ? Mm(Z_) : X_, $_ = 1, ev = 2, tv = 4, nv = "[object Arguments]", rv = "[object Array]", iv = "[object Boolean]", av = "[object Date]", ov = "[object Error]", sv = "[object Function]", cv = "[object GeneratorFunction]", lv = "[object Map]", uv = "[object Number]", dv = "[object Object]", fv = "[object RegExp]", pv = "[object Set]", mv = "[object String]", hv = "[object Symbol]", gv = "[object WeakMap]", _v = "[object ArrayBuffer]", vv = "[object DataView]", yv = "[object Float32Array]", bv = "[object Float64Array]", xv = "[object Int8Array]", Sv = "[object Int16Array]", Cv = "[object Int32Array]", wv = "[object Uint8Array]", Tv = "[object Uint8ClampedArray]", Ev = "[object Uint16Array]", Dv = "[object Uint32Array]", Ov = {};
Ov[nv] = Ov[rv] = Ov[_v] = Ov[vv] = Ov[iv] = Ov[av] = Ov[yv] = Ov[bv] = Ov[xv] = Ov[Sv] = Ov[Cv] = Ov[lv] = Ov[uv] = Ov[dv] = Ov[fv] = Ov[pv] = Ov[mv] = Ov[hv] = Ov[wv] = Ov[Tv] = Ov[Ev] = Ov[Dv] = !0, Ov[ov] = Ov[sv] = Ov[gv] = !1;
function kv(e, t, n, r, i, a) {
	var o, s = t & $_, c = t & ev, l = t & tv;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!Kf(e)) return e;
	var u = Lf(e);
	if (u) {
		if (o = m_(e), !s) return wp(e, o);
	} else {
		var d = f_(e), f = d == sv || d == cv;
		if (am(e)) return zg(e, s);
		if (d == dv || d == nv || f && !i) {
			if (o = c || f ? {} : W_(e), !s) return c ? qg(e, Pg(o, e)) : Gg(e, Ng(o, e));
		} else {
			if (!Ov[d]) return i ? e : {};
			o = U_(e, d, s);
		}
	}
	a ||= new Mg();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), Q_(e) ? e.forEach(function(r) {
		o.add(kv(r, t, n, r, e, a));
	}) : J_(e) && e.forEach(function(r, i) {
		o.set(i, kv(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? Xg : Yg : c ? Ym : Gm)(e);
	return Mp(m || e, function(r, i) {
		m && (i = r, r = e[i]), zp(o, i, kv(r, t, n, i, e, a));
	}), o;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setCacheAdd.js
var Av = "__lodash_hash_undefined__";
function jv(e) {
	return this.__data__.set(e, Av), this;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setCacheHas.js
function Mv(e) {
	return this.__data__.has(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_SetCache.js
function Nv(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.__data__ = new Eh(); ++t < n;) this.add(e[t]);
}
Nv.prototype.add = Nv.prototype.push = jv, Nv.prototype.has = Mv;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arraySome.js
function Pv(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
	return !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cacheHas.js
function Fv(e, t) {
	return e.has(t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalArrays.js
var Iv = 1, Lv = 2;
function Rv(e, t, n, r, i, a) {
	var o = n & Iv, s = e.length, c = t.length;
	if (s != c && !(o && c > s)) return !1;
	var l = a.get(e), u = a.get(t);
	if (l && u) return l == t && u == e;
	var d = -1, f = !0, p = n & Lv ? new Nv() : void 0;
	for (a.set(e, t), a.set(t, e); ++d < s;) {
		var m = e[d], h = t[d];
		if (r) var g = o ? r(h, m, d, t, e, a) : r(m, h, d, e, t, a);
		if (g !== void 0) {
			if (g) continue;
			f = !1;
			break;
		}
		if (p) {
			if (!Pv(t, function(e, t) {
				if (!Fv(p, t) && (m === e || i(m, e, n, r, a))) return p.push(t);
			})) {
				f = !1;
				break;
			}
		} else if (!(m === h || i(m, h, n, r, a))) {
			f = !1;
			break;
		}
	}
	return a.delete(e), a.delete(t), f;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapToArray.js
function zv(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e, r) {
		n[++t] = [r, e];
	}), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setToArray.js
function Bv(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e) {
		n[++t] = e;
	}), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalByTag.js
var Vv = 1, Hv = 2, Uv = "[object Boolean]", Wv = "[object Date]", Gv = "[object Error]", Kv = "[object Map]", qv = "[object Number]", Jv = "[object RegExp]", Yv = "[object Set]", Xv = "[object String]", Zv = "[object Symbol]", Qv = "[object ArrayBuffer]", $v = "[object DataView]", ey = xf ? xf.prototype : void 0, ty = ey ? ey.valueOf : void 0;
function ny(e, t, n, r, i, a, o) {
	switch (n) {
		case $v:
			if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
			e = e.buffer, t = t.buffer;
		case Qv: return !(e.byteLength != t.byteLength || !a(new h_(e), new h_(t)));
		case Uv:
		case Wv:
		case qv: return Lp(+e, +t);
		case Gv: return e.name == t.name && e.message == t.message;
		case Jv:
		case Xv: return e == t + "";
		case Kv: var s = zv;
		case Yv:
			var c = r & Vv;
			if (s ||= Bv, e.size != t.size && !c) return !1;
			var l = o.get(e);
			if (l) return l == t;
			r |= Hv, o.set(e, t);
			var u = Rv(s(e), s(t), r, i, a, o);
			return o.delete(e), u;
		case Zv: if (ty) return ty.call(e) == ty.call(t);
	}
	return !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalObjects.js
var ry = 1, iy = Object.prototype.hasOwnProperty;
function ay(e, t, n, r, i, a) {
	var o = n & ry, s = Yg(e), c = s.length;
	if (c != Yg(t).length && !o) return !1;
	for (var l = c; l--;) {
		var u = s[l];
		if (!(o ? u in t : iy.call(t, u))) return !1;
	}
	var d = a.get(e), f = a.get(t);
	if (d && f) return d == t && f == e;
	var p = !0;
	a.set(e, t), a.set(t, e);
	for (var m = o; ++l < c;) {
		u = s[l];
		var h = e[u], g = t[u];
		if (r) var _ = o ? r(g, h, u, t, e, a) : r(h, g, u, e, t, a);
		if (!(_ === void 0 ? h === g || i(h, g, n, r, a) : _)) {
			p = !1;
			break;
		}
		m ||= u == "constructor";
	}
	if (p && !m) {
		var v = e.constructor, y = t.constructor;
		v != y && "constructor" in e && "constructor" in t && !(typeof v == "function" && v instanceof v && typeof y == "function" && y instanceof y) && (p = !1);
	}
	return a.delete(e), a.delete(t), p;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsEqualDeep.js
var oy = 1, sy = "[object Arguments]", cy = "[object Array]", ly = "[object Object]", uy = Object.prototype.hasOwnProperty;
function dy(e, t, n, r, i, a) {
	var o = Lf(e), s = Lf(t), c = o ? cy : f_(e), l = s ? cy : f_(t);
	c = c == sy ? ly : c, l = l == sy ? ly : l;
	var u = c == ly, d = l == ly, f = c == l;
	if (f && am(e)) {
		if (!am(t)) return !1;
		o = !0, u = !1;
	}
	if (f && !u) return a ||= new Mg(), o || Rm(e) ? Rv(e, t, n, r, i, a) : ny(e, t, c, n, r, i, a);
	if (!(n & oy)) {
		var p = u && uy.call(e, "__wrapped__"), m = d && uy.call(t, "__wrapped__");
		if (p || m) {
			var h = p ? e.value() : e, g = m ? t.value() : t;
			return a ||= new Mg(), i(h, g, n, r, a);
		}
	}
	return f ? (a ||= new Mg(), ay(e, t, n, r, i, a)) : !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsEqual.js
function fy(e, t, n, r, i) {
	return e === t ? !0 : e == null || t == null || !Nf(e) && !Nf(t) ? e !== e && t !== t : dy(e, t, n, r, fy, i);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/now.js
var py = function() {
	return bf.Date.now();
}, my = "Expected a function", hy = Math.max, gy = Math.min;
function _y(e, t, n) {
	var r, i, a, o, s, c, l = 0, u = !1, d = !1, f = !0;
	if (typeof e != "function") throw TypeError(my);
	t = Qf(t) || 0, Kf(n) && (u = !!n.leading, d = "maxWait" in n, a = d ? hy(Qf(n.maxWait) || 0, t) : a, f = "trailing" in n ? !!n.trailing : f);
	function p(t) {
		var n = r, a = i;
		return r = i = void 0, l = t, o = e.apply(a, n), o;
	}
	function m(e) {
		return l = e, s = setTimeout(_, t), u ? p(e) : o;
	}
	function h(e) {
		var n = e - c, r = e - l, i = t - n;
		return d ? gy(i, a - r) : i;
	}
	function g(e) {
		var n = e - c, r = e - l;
		return c === void 0 || n >= t || n < 0 || d && r >= a;
	}
	function _() {
		var e = py();
		if (g(e)) return v(e);
		s = setTimeout(_, h(e));
	}
	function v(e) {
		return s = void 0, f && r ? p(e) : (r = i = void 0, o);
	}
	function y() {
		s !== void 0 && clearTimeout(s), l = 0, r = c = i = s = void 0;
	}
	function b() {
		return s === void 0 ? o : v(py());
	}
	function x() {
		var e = py(), n = g(e);
		if (r = arguments, i = this, c = e, n) {
			if (s === void 0) return m(c);
			if (d) return clearTimeout(s), s = setTimeout(_, t), p(c);
		}
		return s === void 0 && (s = setTimeout(_, t)), o;
	}
	return x.cancel = y, x.flush = b, x;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/last.js
function vy(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_parent.js
function yy(e, t) {
	return t.length < 2 ? e : Rh(e, $h(t, 0, -1));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isEqual.js
function by(e, t) {
	return fy(e, t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnset.js
var xy = Object.prototype.hasOwnProperty;
function Sy(e, t) {
	t = Fh(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = Lh(t[n]);
		if (i === "__proto__" && !xy.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = yy(e, t);
	return a == null || delete a[Lh(vy(t))];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_customOmitClone.js
function Cy(e) {
	return Qh(e) ? void 0 : e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/omit.js
var wy = 1, Ty = 2, Ey = 4, Dy = Wh(function(e, t) {
	var n = {};
	if (e == null) return n;
	var r = !1;
	t = If(t, function(t) {
		return t = Fh(t, e), r ||= t.length > 1, t;
	}), Bp(e, Xg(e), n), r && (n = kv(n, wy | Ty | Ey, Cy));
	for (var i = t.length; i--;) Sy(n, t[i]);
	return n;
}), Oy = "Expected a function";
function ky(e, t, n) {
	var r = !0, i = !0;
	if (typeof e != "function") throw TypeError(Oy);
	return Kf(n) && (r = "leading" in n ? !!n.leading : r, i = "trailing" in n ? !!n.trailing : i), _y(e, t, {
		leading: r,
		maxWait: t,
		trailing: i
	});
}
var Ay = { seekBar: "_seekBar_16dv7_14" };
// src/audio/SeekBar/SeekBar.tsx
function jy({ value: e = 0, className: t, ...n }) {
	let { translate: r } = B(), [i, a] = T(e), o = S(() => ky(a, 10), []);
	return _(() => {
		o(e);
	}, [e, o]), _(() => () => {
		o.cancel();
	}, [o]), /* @__PURE__ */ D("input", {
		type: "range",
		className: (0, z.default)(Ay.seekBar, t),
		onMouseDown: (e) => e.stopPropagation(),
		min: 0,
		max: 100,
		value: i,
		step: 1,
		style: { "--fillTo": i / 100 },
		"aria-label": r("a11y|seek_bar_label"),
		...n
	});
}
var My = {
	avatarWithDetails: "_avatarWithDetails_10imw_8",
	title: "_title_10imw_17",
	details: "_details_10imw_28"
}, Ny = { flex: "_flex_4dswl_9" };
// src/core/utils/Flex/Flex.ts
function V({ as: e = "div", display: t = "flex", direction: n = "row", align: r = "start", justify: i = "start", gap: a = "0", wrap: s = "nowrap", className: c, children: l, ...u }) {
	let d = S(() => ({
		"--mx-flex-display": t,
		"--mx-flex-direction": n,
		"--mx-flex-align": r,
		"--mx-flex-justify": i,
		"--mx-flex-gap": a,
		"--mx-flex-wrap": s
	}), [
		r,
		n,
		t,
		a,
		i,
		s
	]);
	return o.createElement(e, {
		...u,
		className: (0, z.default)(Ny.flex, c),
		style: d
	}, l);
}
// src/core/AvatarWithDetails/AvatarWithDetails.tsx
function Py({ as: e, className: t, details: n, avatar: r, title: i, ...a }) {
	return /* @__PURE__ */ O(e || "div", {
		className: (0, z.default)(My.avatarWithDetails, t),
		...a,
		children: [r, /* @__PURE__ */ O(V, {
			direction: "column",
			children: [/* @__PURE__ */ D("span", {
				className: My.title,
				children: i
			}), /* @__PURE__ */ D("span", {
				className: My.details,
				children: n
			})]
		})]
	});
}
// src/core/viewmodel/Disposables.ts
var Fy = class {
	disposables = [];
	_isDisposed = !1;
	dispose() {
		if (!this.isDisposed) {
			this._isDisposed = !0;
			for (let e of this.disposables) typeof e == "function" ? e() : e.dispose();
		}
	}
	track(e) {
		return this.throwIfDisposed(), this.disposables.push(e), e;
	}
	trackListener(e, t, n) {
		this.throwIfDisposed(), e.on(t, n), this.track(() => {
			e.off(t, n);
		});
	}
	throwIfDisposed() {
		if (this.isDisposed) throw Error("Disposable is already disposed");
	}
	get isDisposed() {
		return this._isDisposed;
	}
}, Iy = class {
	snapshot;
	emit;
	constructor(e, t) {
		this.snapshot = e, this.emit = t;
	}
	set(e) {
		this.snapshot = e, this.emit();
	}
	merge(e) {
		Object.keys(e).some((t) => !Object.is(e[t], this.snapshot[t])) && (this.snapshot = {
			...this.snapshot,
			...e
		}, this.emit());
	}
	get current() {
		return this.snapshot;
	}
}, Ly = class {
	listeners = /* @__PURE__ */ new Set();
	add = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	emit = () => {
		for (let e of this.listeners) e();
	};
}, Ry = class {
	subs;
	snapshot;
	props;
	disposables = new Fy();
	constructor(e, t) {
		this.props = e, this.subs = new Ly(), this.snapshot = new Iy(t, () => {
			this.subs.emit();
		});
	}
	subscribe = (e) => this.subs.add(e);
	getSnapshot = () => this.snapshot.current;
	dispose() {
		this.disposables.dispose();
	}
	get isDisposed() {
		return this.disposables.isDisposed;
	}
}, zy = class {
	snapshot;
	constructor(e) {
		this.snapshot = e;
	}
	getSnapshot = () => this.snapshot;
	subscribe(e) {
		return () => void 0;
	}
};
// src/core/viewmodel/useCreateAutoDisposedViewModel.ts
function By(e) {
	let [t, n] = T(e);
	return _(() => {
		let r = t;
		if (t.isDisposed) {
			let t = e();
			r = t, n(t);
		}
		return () => {
			r.dispose();
		};
	}, []), t;
}
// src/core/viewmodel/useMockedViewModel.ts
function Vy(e, t) {
	return S(() => {
		let n = new zy(e);
		return Object.assign(n, t), n;
	}, [e, t]);
}
// src/core/viewmodel/useViewModel.ts
function H(e) {
	return ee(e.subscribe, e.getSnapshot, e.getSnapshot);
}
// src/core/MemberAvatar/MemberAvatarView.tsx
function Hy(e) {
	let { name: t, id: n, url: r, size: i } = H(e.vm);
	return /* @__PURE__ */ D(ne, {
		className: e.classNames,
		name: t,
		id: n,
		src: r,
		size: i
	});
}
// ../../node_modules/.pnpm/matrix-web-i18n@3.6.0_supports-color@10.2.2/node_modules/matrix-web-i18n/lib/utils.js
function Uy(e) {
	return e.toLowerCase().replace("_", "-");
}
function Wy(e) {
	let t = [], n = Uy(e), r = n.split("-");
	return r.length === 2 && r[0] === r[1] ? t.push(r[0]) : (t.push(n), r.length === 2 && t.push(r[0])), t;
}
// ../../node_modules/.pnpm/matrix-web-i18n@3.6.0_supports-color@10.2.2/node_modules/matrix-web-i18n/lib/index.js
var Gy = "|", Ky = /* @__PURE__ */ I(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = Object.prototype.toString, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = function(e) {
		return typeof Array.isArray == "function" ? Array.isArray(e) : r.call(e) === "[object Array]";
	}, s = function(e) {
		if (!e || r.call(e) !== "[object Object]") return !1;
		var t = n.call(e, "constructor"), i = e.constructor && e.constructor.prototype && n.call(e.constructor.prototype, "isPrototypeOf");
		if (e.constructor && !t && !i) return !1;
		for (var a in e);
		return a === void 0 || n.call(e, a);
	}, c = function(e, t) {
		i && t.name === "__proto__" ? i(e, t.name, {
			enumerable: !0,
			configurable: !0,
			value: t.newValue,
			writable: !0
		}) : e[t.name] = t.newValue;
	}, l = function(e, t) {
		if (t === "__proto__") {
			if (!n.call(e, t)) return;
			if (a) return a(e, t).value;
		}
		return e[t];
	};
	t.exports = function e() {
		var t, n, r, i, a, u, d = arguments[0], f = 1, p = arguments.length, m = !1;
		for (typeof d == "boolean" && (m = d, d = arguments[1] || {}, f = 2), (d == null || typeof d != "object" && typeof d != "function") && (d = {}); f < p; ++f) if (t = arguments[f], t != null) for (n in t) r = l(d, n), i = l(t, n), d !== i && (m && i && (s(i) || (a = o(i))) ? (a ? (a = !1, u = r && o(r) ? r : []) : u = r && s(r) ? r : {}, c(d, {
			name: n,
			newValue: e(m, u, i)
		})) : i !== void 0 && c(d, {
			name: n,
			newValue: i
		}));
		return d;
	};
})), qy = /* @__PURE__ */ I(((e, t) => {
	t.exports = function() {
		if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
		if (typeof Symbol.iterator == "symbol") return !0;
		var e = {}, t = Symbol("test"), n = Object(t);
		if (typeof t == "string" || Object.prototype.toString.call(t) !== "[object Symbol]" || Object.prototype.toString.call(n) !== "[object Symbol]") return !1;
		var r = 42;
		for (var i in e[t] = r, e) return !1;
		if (typeof Object.keys == "function" && Object.keys(e).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(e).length !== 0) return !1;
		var a = Object.getOwnPropertySymbols(e);
		if (a.length !== 1 || a[0] !== t || !Object.prototype.propertyIsEnumerable.call(e, t)) return !1;
		if (typeof Object.getOwnPropertyDescriptor == "function") {
			var o = Object.getOwnPropertyDescriptor(e, t);
			if (o.value !== r || o.enumerable !== !0) return !1;
		}
		return !0;
	};
})), Jy = /* @__PURE__ */ I(((e, t) => {
	var n = qy();
	t.exports = function() {
		return n() && !!Symbol.toStringTag;
	};
})), Yy = /* @__PURE__ */ I(((e, t) => {
	t.exports = Object;
})), Xy = /* @__PURE__ */ I(((e, t) => {
	t.exports = Error;
})), Zy = /* @__PURE__ */ I(((e, t) => {
	t.exports = EvalError;
})), Qy = /* @__PURE__ */ I(((e, t) => {
	t.exports = RangeError;
})), $y = /* @__PURE__ */ I(((e, t) => {
	t.exports = ReferenceError;
})), eb = /* @__PURE__ */ I(((e, t) => {
	t.exports = SyntaxError;
})), tb = /* @__PURE__ */ I(((e, t) => {
	t.exports = TypeError;
})), nb = /* @__PURE__ */ I(((e, t) => {
	t.exports = URIError;
})), rb = /* @__PURE__ */ I(((e, t) => {
	t.exports = Math.abs;
})), ib = /* @__PURE__ */ I(((e, t) => {
	t.exports = Math.floor;
})), ab = /* @__PURE__ */ I(((e, t) => {
	t.exports = Math.max;
})), ob = /* @__PURE__ */ I(((e, t) => {
	t.exports = Math.min;
})), sb = /* @__PURE__ */ I(((e, t) => {
	t.exports = Math.pow;
})), cb = /* @__PURE__ */ I(((e, t) => {
	t.exports = Math.round;
})), lb = /* @__PURE__ */ I(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), ub = /* @__PURE__ */ I(((e, t) => {
	var n = lb();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), db = /* @__PURE__ */ I(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), fb = /* @__PURE__ */ I(((e, t) => {
	var n = db();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), pb = /* @__PURE__ */ I(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), mb = /* @__PURE__ */ I(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = qy();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), hb = /* @__PURE__ */ I(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), gb = /* @__PURE__ */ I(((e, t) => {
	t.exports = Yy().getPrototypeOf || null;
})), _b = /* @__PURE__ */ I(((e, t) => {
	var n = Object.prototype.toString, r = Math.max, i = "[object Function]", a = function(e, t) {
		for (var n = [], r = 0; r < e.length; r += 1) n[r] = e[r];
		for (var i = 0; i < t.length; i += 1) n[i + e.length] = t[i];
		return n;
	}, o = function(e, t) {
		for (var n = [], r = t || 0, i = 0; r < e.length; r += 1, i += 1) n[i] = e[r];
		return n;
	}, s = function(e, t) {
		for (var n = "", r = 0; r < e.length; r += 1) n += e[r], r + 1 < e.length && (n += t);
		return n;
	};
	t.exports = function(e) {
		var t = this;
		if (typeof t != "function" || n.apply(t) !== i) throw TypeError("Function.prototype.bind called on incompatible " + t);
		for (var c = o(arguments, 1), l, u = function() {
			if (this instanceof l) {
				var n = t.apply(this, a(c, arguments));
				return Object(n) === n ? n : this;
			}
			return t.apply(e, a(c, arguments));
		}, d = r(0, t.length - c.length), f = [], p = 0; p < d; p++) f[p] = "$" + p;
		if (l = Function("binder", "return function (" + s(f, ",") + "){ return binder.apply(this,arguments); }")(u), t.prototype) {
			var m = function() {};
			m.prototype = t.prototype, l.prototype = new m(), m.prototype = null;
		}
		return l;
	};
})), vb = /* @__PURE__ */ I(((e, t) => {
	var n = _b();
	t.exports = Function.prototype.bind || n;
})), yb = /* @__PURE__ */ I(((e, t) => {
	t.exports = Function.prototype.call;
})), bb = /* @__PURE__ */ I(((e, t) => {
	t.exports = Function.prototype.apply;
})), xb = /* @__PURE__ */ I(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), Sb = /* @__PURE__ */ I(((e, t) => {
	var n = vb(), r = bb(), i = yb();
	t.exports = xb() || n.call(i, r);
})), Cb = /* @__PURE__ */ I(((e, t) => {
	var n = vb(), r = tb(), i = yb(), a = Sb();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), wb = /* @__PURE__ */ I(((e, t) => {
	var n = Cb(), r = fb(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), Tb = /* @__PURE__ */ I(((e, t) => {
	var n = hb(), r = gb(), i = wb();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), Eb = /* @__PURE__ */ I(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = vb().call(n, r);
})), Db = /* @__PURE__ */ I(((e, t) => {
	var n, r = Yy(), i = Xy(), a = Zy(), o = Qy(), s = $y(), c = eb(), l = tb(), u = nb(), d = rb(), f = ib(), p = ab(), m = ob(), h = sb(), g = cb(), _ = ub(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = fb(), x = pb(), S = function() {
		throw new l();
	}, C = b ? function() {
		try {
			return arguments.callee, S;
		} catch {
			try {
				return b(arguments, "callee").get;
			} catch {
				return S;
			}
		}
	}() : S, w = mb()(), T = Tb(), ee = gb(), te = hb(), E = bb(), D = yb(), O = {}, ne = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), k = {
		__proto__: null,
		"%AggregateError%": typeof AggregateError > "u" ? n : AggregateError,
		"%Array%": Array,
		"%ArrayBuffer%": typeof ArrayBuffer > "u" ? n : ArrayBuffer,
		"%ArrayIteratorPrototype%": w && T ? T([][Symbol.iterator]()) : n,
		"%AsyncFromSyncIteratorPrototype%": n,
		"%AsyncFunction%": O,
		"%AsyncGenerator%": O,
		"%AsyncGeneratorFunction%": O,
		"%AsyncIteratorPrototype%": O,
		"%Atomics%": typeof Atomics > "u" ? n : Atomics,
		"%BigInt%": typeof BigInt > "u" ? n : BigInt,
		"%BigInt64Array%": typeof BigInt64Array > "u" ? n : BigInt64Array,
		"%BigUint64Array%": typeof BigUint64Array > "u" ? n : BigUint64Array,
		"%Boolean%": Boolean,
		"%DataView%": typeof DataView > "u" ? n : DataView,
		"%Date%": Date,
		"%decodeURI%": decodeURI,
		"%decodeURIComponent%": decodeURIComponent,
		"%encodeURI%": encodeURI,
		"%encodeURIComponent%": encodeURIComponent,
		"%Error%": i,
		"%eval%": eval,
		"%EvalError%": a,
		"%Float16Array%": typeof Float16Array > "u" ? n : Float16Array,
		"%Float32Array%": typeof Float32Array > "u" ? n : Float32Array,
		"%Float64Array%": typeof Float64Array > "u" ? n : Float64Array,
		"%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? n : FinalizationRegistry,
		"%Function%": v,
		"%GeneratorFunction%": O,
		"%Int8Array%": typeof Int8Array > "u" ? n : Int8Array,
		"%Int16Array%": typeof Int16Array > "u" ? n : Int16Array,
		"%Int32Array%": typeof Int32Array > "u" ? n : Int32Array,
		"%isFinite%": isFinite,
		"%isNaN%": isNaN,
		"%IteratorPrototype%": w && T ? T(T([][Symbol.iterator]())) : n,
		"%JSON%": typeof JSON == "object" ? JSON : n,
		"%Map%": typeof Map > "u" ? n : Map,
		"%MapIteratorPrototype%": typeof Map > "u" || !w || !T ? n : T((/* @__PURE__ */ new Map())[Symbol.iterator]()),
		"%Math%": Math,
		"%Number%": Number,
		"%Object%": r,
		"%Object.getOwnPropertyDescriptor%": b,
		"%parseFloat%": parseFloat,
		"%parseInt%": parseInt,
		"%Promise%": typeof Promise > "u" ? n : Promise,
		"%Proxy%": typeof Proxy > "u" ? n : Proxy,
		"%RangeError%": o,
		"%ReferenceError%": s,
		"%Reflect%": typeof Reflect > "u" ? n : Reflect,
		"%RegExp%": RegExp,
		"%Set%": typeof Set > "u" ? n : Set,
		"%SetIteratorPrototype%": typeof Set > "u" || !w || !T ? n : T((/* @__PURE__ */ new Set())[Symbol.iterator]()),
		"%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? n : SharedArrayBuffer,
		"%String%": String,
		"%StringIteratorPrototype%": w && T ? T(""[Symbol.iterator]()) : n,
		"%Symbol%": w ? Symbol : n,
		"%SyntaxError%": c,
		"%ThrowTypeError%": C,
		"%TypedArray%": ne,
		"%TypeError%": l,
		"%Uint8Array%": typeof Uint8Array > "u" ? n : Uint8Array,
		"%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? n : Uint8ClampedArray,
		"%Uint16Array%": typeof Uint16Array > "u" ? n : Uint16Array,
		"%Uint32Array%": typeof Uint32Array > "u" ? n : Uint32Array,
		"%URIError%": u,
		"%WeakMap%": typeof WeakMap > "u" ? n : WeakMap,
		"%WeakRef%": typeof WeakRef > "u" ? n : WeakRef,
		"%WeakSet%": typeof WeakSet > "u" ? n : WeakSet,
		"%Function.prototype.call%": D,
		"%Function.prototype.apply%": E,
		"%Object.defineProperty%": x,
		"%Object.getPrototypeOf%": ee,
		"%Math.abs%": d,
		"%Math.floor%": f,
		"%Math.max%": p,
		"%Math.min%": m,
		"%Math.pow%": h,
		"%Math.round%": g,
		"%Math.sign%": _,
		"%Reflect.getPrototypeOf%": te
	};
	if (T) try {
		null.error;
	} catch (e) {
		k["%Error.prototype%"] = T(T(e));
	}
	var re = function e(t) {
		var n;
		if (t === "%AsyncFunction%") n = y("async function () {}");
		else if (t === "%GeneratorFunction%") n = y("function* () {}");
		else if (t === "%AsyncGeneratorFunction%") n = y("async function* () {}");
		else if (t === "%AsyncGenerator%") {
			var r = e("%AsyncGeneratorFunction%");
			r && (n = r.prototype);
		} else if (t === "%AsyncIteratorPrototype%") {
			var i = e("%AsyncGenerator%");
			i && T && (n = T(i.prototype));
		}
		return k[t] = n, n;
	}, A = {
		__proto__: null,
		"%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
		"%ArrayPrototype%": ["Array", "prototype"],
		"%ArrayProto_entries%": [
			"Array",
			"prototype",
			"entries"
		],
		"%ArrayProto_forEach%": [
			"Array",
			"prototype",
			"forEach"
		],
		"%ArrayProto_keys%": [
			"Array",
			"prototype",
			"keys"
		],
		"%ArrayProto_values%": [
			"Array",
			"prototype",
			"values"
		],
		"%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
		"%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
		"%AsyncGeneratorPrototype%": [
			"AsyncGeneratorFunction",
			"prototype",
			"prototype"
		],
		"%BooleanPrototype%": ["Boolean", "prototype"],
		"%DataViewPrototype%": ["DataView", "prototype"],
		"%DatePrototype%": ["Date", "prototype"],
		"%ErrorPrototype%": ["Error", "prototype"],
		"%EvalErrorPrototype%": ["EvalError", "prototype"],
		"%Float32ArrayPrototype%": ["Float32Array", "prototype"],
		"%Float64ArrayPrototype%": ["Float64Array", "prototype"],
		"%FunctionPrototype%": ["Function", "prototype"],
		"%Generator%": ["GeneratorFunction", "prototype"],
		"%GeneratorPrototype%": [
			"GeneratorFunction",
			"prototype",
			"prototype"
		],
		"%Int8ArrayPrototype%": ["Int8Array", "prototype"],
		"%Int16ArrayPrototype%": ["Int16Array", "prototype"],
		"%Int32ArrayPrototype%": ["Int32Array", "prototype"],
		"%JSONParse%": ["JSON", "parse"],
		"%JSONStringify%": ["JSON", "stringify"],
		"%MapPrototype%": ["Map", "prototype"],
		"%NumberPrototype%": ["Number", "prototype"],
		"%ObjectPrototype%": ["Object", "prototype"],
		"%ObjProto_toString%": [
			"Object",
			"prototype",
			"toString"
		],
		"%ObjProto_valueOf%": [
			"Object",
			"prototype",
			"valueOf"
		],
		"%PromisePrototype%": ["Promise", "prototype"],
		"%PromiseProto_then%": [
			"Promise",
			"prototype",
			"then"
		],
		"%Promise_all%": ["Promise", "all"],
		"%Promise_reject%": ["Promise", "reject"],
		"%Promise_resolve%": ["Promise", "resolve"],
		"%RangeErrorPrototype%": ["RangeError", "prototype"],
		"%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
		"%RegExpPrototype%": ["RegExp", "prototype"],
		"%SetPrototype%": ["Set", "prototype"],
		"%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
		"%StringPrototype%": ["String", "prototype"],
		"%SymbolPrototype%": ["Symbol", "prototype"],
		"%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
		"%TypedArrayPrototype%": ["TypedArray", "prototype"],
		"%TypeErrorPrototype%": ["TypeError", "prototype"],
		"%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
		"%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
		"%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
		"%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
		"%URIErrorPrototype%": ["URIError", "prototype"],
		"%WeakMapPrototype%": ["WeakMap", "prototype"],
		"%WeakSetPrototype%": ["WeakSet", "prototype"]
	}, j = vb(), ie = Eb(), ae = j.call(D, Array.prototype.concat), oe = j.call(E, Array.prototype.splice), se = j.call(D, String.prototype.replace), ce = j.call(D, String.prototype.slice), le = j.call(D, RegExp.prototype.exec), M = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, ue = /\\(\\)?/g, de = function(e) {
		var t = ce(e, 0, 1), n = ce(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return se(e, M, function(e, t, n, i) {
			r[r.length] = n ? se(i, ue, "$1") : t || e;
		}), r;
	}, fe = function(e, t) {
		var n = e, r;
		if (ie(A, n) && (r = A[n], n = "%" + r[0] + "%"), ie(k, n)) {
			var i = k[n];
			if (i === O && (i = re(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
			return {
				alias: r,
				name: n,
				value: i
			};
		}
		throw new c("intrinsic " + e + " does not exist!");
	};
	t.exports = function(e, t) {
		if (typeof e != "string" || e.length === 0) throw new l("intrinsic name must be a non-empty string");
		if (arguments.length > 1 && typeof t != "boolean") throw new l("\"allowMissing\" argument must be a boolean");
		if (le(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = de(e), r = n.length > 0 ? n[0] : "", i = fe("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], oe(n, ae([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = ce(p, 0, 1), h = ce(p, -1);
			if ((m === "\"" || m === "'" || m === "`" || h === "\"" || h === "'" || h === "`") && m !== h) throw new c("property names with quotes must have matching quotes");
			if (p !== "constructor" && f || (s = !0), r += "." + p, a = "%" + r + "%", ie(k, a)) o = k[a];
			else if (o != null) {
				if (!(p in o)) {
					if (!t) throw new l("base intrinsic for " + e + " exists, but the property is not available.");
					return;
				}
				if (b && d + 1 >= n.length) {
					var g = b(o, p);
					f = !!g, o = f && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
				} else f = ie(o, p), o = o[p];
				f && !s && (k[a] = o);
			}
		}
		return o;
	};
})), Ob = /* @__PURE__ */ I(((e, t) => {
	var n = Db(), r = Cb(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), kb = /* @__PURE__ */ I(((e, t) => {
	var n = Jy()(), r = Ob()("Object.prototype.toString"), i = function(e) {
		return n && e && typeof e == "object" && Symbol.toStringTag in e ? !1 : r(e) === "[object Arguments]";
	}, a = function(e) {
		return i(e) ? !0 : typeof e == "object" && !!e && "length" in e && typeof e.length == "number" && e.length >= 0 && r(e) !== "[object Array]" && "callee" in e && r(e.callee) === "[object Function]";
	}, o = function() {
		return i(arguments);
	}();
	i.isLegacyArguments = a, t.exports = o ? i : a;
})), Ab = /* @__PURE__ */ I(((e, t) => {
	var n = Ob(), r = Jy()(), i = Eb(), a = fb(), o;
	if (r) {
		var s = n("RegExp.prototype.exec"), c = {}, l = function() {
			throw c;
		}, u = {
			toString: l,
			valueOf: l
		};
		typeof Symbol.toPrimitive == "symbol" && (u[Symbol.toPrimitive] = l), o = function(e) {
			if (!e || typeof e != "object") return !1;
			var t = a(e, "lastIndex");
			if (!(t && i(t, "value"))) return !1;
			try {
				s(e, u);
			} catch (e) {
				return e === c;
			}
		};
	} else {
		var d = n("Object.prototype.toString"), f = "[object RegExp]";
		o = function(e) {
			return !e || typeof e != "object" && typeof e != "function" ? !1 : d(e) === f;
		};
	}
	t.exports = o;
})), jb = /* @__PURE__ */ I(((e, t) => {
	var n = Ob(), r = Ab(), i = n("RegExp.prototype.exec"), a = tb();
	t.exports = function(e) {
		if (!r(e)) throw new a("`regex` must be a RegExp");
		return function(t) {
			return i(e, t) !== null;
		};
	};
})), Mb = /* @__PURE__ */ I(((e, t) => {
	var n = function* () {}.constructor;
	t.exports = () => n;
})), Nb = /* @__PURE__ */ I(((e, t) => {
	var n = Ob(), r = jb()(/^\s*(?:function)?\*/), i = Jy()(), a = Tb(), o = n("Object.prototype.toString"), s = n("Function.prototype.toString"), c = Mb();
	t.exports = function(e) {
		if (typeof e != "function") return !1;
		if (r(s(e))) return !0;
		if (!i) return o(e) === "[object GeneratorFunction]";
		if (!a) return !1;
		var t = c();
		return t && a(e) === t.prototype;
	};
})), Pb = /* @__PURE__ */ I(((e, t) => {
	var n = Function.prototype.toString, r = typeof Reflect == "object" && Reflect !== null && Reflect.apply, i, a;
	if (typeof r == "function" && typeof Object.defineProperty == "function") try {
		i = Object.defineProperty({}, "length", { get: function() {
			throw a;
		} }), a = {}, r(function() {
			throw 42;
		}, null, i);
	} catch (e) {
		e !== a && (r = null);
	}
	else r = null;
	var o = /^\s*class\b/, s = function(e) {
		try {
			var t = n.call(e);
			return o.test(t);
		} catch {
			return !1;
		}
	}, c = function(e) {
		try {
			return !s(e) && (n.call(e), !0);
		} catch {
			return !1;
		}
	}, l = Object.prototype.toString, u = "[object Object]", d = "[object Function]", f = "[object GeneratorFunction]", p = "[object HTMLAllCollection]", m = "[object HTML document.all class]", h = "[object HTMLCollection]", g = typeof Symbol == "function" && !!Symbol.toStringTag, _ = !(0 in [,]), v = function() {
		return !1;
	};
	if (typeof document == "object") {
		var y = document.all;
		l.call(y) === l.call(document.all) && (v = function(e) {
			if ((_ || !e) && (e === void 0 || typeof e == "object")) try {
				var t = l.call(e);
				return (t === p || t === m || t === h || t === u) && e("") == null;
			} catch {}
			return !1;
		});
	}
	t.exports = r ? function(e) {
		if (v(e)) return !0;
		if (!e || typeof e != "function" && typeof e != "object") return !1;
		try {
			r(e, null, i);
		} catch (e) {
			if (e !== a) return !1;
		}
		return !s(e) && c(e);
	} : function(e) {
		if (v(e)) return !0;
		if (!e || typeof e != "function" && typeof e != "object") return !1;
		if (g) return c(e);
		if (s(e)) return !1;
		var t = l.call(e);
		return t !== d && t !== f && !/^\[object HTML/.test(t) ? !1 : c(e);
	};
})), Fb = /* @__PURE__ */ I(((e, t) => {
	var n = Pb(), r = Object.prototype.toString, i = Object.prototype.hasOwnProperty, a = function(e, t, n) {
		for (var r = 0, a = e.length; r < a; r++) i.call(e, r) && (n == null ? t(e[r], r, e) : t.call(n, e[r], r, e));
	}, o = function(e, t, n) {
		for (var r = 0, i = e.length; r < i; r++) n == null ? t(e.charAt(r), r, e) : t.call(n, e.charAt(r), r, e);
	}, s = function(e, t, n) {
		for (var r in e) i.call(e, r) && (n == null ? t(e[r], r, e) : t.call(n, e[r], r, e));
	};
	function c(e) {
		return r.call(e) === "[object Array]";
	}
	t.exports = function(e, t, r) {
		if (!n(t)) throw TypeError("iterator must be a function");
		var i;
		arguments.length >= 3 && (i = r), c(e) ? a(e, t, i) : typeof e == "string" ? o(e, t, i) : s(e, t, i);
	};
})), Ib = /* @__PURE__ */ I(((e, t) => {
	t.exports = [
		"Float16Array",
		"Float32Array",
		"Float64Array",
		"Int8Array",
		"Int16Array",
		"Int32Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Uint16Array",
		"Uint32Array",
		"BigInt64Array",
		"BigUint64Array"
	];
})), Lb = /* @__PURE__ */ I(((e, t) => {
	var n = Ib(), r = typeof globalThis > "u" ? global : globalThis;
	t.exports = function() {
		for (var e = [], t = 0; t < n.length; t++) typeof r[n[t]] == "function" && (e[e.length] = n[t]);
		return e;
	};
})), Rb = /* @__PURE__ */ I(((e, t) => {
	var n = pb(), r = eb(), i = tb(), a = fb();
	t.exports = function(e, t, o) {
		if (!e || typeof e != "object" && typeof e != "function") throw new i("`obj` must be an object or a function`");
		if (typeof t != "string" && typeof t != "symbol") throw new i("`property` must be a string or a symbol`");
		if (arguments.length > 3 && typeof arguments[3] != "boolean" && arguments[3] !== null) throw new i("`nonEnumerable`, if provided, must be a boolean or null");
		if (arguments.length > 4 && typeof arguments[4] != "boolean" && arguments[4] !== null) throw new i("`nonWritable`, if provided, must be a boolean or null");
		if (arguments.length > 5 && typeof arguments[5] != "boolean" && arguments[5] !== null) throw new i("`nonConfigurable`, if provided, must be a boolean or null");
		if (arguments.length > 6 && typeof arguments[6] != "boolean") throw new i("`loose`, if provided, must be a boolean");
		var s = arguments.length > 3 ? arguments[3] : null, c = arguments.length > 4 ? arguments[4] : null, l = arguments.length > 5 ? arguments[5] : null, u = arguments.length > 6 && arguments[6], d = !!a && a(e, t);
		if (n) n(e, t, {
			configurable: l === null && d ? d.configurable : !l,
			enumerable: s === null && d ? d.enumerable : !s,
			value: o,
			writable: c === null && d ? d.writable : !c
		});
		else if (u || !s && !c && !l) e[t] = o;
		else throw new r("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
	};
})), zb = /* @__PURE__ */ I(((e, t) => {
	var n = pb(), r = function() {
		return !!n;
	};
	r.hasArrayLengthDefineBug = function() {
		if (!n) return null;
		try {
			return n([], "length", { value: 1 }).length !== 1;
		} catch {
			return !0;
		}
	}, t.exports = r;
})), Bb = /* @__PURE__ */ I(((e, t) => {
	var n = Db(), r = Rb(), i = zb()(), a = fb(), o = tb(), s = n("%Math.floor%");
	t.exports = function(e, t) {
		if (typeof e != "function") throw new o("`fn` is not a function");
		if (typeof t != "number" || t < 0 || t > 4294967295 || s(t) !== t) throw new o("`length` must be a positive 32-bit integer");
		var n = arguments.length > 2 && !!arguments[2], c = !0, l = !0;
		if ("length" in e && a) {
			var u = a(e, "length");
			u && !u.configurable && (c = !1), u && !u.writable && (l = !1);
		}
		return (c || l || !n) && (i ? r(e, "length", t, !0, !0) : r(e, "length", t)), e;
	};
})), Vb = /* @__PURE__ */ I(((e, t) => {
	var n = vb(), r = bb(), i = Sb();
	t.exports = function() {
		return i(n, r, arguments);
	};
})), Hb = /* @__PURE__ */ I(((e, t) => {
	var n = Bb(), r = pb(), i = Cb(), a = Vb();
	t.exports = function(e) {
		var t = i(arguments), r = 1 + e.length - (arguments.length - 1);
		return n(t, r > 0 ? r : 0, !0);
	}, r ? r(t.exports, "apply", { value: a }) : t.exports.apply = a;
})), Ub = /* @__PURE__ */ I(((e, t) => {
	var n = Fb(), r = Lb(), i = Hb(), a = Ob(), o = fb(), s = Tb(), c = a("Object.prototype.toString"), l = Jy()(), u = typeof globalThis > "u" ? global : globalThis, d = r(), f = a("String.prototype.slice"), p = a("Array.prototype.indexOf", !0) || function(e, t) {
		for (var n = 0; n < e.length; n += 1) if (e[n] === t) return n;
		return -1;
	}, m = { __proto__: null };
	l && o && s ? n(d, function(e) {
		var t = new u[e]();
		if (Symbol.toStringTag in t && s) {
			var n = s(t), r = o(n, Symbol.toStringTag);
			if (!r && n && (r = o(s(n), Symbol.toStringTag)), r && r.get) {
				var a = i(r.get);
				m["$" + e] = a;
			}
		}
	}) : n(d, function(e) {
		var t = new u[e](), n = t.slice || t.set;
		if (n) {
			var r = i(n);
			m["$" + e] = r;
		}
	});
	function h(e) {
		var t = !1;
		return n(m, function(n, r) {
			if (!t) try {
				"$" + n(e) === r && (t = f(r, 1));
			} catch {}
		}), t;
	}
	function g(e) {
		var t = !1;
		return n(m, function(n, r) {
			if (!t) try {
				n(e), t = f(r, 1);
			} catch {}
		}), t;
	}
	function _(e) {
		return p(d, e) > -1;
	}
	function v(e) {
		if (!e || typeof e != "object") return !1;
		if (!l) {
			var t = f(c(e), 8, -1);
			return _(t) ? t : t === "Object" && g(e);
		}
		return o ? h(e) : null;
	}
	t.exports = v;
})), Wb = /* @__PURE__ */ I(((e, t) => {
	var n = Ub();
	t.exports = function(e) {
		return !!n(e);
	};
})), Gb = /* @__PURE__ */ I(((e) => {
	var t = kb(), n = Nb(), r = Ub(), i = Wb();
	function a(e) {
		return e.call.bind(e);
	}
	var o = typeof BigInt < "u", s = typeof Symbol < "u", c = a(Object.prototype.toString), l = a(Number.prototype.valueOf), u = a(String.prototype.valueOf), d = a(Boolean.prototype.valueOf);
	if (o) var f = a(BigInt.prototype.valueOf);
	if (s) var p = a(Symbol.prototype.valueOf);
	function m(e, t) {
		if (typeof e != "object") return !1;
		try {
			return t(e), !0;
		} catch {
			return !1;
		}
	}
	e.isArgumentsObject = t, e.isGeneratorFunction = n, e.isTypedArray = i;
	function h(e) {
		return typeof Promise < "u" && e instanceof Promise || typeof e == "object" && !!e && typeof e.then == "function" && typeof e.catch == "function";
	}
	e.isPromise = h;
	function g(e) {
		return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? ArrayBuffer.isView(e) : i(e) || se(e);
	}
	e.isArrayBufferView = g;
	function _(e) {
		return r(e) === "Uint8Array";
	}
	e.isUint8Array = _;
	function v(e) {
		return r(e) === "Uint8ClampedArray";
	}
	e.isUint8ClampedArray = v;
	function y(e) {
		return r(e) === "Uint16Array";
	}
	e.isUint16Array = y;
	function b(e) {
		return r(e) === "Uint32Array";
	}
	e.isUint32Array = b;
	function x(e) {
		return r(e) === "Int8Array";
	}
	e.isInt8Array = x;
	function S(e) {
		return r(e) === "Int16Array";
	}
	e.isInt16Array = S;
	function C(e) {
		return r(e) === "Int32Array";
	}
	e.isInt32Array = C;
	function w(e) {
		return r(e) === "Float32Array";
	}
	e.isFloat32Array = w;
	function T(e) {
		return r(e) === "Float64Array";
	}
	e.isFloat64Array = T;
	function ee(e) {
		return r(e) === "BigInt64Array";
	}
	e.isBigInt64Array = ee;
	function te(e) {
		return r(e) === "BigUint64Array";
	}
	e.isBigUint64Array = te;
	function E(e) {
		return c(e) === "[object Map]";
	}
	E.working = typeof Map < "u" && E(/* @__PURE__ */ new Map());
	function D(e) {
		return typeof Map > "u" ? !1 : E.working ? E(e) : e instanceof Map;
	}
	e.isMap = D;
	function O(e) {
		return c(e) === "[object Set]";
	}
	O.working = typeof Set < "u" && O(/* @__PURE__ */ new Set());
	function ne(e) {
		return typeof Set > "u" ? !1 : O.working ? O(e) : e instanceof Set;
	}
	e.isSet = ne;
	function k(e) {
		return c(e) === "[object WeakMap]";
	}
	k.working = typeof WeakMap < "u" && k(/* @__PURE__ */ new WeakMap());
	function re(e) {
		return typeof WeakMap > "u" ? !1 : k.working ? k(e) : e instanceof WeakMap;
	}
	e.isWeakMap = re;
	function A(e) {
		return c(e) === "[object WeakSet]";
	}
	A.working = typeof WeakSet < "u" && A(/* @__PURE__ */ new WeakSet());
	function j(e) {
		return A(e);
	}
	e.isWeakSet = j;
	function ie(e) {
		return c(e) === "[object ArrayBuffer]";
	}
	ie.working = typeof ArrayBuffer < "u" && ie(/* @__PURE__ */ new ArrayBuffer());
	function ae(e) {
		return typeof ArrayBuffer > "u" ? !1 : ie.working ? ie(e) : e instanceof ArrayBuffer;
	}
	e.isArrayBuffer = ae;
	function oe(e) {
		return c(e) === "[object DataView]";
	}
	oe.working = typeof ArrayBuffer < "u" && typeof DataView < "u" && oe(new DataView(/* @__PURE__ */ new ArrayBuffer(1), 0, 1));
	function se(e) {
		return typeof DataView > "u" ? !1 : oe.working ? oe(e) : e instanceof DataView;
	}
	e.isDataView = se;
	var ce = typeof SharedArrayBuffer < "u" ? SharedArrayBuffer : void 0;
	function le(e) {
		return c(e) === "[object SharedArrayBuffer]";
	}
	function M(e) {
		return ce !== void 0 && (le.working === void 0 && (le.working = le(new ce())), le.working ? le(e) : e instanceof ce);
	}
	e.isSharedArrayBuffer = M;
	function ue(e) {
		return c(e) === "[object AsyncFunction]";
	}
	e.isAsyncFunction = ue;
	function de(e) {
		return c(e) === "[object Map Iterator]";
	}
	e.isMapIterator = de;
	function fe(e) {
		return c(e) === "[object Set Iterator]";
	}
	e.isSetIterator = fe;
	function pe(e) {
		return c(e) === "[object Generator]";
	}
	e.isGeneratorObject = pe;
	function N(e) {
		return c(e) === "[object WebAssembly.Module]";
	}
	e.isWebAssemblyCompiledModule = N;
	function me(e) {
		return m(e, l);
	}
	e.isNumberObject = me;
	function he(e) {
		return m(e, u);
	}
	e.isStringObject = he;
	function ge(e) {
		return m(e, d);
	}
	e.isBooleanObject = ge;
	function _e(e) {
		return o && m(e, f);
	}
	e.isBigIntObject = _e;
	function ve(e) {
		return s && m(e, p);
	}
	e.isSymbolObject = ve;
	function P(e) {
		return me(e) || he(e) || ge(e) || _e(e) || ve(e);
	}
	e.isBoxedPrimitive = P;
	function ye(e) {
		return typeof Uint8Array < "u" && (ae(e) || M(e));
	}
	e.isAnyArrayBuffer = ye, [
		"isProxy",
		"isExternal",
		"isModuleNamespaceObject"
	].forEach(function(t) {
		Object.defineProperty(e, t, {
			enumerable: !1,
			value: function() {
				throw Error(t + " is not supported in userland");
			}
		});
	});
})), Kb = /* @__PURE__ */ I(((e, t) => {
	t.exports = function(e) {
		return e && typeof e == "object" && typeof e.copy == "function" && typeof e.fill == "function" && typeof e.readUInt8 == "function";
	};
})), qb = /* @__PURE__ */ I(((e, t) => {
	t.exports = typeof Object.create == "function" ? function(e, t) {
		t && (e.super_ = t, e.prototype = Object.create(t.prototype, { constructor: {
			value: e,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }));
	} : function(e, t) {
		if (t) {
			e.super_ = t;
			var n = function() {};
			n.prototype = t.prototype, e.prototype = new n(), e.prototype.constructor = e;
		}
	};
})), Jb = /* @__PURE__ */ I(((e) => {
	var t = Object.getOwnPropertyDescriptors || function(e) {
		for (var t = Object.keys(e), n = {}, r = 0; r < t.length; r++) n[t[r]] = Object.getOwnPropertyDescriptor(e, t[r]);
		return n;
	}, n = /%[sdj%]/g;
	e.format = function(e) {
		if (!x(e)) {
			for (var t = [], r = 0; r < arguments.length; r++) t.push(o(arguments[r]));
			return t.join(" ");
		}
		for (var r = 1, i = arguments, a = i.length, s = String(e).replace(n, function(e) {
			if (e === "%%") return "%";
			if (r >= a) return e;
			switch (e) {
				case "%s": return String(i[r++]);
				case "%d": return Number(i[r++]);
				case "%j": try {
					return JSON.stringify(i[r++]);
				} catch {
					return "[Circular]";
				}
				default: return e;
			}
		}), c = i[r]; r < a; c = i[++r]) v(c) || !T(c) ? s += " " + c : s += " " + o(c);
		return s;
	}, e.deprecate = function(t, n) {
		if (typeof process < "u" && process.noDeprecation === !0) return t;
		if (typeof process > "u") return function() {
			return e.deprecate(t, n).apply(this, arguments);
		};
		var r = !1;
		function i() {
			if (!r) {
				if (process.throwDeprecation) throw Error(n);
				process.traceDeprecation ? console.trace(n) : console.error(n), r = !0;
			}
			return t.apply(this, arguments);
		}
		return i;
	};
	var r = {}, i = /^$/;
	if (process.env.NODE_DEBUG) {
		var a = process.env.NODE_DEBUG;
		a = a.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^").toUpperCase(), i = RegExp("^" + a + "$", "i");
	}
	e.debuglog = function(t) {
		if (t = t.toUpperCase(), !r[t]) {
			if (i.test(t)) {
				var n = process.pid;
				r[t] = function() {
					var r = e.format.apply(e, arguments);
					console.error("%s %d: %s", t, n, r);
				};
			} else r[t] = function() {};
		}
		return r[t];
	};
	function o(t, n) {
		var r = {
			seen: [],
			stylize: c
		};
		return arguments.length >= 3 && (r.depth = arguments[2]), arguments.length >= 4 && (r.colors = arguments[3]), _(n) ? r.showHidden = n : n && e._extend(r, n), C(r.showHidden) && (r.showHidden = !1), C(r.depth) && (r.depth = 2), C(r.colors) && (r.colors = !1), C(r.customInspect) && (r.customInspect = !0), r.colors && (r.stylize = s), u(r, t, r.depth);
	}
	e.inspect = o, o.colors = {
		bold: [1, 22],
		italic: [3, 23],
		underline: [4, 24],
		inverse: [7, 27],
		white: [37, 39],
		grey: [90, 39],
		black: [30, 39],
		blue: [34, 39],
		cyan: [36, 39],
		green: [32, 39],
		magenta: [35, 39],
		red: [31, 39],
		yellow: [33, 39]
	}, o.styles = {
		special: "cyan",
		number: "yellow",
		boolean: "yellow",
		undefined: "grey",
		null: "bold",
		string: "green",
		date: "magenta",
		regexp: "red"
	};
	function s(e, t) {
		var n = o.styles[t];
		return n ? "\x1B[" + o.colors[n][0] + "m" + e + "\x1B[" + o.colors[n][1] + "m" : e;
	}
	function c(e, t) {
		return e;
	}
	function l(e) {
		var t = {};
		return e.forEach(function(e, n) {
			t[e] = !0;
		}), t;
	}
	function u(t, n, r) {
		if (t.customInspect && n && E(n.inspect) && n.inspect !== e.inspect && !(n.constructor && n.constructor.prototype === n)) {
			var i = n.inspect(r, t);
			return x(i) || (i = u(t, i, r)), i;
		}
		var a = d(t, n);
		if (a) return a;
		var o = Object.keys(n), s = l(o);
		if (t.showHidden && (o = Object.getOwnPropertyNames(n)), te(n) && (o.indexOf("message") >= 0 || o.indexOf("description") >= 0)) return f(n);
		if (o.length === 0) {
			if (E(n)) {
				var c = n.name ? ": " + n.name : "";
				return t.stylize("[Function" + c + "]", "special");
			}
			if (w(n)) return t.stylize(RegExp.prototype.toString.call(n), "regexp");
			if (ee(n)) return t.stylize(Date.prototype.toString.call(n), "date");
			if (te(n)) return f(n);
		}
		var _ = "", v = !1, y = ["{", "}"];
		if (g(n) && (v = !0, y = ["[", "]"]), E(n) && (_ = " [Function" + (n.name ? ": " + n.name : "") + "]"), w(n) && (_ = " " + RegExp.prototype.toString.call(n)), ee(n) && (_ = " " + Date.prototype.toUTCString.call(n)), te(n) && (_ = " " + f(n)), o.length === 0 && (!v || n.length == 0)) return y[0] + _ + y[1];
		if (r < 0) return w(n) ? t.stylize(RegExp.prototype.toString.call(n), "regexp") : t.stylize("[Object]", "special");
		t.seen.push(n);
		var b = v ? p(t, n, r, s, o) : o.map(function(e) {
			return m(t, n, r, s, e, v);
		});
		return t.seen.pop(), h(b, _, y);
	}
	function d(e, t) {
		if (C(t)) return e.stylize("undefined", "undefined");
		if (x(t)) {
			var n = "'" + JSON.stringify(t).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, "\"") + "'";
			return e.stylize(n, "string");
		}
		if (b(t)) return e.stylize("" + t, "number");
		if (_(t)) return e.stylize("" + t, "boolean");
		if (v(t)) return e.stylize("null", "null");
	}
	function f(e) {
		return "[" + Error.prototype.toString.call(e) + "]";
	}
	function p(e, t, n, r, i) {
		for (var a = [], o = 0, s = t.length; o < s; ++o) A(t, String(o)) ? a.push(m(e, t, n, r, String(o), !0)) : a.push("");
		return i.forEach(function(i) {
			i.match(/^\d+$/) || a.push(m(e, t, n, r, i, !0));
		}), a;
	}
	function m(e, t, n, r, i, a) {
		var o, s, c = Object.getOwnPropertyDescriptor(t, i) || { value: t[i] };
		if (c.get ? s = c.set ? e.stylize("[Getter/Setter]", "special") : e.stylize("[Getter]", "special") : c.set && (s = e.stylize("[Setter]", "special")), A(r, i) || (o = "[" + i + "]"), s || (e.seen.indexOf(c.value) < 0 ? (s = v(n) ? u(e, c.value, null) : u(e, c.value, n - 1), s.indexOf("\n") > -1 && (s = a ? s.split("\n").map(function(e) {
			return "  " + e;
		}).join("\n").slice(2) : "\n" + s.split("\n").map(function(e) {
			return "   " + e;
		}).join("\n"))) : s = e.stylize("[Circular]", "special")), C(o)) {
			if (a && i.match(/^\d+$/)) return s;
			o = JSON.stringify("" + i), o.match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/) ? (o = o.slice(1, -1), o = e.stylize(o, "name")) : (o = o.replace(/'/g, "\\'").replace(/\\"/g, "\"").replace(/(^"|"$)/g, "'"), o = e.stylize(o, "string"));
		}
		return o + ": " + s;
	}
	function h(e, t, n) {
		var r = 0;
		return e.reduce(function(e, t) {
			return r++, t.indexOf("\n") >= 0 && r++, e + t.replace(/\u001b\[\d\d?m/g, "").length + 1;
		}, 0) > 60 ? n[0] + (t === "" ? "" : t + "\n ") + " " + e.join(",\n  ") + " " + n[1] : n[0] + t + " " + e.join(", ") + " " + n[1];
	}
	e.types = Gb();
	function g(e) {
		return Array.isArray(e);
	}
	e.isArray = g;
	function _(e) {
		return typeof e == "boolean";
	}
	e.isBoolean = _;
	function v(e) {
		return e === null;
	}
	e.isNull = v;
	function y(e) {
		return e == null;
	}
	e.isNullOrUndefined = y;
	function b(e) {
		return typeof e == "number";
	}
	e.isNumber = b;
	function x(e) {
		return typeof e == "string";
	}
	e.isString = x;
	function S(e) {
		return typeof e == "symbol";
	}
	e.isSymbol = S;
	function C(e) {
		return e === void 0;
	}
	e.isUndefined = C;
	function w(e) {
		return T(e) && O(e) === "[object RegExp]";
	}
	e.isRegExp = w, e.types.isRegExp = w;
	function T(e) {
		return typeof e == "object" && !!e;
	}
	e.isObject = T;
	function ee(e) {
		return T(e) && O(e) === "[object Date]";
	}
	e.isDate = ee, e.types.isDate = ee;
	function te(e) {
		return T(e) && (O(e) === "[object Error]" || e instanceof Error);
	}
	e.isError = te, e.types.isNativeError = te;
	function E(e) {
		return typeof e == "function";
	}
	e.isFunction = E;
	function D(e) {
		return e === null || typeof e == "boolean" || typeof e == "number" || typeof e == "string" || typeof e == "symbol" || e === void 0;
	}
	e.isPrimitive = D, e.isBuffer = Kb();
	function O(e) {
		return Object.prototype.toString.call(e);
	}
	function ne(e) {
		return e < 10 ? "0" + e.toString(10) : e.toString(10);
	}
	var k = [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	];
	function re() {
		var e = /* @__PURE__ */ new Date(), t = [
			ne(e.getHours()),
			ne(e.getMinutes()),
			ne(e.getSeconds())
		].join(":");
		return [
			e.getDate(),
			k[e.getMonth()],
			t
		].join(" ");
	}
	e.log = function() {
		console.log("%s - %s", re(), e.format.apply(e, arguments));
	}, e.inherits = qb(), e._extend = function(e, t) {
		if (!t || !T(t)) return e;
		for (var n = Object.keys(t), r = n.length; r--;) e[n[r]] = t[n[r]];
		return e;
	};
	function A(e, t) {
		return Object.prototype.hasOwnProperty.call(e, t);
	}
	var j = typeof Symbol < "u" ? Symbol("util.promisify.custom") : void 0;
	e.promisify = function(e) {
		if (typeof e != "function") throw TypeError("The \"original\" argument must be of type Function");
		if (j && e[j]) {
			var n = e[j];
			if (typeof n != "function") throw TypeError("The \"util.promisify.custom\" argument must be of type Function");
			return Object.defineProperty(n, j, {
				value: n,
				enumerable: !1,
				writable: !1,
				configurable: !0
			}), n;
		}
		function n() {
			for (var t, n, r = new Promise(function(e, r) {
				t = e, n = r;
			}), i = [], a = 0; a < arguments.length; a++) i.push(arguments[a]);
			i.push(function(e, r) {
				e ? n(e) : t(r);
			});
			try {
				e.apply(this, i);
			} catch (e) {
				n(e);
			}
			return r;
		}
		return Object.setPrototypeOf(n, Object.getPrototypeOf(e)), j && Object.defineProperty(n, j, {
			value: n,
			enumerable: !1,
			writable: !1,
			configurable: !0
		}), Object.defineProperties(n, t(e));
	}, e.promisify.custom = j;
	function ie(e, t) {
		if (!e) {
			var n = /* @__PURE__ */ Error("Promise was rejected with a falsy value");
			n.reason = e, e = n;
		}
		return t(e);
	}
	function ae(e) {
		if (typeof e != "function") throw TypeError("The \"original\" argument must be of type Function");
		function n() {
			for (var t = [], n = 0; n < arguments.length; n++) t.push(arguments[n]);
			var r = t.pop();
			if (typeof r != "function") throw TypeError("The last argument must be of type Function");
			var i = this, a = function() {
				return r.apply(i, arguments);
			};
			e.apply(this, t).then(function(e) {
				process.nextTick(a.bind(null, null, e));
			}, function(e) {
				process.nextTick(ie.bind(null, e, a));
			});
		}
		return Object.setPrototypeOf(n, Object.getPrototypeOf(e)), Object.defineProperties(n, t(e)), n;
	}
	e.callbackify = ae;
})), Yb = /* @__PURE__ */ I(((e) => {
	(function() {
		var t = {
			not_string: /[^s]/,
			not_bool: /[^t]/,
			not_type: /[^T]/,
			not_primitive: /[^v]/,
			number: /[diefg]/,
			numeric_arg: /[bcdiefguxX]/,
			json: /[j]/,
			not_json: /[^j]/,
			text: /^[^\x25]+/,
			modulo: /^\x25{2}/,
			placeholder: /^\x25(?:([1-9]\d*)\$|\(([^)]+)\))?(\+)?(0|'[^$])?(-)?(\d+)?(?:\.(\d+))?([b-gijostTuvxX])/,
			key: /^([a-z_][a-z_\d]*)/i,
			key_access: /^\.([a-z_][a-z_\d]*)/i,
			index_access: /^\[(\d+)\]/,
			sign: /^[+-]/
		};
		function n(e) {
			return i(o(e), arguments);
		}
		function r(e, t) {
			return n.apply(null, [e].concat(t || []));
		}
		function i(e, r) {
			for (var i = 1, a = e.length, o, s = "", c = 0, l, u, d, f, p, m, h; c < a; c++) if (typeof e[c] == "string") s += e[c];
			else if (typeof e[c] == "object") {
				if (u = e[c], u.keys) for (o = r[i], l = 0; l < u.keys.length; l++) {
					if (o == null) throw Error(n("[sprintf] Cannot access property \"%s\" of undefined value \"%s\"", u.keys[l], u.keys[l - 1]));
					o = o[u.keys[l]];
				}
				else o = u.param_no ? r[u.param_no] : r[i++];
				if (t.not_type.test(u.type) && t.not_primitive.test(u.type) && o instanceof Function && (o = o()), t.numeric_arg.test(u.type) && typeof o != "number" && isNaN(o)) throw TypeError(n("[sprintf] expecting number but found %T", o));
				switch (t.number.test(u.type) && (m = o >= 0), u.type) {
					case "b":
						o = parseInt(o, 10).toString(2);
						break;
					case "c":
						o = String.fromCharCode(parseInt(o, 10));
						break;
					case "d":
					case "i":
						o = parseInt(o, 10);
						break;
					case "j":
						o = JSON.stringify(o, null, u.width ? parseInt(u.width) : 0);
						break;
					case "e":
						o = u.precision ? parseFloat(o).toExponential(u.precision) : parseFloat(o).toExponential();
						break;
					case "f":
						o = u.precision ? parseFloat(o).toFixed(u.precision) : parseFloat(o);
						break;
					case "g":
						o = u.precision ? String(Number(o.toPrecision(u.precision))) : parseFloat(o);
						break;
					case "o":
						o = (parseInt(o, 10) >>> 0).toString(8);
						break;
					case "s":
						o = String(o), o = u.precision ? o.substring(0, u.precision) : o;
						break;
					case "t":
						o = String(!!o), o = u.precision ? o.substring(0, u.precision) : o;
						break;
					case "T":
						o = Object.prototype.toString.call(o).slice(8, -1).toLowerCase(), o = u.precision ? o.substring(0, u.precision) : o;
						break;
					case "u":
						o = parseInt(o, 10) >>> 0;
						break;
					case "v":
						o = o.valueOf(), o = u.precision ? o.substring(0, u.precision) : o;
						break;
					case "x":
						o = (parseInt(o, 10) >>> 0).toString(16);
						break;
					case "X": o = (parseInt(o, 10) >>> 0).toString(16).toUpperCase();
				}
				t.json.test(u.type) ? s += o : (t.number.test(u.type) && (!m || u.sign) ? (h = m ? "+" : "-", o = o.toString().replace(t.sign, "")) : h = "", f = u.pad_char ? u.pad_char === "0" ? "0" : u.pad_char.charAt(1) : " ", p = u.width - (h + o).length, d = u.width && p > 0 ? f.repeat(p) : "", s += u.align ? h + o + d : f === "0" ? h + d + o : d + h + o);
			}
			return s;
		}
		var a = Object.create(null);
		function o(e) {
			if (a[e]) return a[e];
			for (var n = e, r, i = [], o = 0; n;) {
				if ((r = t.text.exec(n)) !== null) i.push(r[0]);
				else if ((r = t.modulo.exec(n)) !== null) i.push("%");
				else if ((r = t.placeholder.exec(n)) !== null) {
					if (r[2]) {
						o |= 1;
						var s = [], c = r[2], l = [];
						if ((l = t.key.exec(c)) !== null) for (s.push(l[1]); (c = c.substring(l[0].length)) !== "";) if ((l = t.key_access.exec(c)) !== null) s.push(l[1]);
						else if ((l = t.index_access.exec(c)) !== null) s.push(l[1]);
						else throw SyntaxError("[sprintf] failed to parse named argument key");
						else throw SyntaxError("[sprintf] failed to parse named argument key");
						r[2] = s;
					} else o |= 2;
					if (o === 3) throw Error("[sprintf] mixing positional and named placeholders is not (yet) supported");
					i.push({
						placeholder: r[0],
						param_no: r[1],
						keys: r[2],
						sign: r[3],
						pad_char: r[4],
						align: r[5],
						width: r[6],
						precision: r[7],
						type: r[8]
					});
				} else throw SyntaxError("[sprintf] unexpected placeholder");
				n = n.substring(r[0].length);
			}
			return a[e] = i;
		}
		e !== void 0 && (e.sprintf = n, e.vsprintf = r), typeof window < "u" && (window.sprintf = n, window.vsprintf = r, typeof define == "function" && define.amd && define(function() {
			return {
				sprintf: n,
				vsprintf: r
			};
		}));
	})();
})), Xb = /* @__PURE__ */ I(((e, t) => {
	var n = typeof Reflect == "object" ? Reflect : null, r = n && typeof n.apply == "function" ? n.apply : function(e, t, n) {
		return Function.prototype.apply.call(e, t, n);
	}, i = n && typeof n.ownKeys == "function" ? n.ownKeys : Object.getOwnPropertySymbols ? function(e) {
		return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e));
	} : function(e) {
		return Object.getOwnPropertyNames(e);
	};
	function a(e) {
		console && console.warn && console.warn(e);
	}
	var o = Number.isNaN || function(e) {
		return e !== e;
	};
	function s() {
		s.init.call(this);
	}
	t.exports = s, t.exports.once = y, s.EventEmitter = s, s.prototype._events = void 0, s.prototype._eventsCount = 0, s.prototype._maxListeners = void 0;
	var c = 10;
	function l(e) {
		if (typeof e != "function") throw TypeError("The \"listener\" argument must be of type Function. Received type " + typeof e);
	}
	Object.defineProperty(s, "defaultMaxListeners", {
		enumerable: !0,
		get: function() {
			return c;
		},
		set: function(e) {
			if (typeof e != "number" || e < 0 || o(e)) throw RangeError("The value of \"defaultMaxListeners\" is out of range. It must be a non-negative number. Received " + e + ".");
			c = e;
		}
	}), s.init = function() {
		(this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
	}, s.prototype.setMaxListeners = function(e) {
		if (typeof e != "number" || e < 0 || o(e)) throw RangeError("The value of \"n\" is out of range. It must be a non-negative number. Received " + e + ".");
		return this._maxListeners = e, this;
	};
	function u(e) {
		return e._maxListeners === void 0 ? s.defaultMaxListeners : e._maxListeners;
	}
	s.prototype.getMaxListeners = function() {
		return u(this);
	}, s.prototype.emit = function(e) {
		for (var t = [], n = 1; n < arguments.length; n++) t.push(arguments[n]);
		var i = e === "error", a = this._events;
		if (a !== void 0) i &&= a.error === void 0;
		else if (!i) return !1;
		if (i) {
			var o;
			if (t.length > 0 && (o = t[0]), o instanceof Error) throw o;
			var s = /* @__PURE__ */ Error("Unhandled error." + (o ? " (" + o.message + ")" : ""));
			throw s.context = o, s;
		}
		var c = a[e];
		if (c === void 0) return !1;
		if (typeof c == "function") r(c, this, t);
		else for (var l = c.length, u = g(c, l), n = 0; n < l; ++n) r(u[n], this, t);
		return !0;
	};
	function d(e, t, n, r) {
		var i, o, s;
		if (l(n), o = e._events, o === void 0 ? (o = e._events = Object.create(null), e._eventsCount = 0) : (o.newListener !== void 0 && (e.emit("newListener", t, n.listener ? n.listener : n), o = e._events), s = o[t]), s === void 0) s = o[t] = n, ++e._eventsCount;
		else if (typeof s == "function" ? s = o[t] = r ? [n, s] : [s, n] : r ? s.unshift(n) : s.push(n), i = u(e), i > 0 && s.length > i && !s.warned) {
			s.warned = !0;
			var c = /* @__PURE__ */ Error("Possible EventEmitter memory leak detected. " + s.length + " " + String(t) + " listeners added. Use emitter.setMaxListeners() to increase limit");
			c.name = "MaxListenersExceededWarning", c.emitter = e, c.type = t, c.count = s.length, a(c);
		}
		return e;
	}
	s.prototype.addListener = function(e, t) {
		return d(this, e, t, !1);
	}, s.prototype.on = s.prototype.addListener, s.prototype.prependListener = function(e, t) {
		return d(this, e, t, !0);
	};
	function f() {
		if (!this.fired) return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
	}
	function p(e, t, n) {
		var r = {
			fired: !1,
			wrapFn: void 0,
			target: e,
			type: t,
			listener: n
		}, i = f.bind(r);
		return i.listener = n, r.wrapFn = i, i;
	}
	s.prototype.once = function(e, t) {
		return l(t), this.on(e, p(this, e, t)), this;
	}, s.prototype.prependOnceListener = function(e, t) {
		return l(t), this.prependListener(e, p(this, e, t)), this;
	}, s.prototype.removeListener = function(e, t) {
		var n, r, i, a, o;
		if (l(t), r = this._events, r === void 0 || (n = r[e], n === void 0)) return this;
		if (n === t || n.listener === t) --this._eventsCount === 0 ? this._events = Object.create(null) : (delete r[e], r.removeListener && this.emit("removeListener", e, n.listener || t));
		else if (typeof n != "function") {
			for (i = -1, a = n.length - 1; a >= 0; a--) if (n[a] === t || n[a].listener === t) {
				o = n[a].listener, i = a;
				break;
			}
			if (i < 0) return this;
			i === 0 ? n.shift() : _(n, i), n.length === 1 && (r[e] = n[0]), r.removeListener !== void 0 && this.emit("removeListener", e, o || t);
		}
		return this;
	}, s.prototype.off = s.prototype.removeListener, s.prototype.removeAllListeners = function(e) {
		var t, n = this._events, r;
		if (n === void 0) return this;
		if (n.removeListener === void 0) return arguments.length === 0 ? (this._events = Object.create(null), this._eventsCount = 0) : n[e] !== void 0 && (--this._eventsCount === 0 ? this._events = Object.create(null) : delete n[e]), this;
		if (arguments.length === 0) {
			var i = Object.keys(n), a;
			for (r = 0; r < i.length; ++r) a = i[r], a !== "removeListener" && this.removeAllListeners(a);
			return this.removeAllListeners("removeListener"), this._events = Object.create(null), this._eventsCount = 0, this;
		}
		if (t = n[e], typeof t == "function") this.removeListener(e, t);
		else if (t !== void 0) for (r = t.length - 1; r >= 0; r--) this.removeListener(e, t[r]);
		return this;
	};
	function m(e, t, n) {
		var r = e._events;
		if (r === void 0) return [];
		var i = r[t];
		return i === void 0 ? [] : typeof i == "function" ? n ? [i.listener || i] : [i] : n ? v(i) : g(i, i.length);
	}
	s.prototype.listeners = function(e) {
		return m(this, e, !0);
	}, s.prototype.rawListeners = function(e) {
		return m(this, e, !1);
	}, s.listenerCount = function(e, t) {
		return typeof e.listenerCount == "function" ? e.listenerCount(t) : h.call(e, t);
	}, s.prototype.listenerCount = h;
	function h(e) {
		var t = this._events;
		if (t !== void 0) {
			var n = t[e];
			if (typeof n == "function") return 1;
			if (n !== void 0) return n.length;
		}
		return 0;
	}
	s.prototype.eventNames = function() {
		return this._eventsCount > 0 ? i(this._events) : [];
	};
	function g(e, t) {
		for (var n = Array(t), r = 0; r < t; ++r) n[r] = e[r];
		return n;
	}
	function _(e, t) {
		for (; t + 1 < e.length; t++) e[t] = e[t + 1];
		e.pop();
	}
	function v(e) {
		for (var t = Array(e.length), n = 0; n < t.length; ++n) t[n] = e[n].listener || e[n];
		return t;
	}
	function y(e, t) {
		return new Promise(function(n, r) {
			function i(n) {
				e.removeListener(t, a), r(n);
			}
			function a() {
				typeof e.removeListener == "function" && e.removeListener("error", i), n([].slice.call(arguments));
			}
			x(e, t, a, { once: !0 }), t !== "error" && b(e, i, { once: !0 });
		});
	}
	function b(e, t, n) {
		typeof e.on == "function" && x(e, "error", t, n);
	}
	function x(e, t, n, r) {
		if (typeof e.on == "function") r.once ? e.once(t, n) : e.on(t, n);
		else if (typeof e.addEventListener == "function") e.addEventListener(t, function i(a) {
			r.once && e.removeEventListener(t, i), n(a);
		});
		else throw TypeError("The \"emitter\" argument must be of type EventEmitter. Received type " + typeof e);
	}
})), Zb = /* @__PURE__ */ I(((e, t) => {
	var n = [].indexOf;
	t.exports = function(e, t) {
		if (n) return e.indexOf(t);
		for (var r = 0; r < e.length; ++r) if (e[r] === t) return r;
		return -1;
	};
})), Qb = /* @__PURE__ */ I(((e, t) => {
	var n = Array.prototype, r = n.concat, i = n.slice, a = Zb();
	function o(e) {
		var t = {}, o = r.apply(n, i.call(arguments, 1));
		for (var s in e) a(o, s) === -1 && (t[s] = e[s]);
		return t;
	}
	t.exports = o;
})), $b = /* @__PURE__ */ I(((e, t) => {
	t.exports = {
		__locale: "en",
		days: [
			"Sunday",
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday"
		],
		abbreviated_days: [
			"Sun",
			"Mon",
			"Tue",
			"Wed",
			"Thu",
			"Fri",
			"Sat"
		],
		months: [
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December"
		],
		abbreviated_months: [
			"Jan",
			"Feb",
			"Mar",
			"Apr",
			"May",
			"Jun",
			"Jul",
			"Aug",
			"Sep",
			"Oct",
			"Nov",
			"Dec"
		],
		am: "AM",
		pm: "PM"
	};
})), ex = /* @__PURE__ */ I(((e, t) => {
	t.exports = $b();
})), tx = /* @__PURE__ */ I(((e, t) => {
	var n = ex();
	function r(e, t, c) {
		var l = e.getTime();
		return c ||= n, t.replace(/%([-_0]?.)/g, function(t, n) {
			var u = null;
			if (n.length == 2) {
				switch (n[0]) {
					case "-":
						u = "";
						break;
					case "_":
						u = " ";
						break;
					case "0":
						u = "0";
						break;
					default: return t;
				}
				n = n[1];
			}
			switch (n) {
				case "A": return c.days[e.getDay()];
				case "a": return c.abbreviated_days[e.getDay()];
				case "B": return c.months[e.getMonth()];
				case "b": return c.abbreviated_months[e.getMonth()];
				case "C": return i(Math.floor(e.getFullYear() / 100), u);
				case "D": return r(e, "%m/%d/%y");
				case "d": return i(e.getDate(), u);
				case "e": return e.getDate();
				case "F": return r(e, "%Y-%m-%d");
				case "H": return i(e.getHours(), u);
				case "h": return c.abbreviated_months[e.getMonth()];
				case "I": return i(a(e), u);
				case "j": return i(Math.ceil((e.getTime() - new Date(e.getFullYear(), 0, 1).getTime()) / 864e5), 3);
				case "k": return i(e.getHours(), u === null ? " " : u);
				case "L": return i(Math.floor(l % 1e3), 3);
				case "l": return i(a(e), u === null ? " " : u);
				case "M": return i(e.getMinutes(), u);
				case "m": return i(e.getMonth() + 1, u);
				case "n": return "\n";
				case "o": return String(e.getDate()) + o(e.getDate());
				case "P": return e.getHours() < 12 ? c.am.toLowerCase() : c.pm.toLowerCase();
				case "p": return e.getHours() < 12 ? c.am.toUpperCase() : c.pm.toUpperCase();
				case "R": return r(e, "%H:%M");
				case "r": return r(e, "%I:%M:%S %p");
				case "S": return i(e.getSeconds(), u);
				case "s": return Math.floor(l / 1e3);
				case "T": return r(e, "%H:%M:%S");
				case "t": return "	";
				case "U": return i(s(e, "sunday"), u);
				case "u": return e.getDay() === 0 ? 7 : e.getDay();
				case "v": return r(e, "%e-%b-%Y");
				case "W": return i(s(e, "monday"), u);
				case "w": return e.getDay();
				case "Y": return e.getFullYear();
				case "y":
					var d = String(e.getFullYear());
					return d.slice(d.length - 2);
				case "Z":
					var f = e.toString().match(/\((\w+)\)/);
					return f && f[1] || "";
				case "z":
					var p = e.getTimezoneOffset();
					return (p > 0 ? "-" : "+") + i(Math.round(Math.abs(p / 60)), 2) + ":" + i(p % 60, 2);
				default: return n;
			}
		});
	}
	function i(e, t, n) {
		typeof t == "number" && (n = t, t = "0"), t === null && (t = "0"), n ||= 2;
		var r = String(e);
		if (t) for (; r.length < n;) r = t + r;
		return r;
	}
	function a(e) {
		var t = e.getHours();
		return t === 0 ? t = 12 : t > 12 && (t -= 12), t;
	}
	function o(e) {
		var t = e % 10, n = e % 100;
		if (n >= 11 && n <= 13 || t === 0 || t >= 4) return "th";
		switch (t) {
			case 1: return "st";
			case 2: return "nd";
			case 3: return "rd";
		}
	}
	function s(e, t) {
		t ||= "sunday";
		var n = e.getDay();
		t == "monday" && (n === 0 ? n = 6 : n--);
		var r = ((e - new Date(e.getFullYear(), 0, 1)) / 864e5 + 7 - n) / 7;
		return Math.floor(r);
	}
	t.exports = r;
})), nx = /* @__PURE__ */ I(((e, t) => {
	t.exports = function(e, t) {
		var n;
		return t === 0 && "zero" in e && (n = "zero"), n ||= t === 1 ? "one" : "other", e[n];
	};
})), rx = /* @__PURE__ */ I(((e, t) => {
	t.exports = { counterpart: {
		names: $b(),
		pluralize: nx(),
		formats: {
			date: {
				default: "%a, %e %b %Y",
				long: "%A, %B %o, %Y",
				short: "%b %e"
			},
			time: {
				default: "%H:%M",
				long: "%H:%M:%S %z",
				short: "%H:%M"
			},
			datetime: {
				default: "%a, %e %b %Y %H:%M",
				long: "%A, %B %o, %Y %H:%M:%S %z",
				short: "%e %b %H:%M"
			}
		}
	} };
})), ix = /* @__PURE__ */ et((/* @__PURE__ */ I(((e, t) => {
	var n = Ky(), r = Jb().isArray, i = Jb().isDate, a = Yb().sprintf, o = Xb(), s = Qb(), c = tx(), l = "counterpart";
	function u(e) {
		return typeof e == "string" || Object.prototype.toString.call(e) === "[object String]";
	}
	function d(e) {
		return typeof e == "function" || Object.prototype.toString.call(e) === "[object Function]";
	}
	function f(e) {
		return e !== null && Object.prototype.toString.call(e) === "[object Object]";
	}
	function p(e) {
		return u(e) && e[0] === ":";
	}
	function m(e, t) {
		return Object.prototype.hasOwnProperty.call(e, t);
	}
	function h(e, t) {
		return t.reduce(function(e, t) {
			return f(e) && m(e, t) ? e[t] : null;
		}, e);
	}
	function g() {
		o.EventEmitter.apply(this), this._registry = {
			locale: "en",
			interpolate: !0,
			fallbackLocales: [],
			scope: null,
			translations: {},
			interpolations: {},
			normalizedKeys: {},
			separator: ".",
			keepTrailingDot: !1,
			keyTransformer: function(e) {
				return e;
			},
			generateMissingEntry: function(e) {
				return "missing translation: " + e;
			}
		}, this.registerTranslations("en", rx()), this.setMaxListeners(0);
	}
	g.prototype = o.EventEmitter.prototype, g.prototype.constructor = o.EventEmitter, g.prototype.getLocale = function() {
		return this._registry.locale;
	}, g.prototype.setLocale = function(e) {
		var t = this._registry.locale;
		return t != e && (this._registry.locale = e, this.emit("localechange", e, t)), t;
	}, g.prototype.getFallbackLocale = function() {
		return this._registry.fallbackLocales;
	}, g.prototype.setFallbackLocale = function(e) {
		var t = this._registry.fallbackLocales;
		return this._registry.fallbackLocales = [].concat(e || []), t;
	}, g.prototype.getAvailableLocales = function() {
		return this._registry.availableLocales || Object.keys(this._registry.translations);
	}, g.prototype.setAvailableLocales = function(e) {
		var t = this.getAvailableLocales();
		return this._registry.availableLocales = e, t;
	}, g.prototype.getSeparator = function() {
		return this._registry.separator;
	}, g.prototype.setSeparator = function(e) {
		var t = this._registry.separator;
		return this._registry.separator = e, t;
	}, g.prototype.setInterpolate = function(e) {
		var t = this._registry.interpolate;
		return this._registry.interpolate = e, t;
	}, g.prototype.getInterpolate = function() {
		return this._registry.interpolate;
	}, g.prototype.setKeyTransformer = function(e) {
		var t = this._registry.keyTransformer;
		return this._registry.keyTransformer = e, t;
	}, g.prototype.getKeyTransformer = function() {
		return this._registry.keyTransformer;
	}, g.prototype.setMissingEntryGenerator = function(e) {
		var t = this._registry.generateMissingEntry;
		return this._registry.generateMissingEntry = e, t;
	}, g.prototype.getMissingEntryGenerator = function() {
		return this._registry.generateMissingEntry;
	}, g.prototype.registerTranslations = function(e, t) {
		var r = {};
		return r[e] = t, n(!0, this._registry.translations, r), r;
	}, g.prototype.registerInterpolations = function(e) {
		return n(!0, this._registry.interpolations, e);
	}, g.prototype.onLocaleChange = g.prototype.addLocaleChangeListener = function(e) {
		this.addListener("localechange", e);
	}, g.prototype.offLocaleChange = g.prototype.removeLocaleChangeListener = function(e) {
		this.removeListener("localechange", e);
	}, g.prototype.onTranslationNotFound = g.prototype.addTranslationNotFoundListener = function(e) {
		this.addListener("translationnotfound", e);
	}, g.prototype.offTranslationNotFound = g.prototype.removeTranslationNotFoundListener = function(e) {
		this.removeListener("translationnotfound", e);
	}, g.prototype.onError = g.prototype.addErrorListener = function(e) {
		this.addListener("error", e);
	}, g.prototype.offError = g.prototype.removeErrorListener = function(e) {
		this.removeListener("error", e);
	}, g.prototype.translate = function(e, t) {
		if (!r(e) && !u(e) || !e.length) throw Error("invalid argument: key");
		p(e) && (e = e.substr(1)), e = this._registry.keyTransformer(e, t), t = n(!0, {}, t);
		var i = t.locale || this._registry.locale;
		delete t.locale;
		var a = t.scope || this._registry.scope;
		delete t.scope;
		var o = t.separator || this._registry.separator;
		delete t.separator;
		var s = [].concat(t.fallbackLocale || this._registry.fallbackLocales);
		delete t.fallbackLocale;
		var c = this._normalizeKeys(i, a, e, o), l = h(this._registry.translations, c);
		if (l === null && (this.emit("translationnotfound", i, e, t.fallback, a), t.fallback && (l = this._fallback(i, a, e, t.fallback, t))), l === null && s.length > 0 && s.indexOf(i) === -1) for (var d = 0, f = s.length; d < f; d++) {
			var m = s[d], g = this._normalizeKeys(m, a, e, o);
			if (l = h(this._registry.translations, g), l) {
				i = m;
				break;
			}
		}
		return l === null && (l = this._registry.generateMissingEntry(c.join(o))), l = this._pluralize(i, l, t.count), this._registry.interpolate !== !1 && t.interpolate !== !1 && (l = this._interpolate(l, t)), l;
	}, g.prototype.localize = function(e, t) {
		if (!i(e)) throw Error("invalid argument: object must be a date");
		t = n(!0, {}, t);
		var r = t.locale || this._registry.locale, a = t.scope || l, o = t.type || "datetime", s = t.format || "default";
		return t = {
			locale: r,
			scope: a,
			interpolate: !1
		}, s = this.translate([
			"formats",
			o,
			s
		], n(!0, {}, t)), c(e, s, this.translate("names", t));
	}, g.prototype._pluralize = function(e, t, n) {
		if (typeof t != "object" || !t || typeof n != "number") return t;
		var r = this.translate("pluralize", {
			locale: e,
			scope: l
		});
		return Object.prototype.toString.call(r) === "[object Function]" ? r(t, n) : r;
	}, g.prototype.withLocale = function(e, t, n) {
		var r = this._registry.locale;
		this._registry.locale = e;
		var i = t.call(n);
		return this._registry.locale = r, i;
	}, g.prototype.withScope = function(e, t, n) {
		var r = this._registry.scope;
		this._registry.scope = e;
		var i = t.call(n);
		return this._registry.scope = r, i;
	}, g.prototype.withSeparator = function(e, t, n) {
		var r = this.setSeparator(e), i = t.call(n);
		return this.setSeparator(r), i;
	}, g.prototype._normalizeKeys = function(e, t, n, r) {
		var i = [];
		return i = i.concat(this._normalizeKey(e, r)), i = i.concat(this._normalizeKey(t, r)), i = i.concat(this._normalizeKey(n, r)), i;
	}, g.prototype._normalizeKey = function(e, t) {
		return this._registry.normalizedKeys[t] = this._registry.normalizedKeys[t] || {}, this._registry.normalizedKeys[t][e] = this._registry.normalizedKeys[t][e] || function(e) {
			if (r(e)) {
				var n = e.map(function(e) {
					return this._normalizeKey(e, t);
				}.bind(this));
				return [].concat.apply([], n);
			}
			if (e == null) return [];
			for (var i = e.split(t), a = i.length - 1; a >= 0; a--) i[a] === "" && (i.splice(a, 1), this._registry.keepTrailingDot === !0 && a == i.length && (i[i.length - 1] += "" + t));
			return i;
		}.bind(this)(e), this._registry.normalizedKeys[t][e];
	}, g.prototype._interpolate = function(e, t) {
		if (typeof e != "string") return e;
		try {
			return a(e, n({}, this._registry.interpolations, t));
		} catch (n) {
			if (this.listenerCount("error") > 0) this.emit("error", n, e, t);
			else throw n;
			return null;
		}
	}, g.prototype._resolve = function(e, t, r, i, a) {
		if (a ||= {}, a.resolve === !1) return i;
		var o;
		if (p(i)) o = this.translate(i, n({}, a, {
			locale: e,
			scope: t
		}));
		else if (d(i)) {
			var s;
			a.object ? (s = a.object, delete a.object) : s = r, o = this._resolve(e, t, r, i(s, a));
		} else o = i;
		return /^missing translation:/.test(o) ? null : o;
	}, g.prototype._fallback = function(e, t, n, i, a) {
		if (a = s(a, "fallback"), r(i)) {
			for (var o = 0, c = i.length; o < c; o++) {
				var l = this._resolve(e, t, n, i[o], a);
				if (l) return l;
			}
			return null;
		}
		return this._resolve(e, t, n, i, a);
	};
	var _ = new g();
	function v() {
		return _.translate.apply(_, arguments);
	}
	n(v, _, {
		Instance: g,
		Translator: g
	}), t.exports = v;
})))(), 1), ax = "i18n/";
ix.default.setSeparator("|");
var ox = "en";
ix.default.setFallbackLocale(ox);
function sx(e, t) {
	ix.default.registerTranslations(e, t);
}
function cx(e) {
	ix.default.setMissingEntryGenerator(e);
}
function lx() {
	return ix.default.getLocale();
}
function ux(e) {
	return ix.default.setLocale(e);
}
function dx(e) {
	return e;
}
function fx(e) {
	return typeof e == "string" && !e.startsWith("missing translation:");
}
var px = (e, t) => {
	let n = ix.default.translate(e, {
		...t,
		fallbackLocale: ix.default.getLocale()
	});
	if (fx(n)) return { translated: n };
	let r = ix.default.translate(e, {
		...t,
		locale: ox
	});
	return fx(r) ? {
		translated: r,
		isFallback: !0
	} : {
		translated: e,
		isFallback: !0
	};
};
function mx(e, t) {
	let n = {
		...t,
		interpolate: !1
	};
	return n && typeof n == "object" && Object.keys(n).forEach((e) => {
		n[e] === void 0 && (console.warn("safeCounterpartTranslate called with undefined interpolation name: " + e), n[e] = "undefined"), n[e] === null && (console.warn("safeCounterpartTranslate called with null interpolation name: " + e), n[e] = "null");
	}), px(e, n);
}
var hx = (e, t) => e;
function U(e, t, n) {
	let { translated: r } = mx(e, t);
	return hx(yx(r, t, n), e);
}
function gx(e) {
	return mx(e, {}).translated;
}
function _x(e, t, n) {
	let { translated: r, isFallback: i } = mx(e, t), a = yx(r, t, n);
	return hx(i ? /* @__PURE__ */ D("span", {
		lang: "en",
		children: a
	}) : a, e);
}
function vx(e) {
	return e.replace(/%\(([^)]*)\)/g, "%\xA0($1)");
}
function yx(e, t, n) {
	let r = e;
	if (t !== void 0) {
		let e = {};
		for (let n in t) e[`%\\(${n}\\)s`] = t[n];
		r = bx(r, e);
	}
	if (n !== void 0) {
		let e = {};
		for (let t in n) e[`(<${t}>(.*?)<\\/${t}>|<${t}>|<${t}\\s*\\/>)`] = n[t];
		r = bx(r, e);
	}
	return r;
}
function bx(e, t) {
	let n = [e], r = !1;
	for (let i in t) {
		let a = new RegExp(i, "g"), o = !1;
		for (let e = 0; e < n.length; e++) {
			let s = n[e];
			if (typeof s != "string") continue;
			let c = a.exec(s);
			if (!c) continue;
			o = !0;
			let l = s.slice(0, c.index), u = [], d;
			for (; c;) {
				d = c;
				let e = c.slice(2), n;
				n = t[i] instanceof Function ? t[i](...e) : t[i], typeof n == "object" && (r = !0), (typeof n != "string" || n !== "") && u.push(n), c = a.exec(s);
				let o;
				if (c) {
					let e = d.index + d[0].length;
					o = s.slice(e, c.index);
				} else o = s.slice(d.index + d[0].length);
				o && u.push(o);
			}
			n.splice(e, 1, ...u), l !== "" && n.splice(e, 0, l);
		}
		o || i !== "%\\(count\\)s" && i !== "%\\(locale\\)s" && console.log(`Could not find ${a} in ${e}`);
	}
	return r ? o.createElement("span", null, ...n) : n.join("");
}
async function xx(e) {
	let t = await Cx(), n = e in t ? e : "en", r = await Sx(ax + t[n]);
	ix.default.registerTranslations(n, r), ix.default.setLocale(n);
}
async function Sx(e) {
	console.log("Loading language from", e);
	let t = await fetch(e, { method: "GET" });
	if (!t.ok) throw Error(`Failed to load ${e}, got ${t.status}`);
	return t.json();
}
async function Cx() {
	let e = `${ax}languages.json?${Date.now()}`, t = await fetch(e, { method: "GET" });
	if (!t.ok) throw Error(`Failed to load ${e}, got ${t.status}`);
	return t.json();
}
var wx = { scrollbar: "_scrollbar_1d5jg_8" };
// src/core/utils/Scrollbar/AutoHideScrollbar.ts
function Tx(e) {
	let { as: t = "div", className: n, onScroll: r, tabIndex: i, wrappedRef: a, children: s, ...c } = e, l = o.useRef(null), u = o.useRef(a);
	u.current = a;
	let d = o.useCallback((e) => {
		l.current = e;
	}, []);
	return o.useLayoutEffect(() => (u.current?.(l.current), () => {
		u.current?.(null);
	}), []), o.useLayoutEffect(() => {
		let e = l.current;
		if (e && r) return e.addEventListener("scroll", r, { passive: !0 }), () => {
			e.removeEventListener("scroll", r);
		};
	}, [r]), o.createElement(t, {
		...c,
		ref: d,
		className: (0, z.default)(wx.scrollbar, n),
		tabIndex: i ?? -1
	}, s);
}
// src/core/roving/RovingTabIndex.tsx
function Ex(e) {
	return e instanceof Element && e.matches("input:not([type=\"radio\"]):not([type=\"checkbox\"]), textarea, select, [contenteditable=true]");
}
var Dx = l({
	state: { nodes: [] },
	dispatch: () => {}
});
Dx.displayName = "RovingTabIndexContext";
var Ox = /* @__PURE__ */ function(e) {
	return e.Register = "REGISTER", e.Unregister = "UNREGISTER", e.SetFocus = "SET_FOCUS", e.Update = "UPDATE", e;
}({}), kx = /* @__PURE__ */ function(e) {
	return e.Home = "HOME", e.End = "END", e.ArrowLeft = "ARROW_LEFT", e.ArrowUp = "ARROW_UP", e.ArrowRight = "ARROW_RIGHT", e.ArrowDown = "ARROW_DOWN", e.Tab = "TAB", e;
}({}), Ax = (e, t) => {
	if (e === t) return 0;
	let n = e.compareDocumentPosition(t);
	return n & Node.DOCUMENT_POSITION_FOLLOWING || n & Node.DOCUMENT_POSITION_CONTAINED_BY ? -1 : n & Node.DOCUMENT_POSITION_PRECEDING || n & Node.DOCUMENT_POSITION_CONTAINS ? 1 : 0;
}, jx = (e, t) => t >= e.length ? Ix(e, e.length - 1) : Fx(e, t) || Ix(e, t), Mx = (e, t) => {
	e.activeNode = jx(e.nodes, t), document.activeElement === document.body && setTimeout(() => e.activeNode?.focus(), 0);
}, Nx = (e, t) => {
	switch (t.type) {
		case "REGISTER": return e.activeNode ??= t.payload.node, e.nodes.includes(t.payload.node) ? e : (e.nodes.push(t.payload.node), e.nodes.sort(Ax), { ...e });
		case "UNREGISTER": {
			let n = e.nodes.indexOf(t.payload.node);
			return n === -1 ? e : (e.nodes.splice(n, 1)[0] === e.activeNode && Mx(e, n), { ...e });
		}
		case "SET_FOCUS": return e.activeNode === t.payload.node ? e : (e.activeNode = t.payload.node, { ...e });
		case "UPDATE": return e.nodes.sort(Ax), { ...e };
		default: return e;
	}
}, Px = (e, t, n, r) => {
	if (r === 1) {
		for (let i = t; i < n; i += r) if (e[i]?.offsetParent !== null) return e[i];
	} else for (let i = t; i > n; i += r) if (e[i]?.offsetParent !== null) return e[i];
}, Fx = (e, t, n = !1) => {
	let r = Px(e, t, e.length, 1);
	return r || !n ? r : Px(e.slice(0, t), 0, t, 1);
}, Ix = (e, t, n = !1) => {
	let r = Px(e, t, -1, -1);
	if (r || !n) return r;
	let i = e.slice(t + 1);
	return Px(i, i.length - 1, -1, -1);
}, Lx = (e) => {
	switch (e.key) {
		case "Home": return "HOME";
		case "End": return "END";
		case "ArrowLeft": return "ARROW_LEFT";
		case "ArrowUp": return "ARROW_UP";
		case "ArrowRight": return "ARROW_RIGHT";
		case "ArrowDown": return "ARROW_DOWN";
		case "Tab": return "TAB";
		default: return;
	}
}, Rx = (e, t, n, r = !1) => {
	if (e.length === 0 || !t) return;
	let i = e.indexOf(t) + (n ? -1 : 1);
	return n ? Ix(e, i, r) : Fx(e, i, r);
}, zx = (e, t, n, r) => e === "TAB" ? {
	handled: !0,
	focusNode: Rx(t, n, r)
} : { handled: !1 }, Bx = (e, t, n, r, i) => ({
	HOME: {
		enabled: t,
		getFocusNode: (e) => Fx(e.nodes, 0)
	},
	END: {
		enabled: t,
		getFocusNode: (e) => Ix(e.nodes, e.nodes.length - 1)
	},
	ARROW_DOWN: {
		enabled: n,
		getFocusNode: (e) => Rx(e.nodes, e.activeNode, !1, i)
	},
	ARROW_RIGHT: {
		enabled: r,
		getFocusNode: (e) => Rx(e.nodes, e.activeNode, !1, i)
	},
	ARROW_UP: {
		enabled: n,
		getFocusNode: (e) => Rx(e.nodes, e.activeNode, !0, i)
	},
	ARROW_LEFT: {
		enabled: r,
		getFocusNode: (e) => Rx(e.nodes, e.activeNode, !0, i)
	},
	TAB: {
		enabled: !1,
		getFocusNode: () => void 0
	}
}), Vx = (e, t, n, r, i, a) => {
	if (!e) return { handled: !1 };
	let o = Bx(t, n, r, i, a)[e];
	return o?.enabled ? {
		handled: !0,
		focusNode: o.getFocusNode(t)
	} : { handled: !1 };
}, Hx = ({ children: e, handleHomeEnd: t, handleUpDown: n, handleLeftRight: r, handleLoop: i, handleInputFields: a, scrollIntoView: o, onKeyDown: s, getAction: c = Lx }) => {
	let [l, u] = C(Nx, { nodes: [] }), d = S(() => ({
		state: l,
		dispatch: u
	}), [l]), f = h((e) => {
		if (s && (s(e, d.state, d.dispatch), e.defaultPrevented)) return;
		let l = c(e), { handled: f, focusNode: p } = !a && Ex(e.target) ? zx(l, d.state.nodes, d.state.activeNode, e.shiftKey) : Vx(l, d.state, t ?? !1, n ?? !1, r ?? !1, i ?? !1);
		f && (e.preventDefault(), e.stopPropagation()), p && (p.focus(), u({
			type: "SET_FOCUS",
			payload: { node: p }
		}), o && p.scrollIntoView(o));
	}, [
		d,
		c,
		s,
		t,
		n,
		r,
		i,
		a,
		o
	]), p = h(() => {
		u({ type: "UPDATE" });
	}, []);
	return /* @__PURE__ */ D(Dx.Provider, {
		value: d,
		children: e({
			onKeyDownHandler: f,
			onDragEndHandler: p
		})
	});
}, Ux = (e) => {
	let t = g(Dx), n = w(null);
	e && (n = e);
	let r = h((e) => {
		e ? (n.current = e, t.dispatch({
			type: "REGISTER",
			payload: { node: e }
		})) : (t.dispatch({
			type: "UNREGISTER",
			payload: { node: n.current }
		}), n.current = null);
	}, []);
	return [
		h(() => {
			n.current ? t.dispatch({
				type: "SET_FOCUS",
				payload: { node: n.current }
			}) : console.warn("useRovingTabIndex.onFocus called but the react ref does not point to any DOM element!");
		}, []),
		t.state.activeNode === n.current,
		r,
		n
	];
}, Wx = (e) => e.parentElement ?? void 0, Gx = (e) => {
	let t = e.children[0];
	return t instanceof HTMLElement ? t : void 0;
}, Kx = (e) => e === kx.ArrowLeft || e === kx.ArrowRight || e === kx.ArrowUp || e === kx.ArrowDown, qx = (e, t, n) => {
	if (!t.activeNode) return;
	let r = t.nodes.indexOf(t.activeNode);
	if (r !== -1) {
		if (e === kx.ArrowLeft) return Ix(t.nodes, r - 1, n);
		if (e === kx.ArrowRight) return Fx(t.nodes, r + 1, n);
	}
}, Jx = (e, t, n, r, i) => {
	if (!t.activeNode) return;
	let a = r(t.activeNode), o = n(t.activeNode);
	if (!a || !o) return;
	let s = Array.from(a.children).indexOf(o), c = t.nodes.indexOf(t.activeNode);
	if (s === -1 || c === -1) return;
	let l = e === kx.ArrowUp ? c - s - 1 : c - s + a.children.length, u = r(t.nodes[l]);
	if (u) {
		if (!(u instanceof HTMLElement) || u.offsetParent === null || u.children.length === 0) return;
		let e = Math.min(s, u.children.length - 1), n = i(u.children[e]);
		if (n?.offsetParent && t.nodes.includes(n)) return n;
	}
}, Yx = (e, t, n, r) => typeof e == "function" ? e(t, n, r) : e ?? !0, Xx = ({ children: e, getAction: t, getGridCell: n = Wx, getRow: r, getRovingNode: i = Gx, handleInputFields: a, handleLoop: o, moveFocus: s, onGridNavigation: c, onKeyDown: l, scrollIntoView: u, ...d }) => {
	let f = h((e) => r?.(e) ?? n(e)?.parentElement ?? void 0, [n, r]), p = h((e, r, d) => {
		if (l?.(e, r, d), e.defaultPrevented) return;
		let p = t?.(e) ?? Zx(e);
		if (!Kx(p) || !r.activeNode || !a && e.target instanceof HTMLElement && Ex(e.target)) return;
		let m = p === kx.ArrowUp || p === kx.ArrowDown ? Jx(p, r, n, f, i) : qx(p, r, o);
		e.preventDefault(), e.stopPropagation(), m && (Yx(s, m, e, r) && m.focus(), d({
			type: Ox.SetFocus,
			payload: { node: m }
		}), u && m.scrollIntoView(u), c?.(e, m, r, d));
	}, [
		t,
		n,
		i,
		a,
		o,
		s,
		c,
		l,
		f,
		u
	]);
	return /* @__PURE__ */ D(Hx, {
		...d,
		getAction: t,
		handleInputFields: a,
		handleLoop: o,
		onKeyDown: p,
		scrollIntoView: u,
		children: e
	});
}, Zx = (e) => {
	switch (e.key) {
		case "ArrowLeft": return kx.ArrowLeft;
		case "ArrowUp": return kx.ArrowUp;
		case "ArrowRight": return kx.ArrowRight;
		case "ArrowDown": return kx.ArrowDown;
		default: return;
	}
}, Qx = ({ children: e, inputRef: t }) => {
	let [n, r, i] = Ux(t);
	return e({
		onFocus: n,
		isActive: r,
		ref: i
	});
}, $x = (e) => {
	switch (e.key) {
		case "ArrowUp": return kx.ArrowUp;
		case "ArrowDown": return kx.ArrowDown;
		default: return;
	}
}, eS = ({ children: e, ref: t, getAction: n, ...r }) => /* @__PURE__ */ D(Hx, {
	handleHomeEnd: !0,
	handleLeftRight: !0,
	handleUpDown: !0,
	onKeyDown: (e) => {
		let t = e.target;
		if (t.tagName === "INPUT") return;
		let r = !0;
		switch (n?.(e) ?? $x(e)) {
			case kx.ArrowUp:
			case kx.ArrowDown:
				t.hasAttribute("aria-haspopup") && t.click();
				break;
			default: r = !1;
		}
		r && (e.preventDefault(), e.stopPropagation());
	},
	getAction: n,
	children: ({ onKeyDownHandler: n }) => /* @__PURE__ */ D("div", {
		...r,
		onKeyDown: n,
		role: "toolbar",
		ref: t,
		children: e
	})
}), W = {
	picker: "_picker_1ezem_9",
	body: "_body_1ezem_20",
	header: "_header_1ezem_26",
	anchor: "_anchor_1ezem_31",
	anchorSelected: "_anchorSelected_1ezem_68",
	search: "_search_1ezem_72",
	searchIcon: "_searchIcon_1ezem_107",
	category: "_category_1ezem_118",
	categoryLabel: "_categoryLabel_1ezem_122",
	list: "_list_1ezem_127",
	row: "_row_1ezem_134",
	itemWrapper: "_itemWrapper_1ezem_139",
	bodyShowHighlight: "_bodyShowHighlight_1ezem_150",
	item: "_item_1ezem_139",
	itemSelected: "_itemSelected_1ezem_169",
	previewName: "_previewName_1ezem_176",
	footer: "_footer_1ezem_182",
	previewEmoji: "_previewEmoji_1ezem_191",
	previewText: "_previewText_1ezem_196",
	name: "_name_1ezem_205",
	shortcode: "_shortcode_1ezem_209",
	quick: "_quick_1ezem_220",
	quickHeader: "_quickHeader_1ezem_225"
}, tS = (e) => {
	switch (e.key) {
		case "ArrowLeft": return kx.ArrowLeft;
		case "ArrowRight": return kx.ArrowRight;
		case "Home": return kx.Home;
		case "End": return kx.End;
		default: return;
	}
}, nS = ({ categories: e, enabledCategories: t, selectedCategory: n, onAnchorClick: r, pickerBodyId: i, getAction: a }) => {
	let s = h((n, r) => {
		n += e.length;
		let i = [
			...e,
			...e,
			...e
		];
		for (; n < i.length && n >= 0;) {
			if (t.includes(i[n].id)) return n % e.length;
			n += r > 0 ? 1 : -1;
		}
	}, [e, t]), c = h((t, n = 1) => {
		let i = e[s(t, n)];
		i && (r(i.id), d.current[i.id]?.current?.focus());
	}, [
		e,
		s,
		r
	]), l = h((t) => {
		let r = e.findIndex((e) => e.id === n);
		c(r + t, t);
	}, [
		e,
		n,
		c
	]), u = h((t) => {
		let n = !0;
		switch (a?.(t) ?? tS(t)) {
			case kx.ArrowLeft:
				l(-1);
				break;
			case kx.ArrowRight:
				l(1);
				break;
			case kx.Home:
				c(0);
				break;
			case kx.End:
				c(e.length - 1, -1);
				break;
			default: n = !1;
		}
		n && (t.preventDefault(), t.stopPropagation());
	}, [
		a,
		l,
		c,
		e.length
	]), d = w({});
	if (!d.current.recent) for (let t of e) d.current[t.id] = o.createRef();
	return /* @__PURE__ */ D("nav", {
		className: W.header,
		role: "tablist",
		"aria-label": U("emoji|categories"),
		onKeyDown: u,
		children: e.map((e) => {
			let a = (0, z.default)(W.anchor, { [W.anchorSelected]: e.id === n });
			return /* @__PURE__ */ D("button", {
				type: "button",
				disabled: !t.includes(e.id),
				ref: d.current[e.id],
				className: a,
				onClick: () => r(e.id),
				title: U(e.untranslatedName),
				role: "tab",
				tabIndex: e.id === n ? 0 : -1,
				"aria-selected": e.id === n,
				"aria-controls": i,
				children: e.emoji
			}, e.id);
		})
	});
};
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/arrow-down.js
function rS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 4.5a1 1 0 0 1 1 1v10.586l4.293-4.293a1 1 0 0 1 1.414 1.414l-6 6a1 1 0 0 1-1.414 0l-6-6a1 1 0 1 1 1.414-1.414L11 16.086V5.5a1 1 0 0 1 1-1" })
	});
}
rS.displayName = "ArrowDownIcon";
var iS = d(rS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/arrow-right.js
function aS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M11.793 5.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 0 1-1.414-1.414L16.086 13H5.5a1 1 0 1 1 0-2h10.586l-4.293-4.293a1 1 0 0 1 0-1.414" })
	});
}
aS.displayName = "ArrowRightIcon";
var oS = d(aS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/ask-to-join.js
function sS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 18.156q.478 0 .802-.323.323-.324.323-.802h-2.25q0 .478.323.802.324.323.802.323M8.063 16.47h7.874a.54.54 0 0 0 .394-.169.54.54 0 0 0 0-.788.54.54 0 0 0-.393-.168h-.563V12.7q0-1.237-.675-2.25a3 3 0 0 0-1.856-1.294v-.281a.82.82 0 0 0-.24-.605.82.82 0 0 0-.604-.239.82.82 0 0 0-.844.844v.281A3 3 0 0 0 9.3 10.45a3.97 3.97 0 0 0-.675 2.25v2.644h-.562a.54.54 0 0 0-.394.168.54.54 0 0 0 0 .788.54.54 0 0 0 .394.169M3 19.844V9.719q0-.534.24-1.013.238-.478.66-.787l6.75-5.063q.31-.225.647-.337.338-.113.703-.113.366 0 .703.113.337.112.647.337L20.1 7.92q.422.309.66.787.24.479.24 1.013v10.125q0 .927-.66 1.589-.662.66-1.59.66H5.25q-.928 0-1.59-.66-.66-.66-.66-1.59m2.25 0h13.5V9.719L12 4.656 5.25 9.72z" })
	});
}
sS.displayName = "AskToJoinIcon";
var cS = d(sS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/attachment.js
function lS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M11.5 22q-2.3 0-3.9-1.6T6 16.5V6q0-1.65 1.175-2.825T10 2t2.825 1.175T14 6v9.5q0 1.05-.725 1.775T11.5 18t-1.775-.725T9 15.5V6.75A.73.73 0 0 1 9.75 6a.73.73 0 0 1 .75.75v8.75q0 .424.287.712.288.288.713.288.424 0 .713-.288a.97.97 0 0 0 .287-.712V6q0-1.05-.725-1.775T10 3.5t-1.775.725T7.5 6v10.5q0 1.65 1.175 2.825T11.5 20.5t2.825-1.175T15.5 16.5V6.75a.73.73 0 0 1 .75-.75.73.73 0 0 1 .75.75v9.75q0 2.3-1.6 3.9T11.5 22" })
	});
}
lS.displayName = "AttachmentIcon";
var uS = d(lS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/block.js
function dS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 22a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22m0-2q3.35 0 5.675-2.325T20 12q0-1.35-.437-2.6A8 8 0 0 0 18.3 7.1L7.1 18.3q1.05.825 2.3 1.262T12 20m-6.3-3.1L16.9 5.7a8 8 0 0 0-2.3-1.263A7.8 7.8 0 0 0 12 4Q8.65 4 6.325 6.325T4 12q0 1.35.438 2.6A8 8 0 0 0 5.7 16.9" })
	});
}
dS.displayName = "BlockIcon";
var fS = d(dS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chat-problem.js
function pS(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M12.713 16.713A.97.97 0 0 1 12 17a.97.97 0 0 1-.713-.288A.97.97 0 0 1 11 16q0-.424.287-.713A.97.97 0 0 1 12 15q.424 0 .713.287.287.288.287.713 0 .424-.287.712m0-3.999A.97.97 0 0 1 12 13a.97.97 0 0 1-.713-.287A.97.97 0 0 1 11 12V8q0-.424.287-.713A.97.97 0 0 1 12 7q.424 0 .713.287Q13 7.576 13 8v4q0 .424-.287.713" }), /*#__PURE__*/ D("path", { d: "M2.95 16.3a10.2 10.2 0 0 1-.712-2.1A10.2 10.2 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22q-1.125 0-2.2-.238a10.2 10.2 0 0 1-2.1-.712L2.75 22.5a.94.94 0 0 1-1-.25.94.94 0 0 1-.25-1zm4.2 2.8a1 1 0 0 1 .275-.062q.15-.013.275-.013.225 0 .438.038.212.036.412.137a7.4 7.4 0 0 0 1.675.6Q11.1 20 12 20q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12q0 .9.2 1.775t.6 1.675q.176.325.188.688t-.088.712l-.95 3.2z" })]
	});
}
pS.displayName = "ChatProblemIcon";
var mS = d(pS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chat.js
function hS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m1.5 21.25 1.45-4.95a10.2 10.2 0 0 1-.712-2.1A10.2 10.2 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22q-1.125 0-2.2-.238a10.2 10.2 0 0 1-2.1-.712L2.75 22.5a.94.94 0 0 1-1-.25.94.94 0 0 1-.25-1m2.45-1.2 3.2-.95a1 1 0 0 1 .275-.062q.15-.013.275-.013.225 0 .438.038.212.036.412.137a7.4 7.4 0 0 0 1.675.6Q11.1 20 12 20q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12q0 .9.2 1.775t.6 1.675q.176.325.188.688t-.088.712z" })
	});
}
hS.displayName = "ChatIcon";
var gS = d(hS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/check-circle.js
function _S(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m10.6 13.8-2.15-2.15a.95.95 0 0 0-.7-.275.95.95 0 0 0-.7.275.95.95 0 0 0-.275.7q0 .425.275.7L9.9 15.9q.3.3.7.3t.7-.3l5.65-5.65a.95.95 0 0 0 .275-.7.95.95 0 0 0-.275-.7.95.95 0 0 0-.7-.275.95.95 0 0 0-.7.275zM12 22a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12t2.325 5.675T12 20" })
	});
}
_S.displayName = "CheckCircleIcon";
var vS = d(_S);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/check.js
function yS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M9.55 17.575q-.2 0-.375-.062a.9.9 0 0 1-.325-.213L4.55 13q-.274-.274-.262-.713.012-.437.287-.712a.95.95 0 0 1 .7-.275q.425 0 .7.275L9.55 15.15l8.475-8.475q.274-.275.713-.275.437 0 .712.275.275.274.275.713 0 .437-.275.712l-9.2 9.2q-.15.15-.325.212a1.1 1.1 0 0 1-.375.063" })
	});
}
yS.displayName = "CheckIcon";
var bS = d(yS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chevron-down.js
function xS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 14.95q-.2 0-.375-.062a.9.9 0 0 1-.325-.213l-4.6-4.6a.95.95 0 0 1-.275-.7q0-.425.275-.7a.95.95 0 0 1 .7-.275q.425 0 .7.275l3.9 3.9 3.9-3.9a.95.95 0 0 1 .7-.275q.425 0 .7.275a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7l-4.6 4.6q-.15.15-.325.212a1.1 1.1 0 0 1-.375.063" })
	});
}
xS.displayName = "ChevronDownIcon";
var SS = d(xS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chevron-left.js
function CS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m13.3 17.3-4.6-4.6a.9.9 0 0 1-.213-.325A1.1 1.1 0 0 1 8.425 12q0-.2.062-.375A.9.9 0 0 1 8.7 11.3l4.6-4.6a.95.95 0 0 1 .7-.275q.425 0 .7.275a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7L10.8 12l3.9 3.9a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275" })
	});
}
CS.displayName = "ChevronLeftIcon";
var wS = d(CS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chevron-right.js
function TS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M8.7 17.3a.95.95 0 0 1-.275-.7q0-.425.275-.7l3.9-3.9-3.9-3.9a.95.95 0 0 1-.275-.7q0-.425.275-.7a.95.95 0 0 1 .7-.275q.425 0 .7.275l4.6 4.6q.15.15.213.325.062.175.062.375t-.062.375a.9.9 0 0 1-.213.325l-4.6 4.6a.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275" })
	});
}
TS.displayName = "ChevronRightIcon";
var ES = d(TS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chevron-up.js
function DS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m12 10.775-3.9 3.9a.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275.95.95 0 0 1-.275-.7q0-.425.275-.7l4.6-4.6q.15-.15.325-.212Q11.8 8.4 12 8.4t.375.063a.9.9 0 0 1 .325.212l4.6 4.6a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275z" })
	});
}
DS.displayName = "ChevronUpIcon";
var OS = d(DS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/close.js
function kS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M6.293 6.293a1 1 0 0 1 1.414 0L12 10.586l4.293-4.293a1 1 0 1 1 1.414 1.414L13.414 12l4.293 4.293a1 1 0 0 1-1.414 1.414L12 13.414l-4.293 4.293a1 1 0 0 1-1.414-1.414L10.586 12 6.293 7.707a1 1 0 0 1 0-1.414" })
	});
}
kS.displayName = "CloseIcon";
var AS = d(kS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/collapse-all.js
function jS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m12 16.975-3.9 3.9a.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275.95.95 0 0 1-.275-.7q0-.425.275-.7l3.875-3.875q.575-.575 1.425-.575t1.425.575l3.875 3.875a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275zm0-9.8 3.9-3.9A.95.95 0 0 1 16.6 3q.425 0 .7.275a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7L13.425 8.55q-.575.575-1.425.575t-1.425-.575L6.7 4.675a.95.95 0 0 1-.275-.7q0-.425.275-.7A.95.95 0 0 1 7.4 3q.425 0 .7.275z" })
	});
}
jS.displayName = "CollapseAllIcon";
var MS = d(jS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/collapse.js
function NS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 11.034a1 1 0 0 0 .29.702l.005.005c.18.18.43.29.705.29h8a1 1 0 0 0 0-2h-5.586L22 3.445a1 1 0 0 0-1.414-1.414L14 8.617V3.031a1 1 0 1 0-2 0zm0 1.963a1 1 0 0 0-.29-.702l-.005-.004A1 1 0 0 0 11 12H3a1 1 0 1 0 0 2h5.586L2 20.586A1 1 0 1 0 3.414 22L10 15.414V21a1 1 0 0 0 2 0z" })
	});
}
NS.displayName = "CollapseIcon";
var PS = d(NS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/delete.js
function FS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M7 21q-.824 0-1.412-.587A1.93 1.93 0 0 1 5 19V6a.97.97 0 0 1-.713-.287A.97.97 0 0 1 4 5q0-.424.287-.713A.97.97 0 0 1 5 4h4q0-.424.287-.712A.97.97 0 0 1 10 3h4q.424 0 .713.288Q15 3.575 15 4h4q.424 0 .712.287Q20 4.576 20 5t-.288.713A.97.97 0 0 1 19 6v13q0 .824-.587 1.413A1.93 1.93 0 0 1 17 21zM7 6v13h10V6zm2 10q0 .424.287.712Q9.576 17 10 17t.713-.288A.97.97 0 0 0 11 16V9a.97.97 0 0 0-.287-.713A.97.97 0 0 0 10 8a.97.97 0 0 0-.713.287A.97.97 0 0 0 9 9zm4 0q0 .424.287.712.288.288.713.288.424 0 .713-.288A.97.97 0 0 0 15 16V9a.97.97 0 0 0-.287-.713A.97.97 0 0 0 14 8a.97.97 0 0 0-.713.287A.97.97 0 0 0 13 9z" })
	});
}
FS.displayName = "DeleteIcon";
var IS = d(FS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/devices.js
function LS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M3.5 20q-.625 0-1.062-.437A1.45 1.45 0 0 1 2 18.5q0-.625.438-1.062A1.45 1.45 0 0 1 3.5 17H4V6q0-.824.588-1.412A1.93 1.93 0 0 1 6 4h14q.424 0 .712.287Q21 4.576 21 5t-.288.713A.97.97 0 0 1 20 6H6v11h4.5q.624 0 1.063.438.437.437.437 1.062t-.437 1.063A1.45 1.45 0 0 1 10.5 20zM15 20a.97.97 0 0 1-.713-.288A.97.97 0 0 1 14 19V9q0-.424.287-.713A.97.97 0 0 1 15 8h6q.424 0 .712.287Q22 8.576 22 9v10q0 .424-.288.712A.97.97 0 0 1 21 20zm1-3h4v-7h-4z" })
	});
}
LS.displayName = "DevicesIcon";
var RS = d(LS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/dial-pad.js
function zS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 18.6c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8M6.6 2.4c-.99 0-1.8.81-1.8 1.8S5.61 6 6.6 6s1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m0 5.4c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m0 5.4c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8M17.4 6c.99 0 1.8-.81 1.8-1.8s-.81-1.8-1.8-1.8-1.8.81-1.8 1.8.81 1.8 1.8 1.8M12 13.2c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m5.4 0c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m0-5.4c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m-5.4 0c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m0-5.4c-.99 0-1.8.81-1.8 1.8S11.01 6 12 6s1.8-.81 1.8-1.8-.81-1.8-1.8-1.8" })
	});
}
zS.displayName = "DialPadIcon";
var BS = d(zS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/document.js
function VS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M9 18h6q.424 0 .713-.288A.97.97 0 0 0 16 17a.97.97 0 0 0-.287-.712A.97.97 0 0 0 15 16H9a.97.97 0 0 0-.713.288A.97.97 0 0 0 8 17q0 .424.287.712Q8.576 18 9 18m0-4h6q.424 0 .713-.287A.97.97 0 0 0 16 13a.97.97 0 0 0-.287-.713A.97.97 0 0 0 15 12H9a.97.97 0 0 0-.713.287A.97.97 0 0 0 8 13q0 .424.287.713Q8.576 14 9 14m-3 8q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 20V4q0-.824.588-1.412A1.93 1.93 0 0 1 6 2h7.175a1.98 1.98 0 0 1 1.4.575l4.85 4.85q.275.275.425.638.15.361.15.762V20q0 .824-.587 1.413A1.93 1.93 0 0 1 18 22zm7-14V4H6v16h12V9h-4a.97.97 0 0 1-.713-.287A.97.97 0 0 1 13 8" })
	});
}
VS.displayName = "DocumentIcon";
var HS = d(VS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/download.js
function US(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 15.575q-.2 0-.375-.062a.9.9 0 0 1-.325-.213l-3.6-3.6a.95.95 0 0 1-.275-.7q0-.425.275-.7.274-.275.712-.288t.713.263L11 12.15V5q0-.424.287-.713A.97.97 0 0 1 12 4q.424 0 .713.287Q13 4.576 13 5v7.15l1.875-1.875q.274-.274.713-.263.437.014.712.288a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7l-3.6 3.6q-.15.15-.325.212a1.1 1.1 0 0 1-.375.063M6 20q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 18v-2q0-.424.287-.713A.97.97 0 0 1 5 15q.424 0 .713.287Q6 15.576 6 16v2h12v-2q0-.424.288-.713A.97.97 0 0 1 19 15q.424 0 .712.287.288.288.288.713v2q0 .824-.587 1.413A1.93 1.93 0 0 1 18 20z" })
	});
}
US.displayName = "DownloadIcon";
var WS = d(US);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/drag-list.js
function GS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M5 15a.97.97 0 0 1-.713-.287A.97.97 0 0 1 4 14q0-.424.287-.713A.97.97 0 0 1 5 13h14q.424 0 .712.287.288.288.288.713 0 .424-.288.713A.97.97 0 0 1 19 15zm0-4a.97.97 0 0 1-.713-.287A.97.97 0 0 1 4 10q0-.424.287-.713A.97.97 0 0 1 5 9h14q.424 0 .712.287Q20 9.576 20 10t-.288.713A.97.97 0 0 1 19 11z" })
	});
}
GS.displayName = "DragListIcon";
var KS = d(GS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/edit.js
function qS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", {
			fillRule: "evenodd",
			d: "M15.706 2.637a2 2 0 0 1 2.829 0l2.828 2.828a2 2 0 0 1 0 2.829L9.605 20.052a1 1 0 0 1-.465.263L3.483 21.73a1 1 0 0 1-1.212-1.213l1.414-5.657a1 1 0 0 1 .263-.465zm1.224 7.262L14.102 7.07l-8.544 8.544-.943 3.771 3.771-.943z",
			clipRule: "evenodd"
		})
	});
}
qS.displayName = "EditIcon";
var JS = d(qS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/email-solid.js
function YS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m0 5.111a1 1 0 0 0 .514.874l7 3.89a1 1 0 0 0 .972 0l7-3.89a1 1 0 1 0-.972-1.748L12 11.856 5.486 8.237A1 1 0 0 0 4 9.111" })
	});
}
YS.displayName = "EmailSolidIcon";
var XS = d(YS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/error-solid.js
function ZS(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 17q.424 0 .713-.288A.97.97 0 0 0 13 16a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 15a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 16q0 .424.287.712.288.288.713.288m0-4q.424 0 .713-.287A.97.97 0 0 0 13 12V8a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 7a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 8v4q0 .424.287.713.288.287.713.287m0 9a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22" })
	});
}
ZS.displayName = "ErrorSolidIcon";
var QS = d(ZS);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/error.js
function $S(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 17q.424 0 .713-.288A.97.97 0 0 0 13 16a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 15a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 16q0 .424.287.712.288.288.713.288m0-4q.424 0 .713-.287A.97.97 0 0 0 13 12V8a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 7a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 8v4q0 .424.287.713.288.287.713.287m0 9a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12t2.325 5.675T12 20" })
	});
}
$S.displayName = "ErrorIcon";
var eC = d($S);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/expand-all.js
function tC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m12 19.2 3.9-3.9a.95.95 0 0 1 .7-.275q.425 0 .7.275a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7l-3.875 3.875q-.575.575-1.425.575t-1.425-.575L6.7 16.7a.95.95 0 0 1-.275-.7q0-.425.275-.7a.95.95 0 0 1 .7-.275q.425 0 .7.275zm0-14.25-3.9 3.9a.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275.95.95 0 0 1-.275-.7q0-.425.275-.7l3.875-3.875Q11.15 3 12 3t1.425.575L17.3 7.45a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275z" })
	});
}
tC.displayName = "ExpandAllIcon";
var nC = d(tC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/expand.js
function rC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M21 3.997a1 1 0 0 0-.29-.702l-.005-.004A1 1 0 0 0 20 3h-8a1 1 0 1 0 0 2h5.586L5 17.586V12a1 1 0 1 0-2 0v8.003a1 1 0 0 0 .29.702l.005.004c.18.18.43.291.705.291h8a1 1 0 1 0 0-2H6.414L19 6.414V12a1 1 0 1 0 2 0z" })
	});
}
rC.displayName = "ExpandIcon";
var iC = d(rC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/explore.js
function aC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 13a.97.97 0 0 1-.713-.287A.97.97 0 0 1 11 12q0-.424.287-.713A.97.97 0 0 1 12 11q.424 0 .713.287.287.288.287.713 0 .424-.287.713A.97.97 0 0 1 12 13m0 9a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12t2.325 5.675T12 20m0 0q-3.35 0-5.675-2.325T4 12t2.325-5.675T12 4t5.675 2.325T20 12t-2.325 5.675T12 20m1.675-5.85q.15-.075.275-.2t.2-.275l2.925-6.25q.125-.25-.062-.437-.188-.188-.438-.063l-6.25 2.925q-.15.075-.275.2t-.2.275l-2.925 6.25q-.125.25.063.438.186.186.437.062z" })
	});
}
aC.displayName = "ExploreIcon";
var oC = d(aC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/favourite.js
function sC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M13.905 9.378 12 5.52l-1.905 3.86-4.259.618 3.082 3.004-.727 4.242L12 15.24l3.81 2.003-.728-4.242 3.082-3.004zM8.767 7.55l2.336-4.733a1 1 0 0 1 1.794 0l2.336 4.733 5.223.76a1 1 0 0 1 .555 1.705L17.23 13.7l.892 5.202a1 1 0 0 1-1.45 1.054L12 17.5l-4.672 2.456a1 1 0 0 1-1.451-1.054l.892-5.202-3.78-3.685a1 1 0 0 1 .555-1.706z" })
	});
}
sC.displayName = "FavouriteIcon";
var cC = d(sC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/file-error.js
function lC(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M6 22q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 20V4q0-.824.588-1.412A1.93 1.93 0 0 1 6 2h7.175a1.98 1.98 0 0 1 1.4.575l4.85 4.85q.275.275.425.638.15.361.15.762v3.516A6 6 0 0 0 18 12V9h-4a.97.97 0 0 1-.713-.287A.97.97 0 0 1 13 8V4H6v16h6.341c.264.745.67 1.423 1.187 2z" }), /*#__PURE__*/ D("path", { d: "M18 14a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0v-3a1 1 0 0 1 1-1m-1 7a1 1 0 1 1 2 0 1 1 0 0 1-2 0" })]
	});
}
lC.displayName = "FileErrorIcon";
var uC = d(lC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/history.js
function dC(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M18.93 8A8 8 0 1 1 4 12a1 1 0 1 0-2 0c0 5.523 4.477 10 10 10s10-4.477 10-10a10 10 0 0 0-.832-4A10 10 0 0 0 12 2a9.99 9.99 0 0 0-8 3.999V4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1h4a1 1 0 0 0 0-2H5.755A7.99 7.99 0 0 1 12 4a8 8 0 0 1 6.93 4" }), /*#__PURE__*/ D("path", { d: "M13 8a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l2.83 2.83a1 1 0 0 0 1.414-1.414L13 11.586z" })]
	});
}
dC.displayName = "HistoryIcon";
var fC = d(dC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/home.js
function pC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", {
			fillRule: "evenodd",
			d: "M16 11v8h3V9.177l-7-3.889-7 3.889V19h3v-8zm-6 10H5a2 2 0 0 1-2-2V9.177a2 2 0 0 1 1.029-1.748l7-3.89a2 2 0 0 1 1.942 0l7 3.89A2 2 0 0 1 21 9.177V19a2 2 0 0 1-2 2h-5v-8h-4z",
			clipRule: "evenodd"
		})
	});
}
pC.displayName = "HomeIcon";
var mC = d(pC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/image-error.js
function hC(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M5 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.803a6 6 0 0 1-.72-2H5v-3.172l4-4 3.585 3.585a6 6 0 0 1 1.172-1.656l-3.343-3.343a2 2 0 0 0-2.828 0L5 13V5h14v7.083c.718.12 1.393.368 2 .72V5a2 2 0 0 0-2-2z" }), /*#__PURE__*/ D("path", { d: "M17 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0m1 5a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0v-3a1 1 0 0 1 1-1m-1 7a1 1 0 1 1 2 0 1 1 0 0 1-2 0" })]
	});
}
hC.displayName = "ImageErrorIcon";
var gC = d(hC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/info.js
function _C(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M11.288 7.288A.97.97 0 0 1 12 7q.424 0 .713.287Q13 7.576 13 8t-.287.713A.97.97 0 0 1 12 9a.97.97 0 0 1-.713-.287A.97.97 0 0 1 11 8q0-.424.287-.713m.001 4.001A.97.97 0 0 1 12 11q.424 0 .713.287.287.288.287.713v4q0 .424-.287.712A.97.97 0 0 1 12 17a.97.97 0 0 1-.713-.288A.97.97 0 0 1 11 16v-4q0-.424.287-.713" }), /*#__PURE__*/ D("path", {
			fillRule: "evenodd",
			d: "M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-2 0a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
			clipRule: "evenodd"
		})]
	});
}
_C.displayName = "InfoIcon";
var vC = d(_C);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/inline-code.js
function yC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M14.958 5.62a1 1 0 0 0-1.916-.574l-4 13.333a1 1 0 0 0 1.916.575zM5.974 7.232a1 1 0 0 0-1.409.128l-3.333 4a1 1 0 0 0 0 1.28l3.333 4a1 1 0 1 0 1.537-1.28L3.302 12l2.8-3.36a1 1 0 0 0-.128-1.408m12.053 0a1 1 0 0 1 1.408.128l3.333 4a1 1 0 0 1 0 1.28l-3.333 4a1 1 0 1 1-1.537-1.28l2.8-3.36-2.8-3.36a1 1 0 0 1 .128-1.408" })
	});
}
yC.displayName = "InlineCodeIcon";
var bC = d(yC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/leave.js
function xC(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M14 13q.424 0 .713-.287A.97.97 0 0 0 15 12a.97.97 0 0 0-.287-.713A.97.97 0 0 0 14 11a.97.97 0 0 0-.713.287A.97.97 0 0 0 13 12q0 .424.287.713.288.287.713.287" }), /*#__PURE__*/ D("path", { d: "M10.385 21.788A1 1 0 0 1 10 21V3a1.003 1.003 0 0 1 1.242-.97l8 2A1 1 0 0 1 20 5v14a1 1 0 0 1-.758.97l-8 2a1 1 0 0 1-.857-.182M18 5.781l-6-1.5v15.438l6-1.5zM9 6H7v12h2v2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2z" })]
	});
}
xC.displayName = "LeaveIcon";
var SC = d(xC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/link.js
function CC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 19.071q-1.467 1.467-3.536 1.467-2.067 0-3.535-1.467t-1.467-3.535q0-2.07 1.467-3.536L7.05 9.879q.3-.3.707-.3t.707.3.301.707-.3.707l-2.122 2.121a2.9 2.9 0 0 0-.884 2.122q0 1.237.884 2.12.884.885 2.121.885t2.122-.884l2.121-2.121q.3-.3.707-.3t.707.3.3.707q0 .405-.3.707zm-1.414-4.243q-.3.3-.707.301a.97.97 0 0 1-.707-.3q-.3-.3-.301-.708 0-.405.3-.707l4.243-4.242q.3-.3.707-.3t.707.3.3.707-.3.707zm6.364-.707q-.3.3-.707.3a.97.97 0 0 1-.707-.3q-.3-.3-.301-.707 0-.405.3-.707l2.122-2.121q.884-.885.884-2.121 0-1.238-.884-2.122a2.9 2.9 0 0 0-2.121-.884q-1.237 0-2.122.884l-2.121 2.122q-.3.3-.707.3a.97.97 0 0 1-.707-.3q-.3-.3-.3-.708 0-.405.3-.707L12 4.93q1.467-1.467 3.536-1.467t3.535 1.467 1.467 3.536T19.071 12z" })
	});
}
CC.displayName = "LinkIcon";
var wC = d(CC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/lock-solid.js
function TC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M6 22q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 20V10q0-.825.588-1.412A1.93 1.93 0 0 1 6 8h1V6q0-2.075 1.463-3.537Q9.926 1 12 1q2.075 0 3.537 1.463Q17 3.925 17 6v2h1q.824 0 1.413.588Q20 9.175 20 10v10q0 .824-.587 1.413A1.93 1.93 0 0 1 18 22zM9 8h6V6q0-1.25-.875-2.125A2.9 2.9 0 0 0 12 3q-1.25 0-2.125.875A2.9 2.9 0 0 0 9 6z" })
	});
}
TC.displayName = "LockSolidIcon";
var EC = d(TC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/lock.js
function DC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M6 22q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 20V10q0-.825.588-1.412A1.93 1.93 0 0 1 6 8h1V6q0-2.075 1.463-3.537Q9.926 1 12 1q2.075 0 3.537 1.463Q17 3.925 17 6v2h1q.824 0 1.413.588Q20 9.175 20 10v10q0 .824-.587 1.413A1.93 1.93 0 0 1 18 22zm0-2h12V10H6zM9 8h6V6q0-1.25-.875-2.125A2.9 2.9 0 0 0 12 3q-1.25 0-2.125.875A2.9 2.9 0 0 0 9 6z" })
	});
}
DC.displayName = "LockIcon";
var OC = d(DC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/mark-as-read.js
function kC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M21.324 9.13c0-.66-.339-1.237-.862-1.558l-7.37-4.318a1.81 1.81 0 0 0-1.851 0L3.87 7.572C3.348 7.892 3 8.47 3 9.13v9.167c0 1.008.825 1.833 1.833 1.833H19.5a1.84 1.84 0 0 0 1.833-1.833zm-10.129 3.978-6.6-4.124 6.646-3.896a1.81 1.81 0 0 1 1.851 0l6.646 3.896-6.6 4.124a1.85 1.85 0 0 1-1.943 0" })
	});
}
kC.displayName = "MarkAsReadIcon";
var AC = d(kC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/mark-as-unread.js
function jC(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M20 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4" }), /*#__PURE__*/ D("path", {
			fillRule: "evenodd",
			d: "M17 5H5a2 2 0 0 0-2 2v10.4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7.83a3 3 0 0 1-2 0q-.316-.113-.595-.288L12 11.89 5 7.138V7h12.764A3 3 0 0 1 17 5m-4.438 8.927L19 9.555V17.4H5V9.555l6.438 4.372a1 1 0 0 0 1.124 0",
			clipRule: "evenodd"
		})]
	});
}
jC.displayName = "MarkAsUnreadIcon";
var MC = d(jC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/mention.js
function NC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 4a8 8 0 1 0 0 16 1 1 0 1 1 0 2C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10v1.5a3.5 3.5 0 0 1-6.396 1.966A5 5 0 1 1 17 12v1.5a1.5 1.5 0 0 0 3 0V12a8 8 0 0 0-8-8m3 8a3 3 0 1 0-6 0 3 3 0 0 0 6 0" })
	});
}
NC.displayName = "MentionIcon";
var PC = d(NC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/minus.js
function FC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M6 13a.97.97 0 0 1-.713-.287A.97.97 0 0 1 5 12q0-.424.287-.713A.97.97 0 0 1 6 11h12q.424 0 .712.287.288.288.288.713 0 .424-.288.713A.97.97 0 0 1 18 13z" })
	});
}
FC.displayName = "MinusIcon";
var IC = d(FC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/notifications-off-solid.js
function LC(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "m4.917 2.083 17 17a1 1 0 0 1-1.414 1.414L19.006 19H4.414c-.89 0-1.337-1.077-.707-1.707L5 16v-6s0-2.034 1.096-3.91L3.504 3.498a1 1 0 0 1 1.414-1.414M19 13.35 9.136 3.484C9.93 3.181 10.874 3 12 3c7 0 7 7 7 7z" }), /*#__PURE__*/ D("path", { d: "M10 20h4a2 2 0 0 1-4 0" })]
	});
}
LC.displayName = "NotificationsOffSolidIcon";
var RC = d(LC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/notifications-solid.js
function zC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M20.293 17.293c.63.63.184 1.707-.707 1.707H4.414c-.89 0-1.337-1.077-.707-1.707L5 16v-6s0-7 7-7 7 7 7 7v6zM12 22a2 2 0 0 1-2-2h4a2 2 0 0 1-2 2" })
	});
}
zC.displayName = "NotificationsSolidIcon";
var BC = d(zC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/overflow-horizontal.js
function VC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M6 14q-.824 0-1.412-.588A1.93 1.93 0 0 1 4 12q0-.825.588-1.412A1.93 1.93 0 0 1 6 10q.824 0 1.412.588Q8 11.175 8 12t-.588 1.412A1.93 1.93 0 0 1 6 14m6 0q-.825 0-1.412-.588A1.93 1.93 0 0 1 10 12q0-.825.588-1.412A1.93 1.93 0 0 1 12 10q.825 0 1.412.588Q14 11.175 14 12t-.588 1.412A1.93 1.93 0 0 1 12 14m6 0q-.824 0-1.413-.588A1.93 1.93 0 0 1 16 12q0-.825.587-1.412A1.93 1.93 0 0 1 18 10q.824 0 1.413.588Q20 11.175 20 12t-.587 1.412A1.93 1.93 0 0 1 18 14" })
	});
}
VC.displayName = "OverflowHorizontalIcon";
var HC = d(VC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/pin-solid.js
function UC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M5.769 2.857A.5.5 0 0 1 6.119 2h11.762a.5.5 0 0 1 .35.857L16.15 4.9a.5.5 0 0 0-.15.357v4.487a.5.5 0 0 0 .15.356l3.7 3.644a.5.5 0 0 1 .15.356v1.4a.5.5 0 0 1-.5.5H13v6a1 1 0 1 1-2 0v-6H4.5a.5.5 0 0 1-.5-.5v-1.4a.5.5 0 0 1 .15-.356l3.7-3.644A.5.5 0 0 0 8 9.744V5.257a.5.5 0 0 0-.15-.357z" })
	});
}
UC.displayName = "PinSolidIcon";
var WC = d(UC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/pin.js
function GC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", {
			fillRule: "evenodd",
			d: "M6.119 2a.5.5 0 0 0-.35.857L7.85 4.9a.5.5 0 0 1 .15.357v4.487a.5.5 0 0 1-.15.356l-3.7 3.644A.5.5 0 0 0 4 14.1v1.4a.5.5 0 0 0 .5.5H11v6a1 1 0 1 0 2 0v-6h6.5a.5.5 0 0 0 .5-.5v-1.4a.5.5 0 0 0-.15-.356l-3.7-3.644a.5.5 0 0 1-.15-.356V5.257a.5.5 0 0 1 .15-.357l2.081-2.043a.5.5 0 0 0-.35-.857zM10 4h4v5.744a2.5 2.5 0 0 0 .746 1.781L17.26 14H6.74l2.514-2.475A2.5 2.5 0 0 0 10 9.744z",
			clipRule: "evenodd"
		})
	});
}
GC.displayName = "PinIcon";
var KC = d(GC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/plus.js
function qC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M11 13H6a.97.97 0 0 1-.713-.287A.97.97 0 0 1 5 12q0-.424.287-.713A.97.97 0 0 1 6 11h5V6q0-.424.287-.713A.97.97 0 0 1 12 5q.424 0 .713.287Q13 5.576 13 6v5h5q.424 0 .712.287.288.288.288.713 0 .424-.288.713A.97.97 0 0 1 18 13h-5v5q0 .424-.287.712A.97.97 0 0 1 12 19a.97.97 0 0 1-.713-.288A.97.97 0 0 1 11 18z" })
	});
}
qC.displayName = "PlusIcon";
var JC = d(qC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/preferences.js
function YC(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", {
			fillRule: "evenodd",
			d: "M6.5 2h11a4.5 4.5 0 1 1 0 9h-11a4.5 4.5 0 0 1 0-9m0 2h7.258A4.5 4.5 0 0 0 13 6.5c0 .925.28 1.785.758 2.5H6.5a2.5 2.5 0 0 1 0-5M15 6.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0m-13 11A4.5 4.5 0 0 1 6.5 13h11a4.5 4.5 0 1 1 0 9h-11q-.233 0-.46-.023A4.5 4.5 0 0 1 2 17.5m8.242-2.5H17.5a2.5 2.5 0 0 1 0 5h-7.258A4.5 4.5 0 0 0 11 17.5c0-.925-.28-1.785-.758-2.5M6.5 15a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",
			clipRule: "evenodd"
		})
	});
}
YC.displayName = "PreferencesIcon";
var XC = d(YC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/reaction-add.js
function ZC(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M14.74 2.38C13.87 2.133 12.95 2 12 2 6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10c0-.95-.133-1.87-.38-2.74a5 5 0 0 1-1.886.687 8 8 0 1 1-5.68-5.68c.1-.684.339-1.323.687-1.887" }), /*#__PURE__*/ D("path", { d: "M15.536 14.121a1 1 0 0 1 0 1.415A5 5 0 0 1 12 17c-1.38 0-2.632-.56-3.535-1.464a1 1 0 1 1 1.414-1.415A3 3 0 0 0 12 15c.829 0 1.577-.335 2.121-.879a1 1 0 0 1 1.415 0M8.5 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m8.5-1.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0M18 6h-1a.97.97 0 0 1-.712-.287A.97.97 0 0 1 16 5q0-.424.288-.713A.97.97 0 0 1 17 4h1V3q0-.424.288-.712A.97.97 0 0 1 19 2q.424 0 .712.288Q20 2.575 20 3v1h1q.424 0 .712.287Q22 4.576 22 5t-.288.713A.97.97 0 0 1 21 6h-1v1q0 .424-.288.713A.97.97 0 0 1 19 8a.97.97 0 0 1-.712-.287A.97.97 0 0 1 18 7z" })]
	});
}
ZC.displayName = "ReactionAddIcon";
var QC = d(ZC);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/reaction.js
function $C(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M15.536 15.536a1 1 0 0 0-1.415-1.415 3 3 0 0 1-2.12.879 3 3 0 0 1-2.122-.879 1 1 0 1 0-1.414 1.415A5 5 0 0 0 12 17c1.38 0 2.632-.56 3.536-1.464M10 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m5.5 1.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" }), /*#__PURE__*/ D("path", { d: "M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-2 0a8 8 0 1 0-16 0 8 8 0 0 0 16 0" })]
	});
}
$C.displayName = "ReactionIcon";
var ew = d($C);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/reply.js
function tw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M9.405 5.708c.39-.39.39-1.025 0-1.416a.996.996 0 0 0-1.412 0L3.294 9.006a1.004 1.004 0 0 0 0 1.416l4.699 4.714a.996.996 0 0 0 1.412 0c.39-.39.39-1.025 0-1.416l-3.043-3.053h9.153c1.887 0 3.485 1.604 3.485 3.666C19 16.396 17.402 18 15.515 18h-2.093a1 1 0 1 0 0 2h2.093C18.58 20 21 17.425 21 14.333s-2.419-5.666-5.485-5.666H6.456z" })
	});
}
tw.displayName = "ReplyIcon";
var nw = d(tw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/restart.js
function rw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M18.93 8A8 8 0 1 1 4 12a1 1 0 1 0-2 0c0 5.523 4.477 10 10 10s10-4.477 10-10a10 10 0 0 0-.832-4A10 10 0 0 0 12 2a9.99 9.99 0 0 0-8 3.999V4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1h4a1 1 0 0 0 0-2H5.755A7.99 7.99 0 0 1 12 4a8 8 0 0 1 6.93 4" })
	});
}
rw.displayName = "RestartIcon";
var iw = d(rw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/room.js
function aw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m8.566 17-.944 4.094q-.086.406-.372.656t-.687.25q-.543 0-.887-.469a1.18 1.18 0 0 1-.2-1.031l.801-3.5H3.158q-.572 0-.916-.484a1.27 1.27 0 0 1-.2-1.078 1.12 1.12 0 0 1 1.116-.938H6.85l1.145-5h-3.12q-.57 0-.915-.484a1.27 1.27 0 0 1-.2-1.078A1.12 1.12 0 0 1 4.875 7h3.691l.945-4.094q.085-.406.372-.656.286-.25.686-.25.544 0 .887.469.345.468.2 1.031l-.8 3.5h4.578l.944-4.094q.085-.406.372-.656.286-.25.687-.25.543 0 .887.469t.2 1.031L17.723 7h3.119q.573 0 .916.484.343.485.2 1.079a1.12 1.12 0 0 1-1.116.937H17.15l-1.145 5h3.12q.57 0 .915.484.343.485.2 1.079a1.12 1.12 0 0 1-1.116.937h-3.691l-.944 4.094q-.087.406-.373.656t-.686.25q-.544 0-.887-.469a1.18 1.18 0 0 1-.2-1.031l.8-3.5zm.573-2.5h4.578l1.144-5h-4.578z" })
	});
}
aw.displayName = "RoomIcon";
var ow = d(aw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/search.js
function sw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M15.05 16.463a7.5 7.5 0 1 1 1.414-1.414l3.243 3.244a1 1 0 0 1-1.414 1.414zM16 10.5a5.5 5.5 0 1 0-11 0 5.5 5.5 0 0 0 11 0" })
	});
}
sw.displayName = "SearchIcon";
var cw = d(sw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/section.js
function lw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M16 7a.97.97 0 0 0-.713.287A.97.97 0 0 0 15 8q0 .424.287.713Q15.576 9 16 9t.712-.287A.97.97 0 0 0 17 8a.97.97 0 0 0-.288-.713A.97.97 0 0 0 16 7m0 4a.97.97 0 0 0-.713.287A.97.97 0 0 0 15 12q0 .424.287.713.288.287.713.287.424 0 .712-.287A.97.97 0 0 0 17 12a.97.97 0 0 0-.288-.713A.97.97 0 0 0 16 11m0 4a.97.97 0 0 0-.713.287A.97.97 0 0 0 15 16q0 .424.287.712.288.288.713.288.424 0 .712-.288A.97.97 0 0 0 17 16a.97.97 0 0 0-.288-.713A.97.97 0 0 0 16 15m-4-8H8a.97.97 0 0 0-.713.287A.97.97 0 0 0 7 8q0 .424.287.713Q7.576 9 8 9h4q.424 0 .713-.287A.97.97 0 0 0 13 8a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 7m0 4H8a.97.97 0 0 0-.713.287A.97.97 0 0 0 7 12q0 .424.287.713Q7.576 13 8 13h4q.424 0 .713-.287A.97.97 0 0 0 13 12a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 11m0 4H8a.97.97 0 0 0-.713.287A.97.97 0 0 0 7 16q0 .424.287.712Q7.576 17 8 17h4q.424 0 .713-.288A.97.97 0 0 0 13 16a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 15m7-12q.824 0 1.413.587Q21 4.176 21 5v14q0 .824-.587 1.413A1.93 1.93 0 0 1 19 21H5q-.824 0-1.412-.587A1.93 1.93 0 0 1 3 19V5q0-.824.587-1.412A1.93 1.93 0 0 1 5 3zm0 2H5v14h14z" })
	});
}
lw.displayName = "SectionIcon";
var uw = d(lw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/send-solid.js
function dw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m21.211 12.895-16.14 8.07c-.785.392-1.658-.342-1.406-1.182L5.7 13h6.55a1 1 0 1 0 0-2H5.7L3.665 4.217c-.252-.84.621-1.574 1.405-1.182l16.141 8.07a1 1 0 0 1 0 1.79" })
	});
}
dw.displayName = "SendSolidIcon";
var fw = d(dw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/settings.js
function pw(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0m-2 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0" }), /*#__PURE__*/ D("path", { d: "M11.312 2h1.376A2.31 2.31 0 0 1 15 4.312v.247l.002.003c.01.014.031.033.064.047.03.013.056.013.07.01h.002l.177-.177a2.31 2.31 0 0 1 3.27 0l.973.974a2.31 2.31 0 0 1 0 3.269l-.177.177v.003a.13.13 0 0 0 .01.07.15.15 0 0 0 .047.063l.003.002h.247A2.31 2.31 0 0 1 22 11.312v1.376A2.31 2.31 0 0 1 19.688 15h-.247l-.003.002a.15.15 0 0 0-.047.064.13.13 0 0 0-.01.07v.002l.177.177a2.31 2.31 0 0 1 0 3.27l-.974.973a2.31 2.31 0 0 1-3.269 0l-.177-.177h-.003a.13.13 0 0 0-.07.01.15.15 0 0 0-.063.047l-.002.003v.247A2.31 2.31 0 0 1 12.688 22h-1.376A2.31 2.31 0 0 1 9 19.688v-.247l-.002-.003a.15.15 0 0 0-.064-.047.13.13 0 0 0-.07-.01h-.002l-.177.177a2.31 2.31 0 0 1-3.27 0l-.973-.974a2.31 2.31 0 0 1 0-3.269l.177-.177v-.003a.14.14 0 0 0-.01-.07.15.15 0 0 0-.047-.063L4.559 15h-.247A2.31 2.31 0 0 1 2 12.688v-1.376A2.31 2.31 0 0 1 4.312 9h.247l.003-.002a.15.15 0 0 0 .047-.064.14.14 0 0 0 .01-.07v-.002l-.177-.177a2.31 2.31 0 0 1 0-3.27l.974-.973a2.31 2.31 0 0 1 3.269 0l.177.177h.003a.14.14 0 0 0 .07-.01.15.15 0 0 0 .063-.047L9 4.559v-.247A2.31 2.31 0 0 1 11.312 2M11 4.312v.257c0 .893-.59 1.593-1.299 1.887-.716.297-1.622.21-2.248-.418l-.182-.182a.31.31 0 0 0-.441 0l-.974.974a.31.31 0 0 0 0 .44l.182.183c.627.626.715 1.531.418 2.248C6.162 10.41 5.462 11 4.569 11h-.257a.31.31 0 0 0-.312.312v1.376c0 .172.14.312.312.312h.257c.893 0 1.593.59 1.887 1.299.297.716.21 1.622-.418 2.248l-.182.182a.31.31 0 0 0 0 .441l.974.973a.31.31 0 0 0 .44 0l.183-.181c.626-.627 1.532-.715 2.248-.418.709.294 1.299.994 1.299 1.887v.257c0 .172.14.312.312.312h1.376c.172 0 .312-.14.312-.312v-.257c0-.893.59-1.593 1.299-1.887.716-.297 1.622-.21 2.249.418l.181.181c.122.122.32.122.441 0l.973-.973a.31.31 0 0 0 0-.44l-.181-.183c-.627-.626-.715-1.532-.418-2.248.294-.709.994-1.299 1.887-1.299h.257c.172 0 .312-.14.312-.312v-1.376a.31.31 0 0 0-.312-.312h-.257c-.893 0-1.593-.59-1.887-1.299-.297-.717-.21-1.622.418-2.248l.181-.182a.31.31 0 0 0 0-.441l-.973-.974a.31.31 0 0 0-.44 0l-.183.182c-.626.627-1.532.715-2.248.418C13.59 6.162 13 5.462 13 4.569v-.257A.31.31 0 0 0 12.688 4h-1.376a.31.31 0 0 0-.312.312" })]
	});
}
pw.displayName = "SettingsIcon";
var mw = d(pw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/sign-out.js
function hw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M9 12.031q0-.424.288-.712A.97.97 0 0 1 10 11.03h7.15l-1.875-1.875a.96.96 0 0 1-.3-.7q0-.4.325-.725a.93.93 0 0 1 .712-.287.98.98 0 0 1 .688.287l3.6 3.6q.15.15.212.325.063.175.063.375 0 .201-.062.375a.9.9 0 0 1-.213.325l-3.6 3.6q-.3.3-.712.288a.98.98 0 0 1-.688-.288 1.02 1.02 0 0 1-.312-.712.93.93 0 0 1 .287-.713l1.875-1.875H10a.97.97 0 0 1-.712-.287A.97.97 0 0 1 9 12.03m-6-7q0-.824.588-1.412A1.93 1.93 0 0 1 5 3.03h6q.424 0 .713.288.287.287.287.712t-.287.713A.97.97 0 0 1 11 5.03H5v14h6q.424 0 .713.288.287.287.287.712t-.287.713a.97.97 0 0 1-.713.287H5q-.824 0-1.412-.587A1.93 1.93 0 0 1 3 19.03z" })
	});
}
hw.displayName = "SignOutIcon";
var gw = d(hw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/threads-solid.js
function _w(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M4 3h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6l-2.293 2.293c-.63.63-1.707.184-1.707-.707V5a2 2 0 0 1 2-2m3 7h10q.424 0 .712-.287A.97.97 0 0 0 18 9a.97.97 0 0 0-.288-.713A.97.97 0 0 0 17 8H7a.97.97 0 0 0-.713.287A.97.97 0 0 0 6 9q0 .424.287.713Q6.576 10 7 10m0 4h6q.424 0 .713-.287A.97.97 0 0 0 14 13a.97.97 0 0 0-.287-.713A.97.97 0 0 0 13 12H7a.97.97 0 0 0-.713.287A.97.97 0 0 0 6 13q0 .424.287.713Q6.576 14 7 14" })
	});
}
_w.displayName = "ThreadsSolidIcon";
var vw = d(_w);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/threads.js
function yw(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M7 10a.97.97 0 0 1-.713-.287A.97.97 0 0 1 6 9q0-.424.287-.713A.97.97 0 0 1 7 8h10q.424 0 .712.287Q18 8.576 18 9t-.288.713A.97.97 0 0 1 17 10zm0 4a.97.97 0 0 1-.713-.287A.97.97 0 0 1 6 13q0-.424.287-.713A.97.97 0 0 1 7 12h6q.424 0 .713.287.287.288.287.713 0 .424-.287.713A.97.97 0 0 1 13 14z" }), /*#__PURE__*/ D("path", { d: "M3.707 21.293c-.63.63-1.707.184-1.707-.707V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6zM6 17h14V5H4v13.172l.586-.586A2 2 0 0 1 6 17" })]
	});
}
yw.displayName = "ThreadsIcon";
var bw = d(yw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/unpin.js
function xw(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", {
			fillRule: "evenodd",
			d: "M5.457 2.083a1 1 0 0 0-1.414 1.414L8.04 7.494v2.25a.5.5 0 0 1-.15.356l-3.7 3.644a.5.5 0 0 0-.15.356v1.4a.5.5 0 0 0 .5.5h6.5v6a1 1 0 0 0 2 0v-6h3.506l4.497 4.497a1 1 0 0 0 1.414-1.414zM14.546 14 10.04 9.494v.25a2.5 2.5 0 0 1-.746 1.781L6.78 14z",
			clipRule: "evenodd"
		}), /*#__PURE__*/ D("path", { d: "M14.04 4v3.85l2.015 2.015a.5.5 0 0 1-.015-.12V5.257a.5.5 0 0 1 .15-.357l2.081-2.043a.5.5 0 0 0-.35-.857h-9.73l2 2z" })]
	});
}
xw.displayName = "UnpinIcon";
var Sw = d(xw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/user-add.js
function Cw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M10 12q-1.65 0-2.825-1.175T6 8t1.175-2.825T10 4t2.825 1.175T14 8t-1.175 2.825T10 12m-8 6v-.8q0-.85.438-1.562.437-.713 1.162-1.088a14.8 14.8 0 0 1 3.15-1.163A13.8 13.8 0 0 1 10 13q1.65 0 3.25.387 1.6.388 3.15 1.163.724.375 1.163 1.087Q18 16.35 18 17.2v.8q0 .824-.587 1.413A1.93 1.93 0 0 1 16 20H4q-.824 0-1.412-.587A1.93 1.93 0 0 1 2 18m2 0h12v-.8a.97.97 0 0 0-.5-.85q-1.35-.675-2.725-1.012a11.6 11.6 0 0 0-5.55 0Q5.85 15.675 4.5 16.35a.97.97 0 0 0-.5.85zm6-8q.825 0 1.412-.588Q12 8.826 12 8q0-.824-.588-1.412A1.93 1.93 0 0 0 10 6q-.825 0-1.412.588A1.93 1.93 0 0 0 8 8q0 .825.588 1.412Q9.175 10 10 10m7 1h2v2q0 .424.288.713.287.287.712.287.424 0 .712-.287A.97.97 0 0 0 21 13v-2h2q.424 0 .712-.287A.97.97 0 0 0 24 10a.97.97 0 0 0-.288-.713A.97.97 0 0 0 23 9h-2V7a.97.97 0 0 0-.288-.713A.97.97 0 0 0 20 6a.97.97 0 0 0-.712.287A.97.97 0 0 0 19 7v2h-2a.97.97 0 0 0-.712.287A.97.97 0 0 0 16 10q0 .424.288.713.287.287.712.287" })
	});
}
Cw.displayName = "UserAddIcon";
var ww = d(Cw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/user-profile-solid.js
function Tw(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M12 15q-1.65 0-2.825-1.175T8 11t1.175-2.825T12 7t2.825 1.175T16 11t-1.175 2.825T12 15" }), /*#__PURE__*/ D("path", { d: "M19.528 18.583A9.96 9.96 0 0 0 22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 2.52.933 4.824 2.472 6.583A9.98 9.98 0 0 0 12 22a9.98 9.98 0 0 0 7.528-3.417M8.75 16.388q-1.373.332-2.709.95a8 8 0 1 1 11.918 0 14.7 14.7 0 0 0-2.709-.95A13.8 13.8 0 0 0 12 16q-1.65 0-3.25.387" })]
	});
}
Tw.displayName = "UserProfileSolidIcon";
var Ew = d(Tw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/video-call-declined-solid.js
function Dw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M2 8a4 4 0 0 1 4-4h10a2 2 0 0 1 2 2v4.286l3.35-2.871a1 1 0 0 1 1.65.76v7.65a1 1 0 0 1-1.65.76L18 13.715V18a2 2 0 0 1-2 2H6a4 4 0 0 1-4-4zm10.828 6.828q.3-.3.3-.707 0-.405-.3-.707L11.414 12l1.414-1.414q.3-.3.3-.707t-.3-.707-.707-.301q-.405 0-.707.3L10 10.587 8.586 9.172q-.3-.3-.707-.301-.407 0-.707.3t-.3.708q0 .405.3.707L8.586 12l-1.414 1.414q-.3.3-.3.707t.3.707.707.3q.405 0 .707-.3L10 13.414l1.414 1.414q.3.3.707.3t.707-.3" })
	});
}
Dw.displayName = "VideoCallDeclinedSolidIcon";
var Ow = d(Dw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/video-call-solid.js
function kw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M6 4h10a2 2 0 0 1 2 2v4.286l3.35-2.871a1 1 0 0 1 1.65.76v7.65a1 1 0 0 1-1.65.76L18 13.715V18a2 2 0 0 1-2 2H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4" })
	});
}
kw.displayName = "VideoCallSolidIcon";
var Aw = d(kw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/video-call.js
function jw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M2 8a4 4 0 0 1 4-4h10a2 2 0 0 1 2 2v4.286l3.35-2.871a1 1 0 0 1 1.65.76v7.65a1 1 0 0 1-1.65.76L18 13.715V18a2 2 0 0 1-2 2H6a4 4 0 0 1-4-4zm4-2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10V6zm15 7.652v-3.303L19.073 12z" })
	});
}
jw.displayName = "VideoCallIcon";
var Mw = d(jw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/visibility-off.js
function Nw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m16.1 13.3-1.45-1.45q.225-1.175-.675-2.2t-2.325-.8L10.2 7.4q.424-.2.863-.3A4.2 4.2 0 0 1 12 7q1.875 0 3.188 1.312Q16.5 9.625 16.5 11.5q0 .5-.1.938t-.3.862m3.2 3.15-1.45-1.4a11 11 0 0 0 1.688-1.588A9 9 0 0 0 20.8 11.5q-1.25-2.524-3.588-4.013Q14.875 6 12 6q-.724 0-1.425.1a10 10 0 0 0-1.375.3L7.65 4.85A11.1 11.1 0 0 1 12 4q3.575 0 6.425 1.887T22.7 10.8a.8.8 0 0 1 .1.313q.025.188.025.387a2 2 0 0 1-.125.7 10.9 10.9 0 0 1-3.4 4.25m-.2 5.45-3.5-3.45q-.874.274-1.762.413Q12.95 19 12 19q-3.575 0-6.425-1.887T1.3 12.2a.8.8 0 0 1-.1-.312 3 3 0 0 1 0-.763.8.8 0 0 1 .1-.3Q1.825 9.7 2.55 8.75A13.3 13.3 0 0 1 4.15 7L2.075 4.9a.93.93 0 0 1-.275-.688q0-.412.3-.712a.95.95 0 0 1 .7-.275q.425 0 .7.275l17 17q.275.275.288.688a.93.93 0 0 1-.288.712.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275M5.55 8.4q-.725.65-1.325 1.425A9 9 0 0 0 3.2 11.5q1.25 2.524 3.588 4.012T12 17q.5 0 .975-.062.475-.063.975-.138l-.9-.95q-.274.075-.525.113A3.5 3.5 0 0 1 12 16q-1.875 0-3.187-1.312Q7.5 13.375 7.5 11.5q0-.274.038-.525.037-.25.112-.525z" })
	});
}
Nw.displayName = "VisibilityOffIcon";
var Pw = d(Nw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/visibility-on.js
function Fw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M12 16q1.875 0 3.188-1.312Q16.5 13.375 16.5 11.5t-1.312-3.187T12 7 8.813 8.313 7.5 11.5t1.313 3.188T12 16m0-1.8q-1.125 0-1.912-.787A2.6 2.6 0 0 1 9.3 11.5q0-1.125.787-1.912A2.6 2.6 0 0 1 12 8.8q1.125 0 1.912.787.788.788.788 1.913t-.787 1.912A2.6 2.6 0 0 1 12 14.2m0 4.8q-3.475 0-6.35-1.837Q2.775 15.324 1.3 12.2a.8.8 0 0 1-.1-.312 3 3 0 0 1 0-.775.8.8 0 0 1 .1-.313q1.475-3.125 4.35-4.962Q8.525 4 12 4t6.35 1.838T22.7 10.8a.8.8 0 0 1 .1.313 3 3 0 0 1 0 .774.8.8 0 0 1-.1.313q-1.475 3.125-4.35 4.963Q15.475 19 12 19m0-2a9.54 9.54 0 0 0 5.188-1.488A9.77 9.77 0 0 0 20.8 11.5a9.77 9.77 0 0 0-3.613-4.012A9.54 9.54 0 0 0 12 6a9.55 9.55 0 0 0-5.187 1.487A9.77 9.77 0 0 0 3.2 11.5a9.77 9.77 0 0 0 3.613 4.012A9.54 9.54 0 0 0 12 17" })
	});
}
Fw.displayName = "VisibilityOnIcon";
var Iw = d(Fw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/voice-call-declined-solid.js
function Lw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "M7.623 3.04a1.07 1.07 0 0 1 1.086.929l.542 3.954q.039.27-.038.504a1.1 1.1 0 0 1-.272.427l-1.64 1.64Q7.806 11.5 8.456 12.4c.433.601 1.444 1.697 1.444 1.697.013.012 1.098 1.014 1.696 1.444q.9.65 1.909 1.153l1.64-1.64q.194-.194.426-.27a1.1 1.1 0 0 1 .504-.04l3.953.543q.407.058.67.358.26.301.26.728l.04 3.527q0 .427-.33.756-.33.33-.756.33a16 16 0 0 1-6.57-1.105 16.2 16.2 0 0 1-5.563-3.663 16.1 16.1 0 0 1-3.653-5.573 16.3 16.3 0 0 1-1.116-6.56q0-.426.329-.756Q3.67 3 4.095 3zM20.25 3q.405 0 .707.3.3.301.3.708t-.3.707l-1.414 1.414 1.414 1.414q.3.3.3.707t-.3.707-.707.3-.707-.3l-1.414-1.414-1.414 1.414q-.3.3-.707.3t-.707-.3T15 8.25q0-.406.3-.707l1.415-1.414L15.3 4.715q-.3-.3-.301-.707 0-.407.3-.707t.71-.301q.405 0 .707.3l1.414 1.415L19.543 3.3q.3-.3.707-.301" })
	});
}
Lw.displayName = "VoiceCallDeclinedSolidIcon";
var Rw = d(Lw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/voice-call-solid.js
function zw(e, t) {
	return /*#__PURE__*/ D("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ D("path", { d: "m20.958 16.374.039 3.527q0 .427-.33.756-.33.33-.756.33a16 16 0 0 1-6.57-1.105 16.2 16.2 0 0 1-5.563-3.663 16.1 16.1 0 0 1-3.653-5.573 16.3 16.3 0 0 1-1.115-6.56q0-.427.33-.757T4.095 3l3.528.039a1.07 1.07 0 0 1 1.085.93l.543 3.954q.039.271-.039.504a1.1 1.1 0 0 1-.271.426l-1.64 1.64q.505 1.008 1.154 1.909c.433.6 1.444 1.696 1.444 1.696s1.095 1.01 1.696 1.444q.9.65 1.909 1.153l1.64-1.64q.193-.193.426-.27t.504-.04l3.954.543q.406.059.668.359t.262.727" })
	});
}
zw.displayName = "VoiceCallSolidIcon";
var Bw = d(zw);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_f12947498da91111f4e21fdb52a8ff5e/node_modules/@vector-im/compound-design-tokens/assets/web/icons/volume-on-solid.js
function Vw(e, t) {
	return /*#__PURE__*/ O("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ D("path", { d: "M3 14v-4a2 2 0 0 1 2-2h2l3.293-3.293c.63-.63 1.707-.184 1.707.707v13.172c0 .89-1.077 1.337-1.707.707L7 16H5a2 2 0 0 1-2-2m11.122-5.536a1 1 0 0 1 1.414 0A5 5 0 0 1 17 12c0 1.38-.56 2.632-1.464 3.536a1 1 0 0 1-1.415-1.415 3 3 0 0 0 .88-2.121c0-.829-.335-1.577-.88-2.121a1 1 0 0 1 0-1.415" }), /*#__PURE__*/ D("path", { d: "M16.95 5.636a1 1 0 0 1 1.414 0A8.98 8.98 0 0 1 21 12a8.98 8.98 0 0 1-2.636 6.364 1 1 0 0 1-1.414-1.414A6.98 6.98 0 0 0 19 12a6.98 6.98 0 0 0-2.05-4.95 1 1 0 0 1 0-1.414" })]
	});
}
Vw.displayName = "VolumeOnSolidIcon";
var Hw = d(Vw), Uw = ({ query: e, onChange: t, onEnter: n, onKeyDown: r, inputRef: i, controlsId: a }) => {
	let o = g(Dx);
	_(() => {
		i.current?.focus();
	}, [i]);
	let s = h((e) => {
		e.key === "Enter" ? (n(), e.stopPropagation(), e.preventDefault()) : r(e);
	}, [n, r]), c;
	return c = e ? /* @__PURE__ */ D("button", {
		type: "button",
		onClick: () => t(""),
		title: U("emoji_picker|cancel_search_label"),
		children: /* @__PURE__ */ D(AS, {})
	}) : /* @__PURE__ */ D("span", {
		className: W.searchIcon,
		children: /* @__PURE__ */ D(cw, {})
	}), /* @__PURE__ */ O("div", {
		className: W.search,
		children: [/* @__PURE__ */ D("input", {
			autoFocus: !0,
			type: "text",
			placeholder: U("action|search"),
			"aria-label": U("action|search"),
			value: e,
			onChange: (e) => t(e.target.value),
			onKeyDown: s,
			ref: i,
			"aria-activedescendant": e ? o.state.activeNode?.id : void 0,
			"aria-controls": a,
			"aria-haspopup": "grid",
			"aria-autocomplete": "list"
		}), c]
	});
}, Ww = ({ emoji: e }) => {
	let { unicode: t, label: n, shortcodes: [r] } = e;
	return /* @__PURE__ */ O("div", {
		className: W.footer,
		children: [/* @__PURE__ */ D("div", {
			className: W.previewEmoji,
			children: t
		}), /* @__PURE__ */ O("div", {
			className: W.previewText,
			children: [/* @__PURE__ */ D("div", {
				className: (0, z.default)(W.name, W.previewName),
				children: n
			}), /* @__PURE__ */ D("div", {
				className: W.shortcode,
				children: r
			})]
		})]
	});
};
// src/core/EmojiPicker/RovingButton.tsx
function Gw({ onClick: e, disabled: t, focusOnMouseOver: n, onFocus: r, onMouseOver: i, onKeyDown: a, onKeyUp: o, role: s = "button", children: c, ...l }) {
	let [u, d, f] = Ux(), p = {
		onKeyDown: a,
		onKeyUp: o
	};
	return t ? p["aria-disabled"] = !0 : p = {
		onClick: e,
		onKeyDown: (t) => {
			switch (t.key) {
				case "Enter":
					t.stopPropagation(), t.preventDefault(), e(t);
					break;
				case " ":
					t.stopPropagation(), t.preventDefault();
					break;
				default: a?.(t);
			}
		},
		onKeyUp: (t) => {
			switch (t.key) {
				case "Enter":
					t.stopPropagation(), t.preventDefault();
					break;
				case " ":
					t.stopPropagation(), t.preventDefault(), e(t);
					break;
				default: o?.(t);
			}
		}
	}, /* @__PURE__ */ D("div", {
		...l,
		...p,
		role: s,
		ref: f,
		tabIndex: d ? 0 : -1,
		onFocus: (e) => {
			u(), r?.(e);
		},
		onMouseOver: (e) => {
			n && u(), i?.(e);
		},
		children: c
	});
}
// src/core/EmojiPicker/Emoji.tsx
var Kw = o.memo(function({ onClick: e, onMouseEnter: t, onMouseLeave: n, emoji: r, selectedEmojis: i, disabled: a, id: o, className: s }) {
	let c = i?.has(r.unicode), l = h(() => t(r), [t, r]), u = h(() => n(r), [n, r]);
	return /* @__PURE__ */ D(Gw, {
		id: o,
		onClick: (t) => e(t, r),
		onMouseEnter: l,
		onMouseLeave: u,
		className: s,
		disabled: a || void 0,
		role: i ? "checkbox" : void 0,
		"aria-checked": c,
		focusOnMouseOver: !0,
		children: /* @__PURE__ */ D("div", {
			className: (0, z.default)(W.item, { [W.itemSelected]: c }),
			children: r.unicode
		})
	});
}), qw = [
	"👍",
	"👎",
	"😄",
	"🎉",
	"😕",
	"❤️",
	"🚀",
	"👀"
].map((e) => {
	let t = Pe(e);
	if (!t) throw Error(`Emoji ${e} doesn't exist in emojibase`);
	return t;
}), Jw = ({ selectedEmojis: e, onClick: t, getAction: n }) => {
	let [r, i] = T(void 0), a = h((e) => {
		i(e);
	}, []), s = h(() => {
		i(void 0);
	}, []);
	return /* @__PURE__ */ O("section", {
		className: (0, z.default)(W.footer, W.quick, W.category),
		children: [/* @__PURE__ */ D(fe, {
			as: "h2",
			className: (0, z.default)(W.quickHeader, W.categoryLabel),
			children: r ? /* @__PURE__ */ O(o.Fragment, { children: [/* @__PURE__ */ D("span", {
				className: W.name,
				children: r.label
			}), /* @__PURE__ */ D("span", {
				className: W.shortcode,
				children: r.shortcodes[0]
			})] }) : U("emoji|quick_reactions")
		}), /* @__PURE__ */ D(eS, {
			className: W.list,
			"aria-label": U("emoji|quick_reactions"),
			getAction: n,
			children: qw.map((n) => /* @__PURE__ */ D(Kw, {
				emoji: n,
				onClick: t,
				onMouseEnter: a,
				onMouseLeave: s,
				selectedEmojis: e,
				className: W.itemWrapper
			}, n.hexcode))
		})]
	});
}, Yw = "‍", Xw = [
	{
		id: "recent",
		untranslatedName: dx("emoji|category_frequently_used"),
		emoji: "🕒"
	},
	{
		id: "people",
		untranslatedName: dx("emoji|category_smileys_people"),
		emoji: "😀"
	},
	{
		id: "nature",
		untranslatedName: dx("emoji|category_animals_nature"),
		emoji: "🐕"
	},
	{
		id: "foods",
		untranslatedName: dx("emoji|category_food_drink"),
		emoji: "🍎"
	},
	{
		id: "activity",
		untranslatedName: dx("emoji|category_activities"),
		emoji: "⚽️"
	},
	{
		id: "places",
		untranslatedName: dx("emoji|category_travel_places"),
		emoji: "🚗"
	},
	{
		id: "objects",
		untranslatedName: dx("emoji|category_objects"),
		emoji: "💡"
	},
	{
		id: "symbols",
		untranslatedName: dx("emoji|category_symbols"),
		emoji: "⁉️"
	},
	{
		id: "flags",
		untranslatedName: dx("emoji|category_flags"),
		emoji: "🏁"
	}
], Zw = {
	List: ({ ref: e, ...t }) => /* @__PURE__ */ D("div", {
		...t,
		ref: e,
		className: W.list,
		role: "grid",
		"aria-multiselectable": !0
	}),
	Item: ({ item: e, ...t }) => e.type === "header" ? /* @__PURE__ */ D("div", {
		...t,
		role: "row"
	}) : /* @__PURE__ */ D("div", {
		...t,
		role: "row",
		className: W.row
	})
};
function Qw(e) {
	return Array.from(new Set((e ?? []).map(Pe).filter((e) => !!e)));
}
function $w(e, t) {
	return t.includes(Yw) && (t = t.split(Yw, 2)[0]), e.label.toLowerCase().includes(t) || (Array.isArray(e.emoticon) ? e.emoticon.some((e) => e.includes(t)) : e.emoticon?.includes(t)) || e.shortcodes.some((e) => e.toLowerCase().includes(t)) || e.unicode.split(Yw).includes(t);
}
function eT(e, t) {
	return t === "" ? e : e.filter((e) => $w(e, t)).sort((e, n) => {
		let r = e.shortcodes[0].indexOf(t), i = n.shortcodes[0].indexOf(t);
		return r == -1 || i == -1 ? i - r : r == 0 && i == 0 ? e.shortcodes[0].length - n.shortcodes[0].length : r - i;
	});
}
function tT({ selectedEmojis: e, onChoose: t, onFinished: n, isEmojiDisabled: r, recentEmojis: i, onRecordRecent: a, getAction: o, showQuickReactions: s = !0 }) {
	let [c, l] = T(""), [u, d] = T(void 0), [f, p] = T(!1), [m, g] = T(null), _ = w(null), y = w(null), b = S(() => Qw(i), [i]), x = c.toLowerCase().trim(), { dataByCategory: C, enabledCategories: ee } = S(() => {
		let e = {}, t = [];
		for (let n of Xw) {
			let r = eT(n.id === "recent" ? b : Ne[n.id], x);
			e[n.id] = r, r.length > 0 && t.push(n.id);
		}
		return {
			dataByCategory: e,
			enabledCategories: t
		};
	}, [x, b]), [te, E] = T(b.length > 0 ? "recent" : "people"), ne = h((e) => {
		g(e);
	}, []), k = S(() => {
		let e = [];
		for (let t of Xw) {
			let n = C[t.id];
			if (n.length !== 0) {
				e.push({
					type: "header",
					category: t
				});
				for (let r = 0; r < n.length; r += 8) e.push({
					type: "row",
					emojis: n.slice(r, r + 8),
					categoryId: t.id
				});
			}
		}
		return e;
	}, [C]), re = h((e) => {
		let t = /* @__PURE__ */ new Set();
		for (let n = e.startIndex; n <= e.endIndex; n++) {
			let e = k[n];
			e && t.add(e.type === "header" ? e.category.id : e.categoryId);
		}
		E(Xw.find((e) => t.has(e.id))?.id ?? "people");
	}, [k]), A = h((e) => e?.parentElement ?? void 0, []), j = h((e) => A(e)?.parentElement ?? void 0, [A]), ie = h((e) => {
		let t = e.children[0];
		return t instanceof HTMLElement ? t : void 0;
	}, []), ae = h((e, t, n) => {
		t.activeNode && [
			"ArrowDown",
			"ArrowRight",
			"ArrowLeft",
			"ArrowUp"
		].includes(e.key) && !f && (p(!0), t.nodes.length > 0 && n({
			type: Ox.SetFocus,
			payload: { node: t.nodes[0] }
		}), e.preventDefault(), e.stopPropagation());
	}, [f]), oe = h(() => document.activeElement !== _.current, []), se = h((e, t, n) => {
		j(n.activeNode) !== j(t) && t.scrollIntoView({
			behavior: "auto",
			block: "center",
			inline: "center"
		});
	}, [j]), ce = h((e) => {
		let t = k.findIndex((t) => t.type === "header" && t.category.id === e);
		t >= 0 && y.current?.scrollToIndex({
			index: t,
			align: "start"
		});
	}, [k]), le = h((e) => {
		l(e), p(e.trim() !== "");
	}, []), M = h(() => {
		f && ((m?.querySelector("[role=\"gridcell\"] [tabindex=\"0\"]"))?.click(), n());
	}, [
		f,
		m,
		n
	]), ue = h((e) => {
		d(e);
	}, []), de = h(() => {
		d(void 0);
	}, []), pe = h((e, r) => {
		t(r.unicode) !== !1 && a?.(r.unicode), e.key === "Enter" && n();
	}, [
		t,
		a,
		n
	]), N = v(), me = h((t, n) => {
		if (n.type === "header") {
			let e = n.category;
			return /* @__PURE__ */ D("div", {
				className: W.category,
				"data-category-id": e.id,
				role: "gridcell",
				children: /* @__PURE__ */ D(fe, {
					as: "h2",
					className: W.categoryLabel,
					children: U(e.untranslatedName)
				})
			});
		}
		return n.emojis.map((t) => /* @__PURE__ */ D("div", {
			role: "gridcell",
			className: W.itemWrapper,
			children: /* @__PURE__ */ D(Kw, {
				id: `${N}-${n.categoryId}-${t.hexcode}`,
				emoji: t,
				selectedEmojis: e,
				onClick: pe,
				onMouseEnter: ue,
				onMouseLeave: de,
				disabled: r?.(t.unicode)
			})
		}, t.hexcode));
	}, [
		e,
		pe,
		ue,
		de,
		r,
		N
	]), he = v();
	return /* @__PURE__ */ D(Xx, {
		getGridCell: A,
		getRow: j,
		getRovingNode: ie,
		handleInputFields: !0,
		moveFocus: oe,
		onGridNavigation: se,
		onKeyDown: ae,
		getAction: o,
		children: ({ onKeyDownHandler: t }) => /* @__PURE__ */ O("section", {
			className: W.picker,
			onKeyDown: t,
			"aria-label": U("emoji_picker|emoji_picker"),
			children: [
				/* @__PURE__ */ D(nS, {
					categories: Xw,
					enabledCategories: ee,
					selectedCategory: te,
					onAnchorClick: ce,
					pickerBodyId: he,
					getAction: o
				}),
				/* @__PURE__ */ D(Uw, {
					query: c,
					onChange: le,
					onEnter: M,
					onKeyDown: t,
					inputRef: _,
					controlsId: he
				}),
				/* @__PURE__ */ D(Tx, {
					id: he,
					className: (0, z.default)(W.body, { [W.bodyShowHighlight]: f }),
					wrappedRef: ne,
					children: m && /* @__PURE__ */ D(Fe, {
						ref: y,
						customScrollParent: m,
						data: k,
						defaultItemHeight: 35,
						components: Zw,
						itemContent: me,
						rangeChanged: re
					})
				}),
				s && (u ? /* @__PURE__ */ D(Ww, { emoji: u }) : /* @__PURE__ */ D(Jw, {
					onClick: pe,
					selectedEmojis: e,
					getAction: o
				}))
			]
		})
	});
}
// src/core/FacePile/FacePileView.tsx
function nT(e) {
	let { memberAvatarViewModels: t } = H(e.vm);
	return t.length === 0 ? null : /* @__PURE__ */ D(k, {
		className: e.classNames,
		children: t.map((e) => /* @__PURE__ */ D(Hy, { vm: e }, e.getSnapshot().id))
	});
}
var rT = {
	banner: "_banner_n7ud0_8",
	content: "_content_n7ud0_38",
	icon: "_icon_n7ud0_50",
	actions: "_actions_n7ud0_61"
};
// src/room/composer/Banner/Banner.tsx
function iT({ type: e, children: t, avatar: n, className: r, actions: i, onClose: a, ...o }) {
	let s = (0, z.default)(rT.banner, r), c = S(() => {
		switch (e) {
			case "critical": return /* @__PURE__ */ D(eC, { fontSize: 24 });
			case "info": return /* @__PURE__ */ D(vC, { fontSize: 24 });
			case "success": return /* @__PURE__ */ D(vS, { fontSize: 24 });
			default: return /* @__PURE__ */ D(vC, { fontSize: 24 });
		}
	}, [e]);
	return /* @__PURE__ */ O("div", {
		...o,
		className: s,
		"data-type": e,
		children: [
			/* @__PURE__ */ D("div", {
				className: rT.icon,
				children: n ?? c
			}),
			/* @__PURE__ */ D("div", {
				className: rT.content,
				children: t
			}),
			/* @__PURE__ */ O("div", {
				className: rT.actions,
				children: [i, a && /* @__PURE__ */ D(A, {
					kind: "secondary",
					size: "md",
					onClick: a,
					children: U("action|dismiss")
				})]
			})
		]
	});
}
// src/room/composer/UploadButton/UploadButton.tsx
function aT({ vm: e, defaultOpen: t = !1, ...n }) {
	let r = B(), [i, a] = T(t), { options: o } = H(e), s = h((t) => {
		t.ctrlKey && (t.preventDefault(), t.stopPropagation(), e.onUploadOptionSelected(o[0].type));
	}, [o, e]);
	if (o.length === 1) {
		let { label: t, icon: r } = o[0];
		return /* @__PURE__ */ D(N, {
			size: "26px",
			...n,
			tooltip: t,
			"aria-label": t,
			onClick: () => e.onUploadOptionSelected(o[0].type),
			children: D(r || uS, {})
		});
	}
	let c = /* @__PURE__ */ D(N, {
		...n,
		size: "26px",
		tooltip: r.translate("common|attachment"),
		onClick: s,
		title: r.translate("common|attachment"),
		children: /* @__PURE__ */ D(uS, {})
	});
	return /* @__PURE__ */ D(ve, {
		side: "top",
		title: r.translate("common|attachment"),
		showTitle: !1,
		trigger: c,
		open: i,
		onOpenChange: (e) => a(e),
		children: o.map((t) => /* @__PURE__ */ D(P, {
			label: t.label,
			Icon: t.icon,
			onSelect: () => e.onUploadOptionSelected(t.type)
		}, t.label))
	});
}
var oT = {
	wrapper: "_wrapper_1tamn_8",
	collapsed: "_collapsed_1tamn_14",
	left: "_left_1tamn_18",
	right: "_right_1tamn_22",
	spanLike: "_spanLike_1tamn_26",
	summary: "_summary_1tamn_36",
	summaryIcon: "_summaryIcon_1tamn_54",
	summaryIconFailed: "_summaryIconFailed_1tamn_94",
	summaryIconLoading: "_summaryIconLoading_1tamn_98",
	linkCount: "_linkCount_1tamn_102",
	clearAll: "_clearAll_1tamn_108",
	collapse: "_collapse_1tamn_14",
	container: "_container_1tamn_141",
	text: "_text_1tamn_157",
	linkSiteName: "_linkSiteName_1tamn_168",
	linkTitle: "_linkTitle_1tamn_172",
	removePreview: "_removePreview_1tamn_182",
	entryIcon: "_entryIcon_1tamn_194",
	loadingSpinner: "_loadingSpinner_1tamn_195",
	failedIcon: "_failedIcon_1tamn_196",
	siteName: "_siteName_1tamn_274",
	title: "_title_1tamn_285"
};
// src/room/composer/MessageComposerUrlPreview/MessageComposerUrlPreview.tsx
function sT({ title: e, showTooltipOnLink: t, link: n, className: r }) {
	let i;
	try {
		i = new URL(n).toString();
	} catch (e) {
		console.error("URL parsing failed in MessageComposerUrlPreview", e), i = n;
	}
	let a = /* @__PURE__ */ D(F, {
		as: "a",
		type: "body",
		weight: "semibold",
		size: "md",
		className: (0, z.default)(oT.title, r),
		href: n,
		target: "_blank",
		rel: "noreferrer noopener",
		children: e
	});
	return t ? /* @__PURE__ */ D(ke, {
		label: i,
		children: a
	}) : a;
}
function cT({ siteName: e, className: t }) {
	return /* @__PURE__ */ D("div", {
		className: (0, z.default)(oT.siteName, t),
		children: /* @__PURE__ */ D(F, {
			as: "span",
			size: "sm",
			weight: "regular",
			children: e
		})
	});
}
function lT(e) {
	return e.slice(0, 1).toUpperCase();
}
function uT(e) {
	let { translate: t } = B(), n = new URL(e.matched_url).hostname;
	switch (e.status) {
		case "loaded": {
			let t = e.preview?.image?.imageThumb !== void 0 && /* @__PURE__ */ D("img", {
				src: e.preview.image?.imageThumb,
				alt: e.preview.image.alt
			});
			return {
				entryIcon: /* @__PURE__ */ D("div", {
					className: oT.entryIcon,
					"data-color": t ? void 0 : Me(n),
					children: t || lT(n)
				}),
				entryTitle: e.preview.title,
				showTooltipOnLink: e.preview.showTooltipOnLink
			};
		}
		case "loading": return {
			entryIcon: /* @__PURE__ */ D("div", {
				className: oT.loadingSpinner,
				children: /* @__PURE__ */ D(he, {})
			}),
			entryTitle: t("composer|url_preview|loading"),
			showTooltipOnLink: !1
		};
		case "failed": return {
			entryIcon: /* @__PURE__ */ D("div", {
				className: oT.failedIcon,
				children: /* @__PURE__ */ D(QS, {})
			}),
			entryTitle: t("composer|url_preview|failed"),
			showTooltipOnLink: !1
		};
	}
}
function dT({ entry: e, removePreview: t, className: n }) {
	let { translate: r } = B(), { entryIcon: i, entryTitle: a, showTooltipOnLink: o } = uT(e), s = h(() => {
		t?.(e.matched_url);
	}, [t, e.matched_url]);
	return /* @__PURE__ */ O("div", {
		className: (0, z.default)(n, oT.container),
		children: [/* @__PURE__ */ O("div", {
			className: oT.left,
			children: [i, /* @__PURE__ */ O("div", {
				className: oT.text,
				children: [/* @__PURE__ */ D(sT, {
					title: a,
					showTooltipOnLink: o,
					link: e.matched_url,
					className: oT.linkTitle
				}), /* @__PURE__ */ D(cT, {
					siteName: new URL(e.matched_url).hostname,
					className: oT.linkSiteName
				})]
			})]
		}), t ? /* @__PURE__ */ D(N, {
			onClick: s,
			className: (0, z.default)(oT.removePreview, oT.spanLike),
			"aria-label": r("composer|url_preview|remove"),
			children: /* @__PURE__ */ D(AS, { "aria-hidden": !0 })
		}) : null]
	}, e.matched_url);
}
function fT({ vm: e, className: t, collapsed: n, toggleCollapsed: r, removePreview: i }) {
	let { translate: a } = B(), { entries: o } = H(e), s = o.filter((e) => e.include), c = h(() => {
		s.forEach((e) => i?.(e.matched_url));
	}, [s, i]);
	if (s.length === 0) return null;
	let l = n ? null : s.map((e) => /* @__PURE__ */ D(dT, {
		entry: e,
		removePreview: i,
		className: t
	}, e.matched_url)), u = /* @__PURE__ */ O("div", {
		className: oT.summary,
		children: [/* @__PURE__ */ O("span", {
			className: oT.left,
			children: [/* @__PURE__ */ D("span", {
				className: oT.icons,
				children: s.map((e) => {
					let t, n, r;
					switch (e.status) {
						case "failed":
							n = oT.summaryIconFailed, r = /* @__PURE__ */ D(QS, {});
							break;
						case "loading":
							n = oT.summaryIconLoading, r = /* @__PURE__ */ D(he, {});
							break;
						case "loaded": {
							let n = new URL(e.matched_url).hostname;
							e.preview.image === void 0 ? (r = /* @__PURE__ */ D(E, { children: lT(n) }), t = Me(n)) : r = /* @__PURE__ */ D("img", {
								src: e.preview.siteIcon || e.preview.image.imageThumb,
								alt: e.preview.image.alt
							});
						}
					}
					return /* @__PURE__ */ D("div", {
						className: (0, z.default)(oT.summaryIcon, n),
						"data-color": t,
						children: r
					}, e.matched_url);
				})
			}), /* @__PURE__ */ D("span", {
				className: oT.linkCount,
				children: a("composer|url_preview|n_links", { count: s.length })
			})]
		}), /* @__PURE__ */ O("span", {
			className: oT.right,
			children: [i && /* @__PURE__ */ D("button", {
				className: (0, z.default)(oT.clearAll, oT.spanLike),
				onClick: c,
				type: "button",
				children: a("composer|url_preview|clear_all")
			}), /* @__PURE__ */ D(N, {
				className: (0, z.default)(oT.collapse, oT.spanLike),
				onClick: r,
				"aria-label": a("composer|url_preview|collapse"),
				type: "button",
				children: /* @__PURE__ */ D(SS, { "aria-hidden": !0 })
			})]
		})]
	});
	return /* @__PURE__ */ O("div", {
		className: n ? (0, z.default)(oT.wrapper, oT.collapsed) : oT.wrapper,
		children: [u, l]
	});
}
// src/crypto/SasEmoji/SasEmojiTranslate.ts
var pT = new Map((/* @__PURE__ */ JSON.parse("[{\"number\":0,\"emoji\":\"🐶\",\"description\":\"Dog\",\"unicode\":\"U+1F436\",\"translated_descriptions\":{\"ar\":\"كلب\",\"bg\":\"Куче\",\"ca\":\"Gos\",\"cs\":\"Pes\",\"de\":\"Hund\",\"eo\":\"Hundo\",\"es\":\"Perro\",\"et\":\"Koer\",\"fa\":\"سگ\",\"fi\":\"Koira\",\"fr\":\"Chien\",\"hr\":\"pas\",\"hu\":\"Kutya\",\"id\":\"Anjing\",\"it\":\"Cane\",\"ja\":\"犬\",\"nb_NO\":\"Hund\",\"nl\":\"Hond\",\"pt\":\"Cão\",\"pt_BR\":\"Cachorro\",\"ru\":\"Собака\",\"si\":\"බල්ලා\",\"sk\":\"Pes\",\"sq\":\"Qen\",\"sr\":\"пас\",\"sv\":\"Hund\",\"szl\":null,\"tzm\":\"Aydi\",\"uk\":\"Пес\",\"vi\":\"Chó\",\"zh_Hans\":\"狗\",\"zh_Hant\":\"狗\"}},{\"number\":1,\"emoji\":\"🐱\",\"description\":\"Cat\",\"unicode\":\"U+1F431\",\"translated_descriptions\":{\"ar\":\"هِرَّة\",\"bg\":\"Котка\",\"ca\":\"Gat\",\"cs\":\"Kočka\",\"de\":\"Katze\",\"eo\":\"Kato\",\"es\":\"Gato\",\"et\":\"Kass\",\"fa\":\"گربه\",\"fi\":\"Kissa\",\"fr\":\"Chat\",\"hr\":\"mačka\",\"hu\":\"Macska\",\"id\":\"Kucing\",\"it\":\"Gatto\",\"ja\":\"猫\",\"nb_NO\":\"Katt\",\"nl\":\"Kat\",\"pt\":\"Gato\",\"pt_BR\":\"Gato\",\"ru\":\"Кошка\",\"si\":\"පූසා\",\"sk\":\"Mačka\",\"sq\":\"Mace\",\"sr\":\"мачка\",\"sv\":\"Katt\",\"szl\":null,\"tzm\":\"Amuc\",\"uk\":\"Кіт\",\"vi\":\"Mèo\",\"zh_Hans\":\"猫\",\"zh_Hant\":\"貓\"}},{\"number\":2,\"emoji\":\"🦁\",\"description\":\"Lion\",\"unicode\":\"U+1F981\",\"translated_descriptions\":{\"ar\":\"أَسَد\",\"bg\":\"Лъв\",\"ca\":\"Lleó\",\"cs\":\"Lev\",\"de\":\"Löwe\",\"eo\":\"Leono\",\"es\":\"León\",\"et\":\"Lõvi\",\"fa\":\"شیر\",\"fi\":\"Leijona\",\"fr\":\"Lion\",\"hr\":\"lav\",\"hu\":\"Oroszlán\",\"id\":\"Singa\",\"it\":\"Leone\",\"ja\":\"ライオン\",\"nb_NO\":\"Løve\",\"nl\":\"Leeuw\",\"pt\":\"Leão\",\"pt_BR\":\"Leão\",\"ru\":\"Лев\",\"si\":\"සිංහයා\",\"sk\":\"Lev\",\"sq\":\"Luan\",\"sr\":\"лав\",\"sv\":\"Lejon\",\"szl\":null,\"tzm\":\"Izem\",\"uk\":\"Лев\",\"vi\":\"Sư tử\",\"zh_Hans\":\"狮子\",\"zh_Hant\":\"獅子\"}},{\"number\":3,\"emoji\":\"🐎\",\"description\":\"Horse\",\"unicode\":\"U+1F40E\",\"translated_descriptions\":{\"ar\":\"حِصَان\",\"bg\":\"Кон\",\"ca\":\"Cavall\",\"cs\":\"Kůň\",\"de\":\"Pferd\",\"eo\":\"Ĉevalo\",\"es\":\"Caballo\",\"et\":\"Hobune\",\"fa\":\"اسب\",\"fi\":\"Hevonen\",\"fr\":\"Cheval\",\"hr\":\"konj\",\"hu\":\"Ló\",\"id\":\"Kuda\",\"it\":\"Cavallo\",\"ja\":\"馬\",\"nb_NO\":\"Hest\",\"nl\":\"Paard\",\"pt\":\"Cavalo\",\"pt_BR\":\"Cavalo\",\"ru\":\"Лошадь\",\"si\":\"අශ්වයා\",\"sk\":\"Kôň\",\"sq\":\"Kalë\",\"sr\":\"коњ\",\"sv\":\"Häst\",\"szl\":null,\"tzm\":\"Ayyis\",\"uk\":\"Кінь\",\"vi\":\"Ngựa\",\"zh_Hans\":\"马\",\"zh_Hant\":\"馬\"}},{\"number\":4,\"emoji\":\"🦄\",\"description\":\"Unicorn\",\"unicode\":\"U+1F984\",\"translated_descriptions\":{\"ar\":\"حصان وحيد القرن\",\"bg\":\"Еднорог\",\"ca\":\"Unicorn\",\"cs\":\"Jednorožec\",\"de\":\"Einhorn\",\"eo\":\"Unukorno\",\"es\":\"Unicornio\",\"et\":\"Ükssarvik\",\"fa\":\"تک شاخ\",\"fi\":\"Yksisarvinen\",\"fr\":\"Licorne\",\"hr\":\"jednorog\",\"hu\":\"Egyszarvú\",\"id\":\"Unicorn\",\"it\":\"Unicorno\",\"ja\":\"ユニコーン\",\"nb_NO\":\"Enhjørning\",\"nl\":\"Eenhoorn\",\"pt\":\"Unicórnio\",\"pt_BR\":\"Unicórnio\",\"ru\":\"Единорог\",\"si\":null,\"sk\":\"Jednorožec\",\"sq\":\"Njëbrirësh\",\"sr\":\"једнорог\",\"sv\":\"Enhörning\",\"szl\":null,\"tzm\":null,\"uk\":\"Єдиноріг\",\"vi\":\"Kỳ lân\",\"zh_Hans\":\"独角兽\",\"zh_Hant\":\"獨角獸\"}},{\"number\":5,\"emoji\":\"🐷\",\"description\":\"Pig\",\"unicode\":\"U+1F437\",\"translated_descriptions\":{\"ar\":\"خِنزِير\",\"bg\":\"Прасе\",\"ca\":\"Porc\",\"cs\":\"Prase\",\"de\":\"Schwein\",\"eo\":\"Porko\",\"es\":\"Cerdo\",\"et\":\"Siga\",\"fa\":\"خوک\",\"fi\":\"Sika\",\"fr\":\"Cochon\",\"hr\":\"svinja\",\"hu\":\"Malac\",\"id\":\"Babi\",\"it\":\"Maiale\",\"ja\":\"ブタ\",\"nb_NO\":\"Gris\",\"nl\":\"Varken\",\"pt\":\"Porco\",\"pt_BR\":\"Porco\",\"ru\":\"Свинья\",\"si\":null,\"sk\":\"Prasa\",\"sq\":\"Derr\",\"sr\":\"прасе\",\"sv\":\"Gris\",\"szl\":null,\"tzm\":\"Ilef\",\"uk\":\"Свиня\",\"vi\":\"Heo\",\"zh_Hans\":\"猪\",\"zh_Hant\":\"豬\"}},{\"number\":6,\"emoji\":\"🐘\",\"description\":\"Elephant\",\"unicode\":\"U+1F418\",\"translated_descriptions\":{\"ar\":\"فِيل\",\"bg\":\"Слон\",\"ca\":\"Elefant\",\"cs\":\"Slon\",\"de\":\"Elefant\",\"eo\":\"Elefanto\",\"es\":\"Elefante\",\"et\":\"Elevant\",\"fa\":\"فیل\",\"fi\":\"Norsu\",\"fr\":\"Éléphant\",\"hr\":\"slon\",\"hu\":\"Elefánt\",\"id\":\"Gajah\",\"it\":\"Elefante\",\"ja\":\"ゾウ\",\"nb_NO\":\"Elefant\",\"nl\":\"Olifant\",\"pt\":\"Elefante\",\"pt_BR\":\"Elefante\",\"ru\":\"Слон\",\"si\":null,\"sk\":\"Slon\",\"sq\":\"Elefant\",\"sr\":\"слон\",\"sv\":\"Elefant\",\"szl\":null,\"tzm\":\"Ilu\",\"uk\":\"Слон\",\"vi\":\"Voi\",\"zh_Hans\":\"大象\",\"zh_Hant\":\"大象\"}},{\"number\":7,\"emoji\":\"🐰\",\"description\":\"Rabbit\",\"unicode\":\"U+1F430\",\"translated_descriptions\":{\"ar\":\"أَرنَب\",\"bg\":\"Заек\",\"ca\":\"Conill\",\"cs\":\"Králík\",\"de\":\"Hase\",\"eo\":\"Kuniklo\",\"es\":\"Conejo\",\"et\":\"Jänes\",\"fa\":\"خرگوش\",\"fi\":\"Kani\",\"fr\":\"Lapin\",\"hr\":\"zec\",\"hu\":\"Nyúl\",\"id\":\"Kelinci\",\"it\":\"Coniglio\",\"ja\":\"うさぎ\",\"nb_NO\":\"Kanin\",\"nl\":\"Konijn\",\"pt\":\"Coelho\",\"pt_BR\":\"Coelho\",\"ru\":\"Кролик\",\"si\":null,\"sk\":\"Zajac\",\"sq\":\"Lepur\",\"sr\":\"зец\",\"sv\":\"Kanin\",\"szl\":null,\"tzm\":\"Agnin\",\"uk\":\"Кріль\",\"vi\":\"Thỏ\",\"zh_Hans\":\"兔子\",\"zh_Hant\":\"兔子\"}},{\"number\":8,\"emoji\":\"🐼\",\"description\":\"Panda\",\"unicode\":\"U+1F43C\",\"translated_descriptions\":{\"ar\":\"باندَا\",\"bg\":\"Панда\",\"ca\":\"Panda\",\"cs\":\"Panda\",\"de\":\"Panda\",\"eo\":\"Pando\",\"es\":\"Panda\",\"et\":\"Panda\",\"fa\":\"پاندا\",\"fi\":\"Panda\",\"fr\":\"Panda\",\"hr\":\"panda\",\"hu\":\"Panda\",\"id\":\"Panda\",\"it\":\"Panda\",\"ja\":\"パンダ\",\"nb_NO\":\"Panda\",\"nl\":\"Panda\",\"pt\":\"Panda\",\"pt_BR\":\"Panda\",\"ru\":\"Панда\",\"si\":null,\"sk\":\"Panda\",\"sq\":\"Panda\",\"sr\":\"панда\",\"sv\":\"Panda\",\"szl\":null,\"tzm\":null,\"uk\":\"Панда\",\"vi\":\"Gấu trúc\",\"zh_Hans\":\"熊猫\",\"zh_Hant\":\"熊貓\"}},{\"number\":9,\"emoji\":\"🐓\",\"description\":\"Rooster\",\"unicode\":\"U+1F413\",\"translated_descriptions\":{\"ar\":\"دِيك\",\"bg\":\"Петел\",\"ca\":\"Gall\",\"cs\":\"Kohout\",\"de\":\"Hahn\",\"eo\":\"Virkoko\",\"es\":\"Gallo\",\"et\":\"Kukk\",\"fa\":\"خروس\",\"fi\":\"Kukko\",\"fr\":\"Coq\",\"hr\":\"kokot\",\"hu\":\"Kakas\",\"id\":\"Ayam\",\"it\":\"Gallo\",\"ja\":\"ニワトリ\",\"nb_NO\":\"Hane\",\"nl\":\"Haan\",\"pt\":\"Galo\",\"pt_BR\":\"Galo\",\"ru\":\"Петух\",\"si\":null,\"sk\":\"Kohút\",\"sq\":\"Këndes\",\"sr\":\"петао\",\"sv\":\"Tupp\",\"szl\":null,\"tzm\":\"Ayaẓiḍ\",\"uk\":\"Когут\",\"vi\":\"Gà trống\",\"zh_Hans\":\"公鸡\",\"zh_Hant\":\"公雞\"}},{\"number\":10,\"emoji\":\"🐧\",\"description\":\"Penguin\",\"unicode\":\"U+1F427\",\"translated_descriptions\":{\"ar\":\"بطريق\",\"bg\":\"Пингвин\",\"ca\":\"Pingüí\",\"cs\":\"Tučňák\",\"de\":\"Pinguin\",\"eo\":\"Pingveno\",\"es\":\"Pingüino\",\"et\":\"Pingviin\",\"fa\":\"پنگوئن\",\"fi\":\"Pingviini\",\"fr\":\"Manchot\",\"hr\":\"pingvin\",\"hu\":\"Pingvin\",\"id\":\"Penguin\",\"it\":\"Pinguino\",\"ja\":\"ペンギン\",\"nb_NO\":\"Pingvin\",\"nl\":\"Pinguïn\",\"pt\":\"Pinguim\",\"pt_BR\":\"Pinguim\",\"ru\":\"Пингвин\",\"si\":null,\"sk\":\"Tučniak\",\"sq\":\"Pinguin\",\"sr\":\"пингвин\",\"sv\":\"Pingvin\",\"szl\":null,\"tzm\":null,\"uk\":\"Пінгвін\",\"vi\":\"Chim cánh cụt\",\"zh_Hans\":\"企鹅\",\"zh_Hant\":\"企鵝\"}},{\"number\":11,\"emoji\":\"🐢\",\"description\":\"Turtle\",\"unicode\":\"U+1F422\",\"translated_descriptions\":{\"ar\":\"سُلحفاة\",\"bg\":\"Костенурка\",\"ca\":\"Tortuga\",\"cs\":\"Želva\",\"de\":\"Schildkröte\",\"eo\":\"Testudo\",\"es\":\"Tortuga\",\"et\":\"Kilpkonn\",\"fa\":\"لاک‌پشت\",\"fi\":\"Kilpikonna\",\"fr\":\"Tortue\",\"hr\":\"kornjača\",\"hu\":\"Teknős\",\"id\":\"Kura-Kura\",\"it\":\"Tartaruga\",\"ja\":\"亀\",\"nb_NO\":\"Skilpadde\",\"nl\":\"Schildpad\",\"pt\":\"Tartaruga\",\"pt_BR\":\"Tartaruga\",\"ru\":\"Черепаха\",\"si\":null,\"sk\":\"Korytnačka\",\"sq\":\"Breshkë\",\"sr\":\"корњача\",\"sv\":\"Sköldpadda\",\"szl\":null,\"tzm\":\"Ifker\",\"uk\":\"Черепаха\",\"vi\":\"Rùa\",\"zh_Hans\":\"乌龟\",\"zh_Hant\":\"烏龜\"}},{\"number\":12,\"emoji\":\"🐟\",\"description\":\"Fish\",\"unicode\":\"U+1F41F\",\"translated_descriptions\":{\"ar\":\"سَمَكة\",\"bg\":\"Риба\",\"ca\":\"Peix\",\"cs\":\"Ryba\",\"de\":\"Fisch\",\"eo\":\"Fiŝo\",\"es\":\"Pez\",\"et\":\"Kala\",\"fa\":\"ماهی\",\"fi\":\"Kala\",\"fr\":\"Poisson\",\"hr\":\"riba\",\"hu\":\"Hal\",\"id\":\"Ikan\",\"it\":\"Pesce\",\"ja\":\"魚\",\"nb_NO\":\"Fisk\",\"nl\":\"Vis\",\"pt\":\"Peixe\",\"pt_BR\":\"Peixe\",\"ru\":\"Рыба\",\"si\":null,\"sk\":\"Ryba\",\"sq\":\"Peshk\",\"sr\":\"риба\",\"sv\":\"Fisk\",\"szl\":null,\"tzm\":\"Aselm\",\"uk\":\"Риба\",\"vi\":\"Cá\",\"zh_Hans\":\"鱼\",\"zh_Hant\":\"魚\"}},{\"number\":13,\"emoji\":\"🐙\",\"description\":\"Octopus\",\"unicode\":\"U+1F419\",\"translated_descriptions\":{\"ar\":\"أُخطُبُوط\",\"bg\":\"Октопод\",\"ca\":\"Pop\",\"cs\":\"Chobotnice\",\"de\":\"Oktopus\",\"eo\":\"Polpo\",\"es\":\"Pulpo\",\"et\":\"Kaheksajalg\",\"fa\":\"اختاپوس\",\"fi\":\"Tursas\",\"fr\":\"Poulpe\",\"hr\":\"hobotnica\",\"hu\":\"Polip\",\"id\":\"Gurita\",\"it\":\"Polpo\",\"ja\":\"たこ\",\"nb_NO\":\"Blekksprut\",\"nl\":\"Octopus\",\"pt\":\"Polvo\",\"pt_BR\":\"Polvo\",\"ru\":\"Осьминог\",\"si\":null,\"sk\":\"Chobotnica\",\"sq\":\"Oktapod\",\"sr\":\"октопод\",\"sv\":\"Bläckfisk\",\"szl\":null,\"tzm\":null,\"uk\":\"Восьминіг\",\"vi\":\"Bạch tuộc\",\"zh_Hans\":\"章鱼\",\"zh_Hant\":\"章魚\"}},{\"number\":14,\"emoji\":\"🦋\",\"description\":\"Butterfly\",\"unicode\":\"U+1F98B\",\"translated_descriptions\":{\"ar\":\"فَرَاشَة\",\"bg\":\"Пеперуда\",\"ca\":\"Papallona\",\"cs\":\"Motýl\",\"de\":\"Schmetterling\",\"eo\":\"Papilio\",\"es\":\"Mariposa\",\"et\":\"Liblikas\",\"fa\":\"پروانه\",\"fi\":\"Perhonen\",\"fr\":\"Papillon\",\"hr\":\"leptir\",\"hu\":\"Pillangó\",\"id\":\"Kupu-Kupu\",\"it\":\"Farfalla\",\"ja\":\"ちょうちょ\",\"nb_NO\":\"Sommerfugl\",\"nl\":\"Vlinder\",\"pt\":\"Borboleta\",\"pt_BR\":\"Borboleta\",\"ru\":\"Бабочка\",\"si\":null,\"sk\":\"Motýľ\",\"sq\":\"Flutur\",\"sr\":\"лептир\",\"sv\":\"Fjäril\",\"szl\":null,\"tzm\":null,\"uk\":\"Метелик\",\"vi\":\"Bướm\",\"zh_Hans\":\"蝴蝶\",\"zh_Hant\":\"蝴蝶\"}},{\"number\":15,\"emoji\":\"🌷\",\"description\":\"Flower\",\"unicode\":\"U+1F337\",\"translated_descriptions\":{\"ar\":\"زَهرَة\",\"bg\":\"Цвете\",\"ca\":\"Flor\",\"cs\":\"Květina\",\"de\":\"Blume\",\"eo\":\"Floro\",\"es\":\"Flor\",\"et\":\"Lill\",\"fa\":\"گل\",\"fi\":\"Kukka\",\"fr\":\"Fleur\",\"hr\":\"svijet\",\"hu\":\"Virág\",\"id\":\"Bunga\",\"it\":\"Fiore\",\"ja\":\"花\",\"nb_NO\":\"Blomst\",\"nl\":\"Bloem\",\"pt\":\"Flor\",\"pt_BR\":\"Flor\",\"ru\":\"Цветок\",\"si\":null,\"sk\":\"Kvet\",\"sq\":\"Lule\",\"sr\":\"цвет\",\"sv\":\"Blomma\",\"szl\":null,\"tzm\":null,\"uk\":\"Квітка\",\"vi\":\"Hoa\",\"zh_Hans\":\"花\",\"zh_Hant\":\"花\"}},{\"number\":16,\"emoji\":\"🌳\",\"description\":\"Tree\",\"unicode\":\"U+1F333\",\"translated_descriptions\":{\"ar\":\"شَجَرَة\",\"bg\":\"Дърво\",\"ca\":\"Arbre\",\"cs\":\"Strom\",\"de\":\"Baum\",\"eo\":\"Arbo\",\"es\":\"Árbol\",\"et\":\"Puu\",\"fa\":\"درخت\",\"fi\":\"Puu\",\"fr\":\"Arbre\",\"hr\":\"drvo\",\"hu\":\"Fa\",\"id\":\"Pohon\",\"it\":\"Albero\",\"ja\":\"木\",\"nb_NO\":\"Tre\",\"nl\":\"Boom\",\"pt\":\"Árvore\",\"pt_BR\":\"Árvore\",\"ru\":\"Дерево\",\"si\":null,\"sk\":\"Strom\",\"sq\":\"Pemë\",\"sr\":\"дрво\",\"sv\":\"Träd\",\"szl\":null,\"tzm\":\"Aseklu\",\"uk\":\"Дерево\",\"vi\":\"Cây\",\"zh_Hans\":\"树\",\"zh_Hant\":\"樹\"}},{\"number\":17,\"emoji\":\"🌵\",\"description\":\"Cactus\",\"unicode\":\"U+1F335\",\"translated_descriptions\":{\"ar\":\"صبار\",\"bg\":\"Кактус\",\"ca\":\"Cactus\",\"cs\":\"Kaktus\",\"de\":\"Kaktus\",\"eo\":\"Kakto\",\"es\":\"Cactus\",\"et\":\"Kaktus\",\"fa\":\"کاکتوس\",\"fi\":\"Kaktus\",\"fr\":\"Cactus\",\"hr\":\"kaktus\",\"hu\":\"Kaktusz\",\"id\":\"Kaktus\",\"it\":\"Cactus\",\"ja\":\"サボテン\",\"nb_NO\":\"Kaktus\",\"nl\":\"Cactus\",\"pt\":\"Cato\",\"pt_BR\":\"Cacto\",\"ru\":\"Кактус\",\"si\":null,\"sk\":\"Kaktus\",\"sq\":\"Kaktus\",\"sr\":\"кактус\",\"sv\":\"Kaktus\",\"szl\":null,\"tzm\":null,\"uk\":\"Кактус\",\"vi\":\"Xương rồng\",\"zh_Hans\":\"仙人掌\",\"zh_Hant\":\"仙人掌\"}},{\"number\":18,\"emoji\":\"🍄\",\"description\":\"Mushroom\",\"unicode\":\"U+1F344\",\"translated_descriptions\":{\"ar\":\"فُطر\",\"bg\":\"Гъба\",\"ca\":\"Bolet\",\"cs\":\"Houba\",\"de\":\"Pilz\",\"eo\":\"Fungo\",\"es\":\"Seta\",\"et\":\"Seen\",\"fa\":\"قارچ\",\"fi\":\"Sieni\",\"fr\":\"Champignon\",\"hr\":\"gljiva\",\"hu\":\"Gomba\",\"id\":\"Jamur\",\"it\":\"Fungo\",\"ja\":\"きのこ\",\"nb_NO\":\"Sopp\",\"nl\":\"Paddenstoel\",\"pt\":\"Cogumelo\",\"pt_BR\":\"Cogumelo\",\"ru\":\"Гриб\",\"si\":null,\"sk\":\"Huba\",\"sq\":\"Kërpudhë\",\"sr\":\"печурка\",\"sv\":\"Svamp\",\"szl\":null,\"tzm\":\"Agursel\",\"uk\":\"Гриб\",\"vi\":\"Nấm\",\"zh_Hans\":\"蘑菇\",\"zh_Hant\":\"蘑菇\"}},{\"number\":19,\"emoji\":\"🌏\",\"description\":\"Globe\",\"unicode\":\"U+1F30F\",\"translated_descriptions\":{\"ar\":\"كُرَةٌ أرضِيَّة\",\"bg\":\"Глобус\",\"ca\":\"Globus terraqüi\",\"cs\":\"Zeměkoule\",\"de\":\"Globus\",\"eo\":\"Globo\",\"es\":\"Globo\",\"et\":\"Maakera\",\"fa\":\"زمین\",\"fi\":\"Maapallo\",\"fr\":\"Globe\",\"hr\":\"Globus\",\"hu\":\"Földgömb\",\"id\":\"Bola Dunia\",\"it\":\"Globo\",\"ja\":\"地球\",\"nb_NO\":\"Globus\",\"nl\":\"Wereldbol\",\"pt\":\"Globo\",\"pt_BR\":\"Globo\",\"ru\":\"Глобус\",\"si\":null,\"sk\":\"Zemeguľa\",\"sq\":\"Rruzull\",\"sr\":\"глобус\",\"sv\":\"Jordklot\",\"szl\":null,\"tzm\":null,\"uk\":\"Глобус\",\"vi\":\"Địa cầu\",\"zh_Hans\":\"地球\",\"zh_Hant\":\"地球\"}},{\"number\":20,\"emoji\":\"🌙\",\"description\":\"Moon\",\"unicode\":\"U+1F319\",\"translated_descriptions\":{\"ar\":\"قَمَر\",\"bg\":\"Луна\",\"ca\":\"Lluna\",\"cs\":\"Měsíc\",\"de\":\"Mond\",\"eo\":\"Luno\",\"es\":\"Luna\",\"et\":\"Kuu\",\"fa\":\"ماه\",\"fi\":\"Kuu\",\"fr\":\"Lune\",\"hr\":\"mjesec\",\"hu\":\"Hold\",\"id\":\"Bulan\",\"it\":\"Luna\",\"ja\":\"月\",\"nb_NO\":\"Måne\",\"nl\":\"Maan\",\"pt\":\"Lua\",\"pt_BR\":\"Lua\",\"ru\":\"Луна\",\"si\":null,\"sk\":\"Mesiac\",\"sq\":\"Hënë\",\"sr\":\"месец\",\"sv\":\"Måne\",\"szl\":null,\"tzm\":\"Ayyur\",\"uk\":\"Місяць\",\"vi\":\"Mặt trăng\",\"zh_Hans\":\"月亮\",\"zh_Hant\":\"月亮\"}},{\"number\":21,\"emoji\":\"☁️\",\"description\":\"Cloud\",\"unicode\":\"U+2601U+FE0F\",\"translated_descriptions\":{\"ar\":\"سَحابَة\",\"bg\":\"Облак\",\"ca\":\"Núvol\",\"cs\":\"Mrak\",\"de\":\"Wolke\",\"eo\":\"Nubo\",\"es\":\"Nube\",\"et\":\"Pilv\",\"fa\":\"ابر\",\"fi\":\"Pilvi\",\"fr\":\"Nuage\",\"hr\":\"oblak\",\"hu\":\"Felhő\",\"id\":\"Awan\",\"it\":\"Nuvola\",\"ja\":\"雲\",\"nb_NO\":\"Sky\",\"nl\":\"Wolk\",\"pt\":\"Nuvem\",\"pt_BR\":\"Nuvem\",\"ru\":\"Облако\",\"si\":null,\"sk\":\"Oblak\",\"sq\":\"Re\",\"sr\":\"облак\",\"sv\":\"Moln\",\"szl\":null,\"tzm\":null,\"uk\":\"Хмара\",\"vi\":\"Mây\",\"zh_Hans\":\"云\",\"zh_Hant\":\"雲朵\"}},{\"number\":22,\"emoji\":\"🔥\",\"description\":\"Fire\",\"unicode\":\"U+1F525\",\"translated_descriptions\":{\"ar\":\"نار\",\"bg\":\"Огън\",\"ca\":\"Foc\",\"cs\":\"Oheň\",\"de\":\"Feuer\",\"eo\":\"Fajro\",\"es\":\"Fuego\",\"et\":\"Tuli\",\"fa\":\"آتش\",\"fi\":\"Tuli\",\"fr\":\"Feu\",\"hr\":\"vatra\",\"hu\":\"Tűz\",\"id\":\"Api\",\"it\":\"Fuoco\",\"ja\":\"炎\",\"nb_NO\":\"Flamme\",\"nl\":\"Vuur\",\"pt\":\"Fogo\",\"pt_BR\":\"Fogo\",\"ru\":\"Огонь\",\"si\":null,\"sk\":\"Oheň\",\"sq\":\"Zjarr\",\"sr\":\"ватра\",\"sv\":\"Eld\",\"szl\":null,\"tzm\":\"Timessi\",\"uk\":\"Вогонь\",\"vi\":\"Lửa\",\"zh_Hans\":\"火\",\"zh_Hant\":\"火\"}},{\"number\":23,\"emoji\":\"🍌\",\"description\":\"Banana\",\"unicode\":\"U+1F34C\",\"translated_descriptions\":{\"ar\":\"مَوزَة\",\"bg\":\"Банан\",\"ca\":\"Plàtan\",\"cs\":\"Banán\",\"de\":\"Banane\",\"eo\":\"Banano\",\"es\":\"Plátano\",\"et\":\"Banaan\",\"fa\":\"موز\",\"fi\":\"Banaani\",\"fr\":\"Banane\",\"hr\":\"banana\",\"hu\":\"Banán\",\"id\":\"Pisang\",\"it\":\"Banana\",\"ja\":\"バナナ\",\"nb_NO\":\"Banan\",\"nl\":\"Banaan\",\"pt\":\"Banana\",\"pt_BR\":\"Banana\",\"ru\":\"Банан\",\"si\":null,\"sk\":\"Banán\",\"sq\":\"Banane\",\"sr\":\"банана\",\"sv\":\"Banan\",\"szl\":null,\"tzm\":\"Tabanant\",\"uk\":\"Банан\",\"vi\":\"Chuối\",\"zh_Hans\":\"香蕉\",\"zh_Hant\":\"香蕉\"}},{\"number\":24,\"emoji\":\"🍎\",\"description\":\"Apple\",\"unicode\":\"U+1F34E\",\"translated_descriptions\":{\"ar\":\"تُفَّاحَة\",\"bg\":\"Ябълка\",\"ca\":\"Poma\",\"cs\":\"Jablko\",\"de\":\"Apfel\",\"eo\":\"Pomo\",\"es\":\"Manzana\",\"et\":\"Õun\",\"fa\":\"سیب\",\"fi\":\"Omena\",\"fr\":\"Pomme\",\"hr\":\"jabuka\",\"hu\":\"Alma\",\"id\":\"Apel\",\"it\":\"Mela\",\"ja\":\"リンゴ\",\"nb_NO\":\"Eple\",\"nl\":\"Appel\",\"pt\":\"Maçã\",\"pt_BR\":\"Maçã\",\"ru\":\"Яблоко\",\"si\":null,\"sk\":\"Jablko\",\"sq\":\"Mollë\",\"sr\":\"јабука\",\"sv\":\"Äpple\",\"szl\":null,\"tzm\":\"Tadeffuyt\",\"uk\":\"Яблуко\",\"vi\":\"Táo\",\"zh_Hans\":\"苹果\",\"zh_Hant\":\"蘋果\"}},{\"number\":25,\"emoji\":\"🍓\",\"description\":\"Strawberry\",\"unicode\":\"U+1F353\",\"translated_descriptions\":{\"ar\":\"فَراوِلَة\",\"bg\":\"Ягода\",\"ca\":\"Maduixa\",\"cs\":\"Jahoda\",\"de\":\"Erdbeere\",\"eo\":\"Frago\",\"es\":\"Fresa\",\"et\":\"Maasikas\",\"fa\":\"توت فرنگی\",\"fi\":\"Mansikka\",\"fr\":\"Fraise\",\"hr\":\"jagoda\",\"hu\":\"Eper\",\"id\":\"Stroberi\",\"it\":\"Fragola\",\"ja\":\"いちご\",\"nb_NO\":\"Jordbær\",\"nl\":\"Aardbei\",\"pt\":\"Morango\",\"pt_BR\":\"Morango\",\"ru\":\"Клубника\",\"si\":null,\"sk\":\"Jahoda\",\"sq\":\"Luleshtrydhe\",\"sr\":\"јагода\",\"sv\":\"Jordgubbe\",\"szl\":null,\"tzm\":null,\"uk\":\"Полуниця\",\"vi\":\"Dâu tây\",\"zh_Hans\":\"草莓\",\"zh_Hant\":\"草莓\"}},{\"number\":26,\"emoji\":\"🌽\",\"description\":\"Corn\",\"unicode\":\"U+1F33D\",\"translated_descriptions\":{\"ar\":\"ذُرَة\",\"bg\":\"Царевица\",\"ca\":\"Blat de moro\",\"cs\":\"Kukuřice\",\"de\":\"Mais\",\"eo\":\"Maizo\",\"es\":\"Maíz\",\"et\":\"Mais\",\"fa\":\"ذرت\",\"fi\":\"Maissi\",\"fr\":\"Maïs\",\"hr\":\"kukuruza\",\"hu\":\"Kukorica\",\"id\":\"Jagung\",\"it\":\"Mais\",\"ja\":\"とうもろこし\",\"nb_NO\":\"Mais\",\"nl\":\"Maïs\",\"pt\":\"Milho\",\"pt_BR\":\"Milho\",\"ru\":\"Кукуруза\",\"si\":null,\"sk\":\"Kukurica\",\"sq\":\"Misër\",\"sr\":\"кукуруз\",\"sv\":\"Majs\",\"szl\":null,\"tzm\":null,\"uk\":\"Кукурудза\",\"vi\":\"Bắp\",\"zh_Hans\":\"玉米\",\"zh_Hant\":\"玉米\"}},{\"number\":27,\"emoji\":\"🍕\",\"description\":\"Pizza\",\"unicode\":\"U+1F355\",\"translated_descriptions\":{\"ar\":\"بِيتزا\",\"bg\":\"Пица\",\"ca\":\"Pizza\",\"cs\":\"Pizza\",\"de\":\"Pizza\",\"eo\":\"Pico\",\"es\":\"Pizza\",\"et\":\"Pitsa\",\"fa\":\"پیتزا\",\"fi\":\"Pizza\",\"fr\":\"Pizza\",\"hr\":\"pizza\",\"hu\":\"Pizza\",\"id\":\"Pizza\",\"it\":\"Pizza\",\"ja\":\"ピザ\",\"nb_NO\":\"Pizza\",\"nl\":\"Pizza\",\"pt\":\"Piza\",\"pt_BR\":\"Pizza\",\"ru\":\"Пицца\",\"si\":null,\"sk\":\"Pizza\",\"sq\":\"Picë\",\"sr\":\"пица\",\"sv\":\"Pizza\",\"szl\":null,\"tzm\":null,\"uk\":\"Піца\",\"vi\":\"Pizza\",\"zh_Hans\":\"披萨\",\"zh_Hant\":\"披薩\"}},{\"number\":28,\"emoji\":\"🎂\",\"description\":\"Cake\",\"unicode\":\"U+1F382\",\"translated_descriptions\":{\"ar\":\"كَعكَة\",\"bg\":\"Торта\",\"ca\":\"Pastís\",\"cs\":\"Dort\",\"de\":\"Kuchen\",\"eo\":\"Torto\",\"es\":\"Tarta\",\"et\":\"Kook\",\"fa\":\"کیک\",\"fi\":\"Kakku\",\"fr\":\"Gâteau\",\"hr\":\"torta\",\"hu\":\"Süti\",\"id\":\"Kue\",\"it\":\"Torta\",\"ja\":\"ケーキ\",\"nb_NO\":\"Kake\",\"nl\":\"Taart\",\"pt\":\"Bolo\",\"pt_BR\":\"Bolo\",\"ru\":\"Торт\",\"si\":null,\"sk\":\"Torta\",\"sq\":\"Tortë\",\"sr\":\"торта\",\"sv\":\"Tårta\",\"szl\":null,\"tzm\":null,\"uk\":\"Пиріг\",\"vi\":\"Bánh\",\"zh_Hans\":\"蛋糕\",\"zh_Hant\":\"蛋糕\"}},{\"number\":29,\"emoji\":\"❤️\",\"description\":\"Heart\",\"unicode\":\"U+2764U+FE0F\",\"translated_descriptions\":{\"ar\":\"قَلب\",\"bg\":\"Сърце\",\"ca\":\"Cor\",\"cs\":\"Srdce\",\"de\":\"Herz\",\"eo\":\"Koro\",\"es\":\"Corazón\",\"et\":\"Süda\",\"fa\":\"قلب\",\"fi\":\"Sydän\",\"fr\":\"Cœur\",\"hr\":\"srca\",\"hu\":\"Szív\",\"id\":\"Hati\",\"it\":\"Cuore\",\"ja\":\"ハート\",\"nb_NO\":\"Hjerte\",\"nl\":\"Hart\",\"pt\":\"Coração\",\"pt_BR\":\"Coração\",\"ru\":\"Сердце\",\"si\":null,\"sk\":\"Srdce\",\"sq\":\"Zemër\",\"sr\":\"срце\",\"sv\":\"Hjärta\",\"szl\":null,\"tzm\":\"Ul\",\"uk\":\"Серце\",\"vi\":\"Tim\",\"zh_Hans\":\"心\",\"zh_Hant\":\"愛心\"}},{\"number\":30,\"emoji\":\"😀\",\"description\":\"Smiley\",\"unicode\":\"U+1F600\",\"translated_descriptions\":{\"ar\":\"اِبتِسَامَة\",\"bg\":\"Усмивка\",\"ca\":\"Somrient\",\"cs\":\"Smajlík\",\"de\":\"Lächeln\",\"eo\":\"Rideto\",\"es\":\"Emoticono\",\"et\":\"Smaili\",\"fa\":\"خنده\",\"fi\":\"Hymynaama\",\"fr\":\"Sourire\",\"hr\":\"smajlića\",\"hu\":\"Mosoly\",\"id\":\"Senyuman\",\"it\":\"Faccina sorridente\",\"ja\":\"スマイル\",\"nb_NO\":\"Smilefjes\",\"nl\":\"Smiley\",\"pt\":\"Sorriso\",\"pt_BR\":\"Sorriso\",\"ru\":\"Улыбка\",\"si\":null,\"sk\":\"Smajlík\",\"sq\":\"Emotikon\",\"sr\":\"смајли\",\"sv\":\"Smiley\",\"szl\":null,\"tzm\":null,\"uk\":\"Посмішка\",\"vi\":\"Mặt cười\",\"zh_Hans\":\"笑脸\",\"zh_Hant\":\"笑臉\"}},{\"number\":31,\"emoji\":\"🤖\",\"description\":\"Robot\",\"unicode\":\"U+1F916\",\"translated_descriptions\":{\"ar\":\"رُوبُوت\",\"bg\":\"Робот\",\"ca\":\"Robot\",\"cs\":\"Robot\",\"de\":\"Roboter\",\"eo\":\"Roboto\",\"es\":\"Robot\",\"et\":\"Robot\",\"fa\":\"ربات\",\"fi\":\"Robotti\",\"fr\":\"Robot\",\"hr\":\"robot\",\"hu\":\"Robot\",\"id\":\"Robot\",\"it\":\"Robot\",\"ja\":\"ロボット\",\"nb_NO\":\"Robot\",\"nl\":\"Robot\",\"pt\":\"Robô\",\"pt_BR\":\"Robô\",\"ru\":\"Робот\",\"si\":null,\"sk\":\"Robot\",\"sq\":\"Robot\",\"sr\":\"робот\",\"sv\":\"Robot\",\"szl\":null,\"tzm\":\"Aṛubu\",\"uk\":\"Робот\",\"vi\":\"Rô-bô\",\"zh_Hans\":\"机器人\",\"zh_Hant\":\"機器人\"}},{\"number\":32,\"emoji\":\"🎩\",\"description\":\"Hat\",\"unicode\":\"U+1F3A9\",\"translated_descriptions\":{\"ar\":\"قُبَّعَة\",\"bg\":\"Шапка\",\"ca\":\"Barret\",\"cs\":\"Klobouk\",\"de\":\"Hut\",\"eo\":\"Ĉapelo\",\"es\":\"Sombrero\",\"et\":\"Kübar\",\"fa\":\"کلاه\",\"fi\":\"Hattu\",\"fr\":\"Chapeau\",\"hr\":\"kapa\",\"hu\":\"Kalap\",\"id\":\"Topi\",\"it\":\"Cappello\",\"ja\":\"帽子\",\"nb_NO\":\"Hatt\",\"nl\":\"Hoed\",\"pt\":\"Chapéu\",\"pt_BR\":\"Chapéu\",\"ru\":\"Шляпа\",\"si\":null,\"sk\":\"Klobúk\",\"sq\":\"Kapë\",\"sr\":\"шешир\",\"sv\":\"Hatt\",\"szl\":null,\"tzm\":\"Taraza\",\"uk\":\"Капелюх\",\"vi\":\"Mũ\",\"zh_Hans\":\"帽子\",\"zh_Hant\":\"帽子\"}},{\"number\":33,\"emoji\":\"👓\",\"description\":\"Glasses\",\"unicode\":\"U+1F453\",\"translated_descriptions\":{\"ar\":\"نَظَّارَة\",\"bg\":\"Очила\",\"ca\":\"Ulleres\",\"cs\":\"Brýle\",\"de\":\"Brille\",\"eo\":\"Okulvitroj\",\"es\":\"Gafas\",\"et\":\"Prillid\",\"fa\":\"عینک\",\"fi\":\"Silmälasit\",\"fr\":\"Lunettes\",\"hr\":\"naočale\",\"hu\":\"Szemüveg\",\"id\":\"Kacamata\",\"it\":\"Occhiali\",\"ja\":\"めがね\",\"nb_NO\":\"Briller\",\"nl\":\"Bril\",\"pt\":\"Óculos\",\"pt_BR\":\"Óculos\",\"ru\":\"Очки\",\"si\":null,\"sk\":\"Okuliare\",\"sq\":\"Syze\",\"sr\":\"наочаре\",\"sv\":\"Glasögon\",\"szl\":null,\"tzm\":null,\"uk\":\"Окуляри\",\"vi\":\"Kính mắt\",\"zh_Hans\":\"眼镜\",\"zh_Hant\":\"眼鏡\"}},{\"number\":34,\"emoji\":\"🔧\",\"description\":\"Spanner\",\"unicode\":\"U+1F527\",\"translated_descriptions\":{\"ar\":\"مِفتَاحُ رَبط\",\"bg\":\"Гаечен ключ\",\"ca\":\"Clau anglesa\",\"cs\":\"Klíč\",\"de\":\"Schraubenschlüssel\",\"eo\":\"Ŝraŭbŝlosilo\",\"es\":\"Llave inglesa\",\"et\":\"Mutrivõti\",\"fa\":\"آچار\",\"fi\":\"Kiintoavain\",\"fr\":\"Clé à molette\",\"hr\":\"ključ\",\"hu\":\"Csavarkulcs\",\"id\":\"Kunci Bengkel\",\"it\":\"Chiave inglese\",\"ja\":\"スパナ\",\"nb_NO\":\"Fastnøkkel\",\"nl\":\"Moersleutel\",\"pt\":\"Chave inglesa\",\"pt_BR\":\"Chave inglesa\",\"ru\":\"Ключ\",\"si\":null,\"sk\":\"Vidlicový kľúč\",\"sq\":\"Çelës\",\"sr\":\"кључ\",\"sv\":\"Skruvnyckel\",\"szl\":null,\"tzm\":null,\"uk\":\"Гайковий ключ\",\"vi\":\"Cờ-lê\",\"zh_Hans\":\"扳手\",\"zh_Hant\":\"扳手\"}},{\"number\":35,\"emoji\":\"🎅\",\"description\":\"Santa\",\"unicode\":\"U+1F385\",\"translated_descriptions\":{\"ar\":\"سانتا\",\"bg\":\"Дядо Коледа\",\"ca\":\"Pare Noél\",\"cs\":\"Mikuláš\",\"de\":\"Weihnachtsmann\",\"eo\":\"Kristnaska viro\",\"es\":\"Papá Noel\",\"et\":\"Jõuluvana\",\"fa\":\"بابا نوئل\",\"fi\":\"Joulupukki\",\"fr\":\"Père Noël\",\"hr\":\"deda Mraz\",\"hu\":\"Télapó\",\"id\":\"Santa\",\"it\":\"Babbo Natale\",\"ja\":\"サンタ\",\"nb_NO\":\"Julenisse\",\"nl\":\"Kerstman\",\"pt\":\"Pai Natal\",\"pt_BR\":\"Papai-noel\",\"ru\":\"Санта\",\"si\":null,\"sk\":\"Mikuláš\",\"sq\":\"Babagjyshi i Vitit të Ri\",\"sr\":\"деда Мраз\",\"sv\":\"Tomte\",\"szl\":null,\"tzm\":null,\"uk\":\"Санта Клаус\",\"vi\":\"ông già Nô-en\",\"zh_Hans\":\"圣诞老人\",\"zh_Hant\":\"聖誕老人\"}},{\"number\":36,\"emoji\":\"👍\",\"description\":\"Thumbs Up\",\"unicode\":\"U+1F44D\",\"translated_descriptions\":{\"ar\":\"رَفعُ إِبهَام\",\"bg\":\"Палец нагоре\",\"ca\":\"Polzes amunt\",\"cs\":\"Palec nahoru\",\"de\":\"Daumen Hoch\",\"eo\":\"Dikfingro supren\",\"es\":\"Pulgar arriba\",\"et\":\"Pöidlad püsti\",\"fa\":\"لایک\",\"fi\":\"Peukalo ylös\",\"fr\":\"Pouce en l’air\",\"hr\":\"palac gore\",\"hu\":\"Hüvelykujj fel\",\"id\":\"Jempol\",\"it\":\"Pollice alzato\",\"ja\":\"いいね\",\"nb_NO\":\"Tommel Opp\",\"nl\":\"Duim omhoog\",\"pt\":\"Polegar para cima\",\"pt_BR\":\"Joinha\",\"ru\":\"Большой палец вверх\",\"si\":null,\"sk\":\"Palec nahor\",\"sq\":null,\"sr\":\"палчић горе\",\"sv\":\"Tummen upp\",\"szl\":null,\"tzm\":null,\"uk\":\"Великий палець вгору\",\"vi\":\"Thích\",\"zh_Hans\":\"赞\",\"zh_Hant\":\"讚\"}},{\"number\":37,\"emoji\":\"☂️\",\"description\":\"Umbrella\",\"unicode\":\"U+2602U+FE0F\",\"translated_descriptions\":{\"ar\":\"مِظَلَّة\",\"bg\":\"Чадър\",\"ca\":\"Paraigües\",\"cs\":\"Deštník\",\"de\":\"Regenschirm\",\"eo\":\"Ombrelo\",\"es\":\"Paraguas\",\"et\":\"Vihmavari\",\"fa\":\"چتر\",\"fi\":\"Sateenvarjo\",\"fr\":\"Parapluie\",\"hr\":\"kišobran\",\"hu\":\"Esernyő\",\"id\":\"Payung\",\"it\":\"Ombrello\",\"ja\":\"傘\",\"nb_NO\":\"Paraply\",\"nl\":\"Paraplu\",\"pt\":\"Guarda-chuva\",\"pt_BR\":\"Guarda-chuva\",\"ru\":\"Зонт\",\"si\":null,\"sk\":\"Dáždnik\",\"sq\":\"Ombrellë\",\"sr\":\"кишобран\",\"sv\":\"Paraply\",\"szl\":null,\"tzm\":null,\"uk\":\"Парасолька\",\"vi\":\"Cái ô\",\"zh_Hans\":\"伞\",\"zh_Hant\":\"雨傘\"}},{\"number\":38,\"emoji\":\"⌛\",\"description\":\"Hourglass\",\"unicode\":\"U+231B\",\"translated_descriptions\":{\"ar\":\"سَاعَةٌ رَملِيَّة\",\"bg\":\"Пясъчен часовник\",\"ca\":\"Rellotge de sorra\",\"cs\":\"Přesýpací hodiny\",\"de\":\"Sanduhr\",\"eo\":\"Sablohorloĝo\",\"es\":\"Reloj de arena\",\"et\":\"Liivakell\",\"fa\":\"ساعت شنی\",\"fi\":\"Tiimalasi\",\"fr\":\"Sablier\",\"hr\":\"pješčani sat\",\"hu\":\"Homokóra\",\"id\":\"Jam Pasir\",\"it\":\"Clessidra\",\"ja\":\"砂時計\",\"nb_NO\":\"Timeglass\",\"nl\":\"Zandloper\",\"pt\":\"Ampulheta\",\"pt_BR\":\"Ampulheta\",\"ru\":\"Песочные часы\",\"si\":null,\"sk\":\"Presýpacie hodiny\",\"sq\":\"Klepsidër\",\"sr\":\"пешчаник\",\"sv\":\"Timglas\",\"szl\":null,\"tzm\":null,\"uk\":\"Пісковий годинник\",\"vi\":\"Đồng hồ cát\",\"zh_Hans\":\"沙漏\",\"zh_Hant\":\"沙漏\"}},{\"number\":39,\"emoji\":\"⏰\",\"description\":\"Clock\",\"unicode\":\"U+23F0\",\"translated_descriptions\":{\"ar\":\"سَاعَة\",\"bg\":\"Часовник\",\"ca\":\"Rellotge\",\"cs\":\"Hodiny\",\"de\":\"Uhr\",\"eo\":\"Horloĝo\",\"es\":\"Reloj\",\"et\":\"Kell\",\"fa\":\"ساعت\",\"fi\":\"Pöytäkello\",\"fr\":\"Réveil\",\"hr\":\"sat\",\"hu\":\"Óra\",\"id\":\"Jam\",\"it\":\"Orologio\",\"ja\":\"時計\",\"nb_NO\":\"Klokke\",\"nl\":\"Wekker\",\"pt\":\"Relógio\",\"pt_BR\":\"Relógio\",\"ru\":\"Часы\",\"si\":null,\"sk\":\"Budík\",\"sq\":\"Sahat\",\"sr\":\"сат\",\"sv\":\"Klocka\",\"szl\":null,\"tzm\":null,\"uk\":\"Годинник\",\"vi\":\"Đồng hồ\",\"zh_Hans\":\"时钟\",\"zh_Hant\":\"時鐘\"}},{\"number\":40,\"emoji\":\"🎁\",\"description\":\"Gift\",\"unicode\":\"U+1F381\",\"translated_descriptions\":{\"ar\":\"هَدِيَّة\",\"bg\":\"Подарък\",\"ca\":\"Regal\",\"cs\":\"Dárek\",\"de\":\"Geschenk\",\"eo\":\"Donaco\",\"es\":\"Regalo\",\"et\":\"Kingitus\",\"fa\":\"هدیه\",\"fi\":\"Lahja\",\"fr\":\"Cadeau\",\"hr\":\"poklon\",\"hu\":\"Ajándék\",\"id\":\"Kado\",\"it\":\"Regalo\",\"ja\":\"ギフト\",\"nb_NO\":\"Gave\",\"nl\":\"Geschenk\",\"pt\":\"Presente\",\"pt_BR\":\"Presente\",\"ru\":\"Подарок\",\"si\":null,\"sk\":\"Darček\",\"sq\":\"Dhuratë\",\"sr\":\"поклон\",\"sv\":\"Present\",\"szl\":null,\"tzm\":null,\"uk\":\"Подарунок\",\"vi\":\"Quà tặng\",\"zh_Hans\":\"礼物\",\"zh_Hant\":\"禮物\"}},{\"number\":41,\"emoji\":\"💡\",\"description\":\"Light Bulb\",\"unicode\":\"U+1F4A1\",\"translated_descriptions\":{\"ar\":\"مِصبَاح\",\"bg\":\"Лампа\",\"ca\":\"Bombeta\",\"cs\":\"Žárovka\",\"de\":\"Glühbirne\",\"eo\":\"Lampo\",\"es\":\"Bombilla\",\"et\":\"Lambipirn\",\"fa\":\"لامپ\",\"fi\":\"Hehkulamppu\",\"fr\":\"Ampoule\",\"hr\":\"žarulja\",\"hu\":\"Égő\",\"id\":\"Bohlam Lampu\",\"it\":\"Lampadina\",\"ja\":\"電球\",\"nb_NO\":\"Lyspære\",\"nl\":\"Gloeilamp\",\"pt\":\"Lâmpada\",\"pt_BR\":\"Lâmpada\",\"ru\":\"Лампочка\",\"si\":null,\"sk\":\"Žiarovka\",\"sq\":\"Llambë\",\"sr\":\"сијалица\",\"sv\":\"Lampa\",\"szl\":null,\"tzm\":null,\"uk\":\"Лампочка\",\"vi\":\"Bóng đèn tròn\",\"zh_Hans\":\"灯泡\",\"zh_Hant\":\"燈泡\"}},{\"number\":42,\"emoji\":\"📕\",\"description\":\"Book\",\"unicode\":\"U+1F4D5\",\"translated_descriptions\":{\"ar\":\"كِتَاب\",\"bg\":\"Книга\",\"ca\":\"Llibre\",\"cs\":\"Kniha\",\"de\":\"Buch\",\"eo\":\"Libro\",\"es\":\"Libro\",\"et\":\"Raamat\",\"fa\":\"کتاب\",\"fi\":\"Kirja\",\"fr\":\"Livre\",\"hr\":\"knjiga\",\"hu\":\"Könyv\",\"id\":\"Buku\",\"it\":\"Libro\",\"ja\":\"本\",\"nb_NO\":\"Bok\",\"nl\":\"Boek\",\"pt\":\"Livro\",\"pt_BR\":\"Livro\",\"ru\":\"Книга\",\"si\":null,\"sk\":\"Kniha\",\"sq\":\"Libër\",\"sr\":\"књига\",\"sv\":\"Bok\",\"szl\":null,\"tzm\":\"Adlis\",\"uk\":\"Книга\",\"vi\":\"Sách\",\"zh_Hans\":\"书\",\"zh_Hant\":\"書\"}},{\"number\":43,\"emoji\":\"✏️\",\"description\":\"Pencil\",\"unicode\":\"U+270FU+FE0F\",\"translated_descriptions\":{\"ar\":\"قَلَمُ رَصاص\",\"bg\":\"Молив\",\"ca\":\"Llapis\",\"cs\":\"Tužka\",\"de\":\"Bleistift\",\"eo\":\"Krajono\",\"es\":\"Lápiz\",\"et\":\"Pliiats\",\"fa\":\"مداد\",\"fi\":\"Lyijykynä\",\"fr\":\"Crayon\",\"hr\":\"olovka\",\"hu\":\"Ceruza\",\"id\":\"Pensil\",\"it\":\"Matita\",\"ja\":\"鉛筆\",\"nb_NO\":\"Blyant\",\"nl\":\"Potlood\",\"pt\":\"Lápis\",\"pt_BR\":\"Lápis\",\"ru\":\"Карандаш\",\"si\":null,\"sk\":\"Ceruzka\",\"sq\":\"Laps\",\"sr\":\"оловка\",\"sv\":\"Penna\",\"szl\":null,\"tzm\":null,\"uk\":\"Олівець\",\"vi\":\"Viết chì\",\"zh_Hans\":\"铅笔\",\"zh_Hant\":\"鉛筆\"}},{\"number\":44,\"emoji\":\"📎\",\"description\":\"Paperclip\",\"unicode\":\"U+1F4CE\",\"translated_descriptions\":{\"ar\":\"مِشبَكُ وَرَق\",\"bg\":\"Кламер\",\"ca\":\"Clip\",\"cs\":\"Sponka\",\"de\":\"Büroklammer\",\"eo\":\"Paperkuntenilo\",\"es\":\"Clip\",\"et\":\"Kirjaklamber\",\"fa\":\"گیره کاغذ\",\"fi\":\"Paperiliitin\",\"fr\":\"Trombone\",\"hr\":\"spajalica\",\"hu\":\"Gémkapocs\",\"id\":\"Klip Kertas\",\"it\":\"Graffetta\",\"ja\":\"クリップ\",\"nb_NO\":\"BInders\",\"nl\":\"Papierklemmetje\",\"pt\":\"Clipe\",\"pt_BR\":\"Clipe de papel\",\"ru\":\"Скрепка\",\"si\":null,\"sk\":\"Kancelárska sponka\",\"sq\":\"Kapëse\",\"sr\":\"спајалица\",\"sv\":\"Gem\",\"szl\":null,\"tzm\":null,\"uk\":\"Спиначка\",\"vi\":\"Kẹp giấy\",\"zh_Hans\":\"回形针\",\"zh_Hant\":\"迴紋針\"}},{\"number\":45,\"emoji\":\"✂️\",\"description\":\"Scissors\",\"unicode\":\"U+2702U+FE0F\",\"translated_descriptions\":{\"ar\":\"مِقَصّ\",\"bg\":\"Ножици\",\"ca\":\"Tisores\",\"cs\":\"Nůžky\",\"de\":\"Schere\",\"eo\":\"Tondilo\",\"es\":\"Tijeras\",\"et\":\"Käärid\",\"fa\":\"قیچی\",\"fi\":\"Sakset\",\"fr\":\"Ciseaux\",\"hr\":\"škare\",\"hu\":\"Olló\",\"id\":\"Gunting\",\"it\":\"Forbici\",\"ja\":\"はさみ\",\"nb_NO\":\"Saks\",\"nl\":\"Schaar\",\"pt\":\"Tesoura\",\"pt_BR\":\"Tesoura\",\"ru\":\"Ножницы\",\"si\":null,\"sk\":\"Nožnice\",\"sq\":\"Gërshërë\",\"sr\":\"маказе\",\"sv\":\"Sax\",\"szl\":null,\"tzm\":null,\"uk\":\"Ножиці\",\"vi\":\"Cái kéo\",\"zh_Hans\":\"剪刀\",\"zh_Hant\":\"剪刀\"}},{\"number\":46,\"emoji\":\"🔒\",\"description\":\"Lock\",\"unicode\":\"U+1F512\",\"translated_descriptions\":{\"ar\":\"قُفل\",\"bg\":\"Катинар\",\"ca\":\"Cadenat\",\"cs\":\"Zámek\",\"de\":\"Schloss\",\"eo\":\"Seruro\",\"es\":\"Candado\",\"et\":\"Lukk\",\"fa\":\"قفل\",\"fi\":\"Lukko\",\"fr\":\"Cadenas\",\"hr\":\"zaključati\",\"hu\":\"Lakat\",\"id\":\"Gembok\",\"it\":\"Lucchetto\",\"ja\":\"錠前\",\"nb_NO\":\"Lås\",\"nl\":\"Slot\",\"pt\":\"Cadeado\",\"pt_BR\":\"Cadeado\",\"ru\":\"Замок\",\"si\":null,\"sk\":\"Zámka\",\"sq\":\"Dry\",\"sr\":\"катанац\",\"sv\":\"Lås\",\"szl\":null,\"tzm\":null,\"uk\":\"Замок\",\"vi\":\"Ổ khóa\",\"zh_Hans\":\"锁\",\"zh_Hant\":\"鎖頭\"}},{\"number\":47,\"emoji\":\"🔑\",\"description\":\"Key\",\"unicode\":\"U+1F511\",\"translated_descriptions\":{\"ar\":\"مِفتَاح\",\"bg\":\"Ключ\",\"ca\":\"Clau\",\"cs\":\"Klíč ke dveřím\",\"de\":\"Schlüssel\",\"eo\":\"Ŝlosilo\",\"es\":\"Llave\",\"et\":\"Võti\",\"fa\":\"کلید\",\"fi\":\"Avain\",\"fr\":\"Clé\",\"hr\":\"ključ\",\"hu\":\"Kulcs\",\"id\":\"Kunci\",\"it\":\"Chiave\",\"ja\":\"鍵\",\"nb_NO\":\"Nøkkel\",\"nl\":\"Sleutel\",\"pt\":\"Chave\",\"pt_BR\":\"Chave\",\"ru\":\"Ключ\",\"si\":null,\"sk\":\"Kľúč\",\"sq\":\"Çelës\",\"sr\":\"кључ\",\"sv\":\"Nyckel\",\"szl\":null,\"tzm\":\"Tasarut\",\"uk\":\"Ключ\",\"vi\":\"Chìa khóa\",\"zh_Hans\":\"钥匙\",\"zh_Hant\":\"鑰匙\"}},{\"number\":48,\"emoji\":\"🔨\",\"description\":\"Hammer\",\"unicode\":\"U+1F528\",\"translated_descriptions\":{\"ar\":\"مِطرَقَة\",\"bg\":\"Чук\",\"ca\":\"Martell\",\"cs\":\"Kladivo\",\"de\":\"Hammer\",\"eo\":\"Martelo\",\"es\":\"Martillo\",\"et\":\"Haamer\",\"fa\":\"چکش\",\"fi\":\"Vasara\",\"fr\":\"Marteau\",\"hr\":\"čekić\",\"hu\":\"Kalapács\",\"id\":\"Palu\",\"it\":\"Martello\",\"ja\":\"金槌\",\"nb_NO\":\"Hammer\",\"nl\":\"Hamer\",\"pt\":\"Martelo\",\"pt_BR\":\"Martelo\",\"ru\":\"Молоток\",\"si\":null,\"sk\":\"Kladivo\",\"sq\":\"Çekiç\",\"sr\":\"чекић\",\"sv\":\"Hammare\",\"szl\":null,\"tzm\":null,\"uk\":\"Молоток\",\"vi\":\"Búa\",\"zh_Hans\":\"锤子\",\"zh_Hant\":\"鎚子\"}},{\"number\":49,\"emoji\":\"☎️\",\"description\":\"Telephone\",\"unicode\":\"U+260EU+FE0F\",\"translated_descriptions\":{\"ar\":\"تِلِفُون\",\"bg\":\"Телефон\",\"ca\":\"Telèfon\",\"cs\":\"Telefon\",\"de\":\"Telefon\",\"eo\":\"Telefono\",\"es\":\"Teléfono\",\"et\":\"Telefon\",\"fa\":\"تلفن\",\"fi\":\"Puhelin\",\"fr\":\"Téléphone\",\"hr\":\"telefon\",\"hu\":\"Telefon\",\"id\":\"Telepon\",\"it\":\"Telefono\",\"ja\":\"電話機\",\"nb_NO\":\"Telefon\",\"nl\":\"Telefoon\",\"pt\":\"Telefone\",\"pt_BR\":\"Telefone\",\"ru\":\"Телефон\",\"si\":null,\"sk\":\"Telefón\",\"sq\":\"Telefon\",\"sr\":\"телефон\",\"sv\":\"Telefon\",\"szl\":null,\"tzm\":\"Atilifun\",\"uk\":\"Телефон\",\"vi\":\"Điện thoại\",\"zh_Hans\":\"电话\",\"zh_Hant\":\"電話\"}},{\"number\":50,\"emoji\":\"🏁\",\"description\":\"Flag\",\"unicode\":\"U+1F3C1\",\"translated_descriptions\":{\"ar\":\"عَلَم\",\"bg\":\"Флаг\",\"ca\":\"Bandera\",\"cs\":\"Vlajka\",\"de\":\"Flagge\",\"eo\":\"Flago\",\"es\":\"Bandera\",\"et\":\"Lipp\",\"fa\":\"پرچم\",\"fi\":\"Lippu\",\"fr\":\"Drapeau\",\"hr\":\"zastava\",\"hu\":\"Zászló\",\"id\":\"Bendera\",\"it\":\"Bandiera\",\"ja\":\"旗\",\"nb_NO\":\"Flagg\",\"nl\":\"Vlag\",\"pt\":\"Bandeira\",\"pt_BR\":\"Bandeira\",\"ru\":\"Флаг\",\"si\":null,\"sk\":\"Zástava\",\"sq\":\"Flamur\",\"sr\":\"застава\",\"sv\":\"Flagga\",\"szl\":null,\"tzm\":\"Acenyal\",\"uk\":\"Прапор\",\"vi\":\"Lá cờ\",\"zh_Hans\":\"旗帜\",\"zh_Hant\":\"旗幟\"}},{\"number\":51,\"emoji\":\"🚂\",\"description\":\"Train\",\"unicode\":\"U+1F682\",\"translated_descriptions\":{\"ar\":\"قِطَار\",\"bg\":\"Влак\",\"ca\":\"Tren\",\"cs\":\"Vlak\",\"de\":\"Zug\",\"eo\":\"Vagonaro\",\"es\":\"Tren\",\"et\":\"Rong\",\"fa\":\"قطار\",\"fi\":\"Juna\",\"fr\":\"Train\",\"hr\":\"vlak\",\"hu\":\"Vonat\",\"id\":\"Kereta Api\",\"it\":\"Treno\",\"ja\":\"電車\",\"nb_NO\":\"Tog\",\"nl\":\"Trein\",\"pt\":\"Comboio\",\"pt_BR\":\"Trem\",\"ru\":\"Поезд\",\"si\":null,\"sk\":\"Vlak\",\"sq\":\"Tren\",\"sr\":\"воз\",\"sv\":\"Tåg\",\"szl\":null,\"tzm\":null,\"uk\":\"Потяг\",\"vi\":\"Xe lửa\",\"zh_Hans\":\"火车\",\"zh_Hant\":\"火車\"}},{\"number\":52,\"emoji\":\"🚲\",\"description\":\"Bicycle\",\"unicode\":\"U+1F6B2\",\"translated_descriptions\":{\"ar\":\"دَرّاجَة\",\"bg\":\"Колело\",\"ca\":\"Bicicleta\",\"cs\":\"Kolo\",\"de\":\"Fahrrad\",\"eo\":\"Biciklo\",\"es\":\"Bicicleta\",\"et\":\"Jalgratas\",\"fa\":\"دوچرخه\",\"fi\":\"Polkupyörä\",\"fr\":\"Vélo\",\"hr\":\"bicikl\",\"hu\":\"Kerékpár\",\"id\":\"Sepeda\",\"it\":\"Bicicletta\",\"ja\":\"自転車\",\"nb_NO\":\"Sykkel\",\"nl\":\"Fiets\",\"pt\":\"Bicicleta\",\"pt_BR\":\"Bicicleta\",\"ru\":\"Велосипед\",\"si\":null,\"sk\":\"Bicykel\",\"sq\":\"Biçikletë\",\"sr\":\"бицикл\",\"sv\":\"Cykel\",\"szl\":null,\"tzm\":null,\"uk\":\"Велосипед\",\"vi\":\"Xe đạp\",\"zh_Hans\":\"自行车\",\"zh_Hant\":\"腳踏車\"}},{\"number\":53,\"emoji\":\"✈️\",\"description\":\"Aeroplane\",\"unicode\":\"U+2708U+FE0F\",\"translated_descriptions\":{\"ar\":\"طَائِرة\",\"bg\":\"Самолет\",\"ca\":\"Avió\",\"cs\":\"Letadlo\",\"de\":\"Flugzeug\",\"eo\":\"Aviadilo\",\"es\":\"Avión\",\"et\":\"Lennuk\",\"fa\":\"هواپیما\",\"fi\":\"Lentokone\",\"fr\":\"Avion\",\"hr\":\"avion\",\"hu\":\"Repülő\",\"id\":\"Pesawat\",\"it\":\"Aeroplano\",\"ja\":\"飛行機\",\"nb_NO\":\"Fly\",\"nl\":\"Vliegtuig\",\"pt\":\"Avião\",\"pt_BR\":\"Avião\",\"ru\":\"Самолет\",\"si\":null,\"sk\":\"Lietadlo\",\"sq\":\"Avion\",\"sr\":\"авион\",\"sv\":\"Flygplan\",\"szl\":null,\"tzm\":null,\"uk\":\"Літак\",\"vi\":\"Máy bay\",\"zh_Hans\":\"飞机\",\"zh_Hant\":\"飛機\"}},{\"number\":54,\"emoji\":\"🚀\",\"description\":\"Rocket\",\"unicode\":\"U+1F680\",\"translated_descriptions\":{\"ar\":\"صَارُوخ\",\"bg\":\"Ракета\",\"ca\":\"Coet\",\"cs\":\"Raketa\",\"de\":\"Rakete\",\"eo\":\"Raketo\",\"es\":\"Cohete\",\"et\":\"Rakett\",\"fa\":\"موشک\",\"fi\":\"Raketti\",\"fr\":\"Fusée\",\"hr\":\"raketa\",\"hu\":\"Rakáta\",\"id\":\"Roket\",\"it\":\"Razzo\",\"ja\":\"ロケット\",\"nb_NO\":\"Rakett\",\"nl\":\"Raket\",\"pt\":\"Foguetão\",\"pt_BR\":\"Foguete\",\"ru\":\"Ракета\",\"si\":null,\"sk\":\"Raketa\",\"sq\":\"Raketë\",\"sr\":\"ракета\",\"sv\":\"Raket\",\"szl\":null,\"tzm\":null,\"uk\":\"Ракета\",\"vi\":\"Tên lửa\",\"zh_Hans\":\"火箭\",\"zh_Hant\":\"火箭\"}},{\"number\":55,\"emoji\":\"🏆\",\"description\":\"Trophy\",\"unicode\":\"U+1F3C6\",\"translated_descriptions\":{\"ar\":\"كَأسُ النَّصر\",\"bg\":\"Трофей\",\"ca\":\"Trofeu\",\"cs\":\"Pohár\",\"de\":\"Pokal\",\"eo\":\"Trofeo\",\"es\":\"Trofeo\",\"et\":\"Auhind\",\"fa\":\"جام\",\"fi\":\"Palkinto\",\"fr\":\"Trophée\",\"hr\":\"trofej\",\"hu\":\"Trófea\",\"id\":\"Piala\",\"it\":\"Trofeo\",\"ja\":\"トロフィー\",\"nb_NO\":\"Pokal\",\"nl\":\"Trofee\",\"pt\":\"Troféu\",\"pt_BR\":\"Troféu\",\"ru\":\"Кубок\",\"si\":null,\"sk\":\"Trofej\",\"sq\":\"Trofe\",\"sr\":\"пехар\",\"sv\":\"Trofé\",\"szl\":null,\"tzm\":null,\"uk\":\"Приз\",\"vi\":\"Cúp\",\"zh_Hans\":\"奖杯\",\"zh_Hant\":\"獎盃\"}},{\"number\":56,\"emoji\":\"⚽\",\"description\":\"Ball\",\"unicode\":\"U+26BD\",\"translated_descriptions\":{\"ar\":\"كُرَة\",\"bg\":\"Топка\",\"ca\":\"Pilota\",\"cs\":\"Míč\",\"de\":\"Ball\",\"eo\":\"Pilko\",\"es\":\"Bola\",\"et\":\"Pall\",\"fa\":\"توپ\",\"fi\":\"Pallo\",\"fr\":\"Ballon\",\"hr\":\"lopta\",\"hu\":\"Labda\",\"id\":\"Bola\",\"it\":\"Palla\",\"ja\":\"ボール\",\"nb_NO\":\"Ball\",\"nl\":\"Bal\",\"pt\":\"Bola\",\"pt_BR\":\"Bola\",\"ru\":\"Мяч\",\"si\":null,\"sk\":\"Lopta\",\"sq\":\"Top\",\"sr\":\"лопта\",\"sv\":\"Boll\",\"szl\":null,\"tzm\":\"Tcama\",\"uk\":\"М'яч\",\"vi\":\"Banh\",\"zh_Hans\":\"球\",\"zh_Hant\":\"足球\"}},{\"number\":57,\"emoji\":\"🎸\",\"description\":\"Guitar\",\"unicode\":\"U+1F3B8\",\"translated_descriptions\":{\"ar\":\"غيتار\",\"bg\":\"Китара\",\"ca\":\"Guitarra\",\"cs\":\"Kytara\",\"de\":\"Gitarre\",\"eo\":\"Gitaro\",\"es\":\"Guitarra\",\"et\":\"Kitarr\",\"fa\":\"گیتار\",\"fi\":\"Kitara\",\"fr\":\"Guitare\",\"hr\":\"gitara\",\"hu\":\"Gitár\",\"id\":\"Gitar\",\"it\":\"Chitarra\",\"ja\":\"ギター\",\"nb_NO\":\"Gitar\",\"nl\":\"Gitaar\",\"pt\":\"Guitarra\",\"pt_BR\":\"Guitarra\",\"ru\":\"Гитара\",\"si\":null,\"sk\":\"Gitara\",\"sq\":\"Kitarë\",\"sr\":\"гитара\",\"sv\":\"Gitarr\",\"szl\":null,\"tzm\":\"Agiṭaṛ\",\"uk\":\"Гітара\",\"vi\":\"Ghi-ta\",\"zh_Hans\":\"吉他\",\"zh_Hant\":\"吉他\"}},{\"number\":58,\"emoji\":\"🎺\",\"description\":\"Trumpet\",\"unicode\":\"U+1F3BA\",\"translated_descriptions\":{\"ar\":\"بُوق\",\"bg\":\"Тромпет\",\"ca\":\"Trompeta\",\"cs\":\"Trumpeta\",\"de\":\"Trompete\",\"eo\":\"Trumpeto\",\"es\":\"Trompeta\",\"et\":\"Trompet\",\"fa\":\"شیپور\",\"fi\":\"Trumpetti\",\"fr\":\"Trompette\",\"hr\":\"truba\",\"hu\":\"Trombita\",\"id\":\"Terompet\",\"it\":\"Trombetta\",\"ja\":\"トランペット\",\"nb_NO\":\"Trompet\",\"nl\":\"Trompet\",\"pt\":\"Trompete\",\"pt_BR\":\"Trombeta\",\"ru\":\"Труба\",\"si\":null,\"sk\":\"Trúbka\",\"sq\":\"Trombë\",\"sr\":\"труба\",\"sv\":\"Trumpet\",\"szl\":null,\"tzm\":null,\"uk\":\"Труба\",\"vi\":\"Kèn\",\"zh_Hans\":\"喇叭\",\"zh_Hant\":\"喇叭\"}},{\"number\":59,\"emoji\":\"🔔\",\"description\":\"Bell\",\"unicode\":\"U+1F514\",\"translated_descriptions\":{\"ar\":\"جَرَس\",\"bg\":\"Звънец\",\"ca\":\"Campana\",\"cs\":\"Zvonek\",\"de\":\"Glocke\",\"eo\":\"Sonorilo\",\"es\":\"Campana\",\"et\":\"Kelluke\",\"fa\":\"زنگ\",\"fi\":\"Soittokello\",\"fr\":\"Cloche\",\"hr\":\"zvono\",\"hu\":\"Harang\",\"id\":\"Lonceng\",\"it\":\"Campana\",\"ja\":\"ベル\",\"nb_NO\":\"Bjelle\",\"nl\":\"Bel\",\"pt\":\"Sino\",\"pt_BR\":\"Sino\",\"ru\":\"Колокол\",\"si\":null,\"sk\":\"Zvonec\",\"sq\":\"Kambanë\",\"sr\":\"звоно\",\"sv\":\"Bjällra\",\"szl\":null,\"tzm\":null,\"uk\":\"Дзвін\",\"vi\":\"Chuông\",\"zh_Hans\":\"铃铛\",\"zh_Hant\":\"鈴鐺\"}},{\"number\":60,\"emoji\":\"⚓\",\"description\":\"Anchor\",\"unicode\":\"U+2693\",\"translated_descriptions\":{\"ar\":\"مِرسَاة\",\"bg\":\"Котва\",\"ca\":\"Àncora\",\"cs\":\"Kotva\",\"de\":\"Anker\",\"eo\":\"Ankro\",\"es\":\"Ancla\",\"et\":\"Ankur\",\"fa\":\"لنگر\",\"fi\":\"Ankkuri\",\"fr\":\"Ancre\",\"hr\":\"sidro\",\"hu\":\"Horgony\",\"id\":\"Jangkar\",\"it\":\"Ancora\",\"ja\":\"いかり\",\"nb_NO\":\"Anker\",\"nl\":\"Anker\",\"pt\":\"Âncora\",\"pt_BR\":\"Âncora\",\"ru\":\"Якорь\",\"si\":null,\"sk\":\"Kotva\",\"sq\":\"Spirancë\",\"sr\":\"сидро\",\"sv\":\"Ankare\",\"szl\":null,\"tzm\":null,\"uk\":\"Якір\",\"vi\":\"Mỏ neo\",\"zh_Hans\":\"锚\",\"zh_Hant\":\"船錨\"}},{\"number\":61,\"emoji\":\"🎧\",\"description\":\"Headphones\",\"unicode\":\"U+1F3A7\",\"translated_descriptions\":{\"ar\":\"سَمّاعَة رَأس\",\"bg\":\"Слушалки\",\"ca\":\"Auriculars\",\"cs\":\"Sluchátka\",\"de\":\"Kopfhörer\",\"eo\":\"Kapaŭdilo\",\"es\":\"Cascos\",\"et\":\"Kõrvaklapid\",\"fa\":\"هدفون\",\"fi\":\"Kuulokkeet\",\"fr\":\"Casque audio\",\"hr\":\"slušalice\",\"hu\":\"Fejhallgató\",\"id\":\"Headphone\",\"it\":\"Cuffie\",\"ja\":\"ヘッドホン\",\"nb_NO\":\"Hodetelefoner\",\"nl\":\"Koptelefoon\",\"pt\":\"Fones\",\"pt_BR\":\"Fones de ouvido\",\"ru\":\"Наушники\",\"si\":null,\"sk\":\"Slúchadlá\",\"sq\":\"Kufje\",\"sr\":\"слушалице\",\"sv\":\"Hörlurar\",\"szl\":null,\"tzm\":null,\"uk\":\"Навушники\",\"vi\":\"Tai nghe\",\"zh_Hans\":\"耳机\",\"zh_Hant\":\"耳機\"}},{\"number\":62,\"emoji\":\"📁\",\"description\":\"Folder\",\"unicode\":\"U+1F4C1\",\"translated_descriptions\":{\"ar\":\"مُجَلَّد\",\"bg\":\"Папка\",\"ca\":\"Carpeta\",\"cs\":\"Složka\",\"de\":\"Ordner\",\"eo\":\"Dosierujo\",\"es\":\"Carpeta\",\"et\":\"Kaust\",\"fa\":\"پوشه\",\"fi\":\"Kansio\",\"fr\":\"Dossier\",\"hr\":\"mapu\",\"hu\":\"Mappa\",\"id\":\"Map\",\"it\":\"Cartella\",\"ja\":\"フォルダー\",\"nb_NO\":\"Mappe\",\"nl\":\"Map\",\"pt\":\"Pasta\",\"pt_BR\":\"Pasta\",\"ru\":\"Папка\",\"si\":null,\"sk\":\"Fascikel\",\"sq\":\"Dosje\",\"sr\":\"фасцикла\",\"sv\":\"Mapp\",\"szl\":null,\"tzm\":\"Asdaw\",\"uk\":\"Тека\",\"vi\":\"Thư mục\",\"zh_Hans\":\"文件夹\",\"zh_Hant\":\"資料夾\"}},{\"number\":63,\"emoji\":\"📌\",\"description\":\"Pin\",\"unicode\":\"U+1F4CC\",\"translated_descriptions\":{\"ar\":\"دَبُّوس\",\"bg\":\"Кабърче\",\"ca\":\"Xinxeta\",\"cs\":\"Špendlík\",\"de\":\"Stecknadel\",\"eo\":\"Pinglo\",\"es\":\"Alfiler\",\"et\":\"Nööpnõel\",\"fa\":\"سنجاق\",\"fi\":\"Nuppineula\",\"fr\":\"Punaise\",\"hr\":\"pribadača\",\"hu\":\"Rajszeg\",\"id\":\"Pin\",\"it\":\"Puntina\",\"ja\":\"ピン\",\"nb_NO\":\"Tegnestift\",\"nl\":\"Duimspijker\",\"pt\":\"Pionés\",\"pt_BR\":\"Alfinete\",\"ru\":\"Булавка\",\"si\":null,\"sk\":\"Špendlík\",\"sq\":\"Karficë\",\"sr\":\"чиода\",\"sv\":\"Häftstift\",\"szl\":null,\"tzm\":null,\"uk\":\"Кнопка\",\"vi\":\"Ghim\",\"zh_Hans\":\"图钉\",\"zh_Hant\":\"圖釘\"}}]")).map(({ emoji: e, description: t, translated_descriptions: n }) => [e, [t, Object.keys(n).reduce((e, t) => {
	for (let r of Wy(t)) e[r] = n[t];
	return e;
}, {})]]));
function mT(e, t) {
	let n = pT.get(e);
	if (!n) throw Error(`Emoji mapping not found for emoji ${e}`);
	let [r, i] = n;
	for (let e of Wy(t)) if (i[e]) return i[e];
	return r;
}
var hT = {
	container: "_container_1lqqy_8",
	segment: "_segment_1lqqy_15",
	emoji: "_emoji_1lqqy_23",
	label: "_label_1lqqy_29"
};
// src/crypto/SasEmoji/SasEmoji.tsx
function gT({ emoji: e, className: t }) {
	let { language: n } = B(), r = e.map((e, t) => /* @__PURE__ */ O("div", {
		className: hT.segment,
		children: [/* @__PURE__ */ D("div", {
			className: hT.emoji,
			"aria-hidden": !0,
			children: e
		}), /* @__PURE__ */ D("div", {
			className: hT.label,
			children: mT(e, n)
		})]
	}, t));
	return /* @__PURE__ */ D("div", {
		className: (0, z.default)(hT.container, t),
		children: r
	});
}
var _T = {
	container: "_container_ocwi7_8",
	body: "_body_ocwi7_15",
	buttons: "_buttons_ocwi7_21"
};
// src/crypto/LegacyCryptoUnsupportedView/LegacyCryptoUnsupportedView.tsx
function vT({ vm: e }) {
	let { translate: t } = B(), { brand: n, version: r } = H(e);
	return /* @__PURE__ */ D("div", {
		className: _T.container,
		children: /* @__PURE__ */ O(V, {
			className: _T.body,
			direction: "column",
			align: "center",
			gap: "var(--cpd-space-2x)",
			children: [
				/* @__PURE__ */ D(fe, {
					as: "h1",
					weight: "semibold",
					size: "md",
					children: t("error|legacy_crypto_unsupported|title")
				}),
				/* @__PURE__ */ D(F, {
					size: "lg",
					children: t("error|legacy_crypto_unsupported|description", { brand: n })
				}),
				/* @__PURE__ */ D(F, {
					size: "lg",
					children: t("error|legacy_crypto_unsupported|actions", { version: r }, { b: (e) => /* @__PURE__ */ D("strong", { children: e }) })
				}),
				e.onSendLogsClick ? /* @__PURE__ */ O("div", {
					className: _T.buttons,
					children: [/* @__PURE__ */ D(A, {
						kind: "destructive",
						Icon: gw,
						onClick: e.onSignOutClick,
						children: t("action|remove_this_device")
					}), /* @__PURE__ */ D(A, {
						kind: "primary",
						Icon: fw,
						onClick: e.onSendLogsClick,
						children: t("bug_reporting|send_logs")
					})]
				}) : /* @__PURE__ */ D(A, {
					kind: "destructive",
					Icon: gw,
					onClick: e.onSignOutClick,
					children: t("action|remove_this_device")
				})
			]
		})
	});
}
var yT = {
	error: "_error_nprn3_8",
	buttons: "_buttons_nprn3_14"
};
// src/crypto/DeleteKeyStorageView/DeleteKeyStorageView.tsx
function bT({ vm: e }) {
	let { translate: t } = B(), { busy: n, failed: r } = H(e);
	return /* @__PURE__ */ O(V, {
		direction: "column",
		gap: "var(--cpd-space-6x)",
		children: [
			/* @__PURE__ */ D(F, { children: t("encryption|delete_key_storage|description") }),
			r && /* @__PURE__ */ D(F, {
				className: yT.error,
				role: "alert",
				children: t("encryption|delete_key_storage|error")
			}),
			/* @__PURE__ */ O(V, {
				className: yT.buttons,
				align: "center",
				justify: "end",
				gap: "var(--cpd-space-4x)",
				children: [/* @__PURE__ */ D(A, {
					kind: "secondary",
					size: "md",
					disabled: n,
					onClick: e.cancel,
					children: t("action|cancel")
				}), /* @__PURE__ */ D(A, {
					kind: "primary",
					size: "md",
					destructive: !0,
					disabled: n,
					Icon: n ? he : IS,
					onClick: e.confirm,
					children: t("action|delete")
				})]
			})
		]
	});
}
var xT = {
	wrapper: "_wrapper_4v6va_8",
	container: "_container_4v6va_15",
	profile: "_profile_4v6va_41",
	constrainedText: "_constrainedText_4v6va_55",
	displayname: "_displayname_4v6va_62",
	userId: "_userId_4v6va_67",
	createAccount: "_createAccount_4v6va_72",
	profilePrimary: "_profilePrimary_4v6va_77",
	profileSecondary: "_profileSecondary_4v6va_81",
	actions: "_actions_4v6va_84",
	avatarWrapper: "_avatarWrapper_4v6va_98",
	avatarWithStatus: "_avatarWithStatus_4v6va_106",
	iconStatusEmoji: "_iconStatusEmoji_4v6va_110",
	triggerButton: "_triggerButton_4v6va_127",
	displayName: "_displayName_4v6va_149"
}, ST = {
	statusPill: "_statusPill_1uwxs_8",
	menuStatusEmoji: "_menuStatusEmoji_1uwxs_21",
	menuStatusText: "_menuStatusText_1uwxs_25"
}, CT = ({ status: e, clearStatus: t, ref: n, ...r }) => /* @__PURE__ */ O("div", {
	ref: n,
	...r,
	className: ST.statusPill,
	children: [
		/* @__PURE__ */ D(F, {
			as: "span",
			className: ST.menuStatusEmoji,
			children: e.emoji
		}),
		/* @__PURE__ */ D(F, {
			as: "span",
			className: ST.menuStatusText,
			children: e.text
		}),
		/* @__PURE__ */ D(N, {
			onClick: t,
			"aria-label": U("menus|user_menu|clear_status"),
			tooltip: U("menus|user_menu|clear_status"),
			size: "28px",
			children: /* @__PURE__ */ D(AS, {})
		})
	]
}), wT = 30, TT = 256, ET = new Intl.Segmenter(), DT = new TextEncoder();
function OT(e) {
	let t = 0, n = 0, r = 0;
	for (let { segment: i, index: a } of ET.segment(e)) {
		let o = n + DT.encode(i).length;
		if (t === wT || o > TT) return e.slice(0, r);
		t++, n = o, r = a + i.length;
	}
	return e;
}
var kT = {
	customStatus: "_customStatus_cn6so_8",
	emojiButton: "_emojiButton_cn6so_18",
	selected: "_selected_cn6so_36",
	textField: "_textField_cn6so_42",
	action: "_action_cn6so_47",
	pickerMenu: "_pickerMenu_cn6so_53"
}, AT = "😄";
function jT({ onSave: e, onCancel: t, recentEmojis: n, onRecordRecentEmoji: r }) {
	let [i, a] = T(AT), [o, s] = T(""), [c, l] = T(!1), u = o.trim(), d = h((e) => (a(e), l(!1), !0), []), f = h(() => {
		u ? e({
			emoji: i,
			text: u
		}) : t();
	}, [
		u,
		i,
		e,
		t
	]), p = h((e) => {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), f());
	}, [f]), m = h((t) => {
		t.preventDefault(), u && e({
			emoji: i,
			text: u
		});
	}, [
		u,
		i,
		e
	]);
	return /* @__PURE__ */ O(Se, {
		className: kT.customStatus,
		onSubmit: m,
		children: [
			/* @__PURE__ */ D(ve, {
				open: c,
				onOpenChange: l,
				title: U("status|set_status|choose_emoji"),
				showTitle: !1,
				align: "start",
				className: kT.pickerMenu,
				trigger: /* @__PURE__ */ D("button", {
					type: "button",
					className: (0, z.default)(kT.emojiButton, { [kT.selected]: c }),
					"aria-label": U("status|set_status|choose_emoji"),
					children: i
				}),
				children: /* @__PURE__ */ D(tT, {
					onChoose: d,
					recentEmojis: n,
					onRecordRecent: r,
					onFinished: () => l(!1),
					showQuickReactions: !1
				})
			}),
			/* @__PURE__ */ D(ce, {
				name: "custom-status",
				className: kT.textField,
				children: /* @__PURE__ */ D(Ee, {
					value: o,
					onChange: (e) => s(OT(e.currentTarget.value)),
					placeholder: U("status|set_status|set_status_prompt"),
					"aria-label": U("status|set_status|set_status_prompt"),
					autoFocus: !0
				})
			}),
			/* @__PURE__ */ D(_e, {
				kind: "primary",
				size: "md",
				role: "button",
				tabIndex: 0,
				className: kT.action,
				onClick: f,
				onKeyDown: p,
				children: U(u ? "action|save" : "action|cancel")
			})
		]
	});
}
var MT = {
	setStatusContainer: "_setStatusContainer_15yw5_8",
	setStatusTrigger: "_setStatusTrigger_15yw5_13",
	disabledTrigger: "_disabledTrigger_15yw5_26",
	menuItem: "_menuItem_15yw5_30",
	dropdownEmoji: "_dropdownEmoji_15yw5_38"
}, NT = {
	in_a_meeting: {
		emoji: "💬",
		textKey: dx("status|set_status|in_a_meeting")
	},
	focus_time: {
		emoji: "💡",
		textKey: dx("status|set_status|focus_time")
	},
	on_the_road: {
		emoji: "🚙",
		textKey: dx("status|set_status|on_the_road")
	},
	be_right_back: {
		emoji: "☕️",
		textKey: dx("status|set_status|be_right_back")
	},
	away: {
		emoji: "🌴",
		textKey: dx("status|set_status|away")
	},
	custom: {
		emoji: "✍️",
		textKey: dx("status|set_status|custom")
	}
}, PT = Object.keys(NT);
function FT({ value: e }) {
	return /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D("span", {
		className: MT.dropdownEmoji,
		children: NT[e].emoji
	}), /* @__PURE__ */ D("span", { children: U(NT[e].textKey) })] });
}
function IT({ vm: e, initialCustomMode: t = !1 }) {
	let { userStatus: n, recentEmojis: r, disabled: i } = H(e), [a, o] = T(t), s = h((e) => e === null ? null : /* @__PURE__ */ D(FT, { value: e }), []);
	return n ? /* @__PURE__ */ D(CT, {
		status: n,
		clearStatus: e.clearStatus
	}) : a ? /* @__PURE__ */ D(jT, {
		onSave: (t) => {
			o(!1), e.setStatus(t);
		},
		onCancel: () => o(!1),
		recentEmojis: r,
		onRecordRecentEmoji: e.recordRecentEmoji
	}) : /* @__PURE__ */ D(oe, {
		values: PT,
		label: null,
		trigger: (e) => /* @__PURE__ */ D("div", {
			className: MT.setStatusContainer,
			children: /* @__PURE__ */ O(_e, {
				className: (0, z.default)(MT.setStatusTrigger, { [MT.disabledTrigger]: i }),
				"aria-label": U("status|set_status|set_status_prompt"),
				"aria-disabled": i,
				...e,
				children: [/* @__PURE__ */ D(ew, {}), /* @__PURE__ */ D(F, {
					as: "span",
					type: "body",
					size: "md",
					weight: "medium",
					children: U("status|set_status|set_status_prompt")
				})]
			})
		}),
		onValueChange: (t) => {
			if (t === "custom") {
				e.onSetCustomStatusClick ? e.onSetCustomStatusClick() : o(!0);
				return;
			}
			let n = NT[t];
			n && e.setStatus({
				emoji: n.emoji,
				text: U(n.textKey)
			});
		},
		renderItem: s,
		disabled: i
	});
}
// src/menus/UserMenu/UserMenu.tsx
function LT({ vm: e, className: t }) {
	let { userId: n, displayName: r, avatarUrl: i, expanded: a, open: o, actions: s, showAvatar: c, userStatus: l, setStatusViewModel: u, showUserStatus: d = !0 } = H(e), { translate: f } = B(), p = /* @__PURE__ */ D("button", {
		className: xT.triggerButton,
		"aria-label": f("menus|user_menu|title"),
		type: "button",
		children: /* @__PURE__ */ O("div", {
			className: xT.avatarWrapper,
			children: [/* @__PURE__ */ D(ne, {
				id: n,
				name: r,
				type: "round",
				size: "36px",
				src: i,
				className: l ? xT.avatarWithStatus : void 0
			}), l && /* @__PURE__ */ D(F, {
				as: "div",
				className: xT.iconStatusEmoji,
				children: l.emoji
			})]
		})
	});
	return /* @__PURE__ */ O("div", {
		className: (0, z.default)(xT.wrapper, t),
		children: [/* @__PURE__ */ O(ve, {
			open: o,
			showTitle: !1,
			title: f("menus|user_menu|title"),
			trigger: p,
			onOpenChange: e.setOpen,
			align: "start",
			side: "right",
			className: xT.container,
			children: [
				/* @__PURE__ */ O("section", {
					className: (0, z.default)(xT.profile, xT.profilePrimary),
					children: [
						c && /* @__PURE__ */ D(ne, {
							id: n,
							name: r,
							type: "round",
							size: "64px",
							src: i
						}),
						/* @__PURE__ */ D(F, {
							className: (0, z.default)(xT.displayname, xT.constrainedText),
							type: "body",
							size: "lg",
							weight: "semibold",
							as: "span",
							children: r
						}),
						d && /* @__PURE__ */ D(IT, { vm: u })
					]
				}),
				/* @__PURE__ */ O("section", {
					className: (0, z.default)(xT.profile, xT.profileSecondary),
					children: [
						/* @__PURE__ */ D(F, {
							"data-testid": "userId",
							size: "md",
							as: "span",
							type: "body",
							className: (0, z.default)(xT.userId, xT.constrainedText),
							children: n
						}),
						s.createAccount && /* @__PURE__ */ D(A, {
							className: xT.createAccount,
							size: "md",
							as: "button",
							kind: "primary",
							onClick: e.createAccount,
							children: f("menus|user_menu|create_an_account")
						}),
						s.signIn && /* @__PURE__ */ O(F, {
							as: "span",
							weight: "medium",
							children: [f("menus|user_menu|got_an_account"), /* @__PURE__ */ D(_e, {
								as: "button",
								onClick: e.signIn,
								children: f("menus|user_menu|sign_in")
							})]
						})
					]
				}),
				/* @__PURE__ */ D(Ce, {}),
				/* @__PURE__ */ O("section", {
					className: xT.actions,
					children: [
						s.openHomePage && /* @__PURE__ */ D(P, {
							Icon: mC,
							label: f("user_menu|open_home"),
							onSelect: e.openHomePage
						}),
						s.linkNewDevice && /* @__PURE__ */ D(P, {
							Icon: RS,
							label: f("user_menu|link_new_device"),
							onSelect: e.linkNewDevice
						}),
						s.openSecurity && /* @__PURE__ */ D(P, {
							Icon: OC,
							label: f("user_menu|open_security"),
							onSelect: e.openSecurity
						}),
						s.openFeedback && /* @__PURE__ */ D(P, {
							Icon: mS,
							label: f("user_menu|open_feedback"),
							onSelect: e.openFeedback
						}),
						s.openSettings && /* @__PURE__ */ D(P, {
							Icon: mw,
							label: f("user_menu|open_settings"),
							onSelect: e.openSettings
						})
					]
				})
			]
		}), a && /* @__PURE__ */ D(F, {
			type: "heading",
			size: "sm",
			as: "span",
			weight: "semibold",
			className: xT.displayName,
			children: r
		})]
	});
}
var RT = {
	notificationBadge: "_notificationBadge_19whq_8",
	visible: "_visible_19whq_16",
	dot: "_dot_19whq_33",
	count: "_count_19whq_40",
	notification: "_notification_19whq_8",
	highlight: "_highlight_19whq_48",
	badge2Char: "_badge2Char_19whq_57",
	badge3Char: "_badge3Char_19whq_63"
};
// src/notifications/NotificationBadgeView/NotificationBadgeView.tsx
function zT({ vm: e, className: t }) {
	let { translate: n } = B(), { shouldRender: r, isVisible: i, isNotification: a, isHighlight: o, isKnocked: s, badgeType: c, symbol: l, isClickable: u, ariaLabel: d, tabIndex: f, showUnsentTooltip: p } = H(e);
	if (!r) return /* @__PURE__ */ D(E, {});
	let m = (0, z.default)(t, RT.notificationBadge, {
		[RT.visible]: i,
		[RT.notification]: a,
		[RT.highlight]: o,
		[RT.dot]: c === "dot",
		[RT.badge2Char]: c === "badge_2char",
		[RT.badge3Char]: c === "badge_3char",
		"cpd-theme-light": c !== "dot"
	}), h = o ? "highlight" : a ? "notification" : void 0, g = s ? /* @__PURE__ */ D(cS, { "aria-label": n("room|knock_sent") }) : /* @__PURE__ */ D("span", {
		className: RT.count,
		children: l
	}), _ = u ? /* @__PURE__ */ D("button", {
		type: "button",
		"data-testid": "notification-badge",
		"data-badge-type": c,
		"data-notification-level": h,
		className: m,
		"aria-label": d,
		tabIndex: f,
		onClick: e.onClick,
		children: g
	}) : /* @__PURE__ */ D("div", {
		"data-testid": "notification-badge",
		"data-badge-type": c,
		"data-notification-level": h,
		className: m,
		children: g
	});
	return p ? /* @__PURE__ */ D(ke, {
		label: n("notifications|message_didnt_send"),
		placement: "right",
		children: _
	}) : _;
}
var BT = {
	readMarker: "_readMarker_1t1ld_8",
	labelledMarker: "_labelledMarker_1t1ld_16",
	labelledLine: "_labelledLine_1t1ld_23",
	label: "_label_1t1ld_16",
	line: "_line_1t1ld_36"
};
// src/room/timeline/ReadMarker/ReadMarker.tsx
function VT({ eventId: e, kind: t, showLine: n = !0, label: r, as: i = "li", onCurrentMarkerRef: a, onGhostLineRef: o, onGhostTransitionEnd: s, className: c }) {
	let l = t === "current" && n && r !== void 0, u = null;
	return t === "ghost" ? u = /* @__PURE__ */ D("hr", {
		className: BT.line,
		ref: o,
		onTransitionEnd: s,
		"data-eventid": e
	}) : l ? u = /* @__PURE__ */ D("div", {
		className: BT.labelledLine,
		role: "separator",
		"aria-label": r,
		children: /* @__PURE__ */ D("span", {
			className: BT.label,
			children: r
		})
	}) : n && (u = /* @__PURE__ */ D("hr", { className: BT.line })), /* @__PURE__ */ D(i, {
		className: (0, z.default)(c, BT.readMarker, { [BT.labelledMarker]: l }),
		ref: t === "current" ? a : void 0,
		"data-scroll-tokens": t === "current" ? e : void 0,
		children: u
	});
}
// src/room/timeline/EventPresentation/EventPresentationContext.ts
var HT = {
	layout: "group",
	density: "default"
}, UT = l(HT);
UT.displayName = "EventPresentationContext";
var WT = UT.Provider;
function GT() {
	return g(UT);
}
function KT() {
	let { layout: e, density: t } = GT();
	return {
		"data-event-layout": e,
		"data-event-density": t
	};
}
// src/core/utils/applyReplacerOnString.ts
function qT(e, t) {
	return t ? (Array.isArray(e) ? e : [e]).map((e, n) => typeof e == "string" && t(new Re(e), 0) || e) : e;
}
// src/room/timeline/event-tile/body/EventContentBodyView/EventContentBodyView.tsx
var JT = p(function({ vm: e, as: t, ref: n }) {
	let { body: r, formattedBody: i, replacer: a, className: o, dir: s, parseFormattedBody: c } = H(e), l = i ? (c ?? ((e, t) => Le(e, t ? { replace: t } : void 0)))(i, a) : qT(r, a);
	return D(t === "span" ? "span" : "div", {
		ref: n,
		className: o,
		dir: s,
		children: l
	});
}), YT = {
	content: "_content_1wtpw_8",
	icon: "_icon_1wtpw_17"
};
// src/room/timeline/event-tile/body/HiddenBodyView/HiddenBodyView.tsx
function XT({ vm: e, className: t, ref: n }) {
	let { reason: r } = H(e), i = B().translate, a = r ? i("timeline|pending_moderation_reason", { reason: r }) : i("timeline|pending_moderation");
	return /* @__PURE__ */ O("span", {
		className: (0, z.default)(YT.content, t),
		ref: n,
		children: [/* @__PURE__ */ D(Pw, {
			className: YT.icon,
			"aria-hidden": "true"
		}), /* @__PURE__ */ D(F, {
			as: "span",
			children: a
		})]
	});
}
var ZT = {
	button: "_button_1ync4_8",
	content: "_content_1ync4_27",
	icon: "_icon_1ync4_34"
};
// src/room/timeline/event-tile/body/HiddenMediaPlaceholder/HiddenMediaPlaceholder.tsx
function QT({ className: e, onClick: t, children: n }) {
	return /* @__PURE__ */ D("button", {
		type: "button",
		onClick: t,
		className: (0, z.default)(ZT.button, e),
		children: /* @__PURE__ */ O("span", {
			className: ZT.content,
			children: [/* @__PURE__ */ D(Iw, {
				className: ZT.icon,
				"aria-hidden": "true"
			}), /* @__PURE__ */ D("span", { children: n })]
		})
	});
}
var $T = {
	content: "_content_1xhpr_8",
	icon: "_icon_1xhpr_17"
};
// src/room/timeline/event-tile/body/RedactedBodyView/RedactedBodyView.tsx
function eE({ vm: e, className: t, ref: n }) {
	let { text: r, tooltip: i } = H(e), a = /* @__PURE__ */ O("span", {
		className: (0, z.default)($T.content, t),
		ref: n,
		children: [/* @__PURE__ */ D(IS, {
			className: $T.icon,
			"aria-hidden": "true"
		}), /* @__PURE__ */ D("span", { children: r })]
	});
	return i ? /* @__PURE__ */ D(ke, {
		description: i,
		children: a
	}) : a;
}
var tE = {
	content: "_content_1dw8a_8",
	invalid: "_invalid_1dw8a_99"
}, nE = { mediaBody: "_mediaBody_9mib0_8" };
// src/room/timeline/event-tile/body/MediaBody/MediaBody.tsx
function rE({ as: e, className: t, children: n, ...r }) {
	return /* @__PURE__ */ D(e || "div", {
		className: (0, z.default)("mx_MediaBody", nE.mediaBody, t),
		...r,
		children: n
	});
}
// src/room/timeline/event-tile/body/MFileBodyView/FileBodyView.tsx
var iE = /* @__PURE__ */ function(e) {
	return e.EXPORT = "EXPORT", e.DECRYPTION_PENDING = "DECRYPTION_PENDING", e.ENCRYPTED = "ENCRYPTED", e.UNENCRYPTED = "UNENCRYPTED", e.INVALID = "INVALID", e;
}({}), aE = /* @__PURE__ */ function(e) {
	return e.ATTACHMENT = "ATTACHMENT", e.AUDIO = "AUDIO", e.DOWNLOAD = "DOWNLOAD", e.VIDEO = "VIDEO", e;
}({});
function oE(e) {
	return e === "AUDIO" ? Hw : e === "DOWNLOAD" ? WS : e === "VIDEO" ? Aw : uS;
}
function sE({ vm: e, refIFrame: t, refLink: n, className: r }) {
	let { translate: i } = B(), { state: a, showInfo: o, infoLabel: s, infoTooltip: c, infoIcon: l, infoHref: u, showDownload: d, downloadLabel: f, downloadTitle: p, downloadHref: m, showOpen: h, openLabel: g, showInlineDownload: _ } = H(e), v = s ?? i("common|attachment"), y = c ?? v, b = oE(l), x = f ?? i("action|download"), S = /* @__PURE__ */ D(A, {
		as: "button",
		size: "md",
		kind: "secondary",
		"aria-label": v,
		Icon: b,
		onClick: e.onInfoClick,
		children: /* @__PURE__ */ D("span", { children: v })
	}), C = _ || h && g ? /* @__PURE__ */ O("div", {
		"data-type": "actions",
		children: [_ && /* @__PURE__ */ D(N, {
			size: "28px",
			kind: "secondary",
			"aria-label": x,
			tooltip: x,
			onClick: e.onInfoClick,
			children: /* @__PURE__ */ D(WS, {})
		}), h && g && /* @__PURE__ */ D(N, {
			size: "28px",
			kind: "secondary",
			"aria-label": g,
			tooltip: g,
			onClick: e.onOpenClick,
			children: /* @__PURE__ */ D(iC, {})
		})]
	}) : null, w = o ? C ? /* @__PURE__ */ O(rE, {
		"data-type": "info",
		children: [/* @__PURE__ */ D(ke, {
			description: y,
			placement: "right",
			children: S
		}), C]
	}) : /* @__PURE__ */ D(ke, {
		description: y,
		placement: "right",
		children: /* @__PURE__ */ D(rE, {
			"data-type": "info",
			children: S
		})
	}) : null, T = (0, z.default)(tE.content, r), ee = p ?? x;
	switch (a) {
		case "EXPORT": return /* @__PURE__ */ D("span", {
			className: T,
			children: /* @__PURE__ */ D("a", {
				href: u,
				children: w
			})
		});
		case "DECRYPTION_PENDING": return /* @__PURE__ */ O("span", {
			className: T,
			children: [w, d && /* @__PURE__ */ D("div", {
				"data-type": "download",
				children: /* @__PURE__ */ D(A, {
					size: "md",
					kind: "secondary",
					Icon: WS,
					onClick: e.onDownloadClick,
					children: x
				})
			})]
		});
		case "ENCRYPTED": return /* @__PURE__ */ O("span", {
			className: T,
			children: [w, d && /* @__PURE__ */ O("div", {
				"data-type": "download",
				children: [/* @__PURE__ */ D("div", {
					"aria-hidden": !0,
					style: { display: "none" },
					children: /* @__PURE__ */ D(A, {
						size: "md",
						kind: "secondary",
						Icon: WS,
						as: "a",
						ref: n
					})
				}), /* @__PURE__ */ D("iframe", {
					"aria-hidden": !0,
					title: ee,
					src: "usercontent/",
					onLoad: e.onDownloadIframeLoad,
					ref: t,
					sandbox: "allow-scripts allow-downloads"
				})]
			})]
		});
		case "UNENCRYPTED": return /* @__PURE__ */ O("span", {
			className: T,
			children: [w, d && /* @__PURE__ */ D("div", {
				"data-type": "download",
				children: /* @__PURE__ */ D(A, {
					size: "md",
					kind: "secondary",
					Icon: WS,
					as: "a",
					href: m,
					target: "_blank",
					rel: "noreferrer noopener",
					onClick: e.onDownloadLinkClick,
					children: x
				})
			})]
		});
		default: return /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D("span", {
			className: T,
			children: w
		}), /* @__PURE__ */ D("span", {
			className: (0, z.default)(T, tE.invalid),
			children: i("timeline|m.file|error_invalid")
		})] });
	}
}
// ../../node_modules/.pnpm/blurhash@2.0.5/node_modules/blurhash/dist/esm/index.js
var cE = /* @__PURE__ */ "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~".split(""), lE = (e) => {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = cE.indexOf(r);
		t = t * 83 + i;
	}
	return t;
}, uE = (e) => {
	let t = e / 255;
	return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}, dE = (e) => {
	let t = Math.max(0, Math.min(1, e));
	return Math.trunc(t <= .0031308 ? t * 12.92 * 255 + .5 : (1.055 * t ** .4166666666666667 - .055) * 255 + .5);
}, fE = (e) => e < 0 ? -1 : 1, pE = (e, t) => fE(e) * Math.abs(e) ** +t, mE = class extends Error {
	constructor(e) {
		super(e), this.name = "ValidationError", this.message = e;
	}
}, hE = (e) => {
	if (!e || e.length < 6) throw new mE("The blurhash string must be at least 6 characters");
	let t = lE(e[0]), n = Math.floor(t / 9) + 1, r = t % 9 + 1;
	if (e.length !== 4 + 2 * r * n) throw new mE(`blurhash length mismatch: length is ${e.length} but it should be ${4 + 2 * r * n}`);
}, gE = (e) => {
	let t = e >> 16, n = e >> 8 & 255, r = e & 255;
	return [
		uE(t),
		uE(n),
		uE(r)
	];
}, _E = (e, t) => {
	let n = Math.floor(e / 361), r = Math.floor(e / 19) % 19, i = e % 19;
	return [
		pE((n - 9) / 9, 2) * t,
		pE((r - 9) / 9, 2) * t,
		pE((i - 9) / 9, 2) * t
	];
}, vE = (e, t, n, r) => {
	hE(e), r |= 1;
	let i = lE(e[0]), a = Math.floor(i / 9) + 1, o = i % 9 + 1, s = (lE(e[1]) + 1) / 166, c = Array(o * a);
	for (let t = 0; t < c.length; t++) if (t === 0) {
		let n = lE(e.substring(2, 6));
		c[t] = gE(n);
	} else {
		let n = lE(e.substring(4 + t * 2, 6 + t * 2));
		c[t] = _E(n, s * r);
	}
	let l = t * 4, u = new Uint8ClampedArray(l * n);
	for (let e = 0; e < n; e++) for (let r = 0; r < t; r++) {
		let i = 0, s = 0, d = 0;
		for (let l = 0; l < a; l++) for (let a = 0; a < o; a++) {
			let u = Math.cos(Math.PI * r * a / t) * Math.cos(Math.PI * e * l / n), f = c[a + l * o];
			i += f[0] * u, s += f[1] * u, d += f[2] * u;
		}
		let f = dE(i), p = dE(s), m = dE(d);
		u[4 * r + 0 + e * l] = f, u[4 * r + 1 + e * l] = p, u[4 * r + 2 + e * l] = m, u[4 * r + 3 + e * l] = 255;
	}
	return u;
}, yE = Object.defineProperty, bE = Object.defineProperties, xE = Object.getOwnPropertyDescriptors, SE = Object.getOwnPropertySymbols, CE = Object.prototype.hasOwnProperty, wE = Object.prototype.propertyIsEnumerable, TE = (e, t, n) => t in e ? yE(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, EE = (e, t) => {
	for (var n in t ||= {}) CE.call(t, n) && TE(e, n, t[n]);
	if (SE) for (var n of SE(t)) wE.call(t, n) && TE(e, n, t[n]);
	return e;
}, DE = (e, t) => bE(e, xE(t)), OE = (e, t) => {
	var n = {};
	for (var r in e) CE.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && SE) for (var r of SE(e)) t.indexOf(r) < 0 && wE.call(e, r) && (n[r] = e[r]);
	return n;
}, kE = class extends a.PureComponent {
	constructor() {
		super(...arguments), this.canvas = null, this.handleRef = (e) => {
			this.canvas = e, this.draw();
		}, this.draw = () => {
			let { hash: e, height: t, punch: n, width: r } = this.props;
			if (this.canvas) {
				let i = vE(e, r, t, n), a = this.canvas.getContext("2d"), o = a.createImageData(r, t);
				o.data.set(i), a.putImageData(o, 0, 0);
			}
		};
	}
	componentDidUpdate() {
		this.draw();
	}
	render() {
		let e = this.props, { hash: t, height: n, width: r } = e, i = OE(e, [
			"hash",
			"height",
			"width"
		]);
		return a.createElement("canvas", DE(EE({}, i), {
			height: n,
			width: r,
			ref: this.handleRef
		}));
	}
};
kE.defaultProps = {
	height: 128,
	width: 128
};
var AE = {
	position: "absolute",
	top: 0,
	bottom: 0,
	left: 0,
	right: 0,
	width: "100%",
	height: "100%"
}, jE = class extends a.PureComponent {
	componentDidUpdate() {
		if (this.props.resolutionX <= 0) throw Error("resolutionX must be larger than zero");
		if (this.props.resolutionY <= 0) throw Error("resolutionY must be larger than zero");
	}
	render() {
		let e = this.props, { hash: t, height: n, width: r, punch: i, resolutionX: o, resolutionY: s, style: c } = e, l = OE(e, [
			"hash",
			"height",
			"width",
			"punch",
			"resolutionX",
			"resolutionY",
			"style"
		]);
		return a.createElement("div", DE(EE({}, l), { style: DE(EE({
			display: "inline-block",
			height: n,
			width: r
		}, c), { position: "relative" }) }), a.createElement(kE, {
			hash: t,
			height: s,
			width: o,
			punch: i,
			style: AE
		}));
	}
};
jE.defaultProps = {
	height: 128,
	width: 128,
	resolutionX: 32,
	resolutionY: 32
};
var ME = {
	root: "_root_6eb3o_8",
	link: "_link_6eb3o_17",
	thumbnailContainer: "_thumbnailContainer_6eb3o_29",
	placeholder: "_placeholder_6eb3o_38",
	placeholderBlurhash: "_placeholderBlurhash_6eb3o_48",
	blurhash: "_blurhash_6eb3o_52",
	blurhashPulse: "_blurhashPulse_6eb3o_1",
	mediaContent: "_mediaContent_6eb3o_63",
	image: "_image_6eb3o_69",
	banner: "_banner_6eb3o_75",
	gifLabel: "_gifLabel_6eb3o_92",
	hiddenButton: "_hiddenButton_6eb3o_108",
	hiddenButtonContent: "_hiddenButtonContent_6eb3o_127",
	error: "_error_6eb3o_137",
	errorIcon: "_errorIcon_6eb3o_142"
}, NE = /* @__PURE__ */ function(e) {
	return e.ERROR = "ERROR", e.HIDDEN = "HIDDEN", e.READY = "READY", e;
}({}), PE = /* @__PURE__ */ function(e) {
	return e.NONE = "NONE", e.SPINNER = "SPINNER", e.BLURHASH = "BLURHASH", e;
}({});
function FE({ placeholder: e, blurhash: t, maxWidth: n, maxHeight: r, loadingLabel: i }) {
	switch (e) {
		case "BLURHASH": return t ? /* @__PURE__ */ D(jE, {
			className: ME.blurhash,
			hash: t,
			width: n ?? 320,
			height: r ?? 240
		}) : /* @__PURE__ */ D(he, {
			"aria-label": i,
			role: "progressbar"
		});
		case "SPINNER": return /* @__PURE__ */ D(he, {
			"aria-label": i,
			role: "progressbar"
		});
		default: return null;
	}
}
function IE({ vm: e, className: t, containerClassName: n, imageClassName: r, imageRef: i, children: a }) {
	let { translate: o } = B(), { state: s, alt: c, errorLabel: l, hiddenButtonLabel: u, src: d, thumbnailSrc: f, showAnimatedContentOnHover: p, placeholder: m = "NONE", blurhash: h, maxWidth: g, maxHeight: _, aspectRatio: v, isSvg: y, gifLabel: b, bannerLabel: x, tooltipLabel: S, linkUrl: C, linkTarget: w } = H(e), [ee, te] = T(!1), [E, ne] = T(!1), k = ee || E, re = (0, z.default)(t, ME.root), A = (0, z.default)(n, ME.thumbnailContainer), j = (0, z.default)(r, ME.image);
	if (s === "ERROR") {
		let e = _ === void 0 ? void 0 : { "--mx-image-reserved-height": `${_}px` };
		return /* @__PURE__ */ O("span", {
			className: (0, z.default)(re, ME.error),
			style: e,
			children: [/* @__PURE__ */ D(gC, {
				className: ME.errorIcon,
				width: "16",
				height: "16"
			}), l]
		});
	}
	let ie = k && p && d ? d : f ?? d, ae = g === void 0 ? void 0 : `${g}px`, oe = g === void 0 ? void 0 : "100%", se = {
		width: ae,
		maxWidth: oe,
		maxHeight: _,
		aspectRatio: v
	}, ce = y ? {
		width: ae,
		maxWidth: oe,
		maxHeight: _
	} : void 0, le = FE({
		placeholder: m,
		blurhash: h,
		maxWidth: g,
		maxHeight: _,
		loadingLabel: o("common|loading")
	}), M = le !== null, ue = s === "HIDDEN" ? /* @__PURE__ */ D("div", {
		style: {
			width: g,
			height: _
		},
		children: /* @__PURE__ */ D("button", {
			type: "button",
			className: ME.hiddenButton,
			onClick: e.onHiddenButtonClick,
			children: /* @__PURE__ */ O("div", {
				className: ME.hiddenButtonContent,
				children: [/* @__PURE__ */ D(Iw, {}), /* @__PURE__ */ D("span", { children: u })]
			})
		})
	}) : ie ? /* @__PURE__ */ D("img", {
		className: j,
		src: ie,
		alt: c,
		ref: i,
		onError: e.onImageError,
		onLoad: e.onImageLoad,
		onMouseEnter: () => te(!0),
		onMouseLeave: () => te(!1)
	}) : null, de = s === "READY" && x && k ? /* @__PURE__ */ D("span", {
		className: ME.banner,
		children: x
	}) : null, fe = s === "READY" && b && !k ? /* @__PURE__ */ D("p", {
		className: ME.gifLabel,
		children: b
	}) : null, pe = /* @__PURE__ */ O("div", {
		className: A,
		style: se,
		children: [M && /* @__PURE__ */ D("div", {
			className: (0, z.default)(ME.placeholder, { [ME.placeholderBlurhash]: m === "BLURHASH" && !!h }),
			children: le
		}), /* @__PURE__ */ O("div", {
			className: ME.mediaContent,
			style: ce,
			children: [
				ue,
				fe,
				de
			]
		})]
	});
	return S && (pe = /* @__PURE__ */ D(ke, {
		description: S,
		placement: "right",
		isTriggerInteractive: !0,
		children: pe
	})), s === "READY" && C && (pe = /* @__PURE__ */ D("a", {
		href: C,
		target: w,
		rel: w === "_blank" ? "noreferrer noopener" : void 0,
		className: ME.link,
		onClick: e.onLinkClick,
		onFocus: () => ne(!0),
		onBlur: () => ne(!1),
		children: pe
	})), /* @__PURE__ */ O("div", {
		className: re,
		children: [pe, a]
	});
}
var LE = {
	root: "_root_1rkau_8",
	measureImage: "_measureImage_1rkau_13",
	thumbnailContainer: "_thumbnailContainer_1rkau_17",
	placeholder: "_placeholder_1rkau_26",
	spinner: "_spinner_1rkau_35",
	blurhash: "_blurhash_1rkau_44",
	blurhashPulse: "_blurhashPulse_1rkau_1",
	mediaContent: "_mediaContent_1rkau_48",
	image: "_image_1rkau_53",
	banner: "_banner_1rkau_59",
	gifLabel: "_gifLabel_1rkau_76"
}, RE = /* @__PURE__ */ function(e) {
	return e.NONE = "NONE", e.SPINNER = "SPINNER", e.BLURHASH = "BLURHASH", e;
}({});
function zE({ placeholder: e, blurhash: t, maxWidth: n, maxHeight: r, loadingLabel: i }) {
	switch (e) {
		case "BLURHASH": return t ? /* @__PURE__ */ D(jE, {
			className: LE.blurhash,
			hash: t,
			width: n ?? 58,
			height: r ?? 44
		}) : /* @__PURE__ */ D("div", {
			className: LE.spinner,
			children: /* @__PURE__ */ D(he, {
				size: 32,
				"aria-label": i,
				role: "progressbar"
			})
		});
		case "SPINNER": return /* @__PURE__ */ D("div", {
			className: LE.spinner,
			children: /* @__PURE__ */ D(he, {
				size: 32,
				"aria-label": i,
				role: "progressbar"
			})
		});
		default: return null;
	}
}
function BE({ className: e, imageRef: t, src: n, thumbnailSrc: r, alt: i, maxWidth: a, maxHeight: o, aspectRatio: s, isSvg: c, placeholder: l = "NONE", blurhash: u, showAnimatedContentOnHover: d, showImage: f = !0, gifLabel: p, bannerLabel: m, onImageLoad: h, onImageError: g }) {
	let { translate: _ } = B(), [v, y] = T(!1), b = v && d && n ? n : r ?? n;
	if (!b) return /* @__PURE__ */ D("div", { className: (0, z.default)(LE.root, e) });
	if (a === void 0 || o === void 0 || s === void 0) return f ? /* @__PURE__ */ D("div", {
		className: (0, z.default)(LE.root, e),
		children: /* @__PURE__ */ D("img", {
			className: LE.measureImage,
			src: b,
			ref: t,
			alt: i,
			onError: g,
			onLoad: h
		})
	}) : /* @__PURE__ */ D("div", { className: (0, z.default)(LE.root, e) });
	let x = {
		maxWidth: a,
		maxHeight: o,
		aspectRatio: s
	}, S = c ? {
		width: a,
		maxWidth: a,
		maxHeight: o
	} : {
		width: "100%",
		height: "100%",
		maxWidth: a,
		maxHeight: o
	}, C = zE({
		placeholder: l,
		blurhash: u,
		maxWidth: a,
		maxHeight: o,
		loadingLabel: _("common|loading")
	});
	return /* @__PURE__ */ D("div", {
		className: (0, z.default)(LE.root, e),
		children: /* @__PURE__ */ O("div", {
			className: LE.thumbnailContainer,
			style: x,
			children: [C && /* @__PURE__ */ D("div", {
				className: LE.placeholder,
				children: C
			}), /* @__PURE__ */ O("div", {
				className: LE.mediaContent,
				style: S,
				children: [
					f ? /* @__PURE__ */ D("img", {
						className: LE.image,
						src: b,
						ref: t,
						alt: i,
						onError: g,
						onLoad: h,
						onMouseEnter: () => y(!0),
						onMouseLeave: () => y(!1)
					}) : null,
					p && !v ? /* @__PURE__ */ D("p", {
						className: LE.gifLabel,
						children: p
					}) : null,
					m && v ? /* @__PURE__ */ D("span", {
						className: LE.banner,
						children: m
					}) : null
				]
			})]
		})
	});
}
var VE = {
	content: "_content_1sgf8_8",
	allowButton: "_allowButton_1sgf8_13"
};
// src/room/timeline/event-tile/body/MjolnirBodyView/MjolnirBodyView.tsx
function HE({ vm: e, className: t, ref: n }) {
	H(e);
	let r = B().translate;
	return /* @__PURE__ */ D("div", {
		className: (0, z.default)(VE.content, t),
		ref: n,
		children: /* @__PURE__ */ D("i", { children: r("timeline|mjolnir|message_hidden", {}, { a: (t) => /* @__PURE__ */ D("button", {
			type: "button",
			className: VE.allowButton,
			onClick: (t) => {
				t.preventDefault(), t.stopPropagation(), e.onAllow();
			},
			children: t
		}) }) })
	});
}
var UE = {
	root: "_root_acuv8_1",
	container: "_container_acuv8_5",
	video: "_video_acuv8_10",
	hiddenButton: "_hiddenButton_acuv8_17",
	hiddenButtonContent: "_hiddenButtonContent_acuv8_30",
	loadingContainer: "_loadingContainer_acuv8_40",
	error: "_error_acuv8_48"
}, WE = {
	ERROR: "ERROR",
	HIDDEN: "HIDDEN",
	LOADING: "LOADING",
	READY: "READY"
};
function GE({ vm: e, className: t, containerClassName: n, videoRef: r, children: i }) {
	let { state: a, videoLabel: o, videoTitle: s, hiddenButtonLabel: c, errorLabel: l, maxWidth: u, maxHeight: d, aspectRatio: f, src: p, poster: m, preload: h, controls: g, muted: _, autoPlay: v } = H(e), y = (0, z.default)(t, UE.root), b = (0, z.default)(n, UE.container), x = {
		width: u === void 0 ? void 0 : `min(100%, ${u}px)`,
		maxWidth: u,
		maxHeight: d,
		aspectRatio: f
	};
	return a === WE.ERROR ? /* @__PURE__ */ O("span", {
		className: (0, z.default)(y, UE.error),
		children: [/* @__PURE__ */ D(uC, {
			width: "16",
			height: "16"
		}), l]
	}) : a === WE.HIDDEN ? /* @__PURE__ */ D("span", {
		className: y,
		children: /* @__PURE__ */ D("div", {
			className: b,
			style: x,
			children: /* @__PURE__ */ D("button", {
				type: "button",
				onClick: e.onPreviewClick,
				className: UE.hiddenButton,
				children: /* @__PURE__ */ O("div", {
					className: UE.hiddenButtonContent,
					children: [/* @__PURE__ */ D(Iw, {}), /* @__PURE__ */ D("span", { children: c })]
				})
			})
		})
	}) : a === WE.LOADING ? /* @__PURE__ */ D("span", {
		className: y,
		children: /* @__PURE__ */ D("div", {
			className: b,
			style: x,
			children: /* @__PURE__ */ D("div", {
				className: UE.loadingContainer,
				children: /* @__PURE__ */ D(he, {
					"aria-label": "Loading...",
					role: "progressbar"
				})
			})
		})
	}) : /* @__PURE__ */ O("span", {
		className: y,
		children: [/* @__PURE__ */ D("div", {
			className: b,
			style: x,
			"data-video-body-mask-target": "",
			children: /* @__PURE__ */ D("video", {
				className: UE.video,
				ref: r,
				src: p,
				"aria-label": o,
				title: s,
				controls: g,
				controlsList: "nodownload",
				crossOrigin: "anonymous",
				preload: h,
				muted: _,
				autoPlay: v,
				poster: m,
				onPlay: e.onPlay
			})
		}), i]
	});
}
var KE = {
	root: "_root_1bcfk_8",
	text: "_text_1bcfk_25",
	caption: "_caption_1bcfk_26",
	notice: "_notice_1bcfk_30",
	emote: "_emote_1bcfk_35",
	annotated: "_annotated_1bcfk_40",
	annotatedInline: "_annotatedInline_1bcfk_49",
	annotation: "_annotation_1bcfk_53",
	editedMarker: "_editedMarker_1bcfk_61",
	bodyLink: "_bodyLink_1bcfk_75",
	emoteSender: "_emoteSender_1bcfk_80"
}, qE = /* @__PURE__ */ function(e) {
	return e.TEXT = "TEXT", e.NOTICE = "NOTICE", e.EMOTE = "EMOTE", e.CAPTION = "CAPTION", e;
}({}), JE = /* @__PURE__ */ function(e) {
	return e.NONE = "NONE", e.LINK = "LINK", e;
}({});
function YE(e, t) {
	return !t || !f(e) ? e : c(e, { ref: t });
}
function XE({ vm: e, body: t, bodyRef: n, urlPreviews: r, className: i }) {
	let a = KT(), { id: s, kind: c, bodyWrapper: l = "NONE", bodyLinkHref: u, showEditedMarker: d, editedMarkerText: f, editedMarkerAriaLabel: p, editedMarkerTooltip: m, editedMarkerCaption: h, showPendingModerationMarker: g, pendingModerationText: _, emoteSenderName: v } = H(e), y = (0, z.default)(i, KE.root, {
		[KE.text]: c === "TEXT",
		[KE.notice]: c === "NOTICE",
		[KE.emote]: c === "EMOTE",
		[KE.caption]: c === "CAPTION"
	}), b = YE(t, n), x = e.onEditedMarkerClick ? (t) => {
		t.preventDefault(), t.stopPropagation(), e.onEditedMarkerClick?.(t);
	} : void 0, S = [];
	if (d) {
		let e = /* @__PURE__ */ D("button", {
			type: "button",
			className: (0, z.default)(KE.annotation, KE.editedMarker),
			onClick: x,
			"aria-label": p,
			"data-textual-body-edited-marker": "",
			children: /* @__PURE__ */ D("span", { children: f })
		});
		S.push(m ? /* @__PURE__ */ D(ke, {
			description: m,
			caption: h,
			isTriggerInteractive: !0,
			children: e
		}, "edited-marker") : o.cloneElement(e, { key: "edited-marker" }));
	}
	if (g && S.push(/* @__PURE__ */ D("span", {
		className: KE.annotation,
		"data-textual-body-pending-moderation": "",
		children: _
	}, "pending-moderation-marker")), l === "LINK" && u && (b = /* @__PURE__ */ D("a", {
		href: u,
		className: KE.bodyLink,
		children: b
	})), S.length > 0) {
		let e = (0, z.default)(KE.annotated, { [KE.annotatedInline]: c === "EMOTE" });
		b = O(c === "EMOTE" ? "span" : "div", {
			dir: "auto",
			className: e,
			"data-textual-body-annotation-wrapper": "",
			children: [b, S]
		});
	}
	return c === "EMOTE" ? /* @__PURE__ */ O("div", {
		id: s,
		className: y,
		onClick: e.onRootClick,
		dir: "auto",
		...a,
		children: [
			"*\xA0",
			/* @__PURE__ */ D("button", {
				type: "button",
				className: KE.emoteSender,
				onClick: e.onEmoteSenderClick,
				children: v
			}),
			"\xA0",
			b,
			r
		]
	}) : /* @__PURE__ */ O("div", {
		id: s,
		className: y,
		onClick: e.onRootClick,
		...a,
		children: [b, r]
	});
}
var ZE = { content: "_content_6gcu5_8" };
// src/room/timeline/event-tile/body/UnknownBodyView/UnknownBodyView.tsx
function QE({ text: e, className: t, ref: n }) {
	return /* @__PURE__ */ D("div", {
		className: (0, z.default)(ZE.content, t),
		ref: n,
		children: e
	});
}
var $E = {
	content: "_content_bkfxu_10",
	source: "_source_bkfxu_24",
	toggle: "_toggle_bkfxu_34",
	expanded: "_expanded_bkfxu_68"
};
// src/room/timeline/event-tile/body/ViewSourceEventView/ViewSourceEventView.tsx
function eD({ vm: e, className: t, expandedClassName: n, ref: r }) {
	let i = KT(), { expanded: a, preview: o, source: s } = H(e), c = B().translate, l = c("devtools|toggle_event"), u = (0, z.default)($E.content, t, { [$E.expanded]: a }, a && n);
	return /* @__PURE__ */ O("span", {
		className: u,
		ref: r,
		...i,
		children: [a ? /* @__PURE__ */ D("pre", {
			className: $E.source,
			children: s
		}) : /* @__PURE__ */ D("code", {
			className: $E.source,
			children: o
		}), /* @__PURE__ */ D(ke, {
			description: l,
			placement: "top",
			children: /* @__PURE__ */ D("button", {
				type: "button",
				"aria-label": l,
				className: $E.toggle,
				onClick: e.onToggle,
				children: D(a ? PS : iC, {})
			})
		})]
	});
}
var tD = {
	tileErrorView: "_tileErrorView_1nx8u_1",
	line: "_line_1nx8u_8",
	message: "_message_1nx8u_16",
	viewSourceButton: "_viewSourceButton_1nx8u_20"
};
// src/room/timeline/event-tile/EventTileView/TileErrorView/TileErrorView.tsx
function nD({ vm: e, className: t }) {
	let n = KT(), { message: r, eventType: i, bugReportCtaLabel: a, viewSourceCtaLabel: o } = H(e);
	return /* @__PURE__ */ D("li", {
		className: (0, z.default)(tD.tileErrorView, t),
		...n,
		children: /* @__PURE__ */ O("div", {
			className: tD.line,
			role: "status",
			children: [
				/* @__PURE__ */ O("span", {
					className: tD.message,
					children: [r, i && ` (${i})`]
				}),
				a && /* @__PURE__ */ D(A, {
					kind: "secondary",
					size: "md",
					onClick: e.onBugReportClick,
					children: a
				}),
				o && /* @__PURE__ */ D("button", {
					type: "button",
					className: tD.viewSourceButton,
					onClick: e.onViewSourceClick,
					children: o
				})
			]
		})
	});
}
var rD = {
	pill: "_pill_v00ef_8",
	label: "_label_v00ef_14",
	icon: "_icon_v00ef_19"
};
// src/core/pill-input/Pill/Pill.tsx
function iD({ className: e, children: t, label: n, onClick: r, ...i }) {
	let a = v(), { translate: o } = B();
	return /* @__PURE__ */ O(V, {
		display: "inline-flex",
		gap: "var(--cpd-space-1x)",
		align: "center",
		className: (0, z.default)(rD.pill, e),
		...i,
		children: [
			t,
			/* @__PURE__ */ D("span", {
				id: a,
				className: rD.label,
				children: n
			}),
			r && /* @__PURE__ */ D(N, {
				type: "button",
				"aria-describedby": a,
				size: "16px",
				onClick: r,
				"aria-label": o("action|delete"),
				className: (0, z.default)(rD.icon, "mx_Dialog_nonDialogButton"),
				children: /* @__PURE__ */ D(AS, {})
			})
		]
	});
}
// ../../node_modules/.pnpm/react-merge-refs@3.0.2_react@19.3.1/node_modules/react-merge-refs/dist/index.js
function aD(e) {
	return (t) => {
		for (let n of e) sD(n, t);
	};
}
function oD(e) {
	return (t) => {
		let n = [];
		for (let r of e) {
			let e = sD(r, t), i = typeof e == "function";
			n.push(i ? e : () => sD(r, null));
		}
		return () => {
			for (let e of n) e();
		};
	};
}
function sD(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
var cD = parseInt(te.split(".")[0], 10) >= 19 ? oD : aD;
function lD(e) {
	return S(() => cD(e), e);
}
var uD = {
	pillInput: "_pillInput_fb9j9_8",
	input: "_input_fb9j9_24",
	largerInput: "_largerInput_fb9j9_36"
};
// src/core/pill-input/PillInput/PillInput.tsx
function dD({ className: e, children: t, onRemoveChildren: n, inputProps: r, ...i }) {
	let a = w(null), o = Dy(r, ["onKeyDown", "ref"]), c = lD([a, r?.ref]), l = s.toArray(t).length > 0;
	return /* @__PURE__ */ O(V, {
		...i,
		gap: "var(--cpd-space-2x)",
		direction: "column",
		className: (0, z.default)(uD.pillInput, e),
		onClick: (e) => {
			e.preventDefault(), e.stopPropagation(), a.current?.focus();
		},
		children: [l && /* @__PURE__ */ D(V, {
			gap: "var(--cpd-space-2x)",
			wrap: "wrap",
			align: "center",
			children: t
		}), /* @__PURE__ */ D("input", {
			ref: c,
			autoComplete: "off",
			className: uD.input,
			onKeyDown: (e) => {
				let t = e.currentTarget.value.trim();
				e.key === "Backspace" && !t ? (e.preventDefault(), n?.(e)) : r?.onKeyDown?.(e);
			},
			...o
		})]
	});
}
var fD = {
	container: "_container_mcq5y_8",
	secondaryAction: "_secondaryAction_mcq5y_16",
	primaryAction: "_primaryAction_mcq5y_20",
	title: "_title_mcq5y_24",
	description: "_description_mcq5y_28"
}, pD = {
	ConnectionLost: "ConnectionLost",
	NeedsConsent: "NeedsConsent",
	ResourceLimited: "ResourceLimited",
	UnsentMessages: "UnsentMessages",
	LocalRoomFailed: "LocalRoomFailed"
};
function mD({ vm: e }) {
	let { translate: t } = B(), n = H(e), r = v(), i = h((t) => {
		t.preventDefault(), e.onDeleteAllClick?.();
	}, [e]), a = h((t) => {
		t.preventDefault(), e.onResendAllClick?.();
	}, [e]), o = h((t) => {
		t.preventDefault(), e.onRetryRoomCreationClick?.();
	}, [e]), s = h(() => {
		e.onTermsAndConditionsClicked?.();
	}, [e]);
	if (n.state === null) return null;
	switch (n.state) {
		case pD.ConnectionLost: return /* @__PURE__ */ D(iT, {
			type: "info",
			role: "status",
			"aria-labelledby": r,
			children: /* @__PURE__ */ O("div", {
				className: fD.container,
				children: [/* @__PURE__ */ D(F, {
					className: fD.title,
					id: r,
					weight: "medium",
					children: U("tchap|server_connectivity_lost_title", void 0, { a: (e) => /* @__PURE__ */ D("a", {
						target: "_blank",
						rel: "noreferrer noopener",
						href: "https://status.tchap.numerique.gouv.fr",
						children: e
					}) })
				}), /* @__PURE__ */ D(F, {
					className: fD.description,
					children: t("room|status_bar|server_connectivity_lost_description")
				})]
			})
		});
		case pD.NeedsConsent: return /* @__PURE__ */ D(iT, {
			type: "info",
			role: "status",
			"aria-labelledby": r,
			actions: /* @__PURE__ */ D(A, {
				onClick: s,
				className: fD.primaryAction,
				kind: "primary",
				size: "md",
				as: "a",
				href: n.consentUri,
				target: "_blank",
				rel: "noreferrer noopener",
				children: t("terms|tac_button")
			}),
			children: /* @__PURE__ */ D("div", {
				className: fD.container,
				children: /* @__PURE__ */ D(F, {
					className: fD.title,
					id: r,
					weight: "medium",
					children: t("room|status_bar|requires_consent_agreement_title")
				})
			})
		});
		case pD.ResourceLimited: return /* @__PURE__ */ D(iT, {
			type: "info",
			role: "status",
			"aria-labelledby": r,
			actions: n.adminContactHref && /* @__PURE__ */ D(A, {
				kind: "secondary",
				size: "md",
				as: "a",
				href: n.adminContactHref,
				target: "_blank",
				rel: "noreferrer noopener",
				children: t("room|status_bar|contact_account_provider")
			}),
			children: /* @__PURE__ */ O("div", {
				className: fD.container,
				children: [/* @__PURE__ */ D(F, {
					className: fD.title,
					id: r,
					weight: "medium",
					children: {
						monthly_active_user: t("room|status_bar|monthly_user_limit_reached_title"),
						hs_disabled: t("room|status_bar|homeserver_blocked_title")
					}[n.resourceLimit] || t("room|status_bar|exceeded_resource_limit_title")
				}), /* @__PURE__ */ D(F, {
					className: fD.description,
					children: t("room|status_bar|exceeded_resource_limit_description")
				})]
			})
		});
		case pD.LocalRoomFailed: return /* @__PURE__ */ D(iT, {
			role: "status",
			type: "info",
			"aria-labelledby": r,
			actions: /* @__PURE__ */ D(A, {
				size: "md",
				kind: "primary",
				className: fD.primaryAction,
				Icon: iw,
				onClick: o,
				children: t("action|retry")
			}),
			children: /* @__PURE__ */ D(F, {
				className: fD.title,
				id: r,
				weight: "medium",
				children: t("room|status_bar|failed_to_create_room_title")
			})
		});
		case pD.UnsentMessages: return /* @__PURE__ */ D(iT, {
			role: "status",
			type: "info",
			actions: n.isResending ? /* @__PURE__ */ D(he, {}) : /* @__PURE__ */ O(E, { children: [e.onDeleteAllClick && /* @__PURE__ */ D(A, {
				size: "md",
				kind: "secondary",
				Icon: IS,
				className: fD.secondaryAction,
				onClick: i,
				children: t("room|status_bar|delete_all")
			}), e.onResendAllClick && /* @__PURE__ */ D(A, {
				size: "md",
				kind: "primary",
				Icon: iw,
				onClick: a,
				className: fD.primaryAction,
				children: t("room|status_bar|retry_all")
			})] }),
			"aria-labelledby": r,
			children: /* @__PURE__ */ O("div", {
				className: fD.container,
				children: [/* @__PURE__ */ D(F, {
					className: fD.title,
					id: r,
					weight: "medium",
					children: U("tchap|server_connectivity_lost_title", void 0, { a: (e) => /* @__PURE__ */ D("a", {
						target: "_blank",
						rel: "noreferrer noopener",
						href: "https://status.tchap.numerique.gouv.fr",
						children: e
					}) })
				}), /* @__PURE__ */ D(F, {
					className: fD.description,
					children: t("room|status_bar|select_messages_to_retry")
				})]
			})
		});
		default: return null;
	}
}
var hD = {
	container: "_container_2bui5_8",
	header: "_header_2bui5_22",
	avatar: "_avatar_2bui5_30",
	name: "_name_2bui5_34",
	roundedCornerContainer: "_roundedCornerContainer_2bui5_40"
}, gD = ({ vm: e, RoomAvatar: t }) => {
	let n = H(e), { translate: r } = B();
	return /* @__PURE__ */ O("div", {
		"data-testid": "widget-pip-container",
		className: hD.container,
		onMouseDown: e.onStartMoving,
		children: [/* @__PURE__ */ O("div", {
			className: hD.header,
			children: [
				/* @__PURE__ */ D(N, {
					size: "28px",
					"data-testid": "base-card-back-button",
					onClick: (t) => e.onBackClick(t),
					tooltip: r("action|back"),
					kind: "secondary",
					children: /* @__PURE__ */ D(wS, {})
				}),
				/* @__PURE__ */ D(t, {
					className: hD.avatar,
					size: "20px"
				}),
				/* @__PURE__ */ D("span", {
					className: hD.name,
					children: n.roomName
				})
			]
		}), /* @__PURE__ */ D("div", {
			className: hD.roundedCornerContainer,
			children: /* @__PURE__ */ D(e.persistentAppComponent, {
				persistentWidgetId: n.widgetId,
				persistentRoomId: n.roomId
			})
		})]
	});
}, _D = ({ vm: e, overlay: t }) => {
	let { hidden: n, classNames: r, persistKey: i, zIndex: a, pointerEvents: o } = H(e);
	return n ? null : /* @__PURE__ */ D("div", {
		className: r?.root,
		children: /* @__PURE__ */ D("div", {
			className: r?.persistedWrapper,
			children: /* @__PURE__ */ O(e.PersistedElement, {
				persistKey: i,
				zIndex: a,
				children: [/* @__PURE__ */ D("div", {
					className: r?.body,
					style: o ? { pointerEvents: o } : void 0,
					children: /* @__PURE__ */ D(e.ElementCall, {})
				}), t]
			})
		})
	});
}, vD = {
	mock: "_mock_oem66_8",
	sectionTitle: "_sectionTitle_oem66_23",
	secondary: "_secondary_oem66_27",
	error: "_error_oem66_31",
	members: "_members_oem66_35",
	buttons: "_buttons_oem66_41",
	log: "_log_oem66_45",
	config: "_config_oem66_46"
}, yD = ({ vm: e }) => {
	let { unknownRoom: t, roomId: n, intent: r, joined: i, theme: a, themeLabel: o, languageLabel: s, participants: c, audioEnabled: l, videoEnabled: u, alwaysOnScreen: d, canClose: f, supportsReactions: p, allowJoinUnmutedViaIntent: m, log: h, configJson: g, initializedWith: _ } = H(e), v = U("voip|element_call_mock|title");
	return t ? /* @__PURE__ */ D("section", {
		className: vD.mock,
		"aria-label": v,
		children: /* @__PURE__ */ D(F, {
			as: "span",
			size: "sm",
			className: vD.error,
			children: U("voip|element_call_mock|unknown_room", { roomId: n })
		})
	}) : /* @__PURE__ */ O("section", {
		className: vD.mock,
		"data-theme": a,
		"aria-label": v,
		children: [
			/* @__PURE__ */ D(ue, { children: v }),
			/* @__PURE__ */ D(F, {
				as: "span",
				size: "sm",
				className: vD.secondary,
				children: U("voip|element_call_mock|status", {
					roomId: n,
					intent: r,
					state: U(i ? "voip|element_call_mock|in_call" : "voip|element_call_mock|in_lobby"),
					theme: o,
					language: s
				})
			}),
			/* @__PURE__ */ O("section", { children: [/* @__PURE__ */ D(de, {
				className: vD.sectionTitle,
				children: U("voip|element_call_mock|participants")
			}), c.length === 0 ? /* @__PURE__ */ D(F, {
				as: "span",
				size: "sm",
				className: vD.secondary,
				children: U("voip|element_call_mock|no_participants")
			}) : /* @__PURE__ */ D("ul", {
				className: vD.members,
				children: c.map((e) => /* @__PURE__ */ D(F, {
					as: "li",
					children: e.label
				}, e.id))
			})] }),
			/* @__PURE__ */ O("section", { children: [
				/* @__PURE__ */ D(de, {
					className: vD.sectionTitle,
					children: "HostBridge"
				}),
				/* @__PURE__ */ O(V, {
					className: vD.buttons,
					wrap: "wrap",
					gap: "var(--cpd-space-2x)",
					children: [
						/* @__PURE__ */ D(A, {
							size: "md",
							kind: "primary",
							onClick: () => void e.toggleJoined(),
							children: i ? "notifyHungUp" : "notifyJoined"
						}),
						/* @__PURE__ */ O(A, {
							size: "md",
							kind: "secondary",
							onClick: () => void e.toggleAlwaysOnScreen(),
							children: [
								"setAlwaysOnScreen(",
								String(!d),
								")"
							]
						}),
						/* @__PURE__ */ D(A, {
							size: "md",
							kind: "secondary",
							onClick: () => void e.toggleAudio(),
							children: U(l ? "voip|element_call_mock|mute_audio" : "voip|element_call_mock|unmute_audio")
						}),
						/* @__PURE__ */ D(A, {
							size: "md",
							kind: "secondary",
							onClick: () => void e.toggleVideo(),
							children: U(u ? "voip|element_call_mock|mute_video" : "voip|element_call_mock|unmute_video")
						}),
						f && /* @__PURE__ */ D(A, {
							size: "md",
							kind: "tertiary",
							onClick: () => void e.close(),
							children: U("action|close")
						})
					]
				}),
				/* @__PURE__ */ D(F, {
					as: "span",
					size: "sm",
					className: vD.secondary,
					children: U("voip|element_call_mock|host_bridge_facts", {
						supportsReactions: String(p),
						allowJoinUnmutedViaIntent: String(m),
						close: U(f ? "action|yes" : "action|no")
					})
				}),
				/* @__PURE__ */ D("ol", {
					className: vD.log,
					"aria-label": U("voip|element_call_mock|log_label"),
					tabIndex: 0,
					children: h.map((e) => /* @__PURE__ */ D("li", { children: e.text }, e.id))
				})
			] }),
			/* @__PURE__ */ O("section", { children: [
				/* @__PURE__ */ D(de, {
					className: vD.sectionTitle,
					children: U("voip|element_call_mock|configuration")
				}),
				/* @__PURE__ */ D("pre", {
					className: vD.config,
					"aria-label": U("voip|element_call_mock|config_label"),
					tabIndex: 0,
					children: g
				}),
				/* @__PURE__ */ D(F, {
					as: "span",
					size: "sm",
					className: vD.secondary,
					children: U("voip|element_call_mock|initialized_with", { value: _ })
				})
			] })
		]
	});
};
// src/room/HistoryVisibilityBadge/HistoryVisibilityBadge.tsx
function bD({ historyVisibility: e }) {
	let t = {
		color: "var(--cpd-color-icon-info-primary)",
		width: "1rem",
		height: "1rem"
	};
	switch (e) {
		case "invited":
		case "joined": return /* @__PURE__ */ O(re, {
			kind: "default",
			children: [/* @__PURE__ */ D(Pw, { ...t }), U("room|history_visibility_badge|private")]
		});
		case "shared": return /* @__PURE__ */ O(re, {
			kind: "default",
			children: [/* @__PURE__ */ D(fC, { ...t }), U("room|history_visibility_badge|shared")]
		});
		case "world_readable": return /* @__PURE__ */ O(re, {
			kind: "default",
			children: [/* @__PURE__ */ D(Ew, { ...t }), U("room|history_visibility_badge|world_readable")]
		});
		default: return null;
	}
}
var xD = {
	viewer: "_viewer_c0xbv_8",
	toolbar: "_toolbar_c0xbv_19",
	body: "_body_c0xbv_31",
	message: "_message_c0xbv_37",
	error: "_error_c0xbv_50"
};
// src/room/right-panel/DocumentViewerView/DocumentViewerView.tsx
function SD({ status: e, toolbar: t, children: n, className: r }) {
	let { translate: i } = B();
	return /* @__PURE__ */ O("div", {
		className: (0, z.default)(xD.viewer, r),
		"data-testid": "document-viewer",
		children: [t ? /* @__PURE__ */ D("div", {
			className: xD.toolbar,
			children: t
		}) : null, /* @__PURE__ */ O("div", {
			className: xD.body,
			children: [
				n,
				e === "loading" ? /* @__PURE__ */ D("div", {
					className: xD.message,
					role: "status",
					"aria-live": "polite",
					children: i("document_viewer|loading")
				}) : null,
				e === "error" ? /* @__PURE__ */ D("div", {
					className: (0, z.default)(xD.message, xD.error),
					role: "alert",
					children: i("document_viewer|error_load")
				}) : null
			]
		})]
	});
}
var CD = {
	pageForm: "_pageForm_1qm7v_10",
	zoomControls: "_zoomControls_1qm7v_11",
	pageInput: "_pageInput_1qm7v_30",
	pageSeparator: "_pageSeparator_1qm7v_46",
	pageTotal: "_pageTotal_1qm7v_47",
	zoomLevel: "_zoomLevel_1qm7v_52",
	surface: "_surface_1qm7v_61"
};
// src/room/right-panel/PdfViewerView/PdfViewerView.tsx
function wD(e, t) {
	return new Intl.NumberFormat(t, {
		style: "percent",
		maximumFractionDigits: 0
	}).format(e / 100);
}
function TD({ status: e, currentPage: t, pageCount: n, pageInput: r, children: i, onPageInputChange: a, onPageInputFocus: o, onPageInputBlur: s, onPageInputCancel: c, onPageSubmit: l, onZoomIn: u, onZoomOut: d, zoomPercent: f, className: p }) {
	let { translate: m, language: h } = B(), g = n > 0 ? /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D("form", {
		onSubmit: (e) => {
			e.preventDefault(), l();
		},
		children: /* @__PURE__ */ O("fieldset", {
			className: CD.pageForm,
			"aria-label": m("pdf_viewer|page_label", {
				page: t,
				total: n
			}),
			children: [
				/* @__PURE__ */ D("input", {
					"aria-label": m("pdf_viewer|page_number"),
					className: CD.pageInput,
					"data-testid": "pdf-page-input",
					inputMode: "numeric",
					onBlur: s,
					onChange: (e) => a(e.target.value),
					onFocus: o,
					onKeyDown: (e) => {
						e.key === "Escape" && (c(), e.currentTarget.blur());
					},
					value: r
				}),
				/* @__PURE__ */ D("span", {
					"aria-hidden": "true",
					className: CD.pageSeparator,
					children: "|"
				}),
				/* @__PURE__ */ D("span", {
					className: CD.pageTotal,
					"data-testid": "pdf-page-total",
					children: n
				})
			]
		})
	}), /* @__PURE__ */ O("fieldset", {
		className: CD.zoomControls,
		"aria-label": m("pdf_viewer|zoom"),
		children: [
			/* @__PURE__ */ D(N, {
				size: "28px",
				"aria-label": m("pdf_viewer|zoom_out"),
				tooltip: m("pdf_viewer|zoom_out"),
				"data-testid": "pdf-zoom-out",
				onClick: d,
				children: /* @__PURE__ */ D(IC, {})
			}),
			f === void 0 ? null : /* @__PURE__ */ D("span", {
				className: CD.zoomLevel,
				"data-testid": "pdf-zoom-level",
				children: wD(f, h)
			}),
			/* @__PURE__ */ D(N, {
				size: "28px",
				"aria-label": m("pdf_viewer|zoom_in"),
				tooltip: m("pdf_viewer|zoom_in"),
				"data-testid": "pdf-zoom-in",
				onClick: u,
				children: /* @__PURE__ */ D(JC, {})
			})
		]
	})] }) : void 0;
	return /* @__PURE__ */ D(SD, {
		status: e,
		toolbar: g,
		className: p,
		children: /* @__PURE__ */ D("div", {
			className: CD.surface,
			"data-testid": "pdf-surface",
			children: i
		})
	});
}
var ED = { content: "_content_1o4pd_10" };
// src/room/right-panel/MarkdownViewerView/MarkdownViewerView.tsx
function DD({ status: e, html: t, onContentClick: n, className: r }) {
	return /* @__PURE__ */ D(SD, {
		status: e,
		className: r,
		children: e === "ready" ? /* @__PURE__ */ D("div", {
			className: ED.content,
			"data-testid": "markdown-content",
			dir: "auto",
			onClickCapture: n,
			dangerouslySetInnerHTML: { __html: t }
		}) : null
	});
}
// src/room/right-panel/WidgetContextMenuView/WidgetContextMenuView.tsx
var OD = ({ vm: e }) => {
	let { translate: t } = B(), { showStreamAudioStreamButton: n, showEditButton: r, showSnapshotButton: i, showDeleteButton: a, showRevokeButton: s, showMoveButtons: c, isMenuOpened: l, userWidget: u, trigger: d } = H(e), f;
	n && (f = /* @__PURE__ */ D(P, {
		onSelect: e.onStreamAudioClick,
		label: t("widget|context_menu|start_audio_stream")
	}));
	let p;
	r && (p = /* @__PURE__ */ D(P, {
		onSelect: e.onEditClick,
		label: t("action|edit")
	}));
	let m;
	i && (m = /* @__PURE__ */ D(P, {
		onSelect: e.onSnapshotClick,
		label: t("widget|context_menu|screenshot")
	}));
	let h;
	a && (h = /* @__PURE__ */ D(P, {
		onSelect: e.onDeleteClick,
		label: t(u ? "action|remove" : "widget|context_menu|remove")
	}));
	let g;
	s && (g = /* @__PURE__ */ D(P, {
		onSelect: e.onRevokeClick,
		label: t("widget|context_menu|revoke")
	}));
	let [_, v] = c, y;
	_ && (y = /* @__PURE__ */ D(P, {
		onSelect: () => e.onMoveButton(-1),
		label: t("widget|context_menu|move_left")
	}));
	let b;
	v && (b = /* @__PURE__ */ D(P, {
		onSelect: () => e.onMoveButton(1),
		label: t("widget|context_menu|move_right")
	}));
	let x = () => l ? /* @__PURE__ */ O(E, { children: [
		f,
		p,
		g,
		h,
		m,
		y,
		b
	] }) : null, S = o.isValidElement(d) ? d : /* @__PURE__ */ D(N, {
		size: "24px",
		"aria-label": "context menu trigger button",
		inert: !0,
		tabIndex: -1,
		children: /* @__PURE__ */ D(HC, {})
	});
	return /* @__PURE__ */ D(ve, {
		title: "Widget context menu",
		open: l,
		showTitle: !1,
		side: "right",
		align: "start",
		trigger: S,
		onOpenChange: e.onFinished,
		children: x()
	});
}, kD = { content: "_content_u6fft_8" }, AD = { timelineSeparator: "_timelineSeparator_yq5ye_8" }, jD = ({ label: e, className: t, children: n, role: r = "separator" }) => /* @__PURE__ */ O(V, {
	className: (0, z.default)(t, AD.timelineSeparator),
	role: r,
	"aria-label": r === "separator" ? e : void 0,
	align: "center",
	children: [
		/* @__PURE__ */ D("hr", { role: "none" }),
		n,
		/* @__PURE__ */ D("hr", { role: "none" })
	]
}), MD = 15e3, ND = 75e3, PD = 45, FD = 75, ID = 23, LD = 26;
function RD(e, t) {
	let n = Date.now() - e, r = Math.abs(Math.ceil(n / 6e4)), i = Math.ceil(r / 60), a = Math.ceil(i / 24), o = t?.translate ?? U;
	return n >= 0 ? n <= MD ? o("time|few_seconds_ago") : n <= ND ? o("time|about_minute_ago") : r <= PD ? o("time|n_minutes_ago", { num: r }) : r <= FD ? o("time|about_hour_ago") : i <= ID ? o("time|n_hours_ago", { num: i }) : i <= LD ? o("time|about_day_ago") : o("time|n_days_ago", { num: a }) : (n = Math.abs(n), n <= MD ? o("time|in_few_seconds") : n <= ND ? o("time|in_about_minute") : r <= PD ? o("time|in_n_minutes", { num: r }) : r <= FD ? o("time|in_about_hour") : i <= ID ? o("time|in_n_hours", { num: i }) : i <= LD ? o("time|in_about_day") : o("time|in_n_days", { num: a }));
}
function zD(e) {
	return new Intl.RelativeTimeFormat(e?.language, {
		style: "long",
		numeric: "auto"
	});
}
var BD = {
	picker_menu_item: "_picker_menu_item_1kc2b_8",
	picker_form: "_picker_form_1kc2b_12",
	picker_input: "_picker_input_1kc2b_22",
	picker_input_date: "_picker_input_date_1kc2b_28"
}, VD = ({ vm: e, inputRef: t, onSubmitted: n, onDismissed: r }) => {
	let i = H(e), [a] = T(() => /* @__PURE__ */ new Date()), o = cf(i.jumpFromDate ? new Date(i.jumpFromDate) : a), { translate: s } = B(), c = v(), [l, u] = T(o), d = w(null), f = t ?? d, p = w(null), m = (e) => {
		e.key === "Tab" && (e.shiftKey ? r?.() : (e.preventDefault(), p.current?.focus()));
	}, h = (e) => {
		u(e.currentTarget.value);
	}, g = () => {
		e.onDatePicked?.(l), n?.();
	};
	return /* @__PURE__ */ D(P, {
		as: "div",
		"data-testid": "jump-to-date-picker",
		label: s("room|jump_to_date"),
		onSelect: (e) => {
			e.preventDefault();
		},
		hideChevron: !0,
		className: BD.picker_menu_item,
		children: /* @__PURE__ */ O(Se, {
			className: BD.picker_form,
			onSubmit: (e) => {
				e.preventDefault(), g();
			},
			children: [/* @__PURE__ */ D(ce, {
				name: "jump-to-date-field",
				className: BD.picker_input,
				children: /* @__PURE__ */ D(Ee, {
					ref: f,
					id: c,
					type: "date",
					"aria-label": s("room|jump_to_date_prompt"),
					onInput: h,
					onKeyDown: m,
					value: l,
					max: cf(a),
					className: BD.picker_input_date
				})
			}), /* @__PURE__ */ D(Te, {
				ref: p,
				className: BD.picker_button,
				type: "submit",
				kind: "primary",
				size: "md",
				onKeyDown: (e) => {
					e.key === "Tab" && (e.shiftKey ? (e.preventDefault(), f.current?.focus()) : r?.()), (e.key == "Enter" || e.key == " " || e.key == "Spacebar") && (e.preventDefault(), g());
				},
				children: s("action|go")
			})]
		})
	});
}, HD = {
	picker_menu: "_picker_menu_1p13c_8",
	picker_menu_item: "_picker_menu_item_1p13c_22",
	picker_separator: "_picker_separator_1p13c_26"
}, UD = ({ vm: e, open: t, trigger: n, onOpenChange: r }) => {
	let i = B(), { translate: a } = B(), o = w(null);
	return /* @__PURE__ */ O(ve, {
		open: t,
		onOpenChange: (e) => {
			r?.(e);
		},
		title: a("room|jump_to_date"),
		showTitle: !1,
		trigger: n,
		align: "start",
		className: HD.picker_menu,
		children: [
			/* @__PURE__ */ D(P, {
				label: Tg(zD(i).format(-1, "week")),
				onSelect: () => e.onLastWeekPicked?.(),
				"data-testid": "jump-to-date-last-week",
				hideChevron: !0,
				className: HD.picker_menu_item
			}),
			/* @__PURE__ */ D(P, {
				label: Tg(zD(i).format(-1, "month")),
				onSelect: () => e.onLastMonthPicked?.(),
				"data-testid": "jump-to-date-last-month",
				hideChevron: !0,
				className: HD.picker_menu_item
			}),
			/* @__PURE__ */ D(P, {
				label: a("room|jump_to_date_beginning"),
				onSelect: () => e.onBeginningPicked?.(),
				"data-testid": "jump-to-date-beginning",
				hideChevron: !0,
				className: HD.picker_menu_item,
				onKeyDown: (e) => {
					e.key === "ArrowDown" && (e.preventDefault(), o.current?.focus());
				}
			}),
			/* @__PURE__ */ D(Ce, {
				decorative: !0,
				className: HD.picker_separator
			}),
			/* @__PURE__ */ D(VD, {
				vm: e,
				inputRef: o,
				onSubmitted: () => r?.(!1),
				onDismissed: () => r?.(!1)
			})
		]
	});
}, WD = d(function({ label: e, tooltipOpen: t, className: n, ...r }, i) {
	let { translate: a } = B();
	return /* @__PURE__ */ D(ke, {
		description: a("room|jump_to_date"),
		placement: "right",
		open: t,
		children: /* @__PURE__ */ O(V, {
			ref: i,
			"data-testid": "jump-to-date-separator-button",
			className: n,
			"aria-live": "off",
			"aria-label": a("room|jump_to_date"),
			role: "button",
			tabIndex: 0,
			...r,
			children: [/* @__PURE__ */ D(fe, {
				as: "h2",
				size: "lg",
				"aria-hidden": "true",
				children: e
			}), /* @__PURE__ */ D(SS, {})]
		})
	});
});
// src/room/timeline/DateSeparatorView/DateSeparatorView.tsx
function GD({ vm: e, className: t }) {
	let { label: n, jumpToEnabled: r } = H(e), [i, a] = T(!1), [o, s] = T(!1), [c, l] = T(!1);
	return r ? /* @__PURE__ */ D(jD, {
		label: n,
		className: (0, z.default)(t),
		role: "none",
		children: /* @__PURE__ */ D(UD, {
			vm: e,
			open: i,
			onOpenChange: (e) => {
				a(e), e && (s(!1), l(!1));
			},
			trigger: /* @__PURE__ */ D(WD, {
				label: n,
				tooltipOpen: !i && (o || c),
				className: kD.content,
				onMouseEnter: () => s(!0),
				onMouseLeave: () => s(!1),
				onFocus: (e) => l(e.currentTarget.matches(":focus-visible")),
				onBlur: () => l(!1)
			})
		})
	}) : /* @__PURE__ */ D(jD, {
		label: n,
		className: (0, z.default)(t),
		children: /* @__PURE__ */ D(V, {
			className: kD.content,
			children: /* @__PURE__ */ D(fe, {
				as: "h2",
				size: "lg",
				"aria-hidden": "true",
				children: n
			})
		})
	});
}
// ../../node_modules/.pnpm/@tanstack+virtual-core@3.19.11_patch_hash=530725d29f16ff8df1f4e58a292a80396ab587fb78c3c174d2ac1ce1377af46c/node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
function KD(e) {
	return typeof e == "object" ? e.key : e;
}
function qD(e, t) {
	let n = e.length;
	return new Proxy(e, { get(e, r, i) {
		if (typeof r == "string") {
			let i = r.charCodeAt(0);
			if (i >= 48 && i <= 57) {
				let i = +r;
				if (Number.isInteger(i) && i >= 0 && i < n) {
					let n = e[i];
					if (typeof n != "object") {
						let r = t[i * 2];
						n = e[i] = {
							index: i,
							key: n,
							start: r,
							size: t[i * 2 + 1],
							end: r + t[i * 2 + 1],
							lane: 0
						};
					}
					return n;
				}
			}
			if (r === "length") return n;
		}
		return Reflect.get(e, r, i);
	} });
}
// ../../node_modules/.pnpm/@tanstack+virtual-core@3.19.11_patch_hash=530725d29f16ff8df1f4e58a292a80396ab587fb78c3c174d2ac1ce1377af46c/node_modules/@tanstack/virtual-core/dist/esm/utils.js
function JD(e, t, n) {
	let r = n.initialDeps ?? [], i, a = !0;
	function o() {
		let o = process.env.NODE_ENV !== "production" && !!n.key && !!n.debug?.call(n), s = 0;
		o && (s = Date.now());
		let c = e();
		if (!(c.length !== r.length || c.some((e, t) => r[t] !== e))) return i;
		r = c;
		let l = 0;
		if (o && (l = Date.now()), i = t(...c), o) {
			let e = Math.round((Date.now() - s) * 100) / 100, t = Math.round((Date.now() - l) * 100) / 100, r = t / 16, i = (e, t) => {
				for (e = String(e); e.length < t;) e = " " + e;
				return e;
			};
			console.info(`%c⏱ ${i(t, 5)} /${i(e, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * r, 120))}deg 100% 31%);`, n?.key);
		}
		return n?.onChange && !(a && n.skipInitialOnChange) && n.onChange(i), a = !1, i;
	}
	return o.updateDeps = (e) => {
		r = e;
	}, o;
}
function YD(e, t) {
	if (e === void 0) throw Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
	return e;
}
var XD = (e, t) => Math.abs(e - t) < 1.01, ZD = (e, t, n) => {
	let r;
	return Object.assign(function(...i) {
		e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n);
	}, { cancel: () => {
		e.clearTimeout(r);
	} });
};
// ../../node_modules/.pnpm/@tanstack+virtual-core@3.19.11_patch_hash=530725d29f16ff8df1f4e58a292a80396ab587fb78c3c174d2ac1ce1377af46c/node_modules/@tanstack/virtual-core/dist/esm/scroll-classifier.js
function QD({ offset: e, isScrolling: t, elementMax: n, holdOffset: r, scrollOffset: i, pendingWrite: a, clampedMaxAtWrite: o }) {
	return t && a === null && e === i ? "spurious" : a !== null && Math.abs(e - a.target) < 1.5 ? "readBack" : a !== null && !a.smooth && n !== null && a.target > n + r + .5 && Math.abs(e - (n + r)) < 1.5 || a !== null && !a.smooth && a.lowMaxes?.some((t) => Math.abs(e - t) < 1.5) ? "clampedReadBack" : o !== null && Math.abs(e - o) < 1.5 ? "clampedEcho" : "external";
}
var $D = (e) => e === "smooth" || e === "smoothFinishing";
function eO({ kind: e, offset: t, command: n, target: r }) {
	return e !== "spurious" && e !== "readBack" && e !== "clampedReadBack" && n?.index != null && n.phase !== "queued" && !$D(n.phase) && !XD(t, n.lastTargetOffset) && !XD(t, r()) && e !== "clampedEcho";
}
var tO = 40;
function nO(e) {
	let t = e[e.length - 1];
	if (t === void 0) return !1;
	let n = e.length - 2;
	for (; n >= 0 && t.t - e[n].t < tO;) n--;
	if (n < 0) return !1;
	let r = e[n], i = n - 1;
	for (; i >= 0 && r.t - e[i].t < tO;) i--;
	if (i < 0) return !1;
	let a = e[i], o = (t.offset - r.offset) / (t.t - r.t), s = (r.offset - a.offset) / (r.t - a.t);
	return o * s >= 0 && Math.abs(o) >= 2 * Math.abs(s) && Math.abs(o) - Math.abs(s) >= .8;
}
function rO(e) {
	let t = e[e.length - 1];
	if (t === void 0) return !1;
	let n = e.length - 2;
	for (; n >= 0 && t.t - e[n].t < tO;) n--;
	if (n < 0) return !1;
	let r = e[n];
	return Math.abs(t.offset - r.offset) / (t.t - r.t) >= .05;
}
// ../../node_modules/.pnpm/@tanstack+virtual-core@3.19.11_patch_hash=530725d29f16ff8df1f4e58a292a80396ab587fb78c3c174d2ac1ce1377af46c/node_modules/@tanstack/virtual-core/dist/esm/ios-gesture.js
var iO, aO = () => {
	if (iO !== void 0) return iO;
	if (typeof navigator > "u") return iO = !1;
	if (/iP(hone|od|ad)/.test(navigator.userAgent)) return iO = !0;
	let e = navigator.maxTouchPoints;
	return iO = navigator.platform === "MacIntel" && e !== void 0 && e > 0;
}, oO, sO = () => oO === void 0 ? oO = aO() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("overflow-anchor: auto") : oO, cO = () => !aO() || sO(), lO = {
	capture: !0,
	passive: !0
}, uO = class {
	constructor(e) {
		this.host = e, this._touch = null, this.inMotion = () => this._touch !== null && this._touch.phase !== "lateFling", this.dragging = () => this._touch?.phase === "down" && this._touch.moved, this.tail = () => this._touch?.phase === "tail" ? this._touch.moved ? "fling" : "tap" : null, this.onScroll = ({ isScrolling: e, ownReadBack: t, moved: n, external: r }) => (e && this._touch?.phase === "tail" ? this._openTail(this._touch.moved || !t, !1) : this._touch?.phase === "lateFling" && (this.host.now() > this._touch.until ? this._touch = null : r && e && n && this._openTail(!0, !1)), !t && e && n && this._touch?.phase === "down" ? (this._touch.moved = !0, !0) : !1), this.touchStart = () => {
			this.end(), this._touch = {
				phase: "down",
				moved: !1
			};
		}, this.touchEnd = () => {
			let e = this._touch?.phase === "down" && this._touch.moved;
			this.end(), this._openTail(e, e);
		}, this.end = () => {
			let e = this.host.getWindow();
			this._touch?.phase === "tail" && e != null && e.clearTimeout(this._touch.timerId), this._touch = null;
		}, this.listen = (e) => {
			let t = () => this.touchStart(), n = () => this.touchEnd();
			return e.addEventListener("touchstart", t, lO), e.addEventListener("touchend", n, lO), e.addEventListener("touchcancel", n, lO), () => {
				e.removeEventListener("touchstart", t, lO), e.removeEventListener("touchend", n, lO), e.removeEventListener("touchcancel", n, lO), this.end();
			};
		}, this._openTail = (e, t) => {
			let n = this.host.getWindow();
			if (n == null) return;
			this.end();
			let r = {
				phase: "tail",
				moved: e,
				awaitingFling: t,
				timerId: n.setTimeout(() => {
					this.host.tailStillMoving() ? this._openTail(r.moved, r.awaitingFling) : (this._touch = r.awaitingFling ? {
						phase: "lateFling",
						until: this.host.now() + 1e3
					} : null, this.host.onTailClosed());
				}, 150)
			};
			this._touch = r;
		};
	}
	get touch() {
		return this._touch;
	}
}, dO = (e) => {
	let { clientWidth: t, clientHeight: n } = e;
	return {
		width: Math.round(t),
		height: Math.round(n)
	};
}, fO = (e) => ({
	width: e.innerWidth,
	height: e.innerHeight
}), pO = (e) => {
	let t = /* @__PURE__ */ new Set();
	return {
		schedule: (n) => {
			let r = e.requestAnimationFrame(() => {
				t.delete(r), n();
			});
			t.add(r);
		},
		cancel: () => {
			t.forEach((t) => e.cancelAnimationFrame(t)), t.clear();
		}
	};
}, mO = (e) => e, hO = (e) => {
	let t = e.overscan * Math.max(e.lanes ?? 1, 1), n = Math.max(e.startIndex - t, 0), r = Math.min(e.endIndex + t, e.count - 1) - n + 1, i = Array(r);
	for (let e = 0; e < r; e++) i[e] = n + e;
	return i;
}, gO = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = e.targetWindow;
	if (!r) return;
	let i = (e) => {
		t(e);
	};
	if (i(dO(n)), !r.ResizeObserver) return () => {};
	let a = pO(r), o = new r.ResizeObserver(() => {
		let t = () => {
			i(dO(n));
		};
		e.options.useAnimationFrameWithResizeObserver ? a.schedule(t) : t();
	});
	return o.observe(n, { box: "content-box" }), () => {
		o.unobserve(n), a.cancel();
	};
}, _O = { passive: !0 }, vO = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = () => {
		t(fO(n));
	};
	return r(), n.addEventListener("resize", r, _O), () => {
		n.removeEventListener("resize", r);
	};
}, yO = typeof window > "u" || "onscrollend" in window, bO = (e, t, n) => {
	let r = e.scrollElement;
	if (!r) return;
	let i = e.targetWindow;
	if (!i) return;
	let a = e.options.useScrollendEvent && yO, o = 0, s = a ? null : ZD(i, () => t(n(r), !1), e.options.isScrollingResetDelay), c = (e) => () => {
		o = n(r), s?.(), t(o, e);
	}, l = c(!0), u = c(!1);
	return r.addEventListener("scroll", l, _O), a && r.addEventListener("scrollend", u, _O), () => {
		r.removeEventListener("scroll", l), a && r.removeEventListener("scrollend", u), s?.cancel();
	};
}, xO = (e, t) => bO(e, t, (t) => {
	let { horizontal: n, isRtl: r } = e.options;
	return n ? t.scrollLeft * (r && -1 || 1) : t.scrollTop;
}), SO = (e, t, n) => {
	if (n.options.useCachedMeasurements) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t);
		return n.itemSizeCache.get(r) ?? n.options.estimateSize(t);
	}
	if (t?.borderBoxSize) {
		let e = t.borderBoxSize[0];
		if (e) return Math.round(e[n.options.horizontal ? "inlineSize" : "blockSize"]);
	}
	if (!t) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t), i = n.itemSizeCache.get(r);
		if (i !== void 0) return i;
	}
	return e[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
}, CO = (e, { adjustments: t = 0, behavior: n }, r) => {
	var i;
	let { scrollElement: a, options: o } = r, s = e + t, c = o.horizontal && o.isRtl && a !== null && "ownerDocument" in a;
	(i = a?.scrollTo) == null || i.call(a, {
		[o.horizontal ? "left" : "top"]: c ? -s : s,
		behavior: n
	});
}, wO = (e, t) => e === "smooth" ? t ? "smoothLanded" : "smooth" : "instant", TO = (e) => e?.phase === "smooth" || e?.phase === "smoothLanded";
function EO(e, t, n, r) {
	if (t === 0) return !1;
	let i = r(0), a = /* @__PURE__ */ new Set(), o = 0;
	for (; o < e;) {
		let e = n(o);
		if (e === i) break;
		a.add(e), o++;
	}
	let s = e - o;
	if (s === 0 || s >= t) return !1;
	for (let e = 0; e < s; e++) if (r(e) !== n(o + e)) return !1;
	for (let e = s; e < t; e++) if (a.has(r(e))) return !1;
	return !0;
}
var DO = class {
	constructor(e) {
		this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache = /* @__PURE__ */ new Map(), this.itemSizeCacheVersion = 0, this.laneAssignments = /* @__PURE__ */ new Map(), this.pendingMin = null, this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.pendingScrollAnchor = null, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this._holdOffset = 0, this._reportedOverscroll = !1, this._iosGesture = new uO({
			getWindow: () => this.targetWindow,
			now: () => this.now(),
			tailStillMoving: () => {
				let e = this.scrollState;
				if (e?.phase !== "queued" || this.pendingWrite !== null) return !1;
				let t = this._readElementOffset();
				return t === null || this._lastElementOffset === null || Math.abs(t - this._lastElementOffset) < 1 ? !1 : (this._lastElementOffset = t, e.samples = [...e.samples ?? [], {
					t: this.now(),
					offset: t
				}], !0);
			},
			onTailClosed: () => {
				let e = this.scrollState;
				e?.phase === "queued" && rO(e.samples ?? []) && (this.scrollState = null), this._flushHoldIfReady(!0), this._writeAwaitingCommand(), this._retryClampedAdjustment();
			}
		}), this._lastElementOffset = null, this.pendingWrite = null, this._clampedAdjustment = null, this.elementsCache = /* @__PURE__ */ new Map(), this._resizeBatch = null, this.now = () => {
			var e;
			return ((e = this.targetWindow?.performance)?.now)?.call(e) ?? Date.now();
		}, this.observer = /* @__PURE__ */ (() => {
			let e = null, t = null, n = !1, r = !1, i = /* @__PURE__ */ new Set(), a = () => {
				if (e) return e;
				let r = this.targetWindow;
				if (!r || !r.ResizeObserver) return null;
				let i = t = pO(r);
				return e = new r.ResizeObserver((e) => {
					let t = () => {
						let t = { sync: !1 };
						this._resizeBatch = t;
						try {
							e.forEach(o);
						} finally {
							this._resizeBatch = null, t.notify && (this.notify(t.sync), this._noteClampMax(), this._flushHoldIfReady(!0), this._retryClampedAdjustment(), this.measureElement(null));
						}
					};
					if (this.options.useAnimationFrameWithResizeObserver) i.schedule(t);
					else {
						n = !0;
						try {
							t();
						} finally {
							n = !1;
						}
					}
				});
			}, o = (e) => {
				let t = e.target, n = this.indexFromElement(t);
				if (t.isConnected) this.isIndexInRange(n) && this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(t, e, this));
				else {
					this.observer.unobserve(t);
					for (let [e, n] of this.elementsCache) if (n === t) {
						this.elementsCache.delete(e);
						break;
					}
				}
			};
			return {
				disconnect: () => {
					var n;
					(n = a()) == null || n.disconnect(), t?.cancel(), i.clear(), r = !1, e = null, t = null;
				},
				observe: (o) => {
					let s = a();
					s && (n ? (i.add(o), r || (r = !0, t?.schedule(() => {
						r = !1, i.forEach((t) => {
							t.isConnected && e?.observe(t, { box: "border-box" });
						}), i.clear();
					}))) : s.observe(o, { box: "border-box" }));
				},
				unobserve: (e) => {
					var t;
					i.delete(e), (t = a()) == null || t.unobserve(e);
				}
			};
		})(), this.range = null, this.setOptions = (e) => {
			let t = {
				debug: !1,
				initialOffset: 0,
				overscan: 1,
				paddingStart: 0,
				paddingEnd: 0,
				scrollPaddingStart: 0,
				scrollPaddingEnd: 0,
				horizontal: !1,
				getItemKey: mO,
				rangeExtractor: hO,
				onChange: () => {},
				measureElement: SO,
				initialRect: {
					width: 0,
					height: 0
				},
				scrollMargin: 0,
				gap: 0,
				indexAttribute: "data-index",
				initialMeasurementsCache: [],
				lanes: 1,
				anchorTo: "start",
				followOnAppend: !1,
				scrollEndThreshold: 1,
				isScrollingResetDelay: 150,
				enabled: !0,
				isRtl: !1,
				useScrollendEvent: !1,
				useAnimationFrameWithResizeObserver: !1,
				laneAssignmentMode: "estimate",
				useCachedMeasurements: !1
			};
			for (let n in e) {
				let r = e[n];
				r !== void 0 && (t[n] = r);
			}
			let n = this.options, r = null, i = null, a = !1;
			if (n !== void 0 && n.enabled && t.enabled && t.anchorTo === "end" && this.scrollElement !== null) {
				let e = n.count, o = t.count, s = this.getMeasurements(), c = this._singleLaneMeasurements?.items ?? s, l = (e) => KD(c[e]), u = e > 0 ? l(0) : null, d = e > 0 ? l(e - 1) : null;
				if (o !== e || e > 0 && o > 0 && (t.getItemKey(0) !== u || t.getItemKey(o - 1) !== d)) {
					a = !0;
					let c = e > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ?? s[0] : null, u = t.isValidAnchorItem;
					if (c && u && !u(c)) {
						let e = c.index === 0 ? 1 : -1, t = c.index;
						for (; t >= 0 && t < s.length && s[t] && !u(s[t]);) t += e;
						c = s[t] ?? c;
					}
					c && (r = [c.key, this.getScrollOffset() - c.start]);
					let f = t.followOnAppend === !0 ? "auto" : t.followOnAppend || null;
					f && o > 0 && this.isAtEnd(n.scrollEndThreshold) && (e === 0 || t.getItemKey(o - 1) !== d) && (o > e || EO(e, o, l, t.getItemKey)) && (i = f);
				}
			}
			this.options = t, a && (this.pendingMin = 0, this.itemSizeCacheVersion++);
			let o = null;
			if (r && this.scrollOffset !== null && !this._awaitingCommandReadBack()) {
				let [e, t] = r, n = this.getMeasurements(), { count: a, getItemKey: s } = this.options, c = 0;
				for (; c < a && s(c) !== e;) c++;
				if (c < a) {
					let e = n[c];
					if (e) {
						let n = Math.max(0, e.start + t);
						!i && n !== this.scrollOffset && (o = n - this.scrollOffset, this.scrollOffset = n);
					}
				}
			}
			i ? this.pendingScrollAnchor = {
				kind: "follow",
				behavior: i
			} : o !== null && (this._canWriteScroll() ? this.pendingScrollAnchor = {
				kind: "anchor",
				delta: o
			} : (this._holdOffset += o, this._followOffsetTarget(o)));
		}, this.notify = (e) => {
			var t, n;
			(n = (t = this.options).onChange) == null || n.call(t, this, e);
		}, this.maybeNotify = JD(() => (this.calculateRange(), [
			this.isScrolling,
			this.range ? this.range.startIndex : null,
			this.range ? this.range.endIndex : null
		]), (e) => {
			this.notify(e);
		}, {
			key: process.env.NODE_ENV !== "production" && "maybeNotify",
			debug: () => this.options.debug,
			initialDeps: [
				this.isScrolling,
				this.range ? this.range.startIndex : null,
				this.range ? this.range.endIndex : null
			]
		}), this.cleanup = () => {
			var e;
			this.unsubs.filter(Boolean).forEach((e) => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, (e = this._momentumStop) == null || e.restore(), this._momentumStop = null, this.isScrolling = !1, this.scrollDirection = null, this._holdOffset = 0, this._reportedOverscroll = !1, this._clampedAdjustment = null, this.pendingWrite = null, this.scrollElement = null, this.targetWindow = null;
		}, this._didMount = () => () => {
			this.cleanup();
		}, this._willUpdate = () => {
			let e = this.options.enabled ? this.options.getScrollElement() : null;
			if (this.scrollElement !== e) {
				if (this.cleanup(), !e) {
					this.maybeNotify();
					return;
				}
				this.scrollElement = e, this.targetWindow = this.scrollElement && "ownerDocument" in this.scrollElement ? this.scrollElement.ownerDocument.defaultView : this.scrollElement?.window ?? null, this.elementsCache.forEach((e) => {
					this.observer.observe(e);
				});
				let t = !0;
				this.unsubs.push(this.options.observeElementRect(this, (e) => {
					this._setScrollRect(e, t), t = !1, this.maybeNotify();
				})), this.unsubs.push(this.options.observeElementOffset(this, (e, t) => {
					let n = t ? this._elementMaxScrollOffset() : null, r = this._reportedOverscroll;
					this._reportedOverscroll = e < 0 || n !== null && e > n + 1;
					let i = e;
					this._lastElementOffset = i, e = this._toLayoutOffset(e);
					let a = this._classifyScrollEvent(e, t, n);
					if (a === "spurious") return;
					a === "readBack" ? e = this.pendingWrite.target : a === "clampedReadBack" && this.scrollState?.index != null && e < this.getMaxScrollOffset() - 1.5 ? this.scrollState.lastTargetOffset = e : eO({
						kind: a,
						offset: e,
						command: this.scrollState,
						target: () => this.getScrollStateTarget(this.scrollState)
					}) && (this.scrollState = null), this.pendingWrite = null, this._clampedAdjustment !== null && Math.abs(e - this._clampedAdjustment.maxAtWrite) >= 1.5 && (this._clampedAdjustment = null);
					let o = this.getScrollOffset(), s = this.scrollDirection;
					this.scrollDirection = t ? o === e ? this.scrollDirection : o < e ? "forward" : "backward" : null, this.scrollOffset = e, this.isScrolling = t;
					let c = this.scrollState;
					if (c?.phase === "queued" && a === "external" && t) {
						if (r || this._reportedOverscroll) c.samples = [];
						else {
							let e = this.now();
							c.samples = [...(c.samples ?? []).filter((t) => e - t.t <= 200), {
								t: e,
								offset: i
							}], (s !== null && this.scrollDirection !== s || nO(c.samples)) && (this.scrollState = null);
						}
					}
					this._iosGesture.onScroll({
						isScrolling: t,
						ownReadBack: a === "readBack",
						moved: e !== o,
						external: a === "external" && this.scrollState?.phase !== "smooth" && this.scrollState?.phase !== "smoothFinishing"
					}) && this.scrollState?.phase === "queued" && (this.scrollState = null);
					let l = this._readDefaultRect();
					l !== null && this._setScrollRect(l, !1), this._flushHoldIfReady(!0), this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
				})), "addEventListener" in this.scrollElement && this.unsubs.push(this._iosGesture.listen(this.scrollElement)), this._scrollToOffset(this.getScrollOffset());
			}
			this._noteClampMax();
			let t = this.pendingScrollAnchor;
			this.pendingScrollAnchor = null, t && this.scrollElement && this.options.enabled && (t.kind === "anchor" ? this._canWriteScroll() ? TO(this.scrollState) && !XD(this.getScrollOffset() - t.delta, this.scrollState.lastTargetOffset) || (this._followOffsetTarget(t.delta), this._scrollToOffset(this.getScrollOffset())) : (this._holdOffset += t.delta, this._followOffsetTarget(t.delta), this.notify(!1)) : this.scrollToEnd({ behavior: t.behavior })), this._flushHoldIfReady(!1), this._retryClampedAdjustment();
		}, this._classifyScrollEvent = (e, t, n) => QD({
			offset: e,
			isScrolling: t,
			elementMax: n,
			holdOffset: this._holdOffset,
			scrollOffset: this.scrollOffset,
			pendingWrite: this.pendingWrite,
			clampedMaxAtWrite: this._clampedAdjustment?.maxAtWrite ?? null
		}), this._retryClampedAdjustment = () => {
			if (this._clampedAdjustment === null || !this.scrollElement || !this.options.enabled || !this._canWriteScroll()) return;
			let { target: e, maxAtWrite: t } = this._clampedAdjustment, n = this.getMaxScrollOffset();
			n > t + .5 && (this._clampedAdjustment = e > n + .5 ? {
				target: e,
				maxAtWrite: n
			} : null, this._scrollToOffset(e));
		}, this._writeAwaitingCommand = () => {
			let e = this.scrollState;
			if (e === null || e.phase !== "queued") return;
			let { behavior: t } = e;
			this.getMeasurements();
			let n = this.getScrollStateTarget(e);
			e.lastTargetOffset = n, this._clampedAdjustment = null, e.phase = wO(t, e.index != null && XD(n, this.getScrollOffset())), this._scrollToOffset(n, { behavior: t }), this.scheduleScrollReconcile();
		}, this._readElementOffset = () => {
			let e = this.scrollElement;
			if (e == null) return null;
			let { horizontal: t, isRtl: n } = this.options;
			return typeof e.scrollTop == "number" ? t ? e.scrollLeft * (n && -1 || 1) : e.scrollTop : typeof e.scrollY == "number" ? t ? e.scrollX : e.scrollY : null;
		}, this._canWriteScroll = () => !(aO() && this._iosGesture.inMotion()) && !this._reportedOverscroll, this._flushHoldIfReady = (e) => {
			if (this._holdOffset === 0 || !this.scrollElement || !this.options.enabled || !this._canWriteScroll() || this.scrollState?.phase === "smooth") return;
			this._holdOffset = 0, this.scrollOffset !== null && this.scrollOffset < 0 && (this.scrollOffset = 0), this.notify(e);
			let t = this.getCommandWrittenOffset() ?? this.getScrollOffset();
			this._clampedAdjustment = this._clampedBy(t), this._scrollToOffset(t);
		}, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getMeasurementOptions = JD(() => [
			this.options.count,
			this.options.paddingStart,
			this.options.scrollMargin,
			this.options.getItemKey,
			this.options.enabled,
			this.options.lanes,
			this.options.laneAssignmentMode,
			this.options.gap
		], (e, t, n, r, i, a, o, s) => (this.prevLanes !== void 0 && this.prevLanes !== a && (this.lanesChangedFlag = !0), this.prevLanes = a, this.pendingMin = null, {
			count: e,
			paddingStart: t,
			scrollMargin: n,
			getItemKey: r,
			enabled: i,
			lanes: a,
			laneAssignmentMode: o,
			gap: s
		}), { key: !1 }), this.isIndexInRange = (e) => e >= 0 && e < this.options.count, this.getMeasurements = JD(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: r, enabled: i, lanes: a, laneAssignmentMode: o, gap: s }, c) => {
			let l = this.itemSizeCache;
			if (!i) return this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
			if (this.laneAssignments.size > e) for (let t of this.laneAssignments.keys()) t >= e && this.laneAssignments.delete(t);
			this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMin = null), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((e) => {
				this.itemSizeCache.set(e.key, e.size);
			}));
			let u = this.lanesSettling ? 0 : this.pendingMin ?? 0;
			if (this.pendingMin = null, this.lanesSettling && this.measurementsCache.length === e && (this.lanesSettling = !1), a === 1) {
				let i = e * 2, a = this._singleLaneMeasurements?.flat;
				if (!a || a.length < i) {
					let e = new Float64Array(i);
					a && u > 0 && e.set(a.subarray(0, u * 2)), a = e;
				}
				let o = u === 0 ? Array(e) : this._singleLaneMeasurements.items.slice(), c;
				if (u === 0) c = t + n;
				else {
					let e = u - 1;
					c = a[e * 2] + a[e * 2 + 1] + s;
				}
				for (let t = u; t < e; t++) {
					let e = r(t);
					o[t] = e;
					let n = l.get(e), i = typeof n == "number" ? n : this.options.estimateSize(t);
					a[t * 2] = c, a[t * 2 + 1] = i, c += i + s;
				}
				this._singleLaneMeasurements = {
					flat: a,
					items: o
				};
				let d = qD(o, a);
				return this.measurementsCache = d, d;
			}
			let d = this.measurementsCache.slice(0, u), f = Array(a).fill(void 0), p = new Float64Array(a), m = 0;
			for (let e = 0; e < u; e++) {
				let t = d[e];
				t && (f[t.lane] === void 0 && m++, f[t.lane] = e, p[t.lane] = t.end);
			}
			for (let i = u; i < e; i++) {
				let e = r(i), c = this.laneAssignments.get(i), u, h, g = o === "estimate" || l.has(e);
				if (c !== void 0 && this.options.lanes > 1) {
					u = c;
					let e = f[u], r = e === void 0 ? void 0 : d[e];
					h = r ? r.end + s : t + n;
				} else if (m === a) {
					let e = 0, t = p[0], n = f[0];
					for (let r = 1; r < a; r++) {
						let i = p[r];
						(i < t || i === t && f[r] < n) && (e = r, t = i, n = f[r]);
					}
					u = e, h = t + s, g && this.laneAssignments.set(i, u);
				} else u = i % this.options.lanes, h = t + n, g && this.laneAssignments.set(i, u);
				let _ = l.get(e), v = typeof _ == "number" ? _ : this.options.estimateSize(i), y = h + v;
				d[i] = {
					index: i,
					start: h,
					size: v,
					end: y,
					key: e,
					lane: u
				}, f[u] === void 0 && m++, f[u] = i, p[u] = y;
			}
			return this.measurementsCache = d, d;
		}, {
			key: process.env.NODE_ENV !== "production" && "getMeasurements",
			debug: () => this.options.debug
		}), this.calculateRange = JD(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes,
			this._getLayoutTotalSize() + this.options.scrollMargin
		], (e, t, n, r, i) => {
			if (e.length === 0 || t === 0) return this.range = null, null;
			let a = Math.max(i - t, 0);
			return this.range = AO(e, t, Math.min(n, a), r, r === 1 && this._singleLaneMeasurements !== null ? this._singleLaneMeasurements.flat : null), this.range;
		}, {
			key: process.env.NODE_ENV !== "production" && "calculateRange",
			debug: () => this.options.debug
		}), this.getVirtualIndexes = JD(() => {
			let e = null, t = null, n = this.calculateRange();
			return n && (e = n.startIndex, t = n.endIndex), this.maybeNotify.updateDeps([
				this.isScrolling,
				e,
				t
			]), [
				this.options.rangeExtractor,
				this.options.overscan,
				this.options.count,
				e,
				t,
				this.options.lanes
			];
		}, (e, t, n, r, i, a) => r === null || i === null ? [] : e({
			startIndex: r,
			endIndex: i,
			overscan: t,
			count: n,
			lanes: a
		}), {
			key: process.env.NODE_ENV !== "production" && "getVirtualIndexes",
			debug: () => this.options.debug
		}), this.indexFromElement = (e) => {
			let t = this.options.indexAttribute, n = e.getAttribute(t);
			return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
		}, this.shouldMeasureDuringScroll = (e) => {
			if (!TO(this.scrollState)) return !0;
			let t = this.scrollState.index ?? this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;
			if (t !== void 0 && this.range) {
				let n = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)), r = Math.max(0, t - n), i = Math.min(this.options.count - 1, t + n);
				return e >= r && e <= i;
			}
			return !0;
		}, this.measureElement = (e) => {
			if (!e) {
				this.elementsCache.forEach((e, t) => {
					e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
				});
				return;
			}
			let t = this.indexFromElement(e);
			if (!this.isIndexInRange(t)) return;
			let n = this.options.getItemKey(t), r = this.elementsCache.get(n);
			r !== e && (r && this.observer.unobserve(r), this.observer.observe(e), this.elementsCache.set(n, e)), e.isConnected && (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(t) && this.resizeItem(t, this.options.measureElement(e, void 0, this));
		}, this.resizeItem = (e, t) => {
			var n;
			if (!this.isIndexInRange(e)) return;
			this._resizeBatch?.sync && this.getMeasurements();
			let r, i, a, o = this._singleLaneMeasurements?.flat;
			if (this.options.lanes === 1 && o != null) a = this.options.getItemKey(e), i = o[e * 2], r = o[e * 2 + 1];
			else {
				let t = this.measurementsCache[e];
				if (!t) return;
				a = t.key, i = t.start, r = t.size;
			}
			let s = this.itemSizeCache.get(a) ?? r, c = t - s;
			if (c !== 0) {
				let o = this.isPinnedToEnd(), l = o ? this._getLayoutTotalSize() : 0, u = this.getScrollOffset(), d = this.itemSizeCache.has(a) ? i + s <= u && this.scrollDirection !== "backward" : i < u, f = !TO(this.scrollState) && (this.shouldAdjustScrollPositionOnItemSizeChange === void 0 ? d : this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e] ?? {
					index: e,
					key: a,
					start: i,
					size: r,
					end: i + r,
					lane: 0
				}, c, this));
				(this.pendingMin === null || e < this.pendingMin) && (this.pendingMin = e), this.itemSizeCache.set(a, t), this.itemSizeCacheVersion++;
				let p = !1;
				if (this._awaitingCommandReadBack() || (o ? p = this.applyScrollAdjustment(this._getLayoutTotalSize() - l) : f && (p = this.applyScrollAdjustment(c))), this._resizeBatch) {
					this._resizeBatch.notify = !0, (n = this._resizeBatch).sync || (n.sync = p);
					return;
				}
				this.notify(p), this._noteClampMax(), this._flushHoldIfReady(!0), this._retryClampedAdjustment();
			}
		}, this.getVirtualItems = JD(() => [
			this.getVirtualIndexes(),
			this.getMeasurements(),
			this._holdOffset
		], (e, t, n) => {
			let r = [];
			for (let i = 0, a = e.length; i < a; i++) {
				let a = t[e[i]];
				r.push(n === 0 ? a : {
					...a,
					start: a.start - n,
					end: a.end - n
				});
			}
			return r;
		}, {
			key: process.env.NODE_ENV !== "production" && "getVirtualItems",
			debug: () => this.options.debug
		}), this.getVirtualItemForOffset = (e) => {
			let t = this.getMeasurements();
			if (t.length === 0) return;
			let n = this._singleLaneMeasurements?.flat, r = this.options.lanes === 1 && n != null;
			return YD(t[OO(0, t.length - 1, r ? (e) => n[e * 2] : (e) => YD(t[e]).start, e)]);
		}, this._noteClampMax = () => {
			if (!this._awaitingCommandReadBack()) return;
			let e = this._elementMaxScrollOffset();
			if (e === null) return;
			let t = this.pendingWrite, n = Math.max(e, 0) + this._holdOffset;
			if (n >= t.target) return;
			let r = t.lowMaxes ??= [];
			r[r.length - 1] !== n && r.push(n);
		}, this.getMaxScrollOffset = () => (this._elementMaxScrollOffset() ?? 0) + this._holdOffset, this._toLayoutOffset = (e) => {
			let t = e + this._holdOffset;
			return this.pendingScrollAnchor?.kind === "anchor" && (t += this.pendingScrollAnchor.delta), t;
		}, this._elementMaxScrollOffset = () => {
			let e = this.scrollElement;
			if (e === null) return null;
			if ("scrollHeight" in e) return this.options.horizontal ? e.scrollWidth - e.clientWidth : e.scrollHeight - e.clientHeight;
			if ("document" in e) {
				let t = e.document.documentElement;
				return this.options.horizontal ? t.scrollWidth - e.innerWidth : t.scrollHeight - e.innerHeight;
			}
			return null;
		}, this._momentumStop = null, this._stopMomentum = (e) => {
			let t = this.scrollElement, n = this.targetWindow;
			if (t === null || n === null) return;
			let r = "document" in t ? t.document.scrollingElement : t;
			if (!r?.style) return;
			if (this._momentumStop) {
				this._momentumStop.done = e;
				return;
			}
			let { style: i } = r, a = this.options.horizontal ? "overflow-x" : "overflow-y", o = i.getPropertyValue(a), s = i.getPropertyPriority(a), c = () => this.options.horizontal ? r.clientHeight : r.clientWidth, l = c();
			if (i.setProperty(a, "hidden", "important"), c() !== l) {
				i.setProperty(a, o, s);
				return;
			}
			let u = {
				restore: () => i.getPropertyValue(a) !== "hidden" || i.getPropertyPriority(a) !== "important" ? !1 : (i.setProperty(a, o, s), !0),
				done: e
			};
			this._momentumStop = u, n.requestAnimationFrame(() => n.requestAnimationFrame(() => {
				this._momentumStop === u && (this._momentumStop = null, u.restore() && u.done());
			}));
		}, this._clampedBy = (e) => {
			let t = this._elementMaxScrollOffset();
			if (t === null) return null;
			let n = t + this._holdOffset;
			return e > n + .5 ? {
				target: e,
				maxAtWrite: n
			} : null;
		}, this._readDefaultRect = () => {
			let e = this.scrollElement, t = this.options.observeElementRect;
			return e == null ? null : t === gO ? dO(e) : t === vO ? fO(e) : null;
		}, this._setScrollRect = (e, t) => {
			let n = this.scrollRect;
			if (n !== null && n.width === e.width && n.height === e.height) return;
			let r = !t && n !== null ? this.getSize() : null, i = r !== null && this.scrollDirection !== "backward" && this.isPinnedToEnd();
			if (this.scrollRect = e, i && r > this.getSize() && !this._awaitingCommandReadBack()) {
				let e = r - this.getSize();
				this.applyScrollAdjustment(this._clampedAdjustment === null ? Math.min(e, this.getDistanceFromEnd()) : e);
			}
		}, this.isPinnedToEnd = () => this.options.anchorTo === "end" && !TO(this.scrollState) && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold, this.getVirtualDistanceFromEnd = () => Math.max(this._getLayoutTotalSize() + this.options.scrollMargin - this.getSize() - this.getScrollOffset(), 0), this.getDistanceFromEnd = () => Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0), this.isAtEnd = (e = this.options.scrollEndThreshold) => this.getDistanceFromEnd() <= e, this.getOffsetForAlignment = (e, t, n = 0) => {
			if (!this.scrollElement) return 0;
			let r = this.getSize(), i = this.getScrollOffset();
			t === "auto" && (t = e >= i + r ? "end" : "start"), t === "center" ? e += (n - r) / 2 : t === "end" && (e -= r);
			let a = this.getMaxScrollOffset();
			return Math.max(Math.min(a, e), 0);
		}, this.getOffsetForIndex = (e, t = "auto") => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let n = this.getSize(), r = this.getScrollOffset(), i = this.getMeasurements()[e];
			if (!i) return;
			if (t === "auto") {
				if (i.end >= r + n - this.options.scrollPaddingEnd) t = "end";
				else if (i.start <= r + this.options.scrollPaddingStart) t = "start";
				else return [r, t];
			}
			if (t === "end" && e === this.options.count - 1) {
				let e = this.getMaxScrollOffset(), n = e - this.options.paddingEnd + this.options.scrollPaddingEnd;
				return [Math.max(Math.min(n, e), 0), t];
			}
			let a = t === "end" ? i.end + this.options.scrollPaddingEnd : i.start - this.options.scrollPaddingStart;
			return [this.getOffsetForAlignment(a, t, i.size), t];
		}, this.scrollToOffset = (e, { align: t = "start", behavior: n = "auto" } = {}) => {
			this._startScroll({
				index: null,
				align: t
			}, this.getOffsetForAlignment(e, t), n, "absolute");
		}, this.scrollToIndex = (e, { align: t = "auto", behavior: n = "auto" } = {}) => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let r = this.getOffsetForIndex(e, t);
			if (!r) return;
			let [i, a] = r;
			this._startScroll({
				index: e,
				align: a
			}, i, n, "absolute");
		}, this.scrollBy = (e, { behavior: t = "auto" } = {}) => {
			let n = this.getOffsetForAlignment((this.getCommandWrittenOffset() ?? this.getScrollOffset()) + e, "start");
			this._startScroll({
				index: null,
				align: "start"
			}, n, t, "relative");
		}, this.scrollToEnd = ({ behavior: e = "auto" } = {}) => {
			this.options.count > 0 ? this._startScroll({
				index: this.options.count - 1,
				align: "end",
				toEnd: !0
			}, Math.max(this.getMaxScrollOffset(), 0), e, "absolute") : this.scrollToOffset(Math.max(this.getTotalSize() - this.getSize(), 0), { behavior: e });
		}, this.cancelScroll = () => {
			this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null;
		}, this.getTotalSize = () => Math.max(this._getLayoutTotalSize() - this._holdOffset, 0), this._getLayoutTotalSize = () => {
			let e = this.getMeasurements(), t;
			if (e.length === 0) t = this.options.paddingStart;
			else if (this.options.lanes === 1) {
				let n = e.length - 1, r = this._singleLaneMeasurements?.flat;
				t = r == null ? e[n]?.end ?? 0 : r[n * 2] + r[n * 2 + 1];
			} else {
				let n = Array(this.options.lanes).fill(null), r = e.length - 1;
				for (; r >= 0 && n.some((e) => e === null);) {
					let t = e[r];
					n[t.lane] === null && (n[t.lane] = t.end), r--;
				}
				t = Math.max(...n.filter((e) => e !== null));
			}
			return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
		}, this.takeSnapshot = () => {
			let e = [];
			if (this.itemSizeCache.size === 0) return e;
			let t = this.getMeasurements();
			for (let n of t) n && this.itemSizeCache.has(n.key) && e.push({
				index: n.index,
				key: n.key,
				start: n.start,
				size: n.size,
				end: n.end,
				lane: n.lane
			});
			return e;
		}, this._scrollToOffset = (e, { adjustments: t, behavior: n } = {}) => {
			let r = {
				target: e + (t ?? 0),
				smooth: n === "smooth"
			};
			return this.pendingWrite = r, this.options.scrollToFn(e - this._holdOffset, {
				behavior: n,
				adjustments: t
			}, this), r;
		}, this.getCommandWrittenOffset = () => this.scrollState !== null && this.pendingWrite !== null && !this.pendingWrite.smooth ? this.pendingWrite.target : null, this._awaitingCommandReadBack = () => {
			let e = this.getCommandWrittenOffset();
			return !(aO() && this._iosGesture.dragging()) && e !== null && !XD(e, this.getScrollOffset());
		}, this._followOffsetTarget = (e) => {
			this.scrollState !== null && this.scrollState.index == null && (this.scrollState.lastTargetOffset += e);
		}, this.measure = () => {
			this.pendingMin = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.itemSizeCacheVersion++, this.notify(!1);
		}, this.setOptions(e);
	}
	get scrollAdjustments() {
		return 0;
	}
	applyScrollAdjustment(e, t) {
		if (e === 0) return !1;
		if (process.env.NODE_ENV !== "production" && this.options.debug && console.info("correction", e), this._followOffsetTarget(e), this._canWriteScroll()) {
			let n = this.getScrollOffset();
			this._clampedAdjustment = this._clampedBy(n + e);
			let r = this._scrollToOffset(n, {
				adjustments: e,
				behavior: t
			});
			return this.scrollOffset !== null && (this.pendingWrite === r && (this.scrollOffset += e), this.scrollOffset < 0 && (this.scrollOffset = 0)), !0;
		}
		return this._holdOffset += e, this.scrollOffset !== null && (this.scrollOffset += e), !0;
	}
	scheduleScrollReconcile() {
		this.targetWindow ? this.rafId ??= this.targetWindow.requestAnimationFrame(() => {
			this.rafId = null, this.reconcileScroll();
		}) : this.scrollState = null;
	}
	getScrollStateTarget(e) {
		let t = e.toEnd ? [Math.max(this.getMaxScrollOffset(), 0)] : e.index == null ? void 0 : this.getOffsetForIndex(e.index, e.align);
		return t ? t[0] : e.lastTargetOffset;
	}
	reconcileScroll() {
		if (!this.scrollState || !this.scrollElement) return;
		if (this.now() - this.scrollState.startedAt > 5e3) {
			this.scrollState = null;
			return;
		}
		if (this.scrollState.phase === "queued") {
			this.scheduleScrollReconcile();
			return;
		}
		this.getMeasurements();
		let e = this.getScrollStateTarget(this.scrollState), t = this.scrollState.index == null ? 1 : this.options.useAnimationFrameWithResizeObserver ? 3 : 2, n = e !== this.scrollState.lastTargetOffset;
		if (!n && XD(e, this.getScrollOffset())) {
			if (this.scrollState.phase === "smooth" ? this.scrollState.phase = "smoothLanded" : this.scrollState.phase === "smoothFinishing" && (this.scrollState.phase = "instant"), this.scrollState.stableFrames++, this.scrollState.stableFrames >= t) {
				this.getScrollOffset() !== e && this._scrollToOffset(e, { behavior: "auto" }), this.scrollState = null;
				return;
			}
		} else if (this.scrollState.stableFrames = 0, n) {
			let t = this.getSize() || 600, n = Math.abs(e - this.getScrollOffset()), r = TO(this.scrollState) && n > t;
			this.scrollState.lastTargetOffset = e, r ? this.scrollState.phase = "smooth" : this.scrollState.phase === "smooth" ? this.scrollState.phase = "smoothFinishing" : this.scrollState.phase === "smoothLanded" && (this.scrollState.phase = "instant"), this._scrollToOffset(e, { behavior: r ? "smooth" : "auto" });
		}
		this.scheduleScrollReconcile();
	}
	_startScroll(e, t, n, r) {
		this.pendingScrollAnchor = null, this._clampedAdjustment = null;
		let i = this._iosGesture.tail();
		if (r === "absolute" && i !== null) {
			if (i === "fling" && cO()) {
				this._stopMomentum(() => {
					this.scrollState?.phase !== "queued" || this._iosGesture.tail() !== "fling" || this._reportedOverscroll || (this._iosGesture.end(), this._flushHoldIfReady(!0), this._writeAwaitingCommand());
				}), this.scrollState = {
					...e,
					startedAt: this.now(),
					lastTargetOffset: t,
					stableFrames: 0,
					phase: "queued",
					behavior: n,
					samples: []
				}, this.scheduleScrollReconcile();
				return;
			}
			this._iosGesture.end();
		}
		this.scrollState = {
			...e,
			startedAt: this.now(),
			lastTargetOffset: t,
			stableFrames: 0,
			behavior: n,
			phase: wO(n, e.index != null && XD(t, this.getScrollOffset()))
		}, this._scrollToOffset(t, { behavior: n }), this.scheduleScrollReconcile();
	}
}, OO = (e, t, n, r) => {
	for (; e <= t;) {
		let i = (e + t) / 2 | 0, a = n(i);
		if (a < r) e = i + 1;
		else if (a > r) t = i - 1;
		else return i;
	}
	return e > 0 ? e - 1 : 0;
};
function kO(e, t, n) {
	let r = 0;
	for (; r <= t;) {
		let i = (r + t) / 2 | 0, a = e[i * 2];
		if (a < n) r = i + 1;
		else if (a > n) t = i - 1;
		else return i;
	}
	return r > 0 ? r - 1 : 0;
}
function AO(e, t, n, r, i) {
	let a = e.length - 1;
	if (e.length <= r) return {
		startIndex: 0,
		endIndex: a
	};
	if (r === 1 && i !== null) {
		let e = kO(i, a, n), r = e, o = n + t;
		for (; r < a && i[r * 2] + i[r * 2 + 1] < o;) r++;
		return {
			startIndex: e,
			endIndex: r
		};
	}
	let o = OO(0, a, (t) => e[t].start, n), s = o;
	if (r === 1) for (; s < a && e[s].end < n + t;) s++;
	else if (r > 1) {
		let i = Array(r).fill(0);
		for (; s < a && i.some((e) => e < n + t);) {
			let t = e[s];
			i[t.lane] = t.end, s++;
		}
		let c = Array(r).fill(n + t);
		for (; o >= 0 && c.some((e) => e >= n);) {
			let t = e[o];
			c[t.lane] = t.start, o--;
		}
		o = Math.max(0, o - o % r), s = Math.min(a, s + (r - 1 - s % r));
	}
	return {
		startIndex: o,
		endIndex: s
	};
}
// ../../node_modules/.pnpm/@tanstack+react-virtual@3.14.26_react-dom@19.3.1_react@19.3.1/node_modules/@tanstack/react-virtual/dist/esm/index.js
var jO = typeof document < "u" ? a.useLayoutEffect : a.useEffect;
function MO({ useFlushSync: e = !0, directDomUpdates: t = !1, directDomUpdatesMode: n = "transform", ...r }) {
	let i = a.useReducer((e) => e + 1, 0)[1], o = a.useRef({
		enabled: t,
		mode: n,
		container: null,
		lastSize: null,
		lastPositions: /* @__PURE__ */ new WeakMap(),
		prevRange: null
	});
	o.current.enabled = t, o.current.mode = n;
	let s = a.useRef(!1), c = (e) => {
		let t = o.current;
		if (!t.enabled || !t.container) return;
		let n = e.getTotalSize();
		if (n !== t.lastSize) {
			t.lastSize = n;
			let r = e.options.horizontal ? "width" : "height";
			t.container.style[r] = `${n}px`;
		}
	}, l = (e, t, n) => {
		let r = o.current, i = !!e.options.horizontal, a = t.start - e.options.scrollMargin;
		r.lastPositions.get(n) !== a && (r.lastPositions.set(n, a), r.mode === "transform" ? n.style.transform = i ? `translate3d(${a}px, 0, 0)` : `translate3d(0, ${a}px, 0)` : n.style[i ? "left" : "top"] = `${a}px`);
	}, u = (e) => {
		let t = o.current;
		if (t.enabled && t.container) {
			c(e);
			for (let t of e.getVirtualItems()) {
				let n = e.elementsCache.get(t.key);
				n && l(e, t, n);
			}
		}
	}, d = {
		...r,
		onChange: (t, n) => {
			var a;
			let c = o.current, l = !0;
			if (c.enabled) {
				u(t);
				let e = t.range, n = c.prevRange;
				l = !n || n.isScrolling !== t.isScrolling || n.startIndex !== e?.startIndex || n.endIndex !== e?.endIndex, l && (c.prevRange = e ? {
					startIndex: e.startIndex,
					endIndex: e.endIndex,
					isScrolling: t.isScrolling
				} : null);
			}
			l && (e && n && !s.current ? ze(i) : i()), (a = r.onChange) == null || a.call(r, t, n);
		}
	}, [f] = a.useState(() => {
		let e = new DO(d), t = e.measureElement;
		return e.measureElement = (n) => {
			s.current = !0;
			try {
				t(n);
			} finally {
				s.current = !1;
			}
			let r = o.current;
			if (n !== null && r.enabled && r.container) {
				let t = e.measurementsCache[e.indexFromElement(n)];
				t && l(e, t, n);
			}
		}, Object.assign(e, { containerRef: (t) => {
			let n = o.current;
			n.container = t, n.lastSize = null, t !== null && u(e);
		} });
	});
	return f.setOptions(d), jO(() => f._didMount(), []), jO(() => (c(f), f._willUpdate())), jO(() => {
		u(f);
	}), f;
}
function NO(e) {
	return MO({
		observeElementRect: gO,
		observeElementOffset: xO,
		scrollToFn: CO,
		...e
	});
}
// src/room/timeline/TimelineView/types.ts
var PO = "backward-loading", FO = "forward-loading", IO = {
	overlay: "_overlay_hs32j_13",
	topUnreadBar: "_topUnreadBar_hs32j_22",
	topUnreadBarScrollUp: "_topUnreadBarScrollUp_hs32j_43",
	topUnreadBarMarkAsRead: "_topUnreadBarMarkAsRead_hs32j_63",
	belowUnreadBar: "_belowUnreadBar_hs32j_85",
	belowUnreadBarScrollDown: "_belowUnreadBarScrollDown_hs32j_107",
	belowUnreadBarMarkAsRead: "_belowUnreadBarMarkAsRead_hs32j_127",
	jumpToBottom: "_jumpToBottom_hs32j_150",
	jumpToBottomBadge: "_jumpToBottomBadge_hs32j_163",
	highlight: "_highlight_hs32j_177",
	jumpToBottomScrollDown: "_jumpToBottomScrollDown_hs32j_181"
};
// src/room/timeline/TimelineView/TimelineOverlayButtons.tsx
function LO({ snapshot: e, vm: t, scrollNow: n }) {
	let { translate: r } = B(), i = e.canJumpToReadMarker, a = !e.atLiveEnd || !e.isAtBottom, o = h(() => t.onJumpToReadMarker(n), [t, n]), s = h(() => t.onJumpToLive(n), [t, n]);
	return /* @__PURE__ */ O("div", {
		className: IO.overlay,
		children: [
			i === "above" && /* @__PURE__ */ O("div", {
				className: IO.topUnreadBar,
				children: [/* @__PURE__ */ D(ke, {
					description: r("room|jump_read_marker"),
					placement: "left",
					children: /* @__PURE__ */ D("button", {
						className: IO.topUnreadBarScrollUp,
						"aria-label": r("room|jump_read_marker"),
						onClick: o,
						type: "button",
						children: /* @__PURE__ */ D(OS, {})
					})
				}), /* @__PURE__ */ D(ke, {
					description: r("notifications|mark_all_read"),
					placement: "left",
					children: /* @__PURE__ */ D("button", {
						className: IO.topUnreadBarMarkAsRead,
						"aria-label": r("notifications|mark_all_read"),
						onClick: () => t.onMarkAllAsRead(),
						type: "button",
						children: /* @__PURE__ */ D(AS, {})
					})
				})]
			}),
			i === "below" && /* @__PURE__ */ O("div", {
				className: IO.belowUnreadBar,
				children: [/* @__PURE__ */ D(ke, {
					description: r("room|jump_read_marker"),
					placement: "left",
					children: /* @__PURE__ */ D("button", {
						className: IO.belowUnreadBarScrollDown,
						"aria-label": r("room|jump_read_marker"),
						onClick: o,
						type: "button",
						children: /* @__PURE__ */ D(SS, {})
					})
				}), /* @__PURE__ */ D(ke, {
					description: r("notifications|mark_all_read"),
					placement: "left",
					children: /* @__PURE__ */ D("button", {
						className: IO.belowUnreadBarMarkAsRead,
						"aria-label": r("notifications|mark_all_read"),
						onClick: () => t.onMarkAllAsRead(),
						type: "button",
						children: /* @__PURE__ */ D(AS, {})
					})
				})]
			}),
			a && /* @__PURE__ */ O("div", {
				className: (0, z.default)(IO.jumpToBottom, { [IO.highlight]: e.hasHighlights }),
				children: [/* @__PURE__ */ D(ke, {
					description: r("room|jump_to_bottom_button"),
					placement: "left",
					children: /* @__PURE__ */ D("button", {
						className: IO.jumpToBottomScrollDown,
						"aria-label": r("room|jump_to_bottom_button"),
						onClick: s,
						type: "button",
						children: /* @__PURE__ */ D(SS, {})
					})
				}), e.numUnreadMessages > 0 && /* @__PURE__ */ D("div", {
					className: IO.jumpToBottomBadge,
					children: e.numUnreadMessages
				})]
			})
		]
	});
}
var RO = {
	root: "_root_19rvh_8",
	scroller: "_scroller_19rvh_14",
	hidden: "_hidden_19rvh_26",
	list: "_list_19rvh_30",
	tile: "_tile_19rvh_42",
	cover: "_cover_19rvh_59"
}, zO = 48, BO = 16, VO = 4, HO = (e) => e?.kind === "event", UO = (e) => e instanceof HTMLElement && (e.isContentEditable || e.closest("input, textarea, select") !== null), WO = 1e3;
function GO({ vm: e, renderItem: t, ref: n }) {
	let r = H(e), i = w(r);
	i.current = r;
	let a = r.items, o = w(a);
	o.current = a;
	let s = w(null), [c, l] = T(!1), u = w(!1), d = h((e) => a[e]?.key ?? String(e), [a]), f = h((e) => e.key !== "backward-loading" && e.key !== "forward-loading", []), p = w("init"), m = w(null), g = w(null), v = w(""), b = w(""), S = h((t) => {
		if (p.current !== "live" || i.current.pendingAnchor !== null) return;
		let n = o.current.length, r = t.range;
		r && (m.current?.start !== r.startIndex || m.current?.end !== r.endIndex) && (m.current = {
			start: r.startIndex,
			end: r.endIndex
		}, e.onVisibleRangeChanged(r.startIndex, r.endIndex));
		let a = t.scrollOffset ?? 0, s = t.scrollRect?.height ?? 0, c = t.getTotalSize(), l = s > 0 && a + s >= c - VO;
		l !== g.current && (g.current = l, e.onAtBottomStateChange(l));
		let u = t.getVirtualItems(), d = u.length ? u[0].index : -1, f = u.length ? u[u.length - 1].index : -1;
		if (d === 0) {
			let t = `${n}:${r ? r.startIndex : 0}`;
			v.current !== t && (v.current = t, e.onStartReached());
		} else v.current = "";
		if (n > 0 && f === n - 1) {
			let t = `${n}:${r ? r.endIndex : 0}`;
			b.current !== t && (b.current = t, e.onEndReached());
		} else b.current = "";
	}, [e]), C = NO({
		count: a.length,
		getScrollElement: () => s.current,
		estimateSize: () => zO,
		getItemKey: d,
		overscan: BO,
		anchorTo: "end",
		isValidAnchorItem: f,
		scrollEndThreshold: VO,
		followOnAppend: r.atLiveEnd && r.pendingAnchor === null,
		directDomUpdates: !0,
		onChange: S
	});
	C.shouldAdjustScrollPositionOnItemSizeChange = (e, t, n) => {
		let r = n.scrollOffset ?? 0;
		return n.itemSizeCache.has(e.key) ? e.end <= r : e.start < r;
	};
	let ee = h((e, t) => {
		let n = e ? o.current.findIndex((t) => t.key === e) : -1;
		if (n < 0) return null;
		let r = C.getOffsetForIndex(n, t);
		return r ? r[0] : null;
	}, [C]), te = w(void 0);
	_(() => () => {
		te.current !== void 0 && cancelAnimationFrame(te.current);
	}, []), x(() => {
		if (p.current !== "init" || a.length === 0) return;
		p.current = "placing";
		let t = i.current.pendingAnchor, n = o.current, r = t ? n.findIndex((e) => e.key === t.targetKey) : -1;
		r < 0 && (r = n.length - 1);
		let s = t?.align ?? "end";
		r >= 0 && C.scrollToIndex(r, {
			align: s,
			behavior: "auto"
		});
		let c, d = (t) => {
			c ??= t;
			let n = C.getOffsetForIndex(r, s), i = C.scrollOffset ?? 0;
			n !== void 0 && Math.abs(n[0] - i) <= 1.5 || t - c >= WO ? (p.current = "live", u.current || (u.current = !0, l(!0)), e.onAnchorReached()) : te.current = requestAnimationFrame(d);
		};
		te.current = requestAnimationFrame(d);
	}, [
		a.length,
		C,
		e
	]);
	let E = w(null), ne = w(null);
	x(() => {
		if (p.current !== "live") return;
		let t = i.current.pendingAnchor;
		if (!t) E.current = null, ne.current = null;
		else if (E.current !== t.targetKey) {
			let n = ee(t.targetKey, t.align);
			n !== null && (C.scrollToOffset(n), E.current = t.targetKey, ne.current = t.align, e.onAnchorReached());
		}
	});
	let k = h((e) => {
		let t = ee(e.targetKey, e.align);
		t !== null && C.scrollToOffset(t);
	}, [ee, C]), re = h(() => {
		let e = s.current;
		if (!e) return null;
		let t = C.getVirtualItemForOffset(e.scrollTop), n = C.getVirtualItemForOffset(e.scrollTop + e.clientHeight - 1);
		return t && n ? {
			startIndex: t.index,
			endIndex: n.index
		} : null;
	}, [C]), [A, j] = T(null), ie = w(null), ae = h((e) => {
		ie.current = e, j(e);
	}, []), oe = w(null), se = h(() => {
		let e = s.current;
		return !!e && e.contains(document.activeElement);
	}, []), ce = h((e) => {
		let t = s.current?.querySelectorAll("li[data-key]") ?? [];
		for (let n of t) if (n.dataset.key === e) return n;
		return null;
	}, []), le = h((e) => {
		let t = ce(e);
		t ? (oe.current = null, t.focus({ preventScroll: !0 })) : oe.current = e;
	}, [ce]);
	x(() => {
		let e = oe.current;
		if (e === null) return;
		let t = document.activeElement;
		t && t !== document.body && !se() ? oe.current = null : le(e);
	});
	let M = h((e, t) => {
		let n = o.current;
		for (let r = e; r >= 0 && r < n.length; r += t) if (HO(n[r])) return r;
		for (let r = e - t; r >= 0 && r < n.length; r -= t) if (HO(n[r])) return r;
		return null;
	}, []), ue = h((e, t) => {
		let n = o.current[e];
		if (!n) return;
		let r = se();
		ae(n.key);
		let i = C.getOffsetForIndex(e, t);
		i && C.scrollToOffset(i[0]), r && le(n.key);
	}, [
		C,
		se,
		le,
		ae
	]), de = h((e, t) => {
		let n = o.current, r = re();
		if (!r || n.length === 0) return null;
		let i = e instanceof Element ? e.closest("li[data-key]")?.dataset.key : void 0, a = i === void 0 ? -1 : n.findIndex((e) => e.key === i);
		if (a >= 0) return a;
		let s = ie.current ? n.findIndex((e) => e.key === ie.current) : -1;
		return s >= r.startIndex && s <= r.endIndex ? s : t === "start" ? r.startIndex : r.endIndex;
	}, [re]), fe = h((e, t) => {
		let n = de(t, e === 1 ? "start" : "end");
		if (n === null) return;
		let r = t instanceof Element && t.closest("li[data-key]") !== null, i = o.current[n]?.key === ie.current, a = M(r || i ? n + e : n, e);
		a !== null && ue(a, "auto");
	}, [
		de,
		M,
		ue
	]), pe = h((e, t = null) => {
		let n = re(), r = de(t, "start");
		if (!n || r === null) return;
		let i = Math.max(1, n.endIndex - n.startIndex), a = Math.max(0, Math.min(r + e * i, o.current.length - 1)), s = M(a, e);
		s !== null && ue(s, "start");
	}, [
		re,
		de,
		M,
		ue
	]), N = h((e, t) => {
		let n = o.current, r = n.findIndex((t) => t.key === e), i = r < 0 ? null : M(r, t);
		if (i === null) return;
		let a = n[i].key;
		ae(a), le(a);
	}, [
		M,
		le,
		ae
	]), me = w(null), ge = h((t) => {
		let n = t === "start" ? 1 : -1;
		me.current = {
			align: t,
			direction: n
		};
		let r = (e) => {
			me.current = null, k(e), N(e.targetKey, n);
		};
		t === "start" ? e.onJumpToStart(r) : e.onJumpToLive(r);
	}, [
		e,
		k,
		N
	]);
	x(() => {
		let e = me.current, t = E.current;
		if (e === null || t === null || ne.current !== e.align) return;
		me.current = null;
		let n = document.activeElement;
		(!n || n === document.body || se()) && N(t, e.direction);
	});
	let _e = h((e) => {
		if (!(e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) && !UO(e.target)) {
			switch (e.key) {
				case "ArrowUp":
					fe(-1, e.target);
					break;
				case "ArrowDown":
					fe(1, e.target);
					break;
				case "PageUp":
					pe(-1, e.target);
					break;
				case "PageDown":
					pe(1, e.target);
					break;
				case "Home":
					ge("start");
					break;
				case "End":
					ge("end");
					break;
				default: return;
			}
			e.preventDefault(), e.stopPropagation();
		}
	}, [
		fe,
		pe,
		ge
	]), ve = h((e) => {
		let t = s.current;
		if (!t || e.target !== t || !t.matches(":focus-visible")) return;
		let n = de(null, "end");
		if (n === null) return;
		let r = M(n, -1);
		r !== null && ue(r, "auto");
	}, [
		de,
		M,
		ue
	]), P = h((e) => {
		let t = e.currentTarget.dataset.key;
		t !== void 0 && t !== ie.current && ae(t);
	}, [ae]);
	y(n, () => ({
		scrollByPage: (e) => pe(e),
		scrollNow: k
	}), [pe, k]);
	let ye = C.getVirtualItems();
	return /* @__PURE__ */ O("div", {
		className: RO.root,
		children: [
			/* @__PURE__ */ D("div", {
				ref: s,
				"data-testid": "timeline-scroller",
				tabIndex: 0,
				className: (0, z.default)(RO.scroller, { [RO.hidden]: !c }),
				onKeyDown: _e,
				onFocus: ve,
				children: /* @__PURE__ */ D("ol", {
					ref: C.containerRef,
					className: (0, z.default)("mx_TimelineView_list", RO.list),
					role: "list",
					children: ye.map((e) => {
						let n = a[e.index];
						if (!n) return null;
						let r = HO(n);
						return /* @__PURE__ */ D("li", {
							className: (0, z.default)("mx_TimelineView_tile", RO.tile),
							"data-index": e.index,
							"data-key": n.key,
							ref: C.measureElement,
							tabIndex: r ? n.key === A ? 0 : -1 : void 0,
							onFocus: r ? P : void 0,
							children: t(n)
						}, e.key);
					})
				})
			}),
			!c && /* @__PURE__ */ D("div", {
				className: RO.cover,
				children: /* @__PURE__ */ D(he, { size: 32 })
			}),
			c && /* @__PURE__ */ D(LO, {
				snapshot: r,
				vm: e,
				scrollNow: k
			})
		]
	});
}
var KO = {
	toolbar: "_toolbar_1ksun_8",
	toolbar_item: "_toolbar_item_1ksun_14"
};
// src/room/timeline/event-tile/actions/ActionBarView/ActionBarButton.tsx
function qO({ presentation: e, buttonRef: t, label: n, onActivate: r, icon: i, disabled: a, ariaPressed: o, ariaExpanded: s, tooltipDescription: c, tooltipCaption: l }) {
	let u = e === "icon", [d, f, p] = Ux(), m = w(null), h = lD([
		t,
		m,
		a ? null : p
	]), g = a || !f ? -1 : 0;
	return x(() => {
		m.current && (m.current.tabIndex = g);
	}, [g]), /* @__PURE__ */ D(ke, {
		description: c ?? n,
		caption: l,
		placement: "top",
		children: /* @__PURE__ */ D(A, {
			"data-presentation": e,
			ref: h,
			kind: "tertiary",
			size: "md",
			iconOnly: u,
			"aria-label": n,
			"aria-pressed": o,
			"aria-expanded": s,
			disabled: a,
			onClick: (e) => {
				e.stopPropagation(), r?.(e.currentTarget);
			},
			onContextMenu: (e) => {
				e.preventDefault(), e.stopPropagation(), r?.(e.currentTarget);
			},
			onFocus: a ? void 0 : d,
			className: KO.toolbar_item,
			Icon: u ? i : void 0,
			children: u ? void 0 : n
		})
	});
}
// src/room/timeline/event-tile/actions/ActionBarView/ActionBarView.tsx
var JO = /* @__PURE__ */ function(e) {
	return e.Cancel = "cancel", e.CopyLink = "copyLink", e.Download = "download", e.Edit = "edit", e.Expand = "expand", e.Hide = "hide", e.Options = "options", e.Pin = "pin", e.React = "react", e.Remove = "remove", e.Reply = "reply", e.ReplyInThread = "replyInThread", e.Resend = "resend", e.ViewInRoom = "viewInRoom", e.ViewSource = "viewSource", e;
}({});
function YO({ vm: e, className: t }) {
	let { translate: n } = B(), { actions: r, presentation: i = "icon", isThreadReplyAllowed: a, isDownloadEncrypted: o, isDownloadLoading: s, isPinned: c, isQuoteExpanded: l, downloadScanState: u } = H(e), d = w({}), f = S(() => Object.fromEntries(Object.values(JO).map((e) => [e, (t) => {
		d.current[e] = t;
	}])), []), p = {};
	p.edit = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.edit,
		label: n("action|edit"),
		onActivate: e.onEditClick,
		icon: JS
	}, "edit");
	let m = n(c ? "action|unpin" : "action|pin");
	p.pin = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.pin,
		label: m,
		onActivate: e.onPinClick,
		icon: c ? Sw : KC,
		ariaPressed: c
	}, "pin"), p.cancel = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.cancel,
		label: n("action|delete"),
		onActivate: e.onCancelClick,
		icon: IS
	}, "cancel"), p.copyLink = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.copyLink,
		label: n("timeline|mab|copy_link_thread"),
		onActivate: e.onCopyLinkClick,
		icon: wC
	}, "copyLink"), p.reply = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.reply,
		label: n("action|reply"),
		onActivate: e.onReplyClick,
		icon: nw
	}, "reply"), p.react = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.react,
		label: n("action|react"),
		onActivate: e.onReactionsClick,
		icon: QC
	}, "react");
	let g = n("action|download");
	s && (g = n(o ? "timeline|download_action_decrypting" : "timeline|download_action_downloading")), p.download = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.download,
		label: g,
		onActivate: e.onDownloadClick,
		icon: s || u === "scanning" ? he : u === "unsafe" ? fS : WS,
		disabled: s || u === "unsafe"
	}, "download"), p.hide = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.hide,
		label: n("action|hide"),
		onActivate: e.onHideClick,
		icon: Pw
	}, "hide");
	let _ = n(a ? "action|reply_in_thread" : "threads|error_start_thread_existing_relation");
	p.replyInThread = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.replyInThread,
		label: n("action|reply_in_thread"),
		tooltipDescription: _,
		onActivate: e.onReplyInThreadClick,
		icon: bw,
		disabled: !a
	}, "replyInThread"), p.resend = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.resend,
		label: n("action|retry"),
		onActivate: e.onResendClick,
		icon: iw
	}, "resend");
	let v = n(l ? "timeline|mab|collapse_reply_chain" : "timeline|mab|expand_reply_chain");
	p.expand = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.expand,
		label: v,
		tooltipCaption: `${n("keyboard|shift")} + ${n("action|click")}`,
		onActivate: e.onToggleThreadExpanded,
		icon: l ? PS : iC,
		ariaExpanded: l
	}, "expand"), p.options = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.options,
		label: n("common|options"),
		onActivate: e.onOptionsClick,
		icon: HC
	}, "options"), p.remove = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.remove,
		label: n("action|remove"),
		onActivate: e.onRemoveClick,
		icon: IS
	}, "remove"), p.viewInRoom = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.viewInRoom,
		label: n("timeline|mab|view_in_room"),
		onActivate: e.onViewInRoomClick,
		icon: Iw
	}, "viewInRoom"), p.viewSource = /* @__PURE__ */ D(qO, {
		presentation: i,
		buttonRef: f.viewSource,
		label: n("action|view_source"),
		onActivate: e.onViewSourceClick,
		icon: bC
	}, "viewSource");
	let y = h((e) => {
		switch (e) {
			case "download": return s;
			case "replyInThread": return !a;
			default: return !1;
		}
	}, [s, a]), b = S(() => r.map((e) => ({
		action: e,
		disabled: y(e)
	})), [r, y]), x = b.map(({ action: e, disabled: t }) => `${e}:${t ? "1" : "0"}`).join("|");
	return b.length === 0 ? null : /* @__PURE__ */ D(Hx, {
		handleLeftRight: !0,
		handleHomeEnd: !0,
		handleLoop: !0,
		children: ({ onKeyDownHandler: e }) => /* @__PURE__ */ D(V, {
			display: "inline-flex",
			direction: "row",
			role: "toolbar",
			"aria-label": n("timeline|mab|label"),
			"aria-live": "off",
			onKeyDown: e,
			className: (0, z.default)(t, KO.toolbar),
			children: b.map((e) => p[e.action])
		})
	}, x);
}
var XO = {
	disambiguatedProfile: "_disambiguatedProfile_1q5ax_8",
	disambiguatedProfile_displayName: "_disambiguatedProfile_displayName_1q5ax_18",
	disambiguatedProfile_mxid: "_disambiguatedProfile_mxid_1q5ax_26",
	userStatus: "_userStatus_1q5ax_32"
};
// src/room/timeline/event-tile/EventTileView/DisambiguatedProfile/DisambiguatedProfileView.tsx
function ZO({ vm: e, className: t }) {
	let n = KT(), { displayName: r, colorClass: i, displayIdentifier: a, title: o, emphasizeDisplayName: s, userStatus: c } = H(e), l = c && c.emoji, u = (0, z.default)(i, {
		[XO.disambiguatedProfile_displayName]: s,
		mx_DisambiguatedProfile_displayName: s
	}), d = e.onClick ? (t) => {
		(t.key === "Enter" || t.key === " ") && (t.preventDefault(), e.onClick?.(t));
	} : void 0;
	return /* @__PURE__ */ O("div", {
		className: (0, z.default)(t, XO.disambiguatedProfile),
		title: o,
		onClick: e.onClick,
		onKeyDown: d,
		role: e.onClick ? "button" : void 0,
		tabIndex: e.onClick ? 0 : void 0,
		...n,
		children: [
			/* @__PURE__ */ D("span", {
				className: u,
				dir: "auto",
				children: r
			}),
			c && /* @__PURE__ */ D(ke, {
				description: c.text,
				maxWidth: "30ch",
				maxLines: 1,
				children: /* @__PURE__ */ D(F, {
					as: "span",
					size: "md",
					className: (0, z.default)("mx_DisambiguatedProfile_userStatus", XO.userStatus),
					children: l
				})
			}),
			a && /* @__PURE__ */ D("span", {
				className: (0, z.default)("mx_DisambiguatedProfile_mxid", XO.disambiguatedProfile_mxid),
				children: a
			})
		]
	});
}
var QO = {
	e2ePadlock: "_e2ePadlock_1hynz_8",
	normal: "_normal_1hynz_21",
	decryptionFailure: "_decryptionFailure_1hynz_22",
	warning: "_warning_1hynz_26"
}, $O = /* @__PURE__ */ function(e) {
	return e.Normal = "normal", e.Warning = "warning", e.DecryptionFailure = "decryption_failure", e;
}({}), ek = {
	normal: /* @__PURE__ */ D(vC, {}),
	warning: /* @__PURE__ */ D(QS, {}),
	decryption_failure: /* @__PURE__ */ D(QS, {})
}, tk = {
	normal: QO.normal,
	warning: QO.warning,
	decryption_failure: QO.decryptionFailure
};
function nk({ icon: e, title: t, className: n }) {
	return /* @__PURE__ */ D(ke, {
		label: t,
		isTriggerInteractive: !0,
		children: /* @__PURE__ */ D("div", {
			"data-testid": "e2e-padlock",
			className: (0, z.default)(QO.e2ePadlock, tk[e], n),
			role: "img",
			tabIndex: 0,
			"aria-label": U("timeline|e2e_state"),
			children: ek[e]
		})
	});
}
// src/room/timeline/event-tile/EventTileView/E2eMessageSharedIcon/E2eMessageSharedIconView.tsx
function rk({ vm: e, className: t }) {
	let { displayName: n, userId: r } = H(e), i = U("timeline|message_shared_by", {
		displayName: n,
		userId: r
	});
	return /* @__PURE__ */ D(nk, {
		className: t,
		icon: $O.Normal,
		title: i
	});
}
var ik = { content: "_content_ufv8a_8" }, ak = {
	container: "_container_1mzk4_8",
	title: "_title_1mzk4_34",
	subtitle: "_subtitle_1mzk4_35"
};
// src/room/timeline/event-tile/EventTileView/EventTileBubble/EventTileBubble.tsx
function ok({ icon: e, title: t, subtitle: n, className: r, children: i, ref: a }) {
	return /* @__PURE__ */ O("div", {
		className: (0, z.default)(ak.container, r),
		ref: a,
		children: [
			e,
			/* @__PURE__ */ D("div", {
				className: ak.title,
				children: t
			}),
			n && /* @__PURE__ */ D("div", {
				className: ak.subtitle,
				children: n
			}),
			i
		]
	});
}
// src/room/timeline/event-tile/EventTileView/EncryptionEventView/EncryptionEventView.tsx
var sk = /* @__PURE__ */ function(e) {
	return e.CHANGED = "CHANGED", e.DISABLE_ATTEMPT = "DISABLE_ATTEMPT", e.ENABLED = "ENABLED", e.ENABLED_DM = "ENABLED_DM", e.ENABLED_LOCAL = "ENABLED_LOCAL", e.UNSUPPORTED = "UNSUPPORTED", e;
}({});
function ck({ vm: e, ref: t, className: n }) {
	let { translate: r } = B(), { state: i, encryptedStateEvents: a, userName: o, timestamp: s } = H(e), c = /* @__PURE__ */ D(EC, { "data-state": "supported" }), l = r(a ? "common|state_encryption_enabled" : "common|encryption_enabled"), u = "";
	switch (i) {
		case "CHANGED":
			u = r("timeline|m.room.encryption|parameters_changed");
			break;
		case "DISABLE_ATTEMPT":
			l = r("common|encryption_enabled"), u = r("timeline|m.room.encryption|disable_attempt");
			break;
		case "ENABLED":
			u = r(a ? "timeline|m.room.encryption|state_enabled" : "timeline|m.room.encryption|enabled");
			break;
		case "ENABLED_DM":
			u = r("timeline|m.room.encryption|enabled_dm", { displayName: o });
			break;
		case "ENABLED_LOCAL":
			u = r("timeline|m.room.encryption|enabled_local");
			break;
		default: c = /* @__PURE__ */ D(QS, { "data-state": "unsupported" }), l = r("timeline|m.room.encryption|disabled"), u = r("timeline|m.room.encryption|unsupported");
	}
	return /* @__PURE__ */ D(ok, {
		icon: c,
		className: (0, z.default)(n, ik.content),
		title: l,
		subtitle: u,
		ref: t,
		children: s
	});
}
var lk = { eventPreview: "_eventPreview_w0s50_8" };
// src/room/timeline/event-tile/EventTileView/EventPreviewView/EventPreviewView.tsx
function uk({ vm: e, className: t, ...n }) {
	let { isVisible: r, previewContent: i, previewTooltip: a } = H(e);
	if (!r || !i) return /* @__PURE__ */ D(E, {});
	let o = /* @__PURE__ */ D("span", {
		...n,
		className: (0, z.default)("mx_EventPreview", lk.eventPreview, t),
		children: i
	});
	return a ? /* @__PURE__ */ D(ke, {
		description: a,
		children: o
	}) : o;
}
var G = {
	root: "_root_t6spj_9",
	line: "_line_t6spj_79",
	senderDetails: "_senderDetails_t6spj_85",
	details: "_details_t6spj_91",
	slotActionBar: "_slotActionBar_t6spj_102",
	slotAvatar: "_slotAvatar_t6spj_103",
	slotBody: "_slotBody_t6spj_104",
	slotContextMenu: "_slotContextMenu_t6spj_105",
	slotFooter: "_slotFooter_t6spj_106",
	slotNotificationBadge: "_slotNotificationBadge_t6spj_107",
	slotNotificationRoomLabel: "_slotNotificationRoomLabel_t6spj_108",
	slotPadlock: "_slotPadlock_t6spj_109",
	slotReceipt: "_slotReceipt_t6spj_110",
	slotReplyChain: "_slotReplyChain_t6spj_111",
	slotSender: "_slotSender_t6spj_112",
	slotThreadInfo: "_slotThreadInfo_t6spj_113",
	slotTimestamp: "_slotTimestamp_t6spj_114",
	stateContinuation: "_stateContinuation_t6spj_174",
	stateEditing: "_stateEditing_t6spj_178",
	stateInfo: "_stateInfo_t6spj_182",
	stateContextual: "_stateContextual_t6spj_188",
	statePreviewClamped: "_statePreviewClamped_t6spj_192",
	layoutGroup: "_layoutGroup_t6spj_202",
	shapeCard: "_shapeCard_t6spj_222",
	lineMedia: "_lineMedia_t6spj_222",
	stateHasReply: "_stateHasReply_t6spj_287",
	stateHighlighted: "_stateHighlighted_t6spj_312",
	stateSelected: "_stateSelected_t6spj_316",
	stateActionBarFocused: "_stateActionBarFocused_t6spj_318",
	hasReceiptSlot: "_hasReceiptSlot_t6spj_328",
	stateBubbleContainer: "_stateBubbleContainer_t6spj_375",
	densityCompact: "_densityCompact_t6spj_402",
	stateEmote: "_stateEmote_t6spj_440",
	layoutIrc: "_layoutIrc_t6spj_479",
	layoutBubble: "_layoutBubble_t6spj_713",
	lineImage: "_lineImage_t6spj_774",
	lineSticker: "_lineSticker_t6spj_783",
	stateLeftAlignedBubble: "_stateLeftAlignedBubble_t6spj_791",
	stateOwnEvent: "_stateOwnEvent_t6spj_912",
	stateLastInSection: "_stateLastInSection_t6spj_1005",
	stateNoBubble: "_stateNoBubble_t6spj_1024",
	lineEmote: "_lineEmote_t6spj_1029",
	stateNoSender: "_stateNoSender_t6spj_1046",
	stateAlignedBetweenBubbles: "_stateAlignedBetweenBubbles_t6spj_1092",
	shapeThread: "_shapeThread_t6spj_1173",
	stateEncryptionFailure: "_stateEncryptionFailure_t6spj_1180",
	shapeThreadsList: "_shapeThreadsList_t6spj_1445",
	shapeNotification: "_shapeNotification_t6spj_1446",
	shapeSearch: "_shapeSearch_t6spj_1571",
	shapeFile: "_shapeFile_t6spj_1764",
	senderDetailsLink: "_senderDetailsLink_t6spj_1777"
};
// src/room/timeline/event-tile/EventTileView/EventTileView.tsx
function dk({ root: e, line: t, slots: n, classNames: r, refs: i, onMouseEnter: a, onMouseLeave: s, onFocus: c, onBlur: l, onClick: u, onContextMenu: d, onPermalinkClick: f, onPermalinkContextMenu: p }) {
	let m = e.as ?? "li", { layout: h, density: g } = GT(), _ = (e) => e != null && typeof e != "boolean", v = (e, t = n[e]) => {
		if (!_(t)) return null;
		if (e === "contextMenu") return /* @__PURE__ */ D(o.Fragment, { children: t }, e);
		let { style: i, className: a } = {
			avatar: {
				style: G.slotAvatar,
				className: "slotAvatar"
			},
			sender: {
				style: G.slotSender,
				className: "slotSender"
			},
			body: {
				style: G.slotBody,
				className: "slotBody"
			},
			timestamp: {
				style: G.slotTimestamp,
				className: "slotTimestamp"
			},
			padlock: {
				style: G.slotPadlock,
				className: "slotPadlock"
			},
			replyChain: {
				style: G.slotReplyChain,
				className: "slotReplyChain"
			},
			actionBar: {
				style: G.slotActionBar,
				className: "slotActionBar"
			},
			footer: {
				style: G.slotFooter,
				className: "slotFooter"
			},
			threadInfo: {
				style: G.slotThreadInfo,
				className: "slotThreadInfo"
			},
			receipt: {
				style: G.slotReceipt,
				className: "slotReceipt"
			},
			roomAvatar: {
				style: G.slotAvatar,
				className: "slotAvatar"
			},
			notificationRoomLabel: {
				style: G.slotNotificationRoomLabel,
				className: "slotNotificationRoomLabel"
			},
			notificationBadge: {
				style: G.slotNotificationBadge,
				className: "slotNotificationBadge"
			},
			contextMenu: {
				style: G.slotContextMenu,
				className: "slotContextMenu"
			}
		}[e];
		return /* @__PURE__ */ D("div", {
			"data-testid": `event-tile-slot-${e}`,
			className: (0, z.default)(i, r?.[a]),
			children: t
		}, e);
	}, y = (...e) => e.map((e) => v(e)), b = _(n.receipt), x = (0, z.default)(G.line, r?.line, {
		[G.lineMedia]: t?.media,
		[G.lineSticker]: t?.sticker,
		[G.lineEmote]: t?.emote,
		[G.lineImage]: t?.image
	}), S = (t, n, o) => /* @__PURE__ */ D(m, {
		ref: i?.root,
		className: (0, z.default)(G.root, r?.root, {
			[G.stateOwnEvent]: e.state.isOwnEvent,
			[G.hasReceiptSlot]: b,
			[G.stateInfo]: e.state?.info,
			[G.stateBubbleContainer]: e.state?.bubbleContainer,
			[G.stateLeftAlignedBubble]: e.state?.leftAlignedBubble,
			[G.stateAlignedBetweenBubbles]: e.state?.alignedBetweenBubbles,
			[G.stateNoBubble]: e.state?.noBubble,
			[G.stateNoSender]: e.state?.noSender,
			[G.stateEncryptionFailure]: e.state?.encryptionFailure,
			[G.stateEmote]: e.state?.emote,
			[G.stateHasReply]: e.state?.hasReply,
			[G.stateHighlighted]: e.state?.highlighted,
			[G.stateSelected]: e.state?.selected,
			[G.stateEditing]: e.state?.editing,
			[G.stateContinuation]: e.state?.continuation,
			[G.stateLastInSection]: e.state?.lastInSection,
			[G.stateContextual]: e.state?.contextual,
			[G.stateActionBarFocused]: e.state?.actionBarFocused,
			[G.statePreviewClamped]: e.state?.previewClamped,
			[G.densityCompact]: g === "compact",
			[G.layoutGroup]: h === "group",
			[G.layoutBubble]: h === "bubble",
			[G.layoutIrc]: h === "irc",
			[G.shapeThread]: e.shape === "Thread",
			[G.shapeThreadsList]: e.shape === "ThreadsList",
			[G.shapeCard]: e.shape === "Card",
			[G.shapeSearch]: e.shape === "Search",
			[G.shapeFile]: e.shape === "File",
			[G.shapeNotification]: e.shape === "Notification"
		}),
		"aria-live": e.ariaLive,
		"aria-atomic": !0,
		"data-scroll-tokens": e.scrollToken,
		"data-event-id": e.eventId,
		"data-testid": "event-tile",
		tabIndex: o,
		onMouseEnter: a,
		onMouseLeave: s,
		onFocus: c,
		onBlur: l,
		onClick: n,
		children: t
	});
	return e.shape === "Thread" ? S(/* @__PURE__ */ O(E, { children: [
		/* @__PURE__ */ D("div", {
			className: (0, z.default)(G.senderDetails, r?.senderDetails),
			children: y("avatar", "sender")
		}),
		/* @__PURE__ */ D("div", {
			id: e.id,
			"data-testid": "event-tile-line",
			className: x,
			onContextMenu: d,
			children: y("contextMenu", "replyChain", "body", "actionBar", "timestamp", "receipt")
		}),
		v("footer")
	] }), void 0) : e.shape === "Notification" ? S(/* @__PURE__ */ O(E, { children: [
		/* @__PURE__ */ D("div", {
			className: (0, z.default)(G.details, r?.details),
			children: y("sender", "notificationRoomLabel", "timestamp", "notificationBadge")
		}),
		n.roomAvatar ? v("roomAvatar") : v("avatar"),
		/* @__PURE__ */ D("div", {
			id: e.id,
			"data-testid": "event-tile-line",
			className: x,
			children: y("body", "threadInfo")
		}),
		v("receipt")
	] }), u, -1) : e.shape === "ThreadsList" ? S(/* @__PURE__ */ O(E, { children: [
		/* @__PURE__ */ D("div", {
			className: (0, z.default)(G.details, r?.details),
			children: y("sender", "notificationRoomLabel", "timestamp", "notificationBadge")
		}),
		v("avatar"),
		/* @__PURE__ */ D("div", {
			id: e.id,
			"data-testid": "event-tile-line",
			className: x,
			children: y("body", "threadInfo")
		}),
		v("actionBar"),
		v("receipt")
	] }), u, -1) : e.shape === "File" ? S(/* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D("a", {
		className: (0, z.default)(G.senderDetailsLink, r?.senderDetailsLink),
		href: e.permalink ?? "#",
		onClick: f,
		children: /* @__PURE__ */ D("div", {
			className: (0, z.default)(G.senderDetails, r?.senderDetails),
			onContextMenu: p,
			children: y("avatar", "sender", "timestamp")
		})
	}), /* @__PURE__ */ D("div", {
		id: e.id,
		"data-testid": "event-tile-line",
		className: x,
		onContextMenu: d,
		children: y("contextMenu", "body")
	})] }), void 0) : S(h === "irc" ? /* @__PURE__ */ O(E, { children: [
		y("timestamp", "padlock", "avatar", "sender"),
		/* @__PURE__ */ D("div", {
			id: e.id,
			"data-testid": "event-tile-line",
			className: x,
			onContextMenu: d,
			children: y("contextMenu", "replyChain", "body", "actionBar", "footer", "threadInfo")
		}),
		v("receipt")
	] }) : /* @__PURE__ */ O(E, { children: [
		y("sender", "avatar"),
		/* @__PURE__ */ D("div", {
			id: e.id,
			"data-testid": "event-tile-line",
			className: x,
			onContextMenu: d,
			children: y("contextMenu", "timestamp", "padlock", "replyChain", "body", "actionBar")
		}),
		y("footer", "threadInfo", "receipt")
	] }), void 0, -1);
}
var fk = {
	container: "_container_1opqj_8",
	title: "_title_1opqj_20",
	time: "_time_1opqj_25",
	icon: "_icon_1opqj_30"
};
// src/room/timeline/event-tile/call/tombstone/room/RoomTombstoneCallTileView.tsx
function pk({ vm: e, className: t }) {
	let { translate: n } = B(), { timestamp: r } = H(e), i = (0, z.default)(t, fk.container);
	return /* @__PURE__ */ O(V, {
		className: i,
		align: "center",
		gap: "var(--cpd-space-2x)",
		children: [
			/* @__PURE__ */ D(Ow, {
				className: fk.icon,
				width: 20,
				height: 20
			}),
			/* @__PURE__ */ D("div", {
				className: fk.title,
				children: n("timeline|call_tile|tombstone|room|title")
			}),
			/* @__PURE__ */ D("div", {
				className: fk.time,
				children: r
			})
		]
	});
}
// src/room/timeline/event-tile/call/common.ts
var mk = /* @__PURE__ */ function(e) {
	return e.Voice = "voice", e.Video = "video", e;
}({}), hk = /* @__PURE__ */ function(e) {
	return e.Incoming = "Incoming", e.Outgoing = "Outgoing", e;
}({});
// src/room/timeline/event-tile/call/tombstone/dm/DmTombstoneCallTileView.tsx
function gk(e, t) {
	let n = t ? Ow : Aw, r = t ? Rw : Bw;
	switch (e) {
		case mk.Video: return /* @__PURE__ */ D(n, {
			className: fk.icon,
			width: 20,
			height: 20
		});
		case mk.Voice: return /* @__PURE__ */ D(r, {
			className: fk.icon,
			width: 20,
			height: 20
		});
	}
}
function _k({ vm: e, className: t }) {
	let n = H(e), { type: r, timestamp: i, isCallDeclined: a } = n, o = (0, z.default)(t, fk.container);
	return /* @__PURE__ */ O(V, {
		className: o,
		align: "center",
		gap: "var(--cpd-space-2x)",
		children: [
			gk(r, a),
			/* @__PURE__ */ D("div", {
				className: fk.title,
				children: D(a ? yk : vk, { snapshot: n })
			}),
			/* @__PURE__ */ D("div", {
				className: fk.time,
				children: i
			})
		]
	});
}
function vk(e) {
	let { type: t } = e.snapshot, { translate: n } = B();
	return t === mk.Voice ? n("timeline|call_tile|voice_call_title") : n("timeline|call_tile|video_call_title");
}
function yk(e) {
	let { callDirection: t } = e.snapshot, { translate: n } = B();
	return t === hk.Incoming ? n("timeline|call_tile|declined|call_declined_by_us") : n("timeline|call_tile|declined|call_declined");
}
var bk = { container: "_container_122d2_8" };
// src/room/timeline/event-tile/call/ongoing/components/TileContainer/TileContainer.tsx
function xk({ children: e }) {
	return /* @__PURE__ */ D(V, {
		direction: "row",
		align: "center",
		className: bk.container,
		children: e
	});
}
var Sk = {
	container: "_container_ghpy6_8",
	icon: "_icon_ghpy6_15"
}, Ck = ({ callType: e, classNames: t, height: n, width: r, ...i }) => {
	switch (e) {
		case mk.Video: return /* @__PURE__ */ D(Aw, {
			className: t,
			width: r,
			height: n,
			...i
		});
		case mk.Voice: return /* @__PURE__ */ D(Bw, {
			className: t,
			width: r,
			height: n,
			...i
		});
	}
};
// src/room/timeline/event-tile/call/ongoing/components/CallIcon/CallIcon.tsx
function wk(e) {
	return /* @__PURE__ */ D(V, {
		align: "center",
		justify: "center",
		className: Sk.container,
		children: /* @__PURE__ */ D(Ck, {
			classNames: Sk.icon,
			callType: e.callType,
			height: 20,
			width: 20
		})
	});
}
var Tk = {
	title: "_title_11tya_8",
	content: "_content_11tya_19",
	avatar: "_avatar_11tya_26",
	facepile: "_facepile_11tya_30"
}, Ek = {
	subContainer: "_subContainer_lhkzi_8",
	startedTextContainer: "_startedTextContainer_lhkzi_16"
};
// src/room/timeline/event-tile/call/ongoing/components/JoinButton/JoinButton.tsx
function Dk(e) {
	return function(t) {
		return /* @__PURE__ */ D(Ck, {
			callType: e,
			...t,
			height: 20,
			width: 20
		});
	};
}
function Ok({ join: e, callType: t, ...n }) {
	let { translate: r } = B();
	return /* @__PURE__ */ D(A, {
		onClick: e,
		Icon: Dk(t),
		size: "md",
		...n,
		children: r("timeline|call_tile|ongoing|common|join_button")
	});
}
var kk = { container: "_container_q8hft_8" };
// src/room/timeline/event-tile/call/ongoing/components/Duration/DurationView.tsx
function Ak(e) {
	let { duration: t } = H(e.vm), n = (0, z.default)(kk.container, e.classNames);
	return /* @__PURE__ */ O("div", {
		className: n,
		children: [
			"(",
			/* @__PURE__ */ D(lf, {
				seconds: t,
				hoursMinLength: 1,
				minutesMinLength: 1,
				className: n
			}),
			")"
		]
	});
}
// src/room/timeline/event-tile/call/ongoing/room/RoomOngoingCallTileView.tsx
function jk(e) {
	let t = H(e.vm), { isJoinable: n, isJoined: r, isCallIgnored: i, callHasOtherParticipants: a, durationViewModel: o } = t, { translate: s } = B();
	return /* @__PURE__ */ D(xk, { children: /* @__PURE__ */ O(V, {
		align: "center",
		gap: "var(--cpd-space-3x)",
		className: Tk.content,
		children: [
			/* @__PURE__ */ D(wk, { callType: mk.Video }),
			/* @__PURE__ */ O(V, {
				direction: "column",
				className: Tk.content,
				children: [/* @__PURE__ */ D("div", {
					className: Tk.title,
					children: s("timeline|call_tile|ongoing|room|title")
				}), D(a || i ? Mk : Nk, { snapshot: t })]
			}),
			/* @__PURE__ */ O(V, {
				align: "center",
				gap: "var(--cpd-space-3x)",
				wrap: "wrap-reverse",
				children: [o && /* @__PURE__ */ D(Ak, {
					classNames: "duration",
					vm: o
				}), !r && /* @__PURE__ */ D(Ok, {
					callType: mk.Video,
					disabled: !n,
					join: (t) => {
						e.vm.join(t);
					}
				})]
			})
		]
	}) });
}
function Mk({ snapshot: e }) {
	let { facePileViewModel: t, totalParticipants: n } = e, { translate: r } = B();
	return /* @__PURE__ */ O(V, {
		className: Ek.subContainer,
		gap: "6px",
		align: "center",
		children: [/* @__PURE__ */ D(nT, {
			classNames: Tk.facepile,
			vm: t
		}), r("timeline|call_tile|ongoing|room|join_count", { count: n })]
	});
}
function Nk({ snapshot: e }) {
	let { memberAvatarViewModel: t, startedByDisplayName: n } = e, { translate: r } = B();
	return /* @__PURE__ */ O(V, {
		className: Ek.subContainer,
		gap: "6px",
		align: "center",
		children: [/* @__PURE__ */ D(Hy, {
			classNames: Tk.avatar,
			vm: t
		}), /* @__PURE__ */ D("div", {
			className: Ek.startedTextContainer,
			children: r("timeline|call_tile|ongoing|common|call_started_by", { startedByDisplayName: n })
		})]
	});
}
// src/room/timeline/event-tile/call/ongoing/dm/DmOngoingCallTileView.tsx
function Pk(e) {
	let t = H(e.vm), { callType: n, callDirection: r, isJoinable: i, isJoined: a, durationViewModel: o } = t, s;
	return s = t.callHasOtherParticipants ? /* @__PURE__ */ D(Lk, { snapshot: t }) : r === hk.Incoming ? /* @__PURE__ */ D(Fk, { snapshot: t }) : /* @__PURE__ */ D(Ik, { snapshot: t }), /* @__PURE__ */ D(xk, { children: /* @__PURE__ */ O(V, {
		align: "center",
		gap: "var(--cpd-space-3x)",
		className: Tk.content,
		children: [
			/* @__PURE__ */ D(wk, { callType: n }),
			/* @__PURE__ */ D(V, {
				gap: "6px",
				align: "center",
				className: Tk.content,
				children: s
			}),
			/* @__PURE__ */ O(V, {
				align: "center",
				gap: "var(--cpd-space-3x)",
				wrap: "wrap-reverse",
				children: [o && /* @__PURE__ */ D(Ak, {
					classNames: "duration",
					vm: o
				}), !a && /* @__PURE__ */ D(Ok, {
					disabled: !i,
					callType: n,
					join: (t) => e.vm.join(t)
				})]
			})
		]
	}) });
}
function Fk({ snapshot: e }) {
	let { translate: t } = B();
	return /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D(Hy, {
		classNames: Tk.avatar,
		vm: e.memberAvatarViewModel
	}), /* @__PURE__ */ D("div", {
		className: Tk.title,
		children: t("timeline|call_tile|ongoing|common|call_started_by", { startedByDisplayName: e.startedByDisplayName })
	})] });
}
function Ik({ snapshot: e }) {
	let { translate: t } = B();
	return /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D(Hy, {
		classNames: Tk.avatar,
		vm: e.memberAvatarViewModel
	}), /* @__PURE__ */ D("div", {
		className: Tk.title,
		children: t("timeline|call_tile|ongoing|dm|call_started")
	})] });
}
function Lk({ snapshot: e }) {
	let { translate: t } = B();
	return /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D(nT, {
		classNames: Tk.facepile,
		vm: e.facePileViewModel
	}), /* @__PURE__ */ D("div", {
		className: Tk.title,
		children: t("timeline|call_tile|ongoing|dm|title")
	})] });
}
// src/room/timeline/event-tile/call/RootCallTileView.tsx
function Rk({ vm: e }) {
	let { tileType: t, tileViewModel: n } = H(e);
	switch (t) {
		case "ongoing-call-room": return /* @__PURE__ */ D(jk, { vm: n });
		case "ongoing-call-dm": return /* @__PURE__ */ D(Pk, { vm: n });
		case "tombstone-call-room": return /* @__PURE__ */ D(pk, { vm: n });
		case "tombstone-call-dm": return /* @__PURE__ */ D(_k, { vm: n });
	}
}
// src/room/timeline/event-tile/EventTileView/MJitsiWidgetEventView/MJitsiWidgetEventView.tsx
function zk({ vm: e, className: t, ref: n }) {
	let { isVisible: r, title: i, subtitle: a, timestamp: o } = H(e);
	return r ? /* @__PURE__ */ D(ok, {
		icon: /* @__PURE__ */ D(Aw, { color: "var(--cpd-color-icon-primary)" }),
		className: t,
		title: i,
		subtitle: a || void 0,
		ref: n,
		children: o
	}) : null;
}
var Bk = { content: "_content_1o649_8" };
// src/room/timeline/event-tile/EventTileView/MKeyVerificationRequestView/MKeyVerificationRequestView.tsx
function Vk({ vm: e, className: t, ref: n }) {
	let { title: r, subtitle: i, timestamp: a } = H(e);
	return /* @__PURE__ */ D(ok, {
		icon: /* @__PURE__ */ D(EC, {}),
		className: (0, z.default)(Bk.content, t),
		title: r,
		subtitle: i,
		ref: n,
		children: a
	});
}
var Hk = { pinnedMessageBadge: "_pinnedMessageBadge_10mi2_8" };
// src/room/timeline/event-tile/EventTileView/PinnedMessageBadge/PinnedMessageBadge.tsx
function Uk({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ O("div", {
		...n,
		className: (0, z.default)(Hk.pinnedMessageBadge, e),
		children: [/* @__PURE__ */ D(WC, {
			width: "16px",
			height: "16px"
		}), t ?? U("room|pinned_message_badge")]
	});
}
var Wk = {
	root: "_root_1bd6h_8",
	link: "_link_1bd6h_14",
	inline: "_inline_1bd6h_32",
	info: "_info_1bd6h_39",
	sender: "_sender_1bd6h_43",
	avatar: "_avatar_1bd6h_52",
	senderProfile: "_senderProfile_1bd6h_56",
	body: "_body_1bd6h_63"
};
// src/room/timeline/event-tile/EventTileView/ReplyTileView/ReplyTileView.tsx
function Gk({ vm: e }) {
	let { href: t, sender: n, inline: r, info: i, body: a } = H(e);
	return /* @__PURE__ */ D(WT, {
		value: HT,
		children: /* @__PURE__ */ D("div", {
			className: (0, z.default)(Wk.root, {
				[Wk.inline]: r,
				[Wk.info]: i
			}),
			"data-testid": "reply-tile",
			children: /* @__PURE__ */ O("a", {
				className: Wk.link,
				href: t,
				onClick: e.onClick,
				children: [n ? /* @__PURE__ */ O("div", {
					className: Wk.sender,
					"data-testid": "reply-tile-sender",
					children: [n.avatarViewModel ? /* @__PURE__ */ D(Hy, {
						vm: n.avatarViewModel,
						classNames: Wk.avatar
					}) : null, n.profileViewModel ? /* @__PURE__ */ D(ZO, {
						vm: n.profileViewModel,
						className: Wk.senderProfile
					}) : null]
				}) : null, /* @__PURE__ */ D("div", {
					className: Wk.body,
					"data-testid": "reply-tile-body",
					children: a
				})]
			})
		})
	});
}
var Kk = {
	textualEvent: "_textualEvent_1iwcb_8",
	avatarButton: "_avatarButton_1iwcb_21"
};
// src/room/timeline/event-tile/EventTileView/RoomAvatarEventView/RoomAvatarEventView.tsx
function qk({ vm: e, renderAvatar: t, className: n, ref: r }) {
	let i = H(e), a = B().translate, o = KT(), s = (0, z.default)(Kk.textualEvent, n);
	return i.isRemoved ? /* @__PURE__ */ D("div", {
		className: s,
		ref: r,
		...o,
		children: a("timeline|m.room.avatar|removed", { senderDisplayName: i.senderDisplayName })
	}) : /* @__PURE__ */ D("span", {
		className: s,
		ref: r,
		...o,
		children: a("timeline|m.room.avatar|changed_img", { senderDisplayName: i.senderDisplayName }, { img: () => /* @__PURE__ */ D("button", {
			type: "button",
			className: Kk.avatarButton,
			onClick: e.onAvatarClick,
			"aria-label": i.lightboxLabel,
			children: t(i)
		}) })
	});
}
var Jk = { textualEvent: "_textualEvent_1rbqb_8" };
// src/room/timeline/event-tile/EventTileView/TextualEventView/TextualEventView.tsx
function Yk({ vm: e, className: t }) {
	let n = KT(), r = H(e);
	return /* @__PURE__ */ D("div", {
		className: (0, z.default)(Jk.textualEvent, t),
		...n,
		children: r.content
	});
}
var Xk = {
	audioPlayer: "_audioPlayer_etpvh_8",
	mediaInfo: "_mediaInfo_etpvh_12",
	mediaName: "_mediaName_etpvh_17",
	byline: "_byline_etpvh_26",
	clock: "_clock_etpvh_30",
	error: "_error_etpvh_34"
};
// src/core/utils/FormattingUtils.ts
function Zk(e, t = 2) {
	if (e === 0) return "0 Bytes";
	let n = 1024, r = t < 0 ? 0 : t, i = [
		"Bytes",
		"KB",
		"MB",
		"GB",
		"TB",
		"PB",
		"EB",
		"ZB",
		"YB"
	], a = Math.floor(Math.log(e) / Math.log(n));
	return parseFloat((e / n ** a).toFixed(r)) + " " + i[a];
}
// src/room/timeline/event-tile/body/AudioPlayerView/AudioPlayerView.tsx
function Qk({ vm: e }) {
	let { translate: t } = B(), { playbackState: n, mediaName: r = t("timeline|m.audio|unnamed_audio"), sizeBytes: i, durationSeconds: a, playedSeconds: o, percentComplete: s, error: c } = H(e), l = i ? `(${Zk(i)})` : null, u = n === "decoding";
	return /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ O(rE, {
		className: Xk.audioPlayer,
		tabIndex: 0,
		onKeyDown: e.onKeyDown,
		"aria-label": t("timeline|m.audio|audio_player"),
		role: "region",
		children: [/* @__PURE__ */ O(V, {
			gap: "var(--cpd-space-2x)",
			align: "center",
			children: [/* @__PURE__ */ D(_f, {
				tabIndex: -1,
				disabled: u,
				playing: n === "playing",
				togglePlay: e.togglePlay
			}), /* @__PURE__ */ O(V, {
				direction: "column",
				className: Xk.mediaInfo,
				children: [/* @__PURE__ */ D("span", {
					className: Xk.mediaName,
					"data-testid": "audio-player-name",
					children: r
				}), /* @__PURE__ */ O(V, {
					className: Xk.byline,
					gap: "var(--cpd-space-1-5x)",
					children: [/* @__PURE__ */ D(lf, { seconds: a }), l]
				})]
			})]
		}), /* @__PURE__ */ O(V, {
			align: "center",
			gap: "var(--cpd-space-1x)",
			"data-testid": "audio-player-seek",
			children: [/* @__PURE__ */ D(jy, {
				tabIndex: -1,
				disabled: u,
				value: s,
				onChange: e.onSeekbarChange
			}), /* @__PURE__ */ D(lf, {
				className: Xk.clock,
				seconds: o,
				role: "timer"
			})]
		})]
	}), c && /* @__PURE__ */ D("span", {
		className: Xk.error,
		children: t("timeline|m.audio|error_downloading_audio")
	})] });
}
var $k = {
	content: "_content_1uqu1_8",
	error: "_error_1uqu1_14",
	icon: "_icon_1uqu1_23"
}, eA = /* @__PURE__ */ function(e) {
	return e.MEGOLM_KEY_WITHHELD_FOR_UNVERIFIED_DEVICE = "MEGOLM_KEY_WITHHELD_FOR_UNVERIFIED_DEVICE", e.HISTORICAL_MESSAGE_NO_KEY_BACKUP = "HISTORICAL_MESSAGE_NO_KEY_BACKUP", e.HISTORICAL_MESSAGE_BACKUP_UNCONFIGURED = "HISTORICAL_MESSAGE_BACKUP_UNCONFIGURED", e.HISTORICAL_MESSAGE_USER_NOT_JOINED = "HISTORICAL_MESSAGE_USER_NOT_JOINED", e.SENDER_IDENTITY_PREVIOUSLY_VERIFIED = "SENDER_IDENTITY_PREVIOUSLY_VERIFIED", e.UNSIGNED_SENDER_DEVICE = "UNSIGNED_SENDER_DEVICE", e.UNABLE_TO_DECRYPT = "UNABLE_TO_DECRYPT", e;
}({});
function tA(e, t, n) {
	let r = e.translate;
	switch (t) {
		case "MEGOLM_KEY_WITHHELD_FOR_UNVERIFIED_DEVICE": return r("timeline|decryption_failure|blocked");
		case "HISTORICAL_MESSAGE_NO_KEY_BACKUP": return r("timeline|decryption_failure|historical_event_no_key_backup");
		case "HISTORICAL_MESSAGE_BACKUP_UNCONFIGURED":
			if (n === !1) return r("timeline|decryption_failure|historical_event_unverified_device");
			break;
		case "HISTORICAL_MESSAGE_USER_NOT_JOINED": return r("timeline|decryption_failure|historical_event_user_not_joined");
		case "SENDER_IDENTITY_PREVIOUSLY_VERIFIED": return /* @__PURE__ */ O("span", { children: [/* @__PURE__ */ D(fS, {
			className: $k.icon,
			width: "16px",
			height: "16px"
		}), r("timeline|decryption_failure|sender_identity_previously_verified")] });
		case "UNSIGNED_SENDER_DEVICE": return /* @__PURE__ */ O("span", { children: [/* @__PURE__ */ D(fS, {
			className: $k.icon,
			width: "16px",
			height: "16px"
		}), r("timeline|decryption_failure|sender_unsigned_device")] });
	}
	return r("timeline|decryption_failure|unable_to_decrypt");
}
function nA(e) {
	switch (e) {
		case "SENDER_IDENTITY_PREVIOUSLY_VERIFIED":
		case "UNSIGNED_SENDER_DEVICE": return $k.error;
	}
	return null;
}
function rA({ vm: e, ref: t, className: n }) {
	let r = B(), { decryptionFailureReason: i, isLocalDeviceVerified: a } = H(e), o = (0, z.default)($k.content, nA(i), n);
	return /* @__PURE__ */ D("div", {
		className: o,
		ref: t,
		children: tA(r, i, a)
	});
}
var iA = {
	threadSummary: "_threadSummary_60abi_8",
	content: "_content_60abi_9",
	chevron: "_chevron_60abi_41",
	sender: "_sender_60abi_47",
	repliesAmount: "_repliesAmount_60abi_66",
	avatar: "_avatar_60abi_85",
	threadIcon: "_threadIcon_60abi_90",
	narrow: "_narrow_60abi_117"
};
// src/room/timeline/event-tile/EventTileView/ThreadSummary/ThreadSummaryView.tsx
function aA({ vm: e }) {
	let { isVisible: t, avatar: n, showDisplayName: r, senderName: i, previewContent: a, previewTooltip: o } = H(e);
	if (!t || !a) return /* @__PURE__ */ D(E, {});
	let s = /* @__PURE__ */ D("span", {
		className: iA.content,
		children: a
	}), c = n?.className ? `${iA.avatar} ${n.className}` : iA.avatar;
	return /* @__PURE__ */ O(E, { children: [
		n && /* @__PURE__ */ D(ne, {
			id: n.id,
			name: n.name,
			src: n.src,
			title: n.title,
			"aria-label": n.label,
			type: "round",
			size: "24px",
			className: c
		}),
		r && i && /* @__PURE__ */ D("div", {
			className: iA.sender,
			children: i
		}),
		o ? /* @__PURE__ */ D(ke, {
			description: o,
			children: s
		}) : s
	] });
}
function oA({ vm: e, className: t, type: n = "button", ...r }) {
	let { isVisible: i, replyCountLabel: a, openThreadLabel: o, notificationIndicator: s, narrow: c, previewVm: l } = H(e);
	if (!i) return /* @__PURE__ */ D(E, {});
	let u = [
		iA.threadSummary,
		t,
		c ? iA.narrow : void 0
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ O("button", {
		...r,
		type: n,
		className: u,
		onClick: e.onClick,
		"aria-label": o,
		children: [
			/* @__PURE__ */ D(me, {
				size: "24px",
				indicator: s,
				className: iA.threadIcon,
				children: /* @__PURE__ */ D(vw, {})
			}),
			/* @__PURE__ */ D("span", {
				className: iA.repliesAmount,
				children: a
			}),
			/* @__PURE__ */ D(aA, { vm: l }),
			/* @__PURE__ */ D("div", {
				className: iA.chevron,
				children: /* @__PURE__ */ D(ES, {})
			})
		]
	});
}
var sA = {
	reactionsRow: "_reactionsRow_9xpzm_8",
	showAllButton: "_showAllButton_9xpzm_16",
	addReactionButton: "_addReactionButton_9xpzm_29",
	addReactionButtonVisible: "_addReactionButtonVisible_9xpzm_53",
	addReactionButtonActive: "_addReactionButtonActive_9xpzm_57",
	addReactionButtonDisabled: "_addReactionButtonDisabled_9xpzm_61"
};
// src/room/timeline/event-tile/reactions/ReactionsRow/ReactionsRowView.tsx
function cA({ vm: e, className: t, children: n }) {
	let { ariaLabel: r, isVisible: i, showAllButtonVisible: a, showAllButtonLabel: o, showAddReactionButton: s, addReactionButtonLabel: c, addReactionButtonVisible: l, addReactionButtonActive: u, addReactionButtonDisabled: d } = H(e);
	if (!i) return /* @__PURE__ */ D(E, {});
	let f = (0, z.default)(sA.addReactionButton, {
		[sA.addReactionButtonVisible]: l,
		[sA.addReactionButtonActive]: u,
		[sA.addReactionButtonDisabled]: d
	}), p = e.onAddReactionContextMenu ? (t) => {
		t.preventDefault(), e.onAddReactionContextMenu?.(t);
	} : void 0, m = /* @__PURE__ */ D("button", {
		type: "button",
		className: f,
		"aria-label": c,
		disabled: d,
		onClick: e.onAddReactionClick,
		onContextMenu: p,
		children: /* @__PURE__ */ D(QC, {})
	});
	return /* @__PURE__ */ O("div", {
		className: (0, z.default)(t, sA.reactionsRow),
		role: "toolbar",
		"aria-label": r,
		children: [
			n,
			a && /* @__PURE__ */ D("button", {
				type: "button",
				className: sA.showAllButton,
				onClick: e.onShowAllClick,
				children: o
			}),
			s && /* @__PURE__ */ D(ke, {
				description: c,
				placement: "right",
				children: m
			})
		]
	});
}
// src/room/timeline/event-tile/reactions/ReactionsRowButtonTooltip/ReactionsRowButtonTooltipView.tsx
function lA({ vm: e, children: t }) {
	let { formattedSenders: n, caption: r, tooltipOpen: i } = H(e);
	return n ? /* @__PURE__ */ D(ke, {
		description: n,
		caption: r,
		placement: "right",
		open: i,
		children: t
	}) : /* @__PURE__ */ D(E, { children: t });
}
var uA = {
	reactionsRowButton: "_reactionsRowButton_5v4c1_8",
	reactionsRowButtonSelected: "_reactionsRowButtonSelected_5v4c1_21",
	reactionsRowButtonDisabled: "_reactionsRowButtonDisabled_5v4c1_26",
	reactionsRowButtonContent: "_reactionsRowButtonContent_5v4c1_30",
	reactionsRowButtonCount: "_reactionsRowButtonCount_5v4c1_38"
};
// src/room/timeline/event-tile/reactions/ReactionsRowButton/ReactionsRowButtonView.tsx
function dA({ vm: e }) {
	let t = H(e), { content: n, count: r, className: i, isSelected: a, isDisabled: o, imageSrc: s, imageAlt: c, tooltipVm: l } = t, u = t["aria-label"] ?? t.ariaLabel, d = o ? !0 : void 0, f = (0, z.default)(i, uA.reactionsRowButton, {
		[uA.reactionsRowButtonSelected]: a,
		[uA.reactionsRowButtonDisabled]: o
	}), p = s ? /* @__PURE__ */ D("img", {
		className: uA.reactionsRowButtonContent,
		alt: c ?? "",
		src: s,
		width: "16",
		height: "16"
	}) : /* @__PURE__ */ D("span", {
		className: uA.reactionsRowButtonContent,
		"aria-hidden": "true",
		children: n ?? ""
	});
	return /* @__PURE__ */ D(lA, {
		vm: l,
		children: /* @__PURE__ */ O("button", {
			type: "button",
			className: f,
			tabIndex: 0,
			"aria-label": u,
			"aria-disabled": d,
			onClick: o ? void 0 : e.onClick,
			children: [p, /* @__PURE__ */ D("span", {
				className: uA.reactionsRowButtonCount,
				"aria-hidden": "true",
				children: r
			})]
		})
	});
}
var fA = { content: "_content_1jaux_8" };
// src/room/timeline/event-tile/timestamp/MessageTimestampView/MessageTimestampView.tsx
function pA({ vm: e, className: t }) {
	let { translate: n } = B(), { ts: r, tsSentAt: i, tsReceivedAt: a, inhibitTooltip: o, href: s } = H(e), c = (t) => {
		e.onClick && (t.key === "Enter" || t.key === " ") && (t.preventDefault(), e.onClick?.(t));
	}, l = i, u;
	a && a?.length > 0 && (l = n("timeline|message_timestamp_sent_at", { dateTime: l }), u = n("timeline|message_timestamp_received_at", { dateTime: a }));
	let d;
	return d = s ? /* @__PURE__ */ D("a", {
		href: s,
		onClick: e.onClick,
		onKeyDown: c,
		onContextMenu: e.onContextMenu,
		className: (0, z.default)(t, fA.content),
		"aria-live": "off",
		children: r
	}) : /* @__PURE__ */ D("span", {
		onClick: e.onClick,
		onKeyDown: c,
		onContextMenu: e.onContextMenu,
		className: (0, z.default)(t, fA.content),
		role: e.onClick ? "link" : void 0,
		"aria-live": "off",
		tabIndex: e.onClick || !o ? 0 : void 0,
		children: r
	}), o ? d : /* @__PURE__ */ D(ke, {
		description: l,
		caption: u,
		children: d
	});
}
var mA = {
	container: "_container_b6h8l_1",
	toggleButton: "_toggleButton_b6h8l_17"
}, hA = {
	tile: "_tile_1vd22_1",
	below: "_below_1vd22_9"
}, gA = {
	header: "_header_13lno_1",
	body: "_body_13lno_2",
	leftGroup: "_leftGroup_13lno_11",
	textContent: "_textContent_13lno_27",
	icon: "_icon_13lno_32",
	buttonGroup: "_buttonGroup_13lno_63",
	button: "_button_13lno_63",
	image: "_image_13lno_85",
	video: "_video_13lno_86",
	audio: "_audio_13lno_87",
	bannerVideo: "_bannerVideo_13lno_102",
	bannerImage: "_bannerImage_13lno_103",
	tallBannerVideo: "_tallBannerVideo_13lno_108",
	tallBannerImage: "_tallBannerImage_13lno_109",
	fullVideo: "_fullVideo_13lno_114",
	fullImage: "_fullImage_13lno_115"
}, _A = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5mögensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", vA = "ελ1υ2бг1ел3дети4ею2католик6ом3мкд2он1сква6онлайн5рг3рус2ф2сайт3рб3укр3қаз3հայ3ישראל5קום3ابوظبي5رامكو5لاردن4بحرين5جزائر5سعودية6عليان5مغرب5مارات5یران5بارت2زار4يتك3ھارت5تونس4سودان3رية5شبكة4عراق2ب2مان4فلسطين6قطر3كاثوليك6وم3مصر2ليسيا5وريتانيا7قع4همراه5پاکستان7ڀارت4कॉम3नेट3भारत0म्3ोत5संगठन5বাংলা5ভারত2ৰত4ਭਾਰਤ4ભારત4ଭାରତ4இந்தியா6லங்கை6சிங்கப்பூர்11భారత్5ಭಾರತ4ഭാരതം5ලංකා4คอม3ไทย3ລາວ3გე2みんな3アマゾン4クラウド4グーグル4コム2ストア3セール3ファッション6ポイント4世界2中信1国1國1文网3亚马逊3企业2佛山2信息2健康2八卦2公司1益2台湾1灣2商城1店1标2嘉里0大酒店5在线2大拿2天主教3娱乐2家電2广东2微博2慈善2我爱你3手机2招聘2政务1府2新加坡2闻2时尚2書籍2机构2淡马锡3游戏2澳門2点看2移动2组织机构4网址1店1站1络2联通2谷歌2购物2通販2集团2電訊盈科4飞利浦3食品2餐厅2香格里拉3港2닷넷1컴2삼성2한국2", yA = "numeric", bA = "ascii", xA = "alpha", SA = "asciinumeric", CA = "alphanumeric", wA = "domain", TA = "emoji", EA = "scheme", DA = "slashscheme", OA = "whitespace";
function kA(e, t) {
	return e in t || (t[e] = []), t[e];
}
function AA(e, t, n) {
	t[yA] && (t[SA] = !0, t[CA] = !0), t[bA] && (t[SA] = !0, t[xA] = !0), t[SA] && (t[CA] = !0), t[xA] && (t[CA] = !0), t[CA] && (t[wA] = !0), t[TA] && (t[wA] = !0);
	for (let r in t) {
		let t = kA(r, n);
		t.indexOf(e) < 0 && t.push(e);
	}
}
function jA(e, t) {
	let n = {};
	for (let r in t) t[r].indexOf(e) >= 0 && (n[r] = !0);
	return n;
}
function MA(e = null) {
	this.j = {}, this.jr = [], this.jd = null, this.t = e;
}
MA.groups = {}, MA.prototype = {
	accepts() {
		return !!this.t;
	},
	go(e) {
		let t = this, n = t.j[e];
		if (n) return n;
		for (let n = 0; n < t.jr.length; n++) {
			let r = t.jr[n][0], i = t.jr[n][1];
			if (i && r.test(e)) return i;
		}
		return t.jd;
	},
	has(e, t = !1) {
		return t ? e in this.j : !!this.go(e);
	},
	ta(e, t, n, r) {
		for (let i = 0; i < e.length; i++) this.tt(e[i], t, n, r);
	},
	tr(e, t, n, r) {
		r ||= MA.groups;
		let i;
		return t && t.j ? i = t : (i = new MA(t), n && r && AA(t, n, r)), this.jr.push([e, i]), i;
	},
	ts(e, t, n, r) {
		let i = this, a = e.length;
		if (!a) return i;
		for (let t = 0; t < a - 1; t++) i = i.tt(e[t]);
		return i.tt(e[a - 1], t, n, r);
	},
	tt(e, t, n, r) {
		r ||= MA.groups;
		let i = this;
		if (t && t.j) return i.j[e] = t, t;
		let a = t, o, s = i.go(e);
		return s ? (o = new MA(), Object.assign(o.j, s.j), o.jr.push.apply(o.jr, s.jr), o.jd = s.jd, o.t = s.t) : o = new MA(), a && (r && (o.t && typeof o.t == "string" ? AA(a, Object.assign(jA(o.t, r), n), r) : n && AA(a, n, r)), o.t = a), i.j[e] = o, o;
	}
};
var K = (e, t, n, r, i) => e.ta(t, n, r, i), NA = (e, t, n, r, i) => e.tr(t, n, r, i), PA = (e, t, n, r, i) => e.ts(t, n, r, i), q = (e, t, n, r, i) => e.tt(t, n, r, i), FA = "WORD", IA = "UWORD", LA = "ASCIINUMERICAL", RA = "ALPHANUMERICAL", zA = "LOCALHOST", BA = "TLD", VA = "UTLD", HA = "SCHEME", UA = "SLASH_SCHEME", WA = "NUM", GA = "WS", KA = "NL", qA = "OPENBRACE", JA = "CLOSEBRACE", YA = "OPENBRACKET", XA = "CLOSEBRACKET", ZA = "OPENPAREN", QA = "CLOSEPAREN", $A = "OPENANGLEBRACKET", ej = "CLOSEANGLEBRACKET", tj = "FULLWIDTHLEFTPAREN", nj = "FULLWIDTHRIGHTPAREN", rj = "LEFTCORNERBRACKET", ij = "RIGHTCORNERBRACKET", aj = "LEFTWHITECORNERBRACKET", oj = "RIGHTWHITECORNERBRACKET", sj = "FULLWIDTHLESSTHAN", cj = "FULLWIDTHGREATERTHAN", lj = "AMPERSAND", uj = "APOSTROPHE", dj = "ASTERISK", fj = "AT", pj = "BACKSLASH", mj = "BACKTICK", hj = "CARET", gj = "COLON", _j = "COMMA", vj = "DOLLAR", yj = "DOT", bj = "EQUALS", xj = "EXCLAMATION", Sj = "HYPHEN", Cj = "PERCENT", wj = "PIPE", Tj = "PLUS", Ej = "POUND", Dj = "QUERY", Oj = "QUOTE", kj = "FULLWIDTHMIDDLEDOT", Aj = "SEMI", jj = "SLASH", Mj = "TILDE", Nj = "UNDERSCORE", Pj = "EMOJI", Fj = "SYM", Ij = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	ALPHANUMERICAL: RA,
	AMPERSAND: lj,
	APOSTROPHE: uj,
	ASCIINUMERICAL: LA,
	ASTERISK: dj,
	AT: fj,
	BACKSLASH: pj,
	BACKTICK: mj,
	CARET: hj,
	CLOSEANGLEBRACKET: ej,
	CLOSEBRACE: JA,
	CLOSEBRACKET: XA,
	CLOSEPAREN: QA,
	COLON: gj,
	COMMA: _j,
	DOLLAR: vj,
	DOT: yj,
	EMOJI: Pj,
	EQUALS: bj,
	EXCLAMATION: xj,
	FULLWIDTHGREATERTHAN: cj,
	FULLWIDTHLEFTPAREN: tj,
	FULLWIDTHLESSTHAN: sj,
	FULLWIDTHMIDDLEDOT: kj,
	FULLWIDTHRIGHTPAREN: nj,
	HYPHEN: Sj,
	LEFTCORNERBRACKET: rj,
	LEFTWHITECORNERBRACKET: aj,
	LOCALHOST: zA,
	NL: KA,
	NUM: WA,
	OPENANGLEBRACKET: $A,
	OPENBRACE: qA,
	OPENBRACKET: YA,
	OPENPAREN: ZA,
	PERCENT: Cj,
	PIPE: wj,
	PLUS: Tj,
	POUND: Ej,
	QUERY: Dj,
	QUOTE: Oj,
	RIGHTCORNERBRACKET: ij,
	RIGHTWHITECORNERBRACKET: oj,
	SCHEME: HA,
	SEMI: Aj,
	SLASH: jj,
	SLASH_SCHEME: UA,
	SYM: Fj,
	TILDE: Mj,
	TLD: BA,
	UNDERSCORE: Nj,
	UTLD: VA,
	UWORD: IA,
	WORD: FA,
	WS: GA
}), Lj = /[a-z]/, Rj = /[a-z]/i, zj = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;
try {
	Rj = /* @__PURE__ */ RegExp("\\p{L}", "u"), zj = /* @__PURE__ */ RegExp("\\p{Emoji}", "u");
} catch {}
var Bj = /\d/, Vj = /\s/, Hj = "\r", Uj = "\n", Wj = "️", Gj = "‍", Kj = "￼", qj = null, Jj = null;
function Yj(e = []) {
	let t = {};
	MA.groups = t;
	let n = new MA();
	qj ??= $j(_A), Jj ??= $j(vA), q(n, "'", uj), q(n, "{", qA), q(n, "}", JA), q(n, "[", YA), q(n, "]", XA), q(n, "(", ZA), q(n, ")", QA), q(n, "<", $A), q(n, ">", ej), q(n, "（", tj), q(n, "）", nj), q(n, "「", rj), q(n, "」", ij), q(n, "『", aj), q(n, "』", oj), q(n, "＜", sj), q(n, "＞", cj), q(n, "&", lj), q(n, "*", dj), q(n, "@", fj), q(n, "`", mj), q(n, "^", hj), q(n, ":", gj), q(n, ",", _j), q(n, "$", vj), q(n, ".", yj), q(n, "=", bj), q(n, "!", xj), q(n, "-", Sj), q(n, "%", Cj), q(n, "|", wj), q(n, "+", Tj), q(n, "#", Ej), q(n, "?", Dj), q(n, "\"", Oj), q(n, "/", jj), q(n, ";", Aj), q(n, "~", Mj), q(n, "_", Nj), q(n, "\\", pj), q(n, "・", kj);
	let r = NA(n, Bj, WA, { [yA]: !0 });
	NA(r, Bj, r);
	let i = NA(r, Lj, LA, { [SA]: !0 }), a = NA(r, Rj, RA, { [CA]: !0 }), o = NA(n, Lj, FA, { [bA]: !0 });
	NA(o, Bj, i), NA(o, Lj, o), NA(i, Bj, i), NA(i, Lj, i);
	let s = NA(n, Rj, IA, { [xA]: !0 });
	NA(s, Lj), NA(s, Bj, a), NA(s, Rj, s), NA(a, Bj, a), NA(a, Lj), NA(a, Rj, a);
	let c = q(n, Uj, KA, { [OA]: !0 }), l = q(n, Hj, GA, { [OA]: !0 }), u = NA(n, Vj, GA, { [OA]: !0 });
	q(n, Kj, u), q(l, Uj, c), q(l, Kj, u), NA(l, Vj, u), q(u, Hj), q(u, Uj), NA(u, Vj, u), q(u, Kj, u);
	let d = NA(n, zj, Pj, { [TA]: !0 });
	q(d, "#"), NA(d, zj, d), q(d, Wj, d);
	let f = q(d, Gj);
	q(f, "#"), NA(f, zj, d);
	let p = [[Lj, o], [Bj, i]], m = [
		[Lj, null],
		[Rj, s],
		[Bj, a]
	];
	for (let e = 0; e < qj.length; e++) Qj(n, qj[e], BA, FA, p);
	for (let e = 0; e < Jj.length; e++) Qj(n, Jj[e], VA, IA, m);
	AA(BA, {
		tld: !0,
		ascii: !0
	}, t), AA(VA, {
		utld: !0,
		alpha: !0
	}, t), Qj(n, "file", HA, FA, p), Qj(n, "mailto", HA, FA, p), Qj(n, "http", UA, FA, p), Qj(n, "https", UA, FA, p), Qj(n, "ftp", UA, FA, p), Qj(n, "ftps", UA, FA, p), AA(HA, {
		scheme: !0,
		ascii: !0
	}, t), AA(UA, {
		slashscheme: !0,
		ascii: !0
	}, t), e = e.sort((e, t) => e[0] > t[0] ? 1 : -1);
	for (let t = 0; t < e.length; t++) {
		let r = e[t][0], i = e[t][1] ? { [EA]: !0 } : { [DA]: !0 };
		r.indexOf("-") >= 0 ? i[wA] = !0 : Lj.test(r) ? Bj.test(r) ? i[SA] = !0 : i[bA] = !0 : i[yA] = !0, PA(n, r, r, i);
	}
	return PA(n, "localhost", zA, { ascii: !0 }), n.jd = new MA(Fj), {
		start: n,
		tokens: Object.assign({ groups: t }, Ij)
	};
}
function Xj(e, t) {
	let n = Zj(t.replace(/[A-Z]/g, (e) => e.toLowerCase())), r = n.length, i = [], a = 0, o = 0;
	for (; o < r;) {
		let s = e, c = null, l = 0, u = null, d = -1, f = -1;
		for (; o < r && (c = s.go(n[o]));) s = c, s.accepts() ? (d = 0, f = 0, u = s) : d >= 0 && (d += n[o].length, f++), l += n[o].length, a += n[o].length, o++;
		a -= d, o -= f, l -= d, i.push({
			t: u.t,
			v: t.slice(a - l, a),
			s: a - l,
			e: a
		});
	}
	return i;
}
function Zj(e) {
	let t = [], n = e.length, r = 0;
	for (; r < n;) {
		let i = e.charCodeAt(r), a, o = i < 55296 || i > 56319 || r + 1 === n || (a = e.charCodeAt(r + 1)) < 56320 || a > 57343 ? e[r] : e.slice(r, r + 2);
		t.push(o), r += o.length;
	}
	return t;
}
function Qj(e, t, n, r, i) {
	let a, o = t.length;
	for (let n = 0; n < o - 1; n++) {
		let o = t[n];
		e.j[o] ? a = e.j[o] : (a = new MA(r), a.jr = i.slice(), e.j[o] = a), e = a;
	}
	return a = new MA(n), a.jr = i.slice(), e.j[t[o - 1]] = a, a;
}
function $j(e) {
	let t = [], n = [], r = 0;
	for (; r < e.length;) {
		let i = 0;
		for (; "0123456789".indexOf(e[r + i]) >= 0;) i++;
		if (i > 0) {
			t.push(n.join(""));
			for (let t = parseInt(e.substring(r, r + i), 10); t > 0; t--) n.pop();
			r += i;
		} else n.push(e[r]), r++;
	}
	return t;
}
var eM = {
	defaultProtocol: "http",
	events: null,
	format: nM,
	formatHref: nM,
	nl2br: !1,
	tagName: "a",
	target: null,
	rel: null,
	validate: !0,
	truncate: Infinity,
	className: null,
	attributes: null,
	ignoreTags: [],
	ignoreClasses: [],
	render: null
};
function tM(e, t = null) {
	let n = Object.assign({}, eM);
	e && (n = Object.assign(n, e instanceof tM ? e.o : e));
	let r = n.ignoreTags, i = [];
	for (let e = 0; e < r.length; e++) i.push(r[e].toUpperCase());
	this.o = n, t && (this.defaultRender = t), this.ignoreTags = i, this.ignoreClasses = n.ignoreClasses.slice();
}
tM.prototype = {
	o: eM,
	ignoreTags: [],
	ignoreClasses: [],
	isIgnoredClass(e) {
		if (typeof e != "string" || this.ignoreClasses.length === 0) return !1;
		let t = e.split(/\s+/);
		for (let e = 0; e < t.length; e++) if (this.ignoreClasses.indexOf(t[e]) >= 0) return !0;
		return !1;
	},
	defaultRender(e) {
		return e;
	},
	check(e) {
		return this.get("validate", e.toString(), e);
	},
	get(e, t, n) {
		let r = t != null, i = this.o[e];
		return i && (typeof i == "object" ? (i = n.t in i ? i[n.t] : eM[e], typeof i == "function" && r && (i = i(t, n))) : typeof i == "function" && r && (i = i(t, n.t, n)), i);
	},
	getObj(e, t, n) {
		let r = this.o[e];
		return typeof r == "function" && t != null && (r = r(t, n.t, n)), r;
	},
	render(e) {
		let t = e.render(this);
		return (this.get("render", null, e) || this.defaultRender)(t, e.t, e);
	}
};
function nM(e) {
	return e;
}
function rM(e, t) {
	this.t = "token", this.v = e, this.tk = t;
}
rM.prototype = {
	isLink: !1,
	toString() {
		return this.v;
	},
	toHref(e) {
		return this.toString();
	},
	toFormattedString(e) {
		let t = this.toString(), n = e.get("truncate", t, this), r = e.get("format", t, this);
		return n && r.length > n ? r.substring(0, n) + "…" : r;
	},
	toFormattedHref(e) {
		return e.get("formatHref", this.toHref(e.get("defaultProtocol")), this);
	},
	startIndex() {
		return this.tk[0].s;
	},
	endIndex() {
		return this.tk[this.tk.length - 1].e;
	},
	toObject(e = eM.defaultProtocol) {
		return {
			type: this.t,
			value: this.toString(),
			isLink: this.isLink,
			href: this.toHref(e),
			start: this.startIndex(),
			end: this.endIndex()
		};
	},
	toFormattedObject(e) {
		return {
			type: this.t,
			value: this.toFormattedString(e),
			isLink: this.isLink,
			href: this.toFormattedHref(e),
			start: this.startIndex(),
			end: this.endIndex()
		};
	},
	validate(e) {
		return e.get("validate", this.toString(), this);
	},
	render(e) {
		let t = this, n = this.toHref(e.get("defaultProtocol")), r = e.get("formatHref", n, this), i = e.get("tagName", n, t), a = this.toFormattedString(e), o = {}, s = e.get("className", n, t), c = e.get("target", n, t), l = e.get("rel", n, t), u = e.getObj("attributes", n, t), d = e.getObj("events", n, t);
		return o.href = r, s && (o.class = s), c && (o.target = c), l && (o.rel = l), u && Object.assign(o, u), {
			tagName: i,
			attributes: o,
			content: a,
			eventListeners: d
		};
	}
};
function iM(e, t) {
	class n extends rM {
		constructor(t, n) {
			super(t, n), this.t = e;
		}
	}
	for (let e in t) n.prototype[e] = t[e];
	return n.t = e, n;
}
var aM = iM("email", {
	isLink: !0,
	toHref() {
		return "mailto:" + this.toString();
	}
}), oM = iM("text"), sM = iM("nl"), cM = iM("url", {
	isLink: !0,
	toHref(e = eM.defaultProtocol) {
		return this.hasProtocol() ? this.v : `${e}://${this.v}`;
	},
	hasProtocol() {
		let e = this.tk;
		return e.length >= 2 && e[0].t !== zA && e[1].t === gj;
	}
}), lM = (e) => new MA(e);
function uM({ groups: e }) {
	let t = e.domain.concat([
		lj,
		dj,
		fj,
		pj,
		mj,
		hj,
		vj,
		bj,
		Sj,
		WA,
		Cj,
		wj,
		Tj,
		Ej,
		jj,
		Fj,
		Mj,
		Nj
	]), n = [
		uj,
		gj,
		_j,
		yj,
		xj,
		Cj,
		Dj,
		Oj,
		Aj,
		$A,
		ej,
		qA,
		JA,
		XA,
		YA,
		ZA,
		QA,
		tj,
		nj,
		rj,
		ij,
		aj,
		oj,
		sj,
		cj
	], r = [
		lj,
		uj,
		dj,
		pj,
		mj,
		hj,
		vj,
		bj,
		Sj,
		qA,
		JA,
		Cj,
		wj,
		Tj,
		Ej,
		Dj,
		jj,
		Fj,
		Mj,
		Nj
	], i = lM(), a = q(i, Mj);
	K(a, r, a), K(a, e.domain, a);
	let o = lM(), s = lM(), c = lM();
	K(i, e.domain, o), K(i, e.scheme, s), K(i, e.slashscheme, c), K(o, r, a), K(o, e.domain, o);
	let l = q(o, fj);
	q(a, fj, l), q(s, fj, l), q(c, fj, l);
	let u = q(a, yj);
	K(u, r, a), K(u, e.domain, a);
	let d = lM();
	K(l, e.domain, d), K(d, e.domain, d);
	let f = q(d, yj);
	K(f, e.domain, d);
	let p = lM(aM);
	K(f, e.tld, p), K(f, e.utld, p), q(l, zA, p);
	let m = q(d, Sj);
	q(m, Sj, m), K(m, e.domain, d), K(p, e.domain, d), q(p, yj, f), q(p, Sj, m);
	let h = q(o, Sj), g = q(o, yj);
	q(h, Sj, h), K(h, e.domain, o), K(g, r, a), K(g, e.domain, o);
	let _ = lM(cM);
	K(g, e.tld, _), K(g, e.utld, _), K(_, e.domain, o), K(_, r, a), q(_, yj, g), q(_, Sj, h), q(_, fj, l);
	let v = q(_, gj), y = lM(cM);
	K(v, e.numeric, y);
	let b = lM(cM), x = lM();
	K(b, t, b), K(b, n, x), K(x, t, b), K(x, n, x), q(_, jj, b), q(y, jj, b), q(_, Dj, x), q(_, Ej, b), q(y, Dj, x), q(y, Ej, b);
	let S = q(s, gj), C = q(q(q(c, gj), jj), jj);
	K(s, e.domain, o), q(s, yj, g), q(s, Sj, h), K(c, e.domain, o), q(c, yj, g), q(c, Sj, h), K(S, e.domain, b), q(S, jj, b), q(S, Dj, b), K(C, e.domain, b), K(C, t, b), q(C, jj, b);
	let w = [
		[qA, JA],
		[YA, XA],
		[ZA, QA],
		[$A, ej],
		[tj, nj],
		[rj, ij],
		[aj, oj],
		[sj, cj]
	];
	for (let e = 0; e < w.length; e++) {
		let [r, i] = w[e], a = q(b, r);
		q(x, r, a);
		let o = lM(cM);
		K(a, t, o);
		let s = lM();
		K(a, n, s), q(a, i, b), K(o, t, o), K(o, n, s), K(s, t, o), K(s, n, s), q(o, i, b), q(s, i, b);
	}
	return q(i, zA, _), q(i, KA, sM), {
		start: i,
		tokens: Ij
	};
}
function dM(e, t, n) {
	let r = n.length, i = 0, a = [], o = [], s = [];
	for (; i < r;) {
		let c = e, l = null, u = null, d = 0, f = null, p = -1, m = [];
		for (; i < r && !(l = c.go(n[i].t));) o.push(n[i++]);
		for (; i < r && (u = l || c.go(n[i].t));) if (l = null, c = u, i++, d++, c.accepts()) p = 0, f = c, m = [];
		else if (p >= 0 && p++, m.push(c), s[i] && s[i].has(c)) break;
		for (let e = 0, t = i - m.length + 1; e < m.length; e++, t++) (s[t] || (s[t] = /* @__PURE__ */ new Set())).add(m[e]);
		if (p < 0) i -= d, i < r && (o.push(n[i]), i++);
		else {
			o.length > 0 && (a.push(fM(oM, t, o)), o = []), i -= p, d -= p;
			let e = f.t, r = n.slice(i - d, i);
			a.push(fM(e, t, r));
		}
	}
	return o.length > 0 && a.push(fM(oM, t, o)), a;
}
function fM(e, t, n) {
	let r = n[0].s, i = n[n.length - 1].e;
	return new e(t.slice(r, i), n);
}
var pM = typeof console < "u" && console && console.warn || (() => {}), mM = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", hM = {
	scanner: null,
	parser: null,
	tokenQueue: [],
	pluginQueue: [],
	customSchemes: [],
	initialized: !1
};
function gM(e, t) {
	if (typeof t != "function") throw Error(`linkifyjs: Invalid plugin ${t} (expects function)`);
	for (let n = 0; n < hM.pluginQueue.length; n++) if (e === hM.pluginQueue[n][0]) {
		pM(`linkifyjs: plugin "${e}" already registered - will be overwritten`), hM.pluginQueue[n] = [e, t];
		return;
	}
	hM.pluginQueue.push([e, t]), hM.initialized && pM(`linkifyjs: already initialized - will not register plugin "${e}" ${mM}`);
}
function _M(e, t = !1) {
	if (hM.initialized && pM(`linkifyjs: already initialized - will not register custom scheme "${e}" ${mM}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(e)) throw Error("linkifyjs: incorrect scheme format.\n1. Must only contain digits, lowercase ASCII letters or \"-\"\n2. Cannot start or end with \"-\"\n3. \"-\" cannot repeat");
	hM.customSchemes.push([e, t]);
}
function vM() {
	hM.scanner = Yj(hM.customSchemes);
	for (let e = 0; e < hM.tokenQueue.length; e++) hM.tokenQueue[e][1]({ scanner: hM.scanner });
	hM.parser = uM(hM.scanner.tokens);
	for (let e = 0; e < hM.pluginQueue.length; e++) hM.pluginQueue[e][1]({
		scanner: hM.scanner,
		parser: hM.parser
	});
	return hM.initialized = !0, hM;
}
function yM(e) {
	return hM.initialized || vM(), dM(hM.parser.start, e, Xj(hM.scanner.start, e));
}
yM.scan = Xj;
function bM(e, t = null, n = null) {
	if (t && typeof t == "object") {
		if (n) throw Error(`linkifyjs: Invalid link type ${t}; must be a string`);
		n = t, t = null;
	}
	let r = new tM(n), i = yM(e), a = [];
	for (let e = 0; e < i.length; e++) {
		let n = i[e];
		n.isLink && (!t || n.t === t) && r.check(n) && a.push(n.toFormattedObject(r));
	}
	return a;
}
function xM(e, t = null) {
	let n = yM(e);
	return n.length === 1 && n[0].isLink && (!t || n[0].t === t);
}
// ../../node_modules/.pnpm/linkify-react@4.4.0_linkifyjs@4.4.0_react@19.3.1/node_modules/linkify-react/dist/linkify-react.mjs
function SM(e, t, n) {
	let r = yM(e), i = [];
	for (let e = 0; e < r.length; e++) {
		let o = r[e];
		if (o.t === "nl" && t.get("nl2br")) {
			let e = `__linkify-el-${n.elementId++}`;
			i.push(a.createElement("br", { key: e }));
		} else if (!o.isLink || !t.check(o)) i.push(o.toString());
		else {
			let e = t.render(o);
			if (!("key" in e.props)) {
				let t = `__linkify-el-${n.elementId++}`, r = Object.assign({ key: t }, e.props);
				e = a.cloneElement(e, r);
			}
			i.push(e);
		}
	}
	return i;
}
function CM(e, t, n) {
	if (a.Children.count(e.props.children) === 0) return e;
	let r = [];
	a.Children.forEach(e.props.children, (e) => {
		typeof e == "string" ? r.push.apply(r, SM(e, t, n)) : a.isValidElement(e) ? typeof e.type == "string" && (t.ignoreTags.indexOf(e.type.toUpperCase()) >= 0 || t.isIgnoredClass(e.props.className)) ? r.push(e) : r.push(CM(e, t, n)) : r.push(e);
	});
	let i = `__linkify-el-${n.elementId++}`, o = Object.assign({ key: i }, e.props);
	return a.cloneElement(e, o, r);
}
var wM = (e) => {
	let t = 0, n = ({ tagName: e, attributes: n, content: r }) => (n.key = `__linkify-lnk-${t++}`, n.class && (n.className = n.class, delete n.class), a.createElement(e, n, r)), r = { key: "__linkify-wrapper" };
	for (let t in e) t !== "options" && t !== "as" && t !== "tagName" && t !== "children" && (r[t] = e[t]);
	let i = new tM(e.options, n), o = e.as || e.tagName || a.Fragment || "span", s = e.children;
	return CM(a.createElement(o, r, s), i, { elementId: 0 });
}, TM = { container: "_container_15awj_8" };
// ../../node_modules/.pnpm/linkify-string@4.4.0_linkifyjs@4.4.0/node_modules/linkify-string/dist/linkify-string.mjs
function EM(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function DM(e) {
	return e.replace(/"/g, "&quot;");
}
function OM(e) {
	let t = [];
	for (let n in e) {
		let r = e[n] + "";
		t.push(`${n}="${DM(r)}"`);
	}
	return t.join(" ");
}
function kM({ tagName: e, attributes: t, content: n }) {
	return `<${e} ${OM(t)}>${EM(n)}</${e}>`;
}
function AM(e, t = {}) {
	t = new tM(t, kM);
	let n = yM(e), r = [];
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		i.t === "nl" && t.get("nl2br") ? r.push("<br>\n") : !i.isLink || !t.check(i) ? r.push(EM(i.toString())) : r.push(t.render(i));
	}
	return r.join("");
}
String.prototype.linkify || Object.defineProperty(String.prototype, "linkify", {
	writable: !1,
	value: function(e) {
		return AM(this, e);
	}
});
// ../../node_modules/.pnpm/linkify-html@4.4.0_patch_hash=1761c1eabe25d9fae83f74f27a20b3d24515840a4a8747bb04828df46bcfdea2_linkifyjs@4.4.0/node_modules/linkify-html/dist/linkify-html.mjs
var jM = {
	amp: "&",
	gt: ">",
	lt: "<",
	nbsp: "\xA0",
	quot: "\""
}, MM = /^#[xX]([A-Fa-f0-9]+)$/, NM = /^#([0-9]+)$/, PM = /^([A-Za-z0-9]+)$/, FM = function() {
	function e(e) {
		this.named = e;
	}
	return e.prototype.parse = function(e) {
		if (e) {
			var t = e.match(MM);
			if (t) return String.fromCharCode(parseInt(t[1], 16));
			if (t = e.match(NM), t) return String.fromCharCode(parseInt(t[1], 10));
			if (t = e.match(PM), t) return this.named[t[1]] || "&" + t[1] + ";";
		}
	}, e;
}(), IM = /[\t\n\f ]/, LM = /[A-Za-z]/, RM = /\r\n?/g;
function zM(e) {
	return IM.test(e);
}
function BM(e) {
	return LM.test(e);
}
function VM(e) {
	return e.replace(RM, "\n");
}
var HM = function() {
	function e(e, t, n) {
		n === void 0 && (n = "precompile"), this.delegate = e, this.entityParser = t, this.mode = n, this.state = "beforeData", this.line = -1, this.column = -1, this.input = "", this.index = -1, this.tagNameBuffer = "", this.states = {
			beforeData: function() {
				var e = this.peek();
				if (e === "<" && !this.isIgnoredEndTag()) this.transitionTo("tagOpen"), this.markTagStart(), this.consume();
				else {
					if (this.mode === "precompile" && e === "\n") {
						var t = this.tagNameBuffer.toLowerCase();
						(t === "pre" || t === "textarea") && this.consume();
					}
					this.transitionTo("data"), this.delegate.beginData();
				}
			},
			data: function() {
				var e = this.peek(), t = this.tagNameBuffer;
				e === "<" && !this.isIgnoredEndTag() ? (this.delegate.finishData(), this.transitionTo("tagOpen"), this.markTagStart(), this.consume()) : e === "&" && t !== "script" && t !== "style" ? (this.consume(), this.delegate.appendToData(this.consumeCharRef() || "&")) : (this.consume(), this.delegate.appendToData(e));
			},
			tagOpen: function() {
				var e = this.consume();
				e === "!" ? this.transitionTo("markupDeclarationOpen") : e === "/" ? this.transitionTo("endTagOpen") : (e === "@" || e === ":" || BM(e)) && (this.transitionTo("tagName"), this.tagNameBuffer = "", this.delegate.beginStartTag(), this.appendToTagName(e));
			},
			markupDeclarationOpen: function() {
				var e = this.consume();
				e === "-" && this.peek() === "-" ? (this.consume(), this.transitionTo("commentStart"), this.delegate.beginComment()) : e.toUpperCase() + this.input.substring(this.index, this.index + 6).toUpperCase() === "DOCTYPE" && (this.consume(), this.consume(), this.consume(), this.consume(), this.consume(), this.consume(), this.transitionTo("doctype"), this.delegate.beginDoctype && this.delegate.beginDoctype());
			},
			doctype: function() {
				zM(this.consume()) && this.transitionTo("beforeDoctypeName");
			},
			beforeDoctypeName: function() {
				var e = this.consume();
				zM(e) || (this.transitionTo("doctypeName"), this.delegate.appendToDoctypeName && this.delegate.appendToDoctypeName(e.toLowerCase()));
			},
			doctypeName: function() {
				var e = this.consume();
				zM(e) ? this.transitionTo("afterDoctypeName") : e === ">" ? (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData")) : this.delegate.appendToDoctypeName && this.delegate.appendToDoctypeName(e.toLowerCase());
			},
			afterDoctypeName: function() {
				var e = this.consume();
				if (!zM(e)) {
					if (e === ">") this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData");
					else {
						var t = e.toUpperCase() + this.input.substring(this.index, this.index + 5).toUpperCase(), n = t.toUpperCase() === "PUBLIC", r = t.toUpperCase() === "SYSTEM";
						(n || r) && (this.consume(), this.consume(), this.consume(), this.consume(), this.consume(), this.consume()), n ? this.transitionTo("afterDoctypePublicKeyword") : r && this.transitionTo("afterDoctypeSystemKeyword");
					}
				}
			},
			afterDoctypePublicKeyword: function() {
				var e = this.peek();
				if (zM(e)) this.transitionTo("beforeDoctypePublicIdentifier"), this.consume();
				else if (e === "\"") this.transitionTo("doctypePublicIdentifierDoubleQuoted"), this.consume();
				else if (e === "'") this.transitionTo("doctypePublicIdentifierSingleQuoted"), this.consume();
				else if (e === ">") this.consume(), this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData");
				else throw Error("Unexpected token");
			},
			doctypePublicIdentifierDoubleQuoted: function() {
				var e = this.consume();
				e === "\"" ? this.transitionTo("afterDoctypePublicIdentifier") : e === ">" ? (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData")) : this.delegate.appendToDoctypePublicIdentifier && this.delegate.appendToDoctypePublicIdentifier(e);
			},
			doctypePublicIdentifierSingleQuoted: function() {
				var e = this.consume();
				e === "'" ? this.transitionTo("afterDoctypePublicIdentifier") : e === ">" ? (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData")) : this.delegate.appendToDoctypePublicIdentifier && this.delegate.appendToDoctypePublicIdentifier(e);
			},
			afterDoctypePublicIdentifier: function() {
				var e = this.consume();
				zM(e) ? this.transitionTo("betweenDoctypePublicAndSystemIdentifiers") : e === ">" ? (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData")) : e === "\"" ? this.transitionTo("doctypeSystemIdentifierDoubleQuoted") : e === "'" && this.transitionTo("doctypeSystemIdentifierSingleQuoted");
			},
			betweenDoctypePublicAndSystemIdentifiers: function() {
				var e = this.consume();
				zM(e) || (e === ">" ? (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData")) : e === "\"" ? this.transitionTo("doctypeSystemIdentifierDoubleQuoted") : e === "'" && this.transitionTo("doctypeSystemIdentifierSingleQuoted"));
			},
			doctypeSystemIdentifierDoubleQuoted: function() {
				var e = this.consume();
				e === "\"" ? this.transitionTo("afterDoctypeSystemIdentifier") : e === ">" ? (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData")) : this.delegate.appendToDoctypeSystemIdentifier && this.delegate.appendToDoctypeSystemIdentifier(e);
			},
			doctypeSystemIdentifierSingleQuoted: function() {
				var e = this.consume();
				e === "'" ? this.transitionTo("afterDoctypeSystemIdentifier") : e === ">" ? (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData")) : this.delegate.appendToDoctypeSystemIdentifier && this.delegate.appendToDoctypeSystemIdentifier(e);
			},
			afterDoctypeSystemIdentifier: function() {
				var e = this.consume();
				zM(e) || e === ">" && (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData"));
			},
			commentStart: function() {
				var e = this.consume();
				e === "-" && this.peek() === "-" ? this.transitionTo("commentStartDash") : e === ">" ? (this.delegate.finishComment(), this.transitionTo("beforeData")) : (this.delegate.appendToCommentData(e), this.transitionTo("comment"));
			},
			commentStartDash: function() {
				var e = this.consume();
				e === "-" ? this.transitionTo("commentEnd") : e === ">" ? (this.delegate.finishComment(), this.transitionTo("beforeData")) : (this.delegate.appendToCommentData("-"), this.transitionTo("comment"));
			},
			comment: function() {
				var e = this.consume();
				e === "-" ? this.transitionTo("commentEndDash") : this.delegate.appendToCommentData(e);
			},
			commentEndDash: function() {
				var e = this.consume();
				e === "-" && this.peek() === "-" ? this.delegate.appendToCommentData(e) : e === "-" ? this.transitionTo("commentEnd") : (this.delegate.appendToCommentData("-" + e), this.transitionTo("comment"));
			},
			commentEnd: function() {
				var e = this.consume();
				e === ">" ? (this.delegate.finishComment(), this.transitionTo("beforeData")) : (this.delegate.appendToCommentData("--" + e), this.transitionTo("comment"));
			},
			tagName: function() {
				var e = this.consume();
				zM(e) ? this.transitionTo("beforeAttributeName") : e === "/" ? this.transitionTo("selfClosingStartTag") : e === ">" ? (this.delegate.finishTag(), this.transitionTo("beforeData")) : this.appendToTagName(e);
			},
			endTagName: function() {
				var e = this.consume();
				zM(e) ? (this.transitionTo("beforeAttributeName"), this.tagNameBuffer = "") : e === "/" ? (this.transitionTo("selfClosingStartTag"), this.tagNameBuffer = "") : e === ">" ? (this.delegate.finishTag(), this.transitionTo("beforeData"), this.tagNameBuffer = "") : this.appendToTagName(e);
			},
			beforeAttributeName: function() {
				var e = this.peek();
				zM(e) ? this.consume() : e === "/" ? (this.transitionTo("selfClosingStartTag"), this.consume()) : e === ">" ? (this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : e === "=" ? (this.delegate.reportSyntaxError("attribute name cannot start with equals sign"), this.transitionTo("attributeName"), this.delegate.beginAttribute(), this.consume(), this.delegate.appendToAttributeName(e)) : (this.transitionTo("attributeName"), this.delegate.beginAttribute());
			},
			attributeName: function() {
				var e = this.peek();
				zM(e) ? (this.transitionTo("afterAttributeName"), this.consume()) : e === "/" ? (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.consume(), this.transitionTo("selfClosingStartTag")) : e === "=" ? (this.transitionTo("beforeAttributeValue"), this.consume()) : e === ">" ? (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : e === "\"" || e === "'" || e === "<" ? (this.delegate.reportSyntaxError(e + " is not a valid character within attribute names"), this.consume(), this.delegate.appendToAttributeName(e)) : (this.consume(), this.delegate.appendToAttributeName(e));
			},
			afterAttributeName: function() {
				var e = this.peek();
				zM(e) ? this.consume() : e === "/" ? (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.consume(), this.transitionTo("selfClosingStartTag")) : e === "=" ? (this.consume(), this.transitionTo("beforeAttributeValue")) : e === ">" ? (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.transitionTo("attributeName"), this.delegate.beginAttribute(), this.consume(), this.delegate.appendToAttributeName(e));
			},
			beforeAttributeValue: function() {
				var e = this.peek();
				zM(e) ? this.consume() : e === "\"" ? (this.transitionTo("attributeValueDoubleQuoted"), this.delegate.beginAttributeValue(!0), this.consume()) : e === "'" ? (this.transitionTo("attributeValueSingleQuoted"), this.delegate.beginAttributeValue(!0), this.consume()) : e === ">" ? (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : (this.transitionTo("attributeValueUnquoted"), this.delegate.beginAttributeValue(!1), this.consume(), this.delegate.appendToAttributeValue(e));
			},
			attributeValueDoubleQuoted: function() {
				var e = this.consume();
				e === "\"" ? (this.delegate.finishAttributeValue(), this.transitionTo("afterAttributeValueQuoted")) : e === "&" ? this.delegate.appendToAttributeValue(this.consumeCharRef() || "&") : this.delegate.appendToAttributeValue(e);
			},
			attributeValueSingleQuoted: function() {
				var e = this.consume();
				e === "'" ? (this.delegate.finishAttributeValue(), this.transitionTo("afterAttributeValueQuoted")) : e === "&" ? this.delegate.appendToAttributeValue(this.consumeCharRef() || "&") : this.delegate.appendToAttributeValue(e);
			},
			attributeValueUnquoted: function() {
				var e = this.peek();
				zM(e) ? (this.delegate.finishAttributeValue(), this.consume(), this.transitionTo("beforeAttributeName")) : e === "/" ? (this.delegate.finishAttributeValue(), this.consume(), this.transitionTo("selfClosingStartTag")) : e === "&" ? (this.consume(), this.delegate.appendToAttributeValue(this.consumeCharRef() || "&")) : e === ">" ? (this.delegate.finishAttributeValue(), this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : (this.consume(), this.delegate.appendToAttributeValue(e));
			},
			afterAttributeValueQuoted: function() {
				var e = this.peek();
				zM(e) ? (this.consume(), this.transitionTo("beforeAttributeName")) : e === "/" ? (this.consume(), this.transitionTo("selfClosingStartTag")) : e === ">" ? (this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : this.transitionTo("beforeAttributeName");
			},
			selfClosingStartTag: function() {
				this.peek() === ">" ? (this.consume(), this.delegate.markTagAsSelfClosing(), this.delegate.finishTag(), this.transitionTo("beforeData")) : this.transitionTo("beforeAttributeName");
			},
			endTagOpen: function() {
				var e = this.consume();
				(e === "@" || e === ":" || BM(e)) && (this.transitionTo("endTagName"), this.tagNameBuffer = "", this.delegate.beginEndTag(), this.appendToTagName(e));
			}
		}, this.reset();
	}
	return e.prototype.reset = function() {
		this.transitionTo("beforeData"), this.input = "", this.tagNameBuffer = "", this.index = 0, this.line = 1, this.column = 0, this.delegate.reset();
	}, e.prototype.transitionTo = function(e) {
		this.state = e;
	}, e.prototype.tokenize = function(e) {
		this.reset(), this.tokenizePart(e), this.tokenizeEOF();
	}, e.prototype.tokenizePart = function(e) {
		for (this.input += VM(e); this.index < this.input.length;) {
			var t = this.states[this.state];
			if (t !== void 0) t.call(this);
			else throw Error("unhandled state " + this.state);
		}
	}, e.prototype.tokenizeEOF = function() {
		this.flushData();
	}, e.prototype.flushData = function() {
		this.state === "data" && (this.delegate.finishData(), this.transitionTo("beforeData"));
	}, e.prototype.peek = function() {
		return this.input.charAt(this.index);
	}, e.prototype.consume = function() {
		var e = this.peek();
		return this.index++, e === "\n" ? (this.line++, this.column = 0) : this.column++, e;
	}, e.prototype.consumeCharRef = function() {
		var e = this.input.indexOf(";", this.index);
		if (e !== -1) {
			var t = this.input.slice(this.index, e), n = this.entityParser.parse(t);
			if (n) {
				for (var r = t.length; r;) this.consume(), r--;
				return this.consume(), n;
			}
		}
	}, e.prototype.markTagStart = function() {
		this.delegate.tagOpen();
	}, e.prototype.appendToTagName = function(e) {
		this.tagNameBuffer += e, this.delegate.appendToTagName(e);
	}, e.prototype.isIgnoredEndTag = function() {
		var e = this.tagNameBuffer;
		return e === "title" && this.input.substring(this.index, this.index + 8) !== "</title>" || e === "style" && this.input.substring(this.index, this.index + 8) !== "</style>" || e === "script" && this.input.substring(this.index, this.index + 9) !== "<\/script>";
	}, e;
}(), UM = function() {
	function e(e, t) {
		t === void 0 && (t = {}), this.options = t, this.token = null, this.startLine = 1, this.startColumn = 0, this.tokens = [], this.tokenizer = new HM(this, e, t.mode), this._currentAttribute = void 0;
	}
	return e.prototype.tokenize = function(e) {
		return this.tokens = [], this.tokenizer.tokenize(e), this.tokens;
	}, e.prototype.tokenizePart = function(e) {
		return this.tokens = [], this.tokenizer.tokenizePart(e), this.tokens;
	}, e.prototype.tokenizeEOF = function() {
		return this.tokens = [], this.tokenizer.tokenizeEOF(), this.tokens[0];
	}, e.prototype.reset = function() {
		this.token = null, this.startLine = 1, this.startColumn = 0;
	}, e.prototype.current = function() {
		var e = this.token;
		if (e === null) throw Error("token was unexpectedly null");
		if (arguments.length === 0) return e;
		for (var t = 0; t < arguments.length; t++) if (e.type === arguments[t]) return e;
		throw Error("token type was unexpectedly " + e.type);
	}, e.prototype.push = function(e) {
		this.token = e, this.tokens.push(e);
	}, e.prototype.currentAttribute = function() {
		return this._currentAttribute;
	}, e.prototype.addLocInfo = function() {
		this.options.loc && (this.current().loc = {
			start: {
				line: this.startLine,
				column: this.startColumn
			},
			end: {
				line: this.tokenizer.line,
				column: this.tokenizer.column
			}
		}), this.startLine = this.tokenizer.line, this.startColumn = this.tokenizer.column;
	}, e.prototype.beginDoctype = function() {
		this.push({
			type: "Doctype",
			name: ""
		});
	}, e.prototype.appendToDoctypeName = function(e) {
		this.current("Doctype").name += e;
	}, e.prototype.appendToDoctypePublicIdentifier = function(e) {
		var t = this.current("Doctype");
		t.publicIdentifier === void 0 ? t.publicIdentifier = e : t.publicIdentifier += e;
	}, e.prototype.appendToDoctypeSystemIdentifier = function(e) {
		var t = this.current("Doctype");
		t.systemIdentifier === void 0 ? t.systemIdentifier = e : t.systemIdentifier += e;
	}, e.prototype.endDoctype = function() {
		this.addLocInfo();
	}, e.prototype.beginData = function() {
		this.push({
			type: "Chars",
			chars: ""
		});
	}, e.prototype.appendToData = function(e) {
		this.current("Chars").chars += e;
	}, e.prototype.finishData = function() {
		this.addLocInfo();
	}, e.prototype.beginComment = function() {
		this.push({
			type: "Comment",
			chars: ""
		});
	}, e.prototype.appendToCommentData = function(e) {
		this.current("Comment").chars += e;
	}, e.prototype.finishComment = function() {
		this.addLocInfo();
	}, e.prototype.tagOpen = function() {}, e.prototype.beginStartTag = function() {
		this.push({
			type: "StartTag",
			tagName: "",
			attributes: [],
			selfClosing: !1
		});
	}, e.prototype.beginEndTag = function() {
		this.push({
			type: "EndTag",
			tagName: ""
		});
	}, e.prototype.finishTag = function() {
		this.addLocInfo();
	}, e.prototype.markTagAsSelfClosing = function() {
		this.current("StartTag").selfClosing = !0;
	}, e.prototype.appendToTagName = function(e) {
		this.current("StartTag", "EndTag").tagName += e;
	}, e.prototype.beginAttribute = function() {
		this._currentAttribute = [
			"",
			"",
			!1
		];
	}, e.prototype.appendToAttributeName = function(e) {
		this.currentAttribute()[0] += e;
	}, e.prototype.beginAttributeValue = function(e) {
		this.currentAttribute()[2] = e;
	}, e.prototype.appendToAttributeValue = function(e) {
		this.currentAttribute()[1] += e;
	}, e.prototype.finishAttributeValue = function() {
		this.current("StartTag").attributes.push(this._currentAttribute);
	}, e.prototype.reportSyntaxError = function(e) {
		this.current().syntaxError = e;
	}, e;
}();
function WM(e, t) {
	return new UM(new FM(jM), t).tokenize(e);
}
var GM = "LinkifyResult", KM = "StartTag", qM = "EndTag", JM = "Chars", YM = "Comment", XM = "Doctype";
function ZM(e, t = {}) {
	let n = WM(e), r = [], i = [], a = new tM(t, eN);
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		if (t.type === KM) {
			r.push(t);
			let i = t.tagName.toUpperCase();
			if (!(i === "A" || a.ignoreTags.indexOf(i) >= 0 || a.isIgnoredClass(aN(t.attributes, "class"))) || t.selfClosing) continue;
			let o = r.length;
			$M(i, n, ++e, r), e += r.length - o - 1;
		} else if (t.type !== JM) r.push(t);
		else {
			let e = QM(t.chars, a);
			r.push.apply(r, e);
		}
	}
	for (let e = 0; e < r.length; e++) {
		let t = r[e];
		switch (t.type) {
			case GM:
				i.push(t.rendered);
				break;
			case KM: {
				let e = "<" + t.tagName;
				t.attributes.length > 0 && (e += " " + iN(t.attributes).join(" ")), t.selfClosing && (e += " /"), e += ">", i.push(e);
				break;
			}
			case qM:
				i.push(`</${t.tagName}>`);
				break;
			case JM:
				i.push(tN(t.chars));
				break;
			case YM:
				i.push(`<!--${tN(t.chars)}-->`);
				break;
			case XM: {
				let e = `<!DOCTYPE ${t.name}`;
				t.publicIdentifier && (e += ` PUBLIC "${t.publicIdentifier}"`), t.systemIdentifier && (e += ` "${t.systemIdentifier}"`), e += ">", i.push(e);
				break;
			}
		}
	}
	return i.join("");
}
function QM(e, t) {
	let n = yM(e), r = [];
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		i.t === "nl" && t.get("nl2br") ? r.push({
			type: KM,
			tagName: "br",
			attributes: [],
			selfClosing: !0
		}) : !i.isLink || !t.check(i) ? r.push({
			type: JM,
			chars: i.toString()
		}) : r.push({
			type: GM,
			rendered: t.render(i)
		});
	}
	return r;
}
function $M(e, t, n, r) {
	let i = 1;
	for (; n < t.length && i > 0;) {
		let a = t[n];
		a.type === KM && a.tagName.toUpperCase() === e ? i++ : a.type === qM && a.tagName.toUpperCase() === e && i--, r.push(a), n++;
	}
	return r;
}
function eN({ tagName: e, attributes: t, content: n }) {
	return `<${e} ${rN(t)}>${tN(n)}</${e}>`;
}
function tN(e) {
	return e.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function nN(e) {
	return e.replace(/"/g, "&quot;");
}
function rN(e) {
	let t = [];
	for (let n in e) {
		let r = e[n] + "";
		t.push(`${n}="${nN(r)}"`);
	}
	return t.join(" ");
}
function iN(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n][0], i = e[n][1] + "";
		t.push(`${r}="${nN(i)}"`);
	}
	return t;
}
function aN(e, t) {
	for (let n = 0; n < e.length; n++) if (e[n][0].toLowerCase() === t) return e[n][1];
	return null;
}
// src/core/utils/linkify.ts
var oN = [
	"file",
	"mailto",
	"http",
	"https",
	"ftp",
	"ftps"
], sN = [
	"bitcoin",
	"geo",
	"im",
	"magnet",
	"mailto",
	"matrix",
	"news",
	"openpgp4fpr",
	"sip",
	"sms",
	"smsto",
	"tel",
	"urn",
	"xmpp"
], cN = [...oN, ...sN], lN = /* @__PURE__ */ function(e) {
	return e.URL = "url", e.UserId = "userid", e.RoomAlias = "roomalias", e;
}({});
function uN({ scanner: e, parser: t, token: n, name: r }) {
	let { DOT: i, NUM: a, COLON: o, SYM: s, SLASH: c, EQUALS: l, HYPHEN: u, UNDERSCORE: d } = e.tokens, { domain: f } = e.tokens.groups, p = [
		i,
		s,
		c,
		l,
		d,
		u
	], m = [u], h = new MA(iM(r, { isLink: !0 })), g = new MA(iM(r, { isLink: !0 })), _ = t.start.tt(n), v = new MA();
	_.ta(f, v), _.ta(p, v), v.ta(f, v), v.ta(p, v);
	let y = v.tt(o);
	y.ta(f, h), y.ta(m, h), h.ta(f, h), h.ta(m, h), h.tt(i, y), h.tt(o).tt(a, g);
}
function dN({ urlListener: e, roomAliasListener: t, userIdListener: n, urlTargetTransformer: r, hrefTransformer: i, onLinkClick: a }) {
	let o = (r, i) => {
		switch (i) {
			case "url":
				if (e) return e(r);
				break;
			case "userid":
				if (n) return n(r);
				break;
			case "roomalias": if (t) return t(r);
		}
		return {};
	};
	return {
		rel: "noreferrer noopener",
		ignoreTags: [
			"a",
			"pre",
			"code"
		],
		defaultProtocol: "https",
		events: o,
		attributes: (e, t) => {
			let n = { [`data-${mN}`]: "true" }, r = o(e, t);
			return r?.click && (n.onClick = r.click), a && (n.onClick = (e) => {
				a(e), r?.click?.(e);
			}), n;
		},
		target(e, t) {
			return t === "url" && r ? r(e) : "_blank";
		},
		...i ? { formatHref: (e, t) => i(e, t) } : void 0,
		validate: (e, r) => !!(r === "userid" && n) || !!(r === "roomalias" && t) || !!(r === "url" && URL.canParse(e))
	};
}
function fN(e) {
	return bM(e);
}
function pN(e) {
	return xM(e);
}
var mN = "linkified", hN = !1;
function gN() {
	hN ||= (gM("roomalias", ({ scanner: e, parser: t }) => {
		let n = e.tokens.POUND;
		uN({
			scanner: e,
			parser: t,
			token: n,
			name: "roomalias"
		});
	}), gM("userid", ({ scanner: e, parser: t }) => {
		let n = e.tokens.AT;
		uN({
			scanner: e,
			parser: t,
			token: n,
			name: "userid"
		});
	}), _M("mxc", !1), cN.forEach((e) => {
		oN.includes(e) || _M(e, sN.includes(e));
	}), !0);
}
gN();
// src/core/utils/LinkedText/LinkedTextContext.ts
var _N = l(null);
_N.displayName = "LinkedTextContext";
function vN() {
	let e = g(_N);
	if (!e) throw Error("useLinkedTextContextOpts must be used within an LinkedTextContext.Provider");
	return e;
}
// src/core/utils/LinkedText/LinkedText.tsx
function yN({ children: e, className: t, onLinkClick: n, ...r }) {
	let i = dN({
		...vN(),
		onLinkClick: n
	});
	return /* @__PURE__ */ D(wM, {
		className: (0, z.default)(TM.container, t),
		as: F,
		options: {
			...i,
			render: _e
		},
		...r,
		children: e
	});
}
// src/room/timeline/event-tile/MediaPreviewGroupView/MediaPreviewComponents/MediaPreviewComponents.tsx
function bN({ children: e }) {
	return /* @__PURE__ */ D("div", {
		className: gA.header,
		children: e
	});
}
function xN({ children: e }) {
	return /* @__PURE__ */ D(yN, {
		type: "body",
		size: "md",
		className: gA.body,
		children: e
	});
}
function SN({ header: e, headerUrl: t, body: n }) {
	return /* @__PURE__ */ O("div", {
		className: gA.textContent,
		children: [/* @__PURE__ */ D(bN, { children: t ? /* @__PURE__ */ D("a", {
			href: t,
			target: "_blank",
			children: e
		}) : e }), /* @__PURE__ */ D(xN, { children: n })]
	});
}
function CN({ icon: e, onClick: t, color: n }) {
	let { translate: r } = B();
	return e = o.cloneElement(e, { style: { color: n } }), t ? /* @__PURE__ */ D("div", {
		className: (0, z.default)(gA.icon, gA.iconClickable),
		children: /* @__PURE__ */ D("button", {
			onClick: t,
			type: "button",
			"aria-label": r("timeline|url_preview|view_file"),
			children: e
		})
	}) : /* @__PURE__ */ D("div", {
		className: gA.icon,
		children: e
	});
}
function wN({ buttons: e }) {
	return /* @__PURE__ */ D("div", {
		className: gA.buttonGroup,
		children: e.map(({ icon: e, onClick: t, label: n }) => /* @__PURE__ */ D("button", {
			"aria-label": n,
			type: "button",
			className: gA.button,
			onClick: t,
			children: e
		}, n))
	});
}
function TN({ children: e }) {
	return /* @__PURE__ */ D("div", {
		className: gA.leftGroup,
		children: e
	});
}
function EN(e) {
	return new Promise((t) => {
		let n = new window.Image();
		n.onload = () => t(n.naturalWidth > 0 && n.naturalHeight > 0), n.onerror = (n) => {
			console.error(`Failed to display image ${e}`, n), t(!1);
		}, n.src = e;
	});
}
function DN(e) {
	return new Promise((t) => {
		let n = document.createElement("video");
		n.preload = "metadata", n.onloadedmetadata = () => t(n.videoWidth > 0 && n.videoHeight > 0), n.onerror = (n) => {
			console.error(`Failed to display video ${e}`, n), t(!1);
		}, n.src = e;
	});
}
function ON(e) {
	return new Promise((t) => {
		let n = document.createElement("audio");
		n.preload = "metadata", n.onloadedmetadata = () => t(!0), n.onerror = (n) => {
			console.error(`Failed to display audio ${e}`, n), t(!1);
		}, n.src = e;
	});
}
function kN(e, t) {
	let [n, r] = T({
		valid: !0,
		src: t
	});
	return _(() => {
		let n = !1;
		return e(t).then((e) => {
			n || r({
				valid: e,
				src: t
			});
		}), () => {
			n = !0;
		};
	}, [t, e]), n;
}
function AN(e) {
	switch (e) {
		case "full": return gA.fullImage;
		case "banner": return gA.bannerImage;
		case "tallbanner": return gA.tallBannerImage;
	}
}
function jN(e) {
	switch (e) {
		case "full": return gA.fullVideo;
		case "banner": return gA.bannerVideo;
		case "tallbanner": return gA.tallBannerVideo;
	}
}
function MN({ image: e, imageAlt: t, imageOnClick: n, imageSize: r }) {
	let { translate: i } = B(), a = [gA.image, AN(r)], { valid: o, src: s } = kN(EN, e);
	if (!o || s !== e) return null;
	let c = /* @__PURE__ */ D("img", {
		src: e,
		alt: t
	});
	return /* @__PURE__ */ D("div", {
		className: (0, z.default)(a),
		children: n ? /* @__PURE__ */ D("button", {
			onClick: n,
			type: "button",
			"aria-label": i("timeline|url_preview|view_image"),
			children: c
		}) : c
	});
}
function NN({ video: e, videoOnClick: t, videoSize: n }) {
	let { translate: r } = B(), i = [gA.video, jN(n)], { valid: a, src: o } = kN(DN, e);
	if (!a || o !== e) return null;
	let s = /* @__PURE__ */ D("video", {
		src: e,
		controls: !0,
		preload: "metadata",
		children: /* @__PURE__ */ D("track", { kind: "captions" })
	});
	return /* @__PURE__ */ D("div", {
		className: (0, z.default)(i),
		children: t ? /* @__PURE__ */ D("button", {
			onClick: t,
			type: "button",
			"aria-label": r("timeline|url_preview|view_video"),
			children: s
		}) : s
	});
}
function PN({ audio: e, audioOnClick: t }) {
	let { translate: n } = B(), { valid: r, src: i } = kN(ON, e);
	if (!r || i !== e) return null;
	let a = /* @__PURE__ */ D("audio", {
		src: e,
		controls: !0,
		children: /* @__PURE__ */ D("track", { kind: "captions" })
	});
	return /* @__PURE__ */ D("div", {
		className: gA.audio,
		children: t ? /* @__PURE__ */ D("button", {
			onClick: t,
			type: "button",
			"aria-label": n("timeline|url_preview|view_audio"),
			children: a
		}) : a
	});
}
// src/room/timeline/event-tile/MediaPreviewGroupView/MediaPreviewTile/MediaPreviewTile.tsx
function FN(e) {
	return /* @__PURE__ */ O("div", {
		className: (0, z.default)(hA.tile, e.children ? hA.tileWithAbove : hA.tileWithoutAbove),
		children: [e.children, /* @__PURE__ */ O("div", {
			className: hA.below,
			children: [/* @__PURE__ */ O(TN, { children: [/* @__PURE__ */ D(CN, { ...e }), /* @__PURE__ */ D(SN, { ...e })] }), e.buttons && e.buttons.length !== 0 && /* @__PURE__ */ D(wN, { buttons: e.buttons })]
		})]
	});
}
function IN(e) {
	return /* @__PURE__ */ D(FN, {
		...e,
		children: /* @__PURE__ */ D(MN, { ...e })
	});
}
function LN(e) {
	return /* @__PURE__ */ D(FN, {
		...e,
		children: /* @__PURE__ */ D(NN, { ...e })
	});
}
function RN(e) {
	return /* @__PURE__ */ D(FN, {
		...e,
		children: /* @__PURE__ */ D(PN, { ...e })
	});
}
function zN(e) {
	return /* @__PURE__ */ D(FN, { ...e });
}
// src/room/timeline/event-tile/MediaPreviewGroupView/MediaPreviewGroupView.tsx
function BN({ collapsed: e, hiddenCount: t, onToggle: n }) {
	let { translate: r } = B();
	return /* @__PURE__ */ D(A, {
		className: mA.toggleButton,
		kind: "tertiary",
		size: "md",
		onClick: n,
		children: e ? r("timeline|url_preview|show_n_more", { count: t }) : r("action|collapse")
	});
}
function VN({ vm: e, className: t }) {
	let { entries: n, collapse: r } = H(e);
	return n.length === 0 ? null : /* @__PURE__ */ O("div", {
		className: (0, z.default)(t, mA.container),
		children: [n.map((e) => {
			switch (e.type) {
				case "text": return /* @__PURE__ */ D(zN, { ...e }, e.id);
				case "image": return /* @__PURE__ */ D(IN, { ...e }, e.id);
				case "video": return /* @__PURE__ */ D(LN, { ...e }, e.id);
				case "audio": return /* @__PURE__ */ D(RN, { ...e }, e.id);
			}
		}), r && /* @__PURE__ */ D(BN, { ...r })]
	});
}
// src/room/timeline/event-tile/MediaPreviewGroupView/icons.tsx
function HN(e) {
	return {
		icon: /* @__PURE__ */ D(HS, {}),
		color: "var(--cpd-color-text-decorative-4)"
	};
}
function UN() {
	return {
		icon: /* @__PURE__ */ D(wC, {}),
		color: "var(--cpd-color-text-decorative-4)"
	};
}
var WN = {
	richItem: "_richItem_1c0uo_8",
	avatar: "_avatar_1c0uo_36",
	title: "_title_1c0uo_41",
	description: "_description_1c0uo_47",
	timestamp: "_timestamp_1c0uo_51",
	checkmark: "_checkmark_1c0uo_69"
}, GN = p(function({ avatar: e, title: t, description: n, timestamp: r, selected: i, ...a }) {
	let o = B();
	return /* @__PURE__ */ O("li", {
		className: WN.richItem,
		role: "option",
		tabIndex: -1,
		"aria-selected": i,
		"aria-label": t,
		...a,
		children: [
			i ? /* @__PURE__ */ D(KN, {}) : /* @__PURE__ */ D(V, {
				className: WN.avatar,
				children: e
			}),
			/* @__PURE__ */ D("span", {
				className: WN.title,
				children: t
			}),
			/* @__PURE__ */ D("span", {
				className: WN.description,
				children: n
			}),
			r && /* @__PURE__ */ D("span", {
				role: "timer",
				className: WN.timestamp,
				children: o.humanizeTime(r)
			})
		]
	});
});
function KN() {
	return /* @__PURE__ */ D(V, {
		align: "center",
		justify: "center",
		"aria-hidden": "true",
		className: WN.checkmark,
		children: /* @__PURE__ */ D(bS, {
			width: "24px",
			height: "24px",
			color: "var(--cpd-color-icon-on-solid-primary)"
		})
	});
}
var qN = {
	richList: "_richList_1h3wz_8",
	title: "_title_1h3wz_12",
	content: "_content_1h3wz_18",
	empty: "_empty_1h3wz_26"
};
// src/core/hooks/useListKeyboardNavigation.ts
function JN() {
	let e = w(null), t = h((t) => {
		if (e.current && t.target === e.current) {
			let t = e.current?.firstElementChild;
			for (let n of e.current.children) if (n.getAttribute("aria-selected") === "true") {
				t = n;
				break;
			}
			t?.focus();
		}
	}, []);
	return {
		listRef: e,
		onKeyDown: h((t) => {
			let { key: n } = t, r = !1;
			switch (n) {
				case "Enter":
				case " ":
					r = !0, document.activeElement.click();
					break;
				case "ArrowDown": {
					r = !0;
					let t = document.activeElement;
					e.current?.contains(t) && t && t.nextElementSibling?.focus();
					break;
				}
				case "ArrowUp": {
					r = !0;
					let t = document.activeElement;
					e.current?.contains(t) && t && t.previousElementSibling?.focus();
					break;
				}
				case "Home":
					r = !0, (e.current?.firstElementChild)?.focus();
					break;
				case "End": r = !0, (e.current?.lastElementChild)?.focus();
			}
			r && t.preventDefault();
		}, []),
		onFocus: t
	};
}
// src/core/rich-list/RichList/RichList.tsx
function YN({ children: e, title: t, className: n, titleAttributes: r, isEmpty: i = !1, ...a }) {
	let o = v(), { listRef: s, onKeyDown: c, onFocus: l } = JN();
	return /* @__PURE__ */ O(V, {
		className: (0, z.default)(qN.richList, n),
		direction: "column",
		...a,
		children: [/* @__PURE__ */ D("span", {
			id: o,
			className: qN.title,
			...r,
			children: t
		}), i ? /* @__PURE__ */ D("span", {
			className: qN.empty,
			children: e
		}) : /* @__PURE__ */ D("ul", {
			ref: s,
			role: "listbox",
			className: qN.content,
			"aria-labelledby": o,
			tabIndex: 0,
			onKeyDown: c,
			onFocus: l,
			children: e
		})]
	});
}
var XN = { title: "_title_s91uo_8" };
// src/room-list/RoomListHeaderView/menu/OptionMenuView.tsx
function ZN({ vm: e }) {
	let { translate: t } = B(), [n, r] = T(!1), { activeSortOption: i, isMessagePreviewEnabled: a } = H(e);
	return /* @__PURE__ */ O(ve, {
		open: n,
		onOpenChange: r,
		title: t("room_list|room_options"),
		showTitle: !1,
		align: "start",
		trigger: /* @__PURE__ */ D(N, {
			tooltip: t("room_list|room_options"),
			"aria-label": t("room_list|room_options"),
			size: "28px",
			style: { padding: "4px" },
			children: /* @__PURE__ */ D(HC, {})
		}),
		children: [
			/* @__PURE__ */ D(ye, {
				title: t("room_list|sort"),
				className: XN.title
			}),
			/* @__PURE__ */ D(be, {
				label: t("room_list|sort_type|activity"),
				checked: i === "recent",
				onSelect: () => e.sort("recent")
			}),
			/* @__PURE__ */ D(be, {
				label: t("room_list|sort_type|unread_first"),
				checked: i === "unread-first",
				onSelect: () => e.sort("unread-first")
			}),
			/* @__PURE__ */ D(be, {
				label: t("room_list|sort_type|atoz"),
				checked: i === "alphabetical",
				onSelect: () => e.sort("alphabetical")
			}),
			/* @__PURE__ */ D(ye, { title: t("room_list|appearance") }),
			/* @__PURE__ */ D(ie, {
				label: t("room_list|show_message_previews"),
				onSelect: e.toggleMessagePreview,
				checked: a
			})
		]
	});
}
var QN = { button: "_button_1veqf_8" };
// src/room-list/RoomListHeaderView/menu/SpaceMenuView.tsx
function $N({ vm: e }) {
	let { translate: t } = B(), { canInviteInSpace: n, canAccessSpaceSettings: r, title: i } = H(e), [a, o] = T(!1);
	return /* @__PURE__ */ O(ve, {
		open: a,
		onOpenChange: o,
		title: i,
		align: "start",
		trigger: /* @__PURE__ */ D(N, {
			className: QN.button,
			"aria-label": t("room_list|open_space_menu"),
			size: "24px",
			style: { padding: "2px" },
			children: /* @__PURE__ */ D(SS, {})
		}),
		children: [
			/* @__PURE__ */ D(P, {
				Icon: mC,
				label: t("room_list|space_menu|home"),
				onSelect: e.openSpaceHome,
				hideChevron: !0
			}),
			n && /* @__PURE__ */ D(P, {
				Icon: ww,
				label: t("action|invite"),
				onSelect: e.inviteInSpace,
				hideChevron: !0
			}),
			/* @__PURE__ */ D(P, {
				Icon: XC,
				label: t("common|preferences"),
				onSelect: e.openSpacePreferences,
				hideChevron: !0
			}),
			r && /* @__PURE__ */ D(P, {
				Icon: mw,
				label: t("room_list|space_menu|space_settings"),
				onSelect: e.openSpaceSettings,
				hideChevron: !0
			})
		]
	});
}
// src/room-list/RoomListHeaderView/menu/ComposeMenuView.tsx
function eP({ vm: e }) {
	let { translate: t } = B(), [n, r] = T(!1), { canCreateRoom: i, canCreateVideoRoom: a, displaySectionReleaseAnnouncement: o, areSectionsEnabled: s } = H(e), c = /* @__PURE__ */ D(N, {
		size: "28px",
		style: { padding: "4px" },
		tooltip: t("action|new_conversation"),
		children: /* @__PURE__ */ D(JC, {
			color: "var(--cpd-color-icon-secondary)",
			"aria-hidden": !0
		})
	});
	return o ? /* @__PURE__ */ D(xe, {
		open: o,
		onClick: e.closeSectionReleaseAnnouncement,
		header: t("release_announcement|room_list_section_title"),
		description: t("release_announcement|room_list_section_description"),
		closeLabel: t("release_announcement|room_list_section_close"),
		children: c
	}) : /* @__PURE__ */ O(ve, {
		open: n,
		onOpenChange: r,
		showTitle: !1,
		title: t("action|open_menu"),
		align: "start",
		trigger: c,
		children: [
			/* @__PURE__ */ D(P, {
				Icon: gS,
				label: t("action|start_chat"),
				onSelect: e.createChatRoom,
				hideChevron: !0
			}),
			i && /* @__PURE__ */ D(P, {
				Icon: ow,
				label: t("action|new_room"),
				onSelect: e.createRoom,
				hideChevron: !0
			}),
			a && /* @__PURE__ */ D(P, {
				Icon: Mw,
				label: t("action|new_video_room"),
				onSelect: e.createVideoRoom,
				hideChevron: !0
			}),
			s && /* @__PURE__ */ D(P, {
				Icon: uw,
				label: t("action|new_section"),
				onSelect: e.createSection,
				hideChevron: !0
			})
		]
	});
}
var tP = {
	header: "_header_1b9rm_8",
	container: "_container_1b9rm_13",
	title: "_title_1b9rm_19"
};
// src/room-list/RoomListHeaderView/RoomListHeaderView.tsx
function nP({ vm: e }) {
	let { translate: t } = B(), { title: n, displaySpaceMenu: r, collapseSections: i, areSectionsEnabled: a, canCreateRoom: o, canCreateVideoRoom: s } = H(e), c = !a && !o && !s;
	return /* @__PURE__ */ D(V, {
		as: "header",
		className: tP.header,
		"aria-label": t("room|context_menu|title"),
		align: "end",
		"data-testid": "room-list-header",
		children: /* @__PURE__ */ O(V, {
			className: tP.container,
			justify: "space-between",
			align: "center",
			gap: "var(--cpd-space-3x)",
			children: [/* @__PURE__ */ O(V, {
				className: tP.title,
				align: "center",
				gap: "var(--cpd-space-1x)",
				children: [/* @__PURE__ */ D(M, {
					size: "sm",
					title: n,
					children: n
				}), r && /* @__PURE__ */ D($N, { vm: e })]
			}), /* @__PURE__ */ O(V, {
				align: "center",
				gap: "var(--cpd-space-2x)",
				children: [
					/* @__PURE__ */ D(ZN, { vm: e }),
					a && i && /* @__PURE__ */ D(N, {
						size: "28px",
						style: { padding: "4px" },
						onClick: () => e.collapseOrExpandSections(),
						tooltip: t(i === "collapse" ? "room_list|collapse_all_sections" : "room_list|expand_all_sections"),
						children: D(i === "collapse" ? MS : nC, {
							color: "var(--cpd-color-icon-secondary)",
							"aria-hidden": !0
						})
					}),
					c ? /* @__PURE__ */ D(N, {
						size: "28px",
						style: { padding: "4px" },
						onClick: (t) => e.createChatRoom(t.nativeEvent),
						tooltip: t("action|start_chat"),
						children: /* @__PURE__ */ D(gS, {
							color: "var(--cpd-color-icon-secondary)",
							"aria-hidden": !0
						})
					}) : /* @__PURE__ */ D(eP, { vm: e })
				]
			})]
		})
	});
}
var rP = {
	view: "_view_zk0ja_8",
	search: "_search_zk0ja_16",
	search_container: "_search_container_zk0ja_28",
	search_text: "_search_text_zk0ja_40"
};
// src/room-list/RoomListSearchView/RoomListSearchView.tsx
function iP({ vm: e }) {
	let { translate: t } = B(), { displayExploreButton: n, displayDialButton: r, searchShortcut: i } = H(e);
	return /* @__PURE__ */ O(V, {
		"data-testid": "room-list-search",
		className: rP.view,
		role: "search",
		gap: "var(--cpd-space-2x)",
		align: "center",
		children: [
			/* @__PURE__ */ D(A, {
				id: "room-list-search-button",
				className: rP.search,
				kind: "secondary",
				size: "md",
				Icon: cw,
				onClick: e.onSearchClick,
				children: /* @__PURE__ */ O(V, {
					className: rP.search_container,
					as: "span",
					justify: "space-between",
					children: [/* @__PURE__ */ D("span", {
						className: rP.search_text,
						children: t("action|search")
					}), /* @__PURE__ */ D("kbd", { children: i })]
				})
			}),
			r && /* @__PURE__ */ D(A, {
				kind: "secondary",
				size: "md",
				Icon: BS,
				iconOnly: !0,
				"aria-label": t("left_panel|open_dial_pad"),
				onClick: e.onDialPadClick
			}),
			n && /* @__PURE__ */ D(A, {
				kind: "secondary",
				size: "md",
				Icon: oC,
				iconOnly: !0,
				"aria-label": t("action|explore_rooms"),
				onClick: e.onExploreClick
			})
		]
	});
}
var aP = { container: "_container_17t7g_8" };
// src/room-list/SectionCreationView/SectionFormView.tsx
function oP({ vm: e, className: t }) {
	let { translate: n } = B(), { value: r, step: i } = H(e);
	return /* @__PURE__ */ O(V, {
		gap: "var(--cpd-space-6x)",
		direction: "column",
		align: "stretch",
		className: t,
		children: [i === "creation" && /* @__PURE__ */ D(F, {
			as: "span",
			weight: "medium",
			children: n("room_list|section_creation|description")
		}), /* @__PURE__ */ D(le.Root, {
			className: aP.form,
			onSubmit: (t) => {
				t.preventDefault(), e.createOrEditSection();
			},
			children: /* @__PURE__ */ O(le.Field, {
				name: "sectionName",
				children: [/* @__PURE__ */ O(le.Label, { children: [" ", n("room_list|section_creation|label")] }), /* @__PURE__ */ D(le.TextControl, {
					value: r,
					onChange: (t) => e.setSection(t.target.value),
					required: !0
				})]
			})
		})]
	});
}
var sP = {
	list: "_list_1pgfw_8",
	emptyList: "_emptyList_1pgfw_15"
};
// src/core/RoomPickerView/RoomPickerView.tsx
function cP({ vm: e, className: t }) {
	let { rooms: n, selectedRooms: r, placeholder: i, listTitle: a, emptyListText: s } = H(e), c = n.length === 0, l = o.useRef(null);
	return /* @__PURE__ */ O(V, {
		gap: "var(--cpd-space-4x)",
		direction: "column",
		align: "stretch",
		className: t,
		children: [/* @__PURE__ */ D(dD, {
			onRemoveChildren: e.unSelectLastRoom,
			inputProps: {
				ref: l,
				placeholder: i,
				onChange: (t) => e.search(t.currentTarget.value)
			},
			children: r.map((t) => /* @__PURE__ */ D(iD, {
				label: t.name,
				onClick: () => e.toggleRoom(t.id),
				children: e.renderRoomAvatar(t, "20px")
			}, t.id))
		}), c ? /* @__PURE__ */ D(F, {
			as: "div",
			size: "lg",
			className: (0, z.default)(sP.list, sP.emptyList),
			children: s
		}) : /* @__PURE__ */ D(YN, {
			title: a,
			className: sP.list,
			children: n.map((t) => /* @__PURE__ */ D(GN, {
				title: t.name,
				description: t.description,
				timestamp: t.timestamp,
				avatar: e.renderRoomAvatar(t, "32px"),
				selected: t.selected,
				onClick: () => {
					e.toggleRoom(t.id), l.current && (l.current.value = "", l.current?.focus());
				}
			}, t.id))
		})]
	});
}
// src/room-list/SectionCreationView/SectionCreationView.tsx
function lP({ vm: e }) {
	let { step: t } = H(e);
	return /* @__PURE__ */ O(E, { children: [(t === "creation" || t === "editing") && /* @__PURE__ */ D(oP, {
		vm: e,
		className: aP.container
	}), t === "add_rooms" && /* @__PURE__ */ D(cP, {
		vm: e,
		className: aP.container
	})] });
}
// src/room-list/RoomListPrimaryFilters/useCollapseFilters.ts
function uP(e, t) {
	let n = w(null), [r, i] = T(!1), [a, o] = T(-1);
	return _(() => {
		if (!n.current) return;
		let r = (n) => {
			let r = !1;
			Array.from(n.children).forEach((n, i) => {
				let a = n;
				if (a.setAttribute("aria-hidden", "false"), a.classList.remove(t), e) return;
				let s = a.previousElementSibling;
				s && a.offsetLeft <= s.offsetLeft && (r || o(i), r = !0), a.classList.toggle(t, r), a.setAttribute("aria-hidden", r.toString());
			}), r || o(-1), i(e || r);
		};
		r(n.current);
		let a = new ResizeObserver((e) => e.forEach((e) => r(e.target)));
		return a.observe(n.current), () => {
			a.disconnect();
		};
	}, [e, t]), {
		ref: n,
		isWrapping: r,
		wrappingIndex: a
	};
}
// src/room-list/RoomListPrimaryFilters/useVisibleFilters.ts
function dP(e, t, n) {
	let [r, i] = T(e);
	return _(() => {
		!((t ? e.indexOf(t) : -1) >= n) || n === -1 ? i(e) : i(e.slice().sort((e, n) => e === t && n !== t ? -1 : +(e !== t && n === t)));
	}, [
		e,
		t,
		n
	]), r;
}
var fP = {
	roomListPrimaryFilters: "_roomListPrimaryFilters_kikqh_8",
	list: "_list_kikqh_17",
	iconButton: "_iconButton_kikqh_27"
}, pP = (e) => {
	switch (e) {
		case "unread": return U("room_list|filters|unread");
		case "people": return U("room_list|filters|people");
		case "rooms": return U("room_list|filters|rooms");
		case "favourite": return U("room_list|filters|favourite");
		case "mentions": return U("room_list|filters|mentions");
		case "invites": return U("room_list|filters|invites");
		case "low_priority": return U("room_list|filters|low_priority");
	}
}, mP = p(function({ filterIds: e, activeFilterId: t, onToggleFilter: n }) {
	let r = v(), [i, a] = T(!1), { ref: o, isWrapping: s, wrappingIndex: c } = uP(i, "wrapping"), l = dP(e, t, c);
	return /* @__PURE__ */ O(V, {
		className: fP.roomListPrimaryFilters,
		"data-testid": "primary-filters",
		gap: "var(--cpd-space-3x)",
		direction: "row-reverse",
		justify: "space-between",
		children: [s && /* @__PURE__ */ D(N, {
			kind: "secondary",
			"aria-expanded": i,
			"aria-controls": r,
			className: fP.iconButton,
			"aria-label": U(i ? "room_list|collapse_filters" : "room_list|expand_filters"),
			size: "28px",
			onClick: () => a((e) => !e),
			children: /* @__PURE__ */ D(SS, {})
		}), /* @__PURE__ */ D(V, {
			id: r,
			as: "div",
			role: "listbox",
			"aria-label": U("room_list|primary_filters"),
			align: "center",
			gap: "var(--cpd-space-2x)",
			wrap: "wrap",
			className: fP.list,
			ref: o,
			children: l.map((e, r) => /* @__PURE__ */ D(j, {
				role: "option",
				tabIndex: 0,
				"aria-selected": e === t,
				selected: e === t,
				onClick: () => n(e),
				children: pP(e)
			}, `${e}-${r}`))
		})]
	});
}), hP = { skeleton: "_skeleton_1h0mx_8" }, gP = () => /* @__PURE__ */ D("div", { className: hP.skeleton }), _P = {
	genericPlaceholder: "_genericPlaceholder_1sxid_8",
	title: "_title_1sxid_16",
	description: "_description_1sxid_21",
	defaultPlaceholder: "_defaultPlaceholder_1sxid_27"
}, vP = ({ vm: e }) => {
	let t = H(e);
	if (!t.activeFilterId) return /* @__PURE__ */ D(yP, {
		title: U("room_list|empty|no_chats"),
		description: t.canCreateRoom ? U("room_list|empty|no_chats_description") : U("room_list|empty|no_chats_description_no_room_rights"),
		children: /* @__PURE__ */ O(V, {
			className: _P.defaultPlaceholder,
			align: "center",
			justify: "center",
			direction: "column",
			gap: "var(--cpd-space-4x)",
			children: [/* @__PURE__ */ D(A, {
				size: "md",
				kind: "secondary",
				Icon: gS,
				onClick: e.createChatRoom,
				children: U("action|start_chat")
			}), t.canCreateRoom && /* @__PURE__ */ D(A, {
				size: "md",
				kind: "secondary",
				Icon: ow,
				onClick: e.createRoom,
				children: U("action|new_room")
			})]
		})
	});
	switch (t.activeFilterId) {
		case "people": return /* @__PURE__ */ D(yP, {
			title: U("room_list|empty|no_people"),
			description: U("room_list|empty|no_people_description")
		});
		case "rooms": return /* @__PURE__ */ D(yP, {
			title: U("room_list|empty|no_rooms"),
			description: U("room_list|empty|no_rooms_description")
		});
		case "unread": return /* @__PURE__ */ D(bP, {
			title: U("room_list|empty|no_unread"),
			action: U("room_list|empty|show_chats"),
			onAction: () => e.onToggleFilter(t.activeFilterId)
		});
		case "invites": return /* @__PURE__ */ D(bP, {
			title: U("room_list|empty|no_invites"),
			action: U("room_list|empty|show_activity"),
			onAction: () => e.onToggleFilter(t.activeFilterId)
		});
		case "mentions": return /* @__PURE__ */ D(bP, {
			title: U("room_list|empty|no_mentions"),
			action: U("room_list|empty|show_activity"),
			onAction: () => e.onToggleFilter(t.activeFilterId)
		});
		default: return /* @__PURE__ */ D(yP, {
			title: U("room_list|empty|no_chats"),
			description: U("room_list|empty|no_chats_description")
		});
	}
};
function yP({ title: e, description: t, children: n }) {
	return /* @__PURE__ */ O(V, {
		"data-testid": "empty-room-list",
		className: _P.genericPlaceholder,
		direction: "column",
		align: "stretch",
		justify: "center",
		gap: "var(--cpd-space-2x)",
		children: [
			/* @__PURE__ */ D("span", {
				className: _P.title,
				children: e
			}),
			t && /* @__PURE__ */ D("span", {
				className: _P.description,
				children: t
			}),
			n
		]
	});
}
function bP({ title: e, action: t, onAction: n }) {
	return /* @__PURE__ */ D(yP, {
		title: e,
		children: n && /* @__PURE__ */ D(A, {
			kind: "tertiary",
			onClick: n,
			children: t
		})
	});
}
// ../../node_modules/.pnpm/@preact+signals-core@1.14.4/node_modules/@preact/signals-core/dist/signals-core.module.js
var xP = Symbol.for("preact-signals");
function SP() {
	if (DP > 1) DP--;
	else {
		var e, t = !1;
		for ((function() {
			var e = jP;
			for (jP = void 0; e !== void 0;) {
				var t = e.S;
				if (t.v === e.v) for (var n = t.t; n !== void 0; n = n.x) n.i === e.i && (n.i = t.i);
				e = e.o;
			}
		})(); EP !== void 0;) {
			var n = EP;
			for (EP = void 0, OP++; n !== void 0;) {
				var r = n.u;
				if (n.u = void 0, n.f &= -3, !(8 & n.f) && IP(n)) try {
					n.c();
				} catch (n) {
					t ||= (e = n, !0);
				}
				n = r;
			}
		}
		if (OP = 0, DP--, t) throw e;
	}
}
function CP(e) {
	if (DP > 0) return e();
	AP = ++kP, DP++;
	try {
		return e();
	} finally {
		SP();
	}
}
var wP, TP = void 0;
function J(e) {
	var t = TP, n = wP;
	TP = void 0, wP = void 0;
	try {
		return e();
	} finally {
		TP = t, wP = n;
	}
}
var EP = void 0, DP = 0, OP = 0, kP = 0, AP = 0, jP = void 0, MP = 0;
function NP(e) {
	if (TP !== void 0) {
		var t = e.n;
		if (t === void 0 || t.t !== TP) return t = {
			i: 0,
			S: e,
			p: TP.s,
			n: void 0,
			t: TP,
			e: void 0,
			x: void 0,
			r: t
		}, TP.s !== void 0 && (TP.s.n = t), TP.s = t, e.n = t, 32 & TP.f && e.S(t), t;
		if (t.i === -1) return t.i = 0, t.n !== void 0 && (t.n.p = t.p, t.p !== void 0 && (t.p.n = t.n), t.p = TP.s, t.n = void 0, TP.s.n = t, TP.s = t), t;
	}
}
function PP(e, t) {
	this.v = e, this.i = 0, this.n = void 0, this.t = void 0, this.l = 0, this.W = t?.watched, this.Z = t?.unwatched, this.name = t?.name;
}
PP.prototype.brand = xP, PP.prototype.h = function() {
	return !0;
}, PP.prototype.S = function(e) {
	var t = this, n = this.t;
	n !== e && e.e === void 0 && (e.x = n, this.t = e, n === void 0 ? J(function() {
		var e;
		(e = t.W) == null || e.call(t);
	}) : n.e = e);
}, PP.prototype.U = function(e) {
	var t = this;
	if (this.t !== void 0) {
		var n = e.e, r = e.x;
		n !== void 0 && (n.x = r, e.e = void 0), r !== void 0 && (r.e = n, e.x = void 0), e === this.t && (this.t = r, r === void 0 && J(function() {
			var e;
			(e = t.Z) == null || e.call(t);
		}));
	}
}, PP.prototype.subscribe = function(e) {
	var t = this;
	return GP(function() {
		var n = t.value;
		J(function() {
			return e(n);
		});
	}, { name: "sub" });
}, PP.prototype.valueOf = function() {
	return this.value;
}, PP.prototype.toString = function() {
	return this.value + "";
}, PP.prototype.toJSON = function() {
	return this.value;
}, PP.prototype.peek = function() {
	var e = this;
	return J(function() {
		return e.value;
	});
}, Object.defineProperty(PP.prototype, "value", {
	get: function() {
		var e = NP(this);
		return e !== void 0 && (e.i = this.i), this.v;
	},
	set: function(e) {
		if (e !== this.v) {
			if (OP > 100) throw Error("Cycle detected");
			(function(e) {
				DP !== 0 && OP === 0 && e.l !== AP && (e.l = AP, jP = {
					S: e,
					v: e.v,
					i: e.i,
					o: jP
				});
			})(this), this.v = e, this.i++, MP++, DP++;
			try {
				for (var t = this.t; t !== void 0; t = t.x) t.t.N();
			} finally {
				SP();
			}
		}
	}
});
function FP(e, t) {
	return new PP(e, t);
}
function IP(e) {
	for (var t = e.s; t !== void 0; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
	return !1;
}
function LP(e) {
	for (var t = e.s; t !== void 0; t = t.n) {
		var n = t.S.n;
		if (n !== void 0 && (t.r = n), t.S.n = t, t.i = -1, t.n === void 0) {
			e.s = t;
			break;
		}
	}
}
function RP(e) {
	for (var t = e.s, n = void 0; t !== void 0;) {
		var r = t.p;
		t.i === -1 ? (t.S.U(t), r !== void 0 && (r.n = t.n), t.n !== void 0 && (t.n.p = r)) : n = t, t.S.n = t.r, t.r !== void 0 && (t.r = void 0), t = r;
	}
	e.s = n;
}
function zP(e, t) {
	PP.call(this, void 0, t), this.x = e, this.s = void 0, this.g = MP - 1, this.f = 4;
}
zP.prototype = new PP(), zP.prototype.h = function() {
	if (this.f &= -3, 1 & this.f) return !1;
	if ((36 & this.f) == 32 || (this.f &= -5, this.g === MP)) return !0;
	if (this.g = MP, this.f |= 1, this.i > 0 && !IP(this)) return this.f &= -2, !0;
	var e = TP;
	try {
		LP(this), TP = this;
		var t = this.x();
		(16 & this.f || this.v !== t || this.i === 0) && (this.v = t, this.f &= -17, this.i++);
	} catch (e) {
		this.v = e, this.f |= 16, this.i++;
	}
	return TP = e, RP(this), this.f &= -2, !0;
}, zP.prototype.S = function(e) {
	if (this.t === void 0) {
		this.f |= 36;
		for (var t = this.s; t !== void 0; t = t.n) t.S.S(t);
	}
	PP.prototype.S.call(this, e);
}, zP.prototype.U = function(e) {
	if (this.t !== void 0 && (PP.prototype.U.call(this, e), this.t === void 0)) {
		this.f &= -33;
		for (var t = this.s; t !== void 0; t = t.n) t.S.U(t);
	}
}, zP.prototype.N = function() {
	if (!(2 & this.f)) {
		this.f |= 6;
		for (var e = this.t; e !== void 0; e = e.x) e.t.N();
	}
}, Object.defineProperty(zP.prototype, "value", { get: function() {
	if (1 & this.f) throw Error("Cycle detected");
	var e = NP(this);
	if (this.h(), e !== void 0 && (e.i = this.i), 16 & this.f) throw this.v;
	return this.v;
} });
function BP(e, t) {
	return new zP(e, t);
}
function VP(e) {
	var t = e.m;
	if (e.m = void 0, typeof t == "function") {
		DP++;
		var n = TP;
		TP = void 0;
		try {
			t();
		} catch (t) {
			throw e.f &= -2, e.f |= 8, HP(e), t;
		} finally {
			TP = n, SP();
		}
	}
}
function HP(e) {
	for (var t = e.s; t !== void 0; t = t.n) t.S.U(t);
	e.x = void 0, e.s = void 0, VP(e);
}
function UP(e) {
	if (TP !== this) throw Error("Out-of-order effect");
	RP(this), TP = e, this.f &= -2, 8 & this.f && HP(this), SP();
}
function WP(e, t) {
	this.x = e, this.m = void 0, this.s = void 0, this.u = void 0, this.f = 32, this.name = t?.name, wP && wP.push(this);
}
WP.prototype.c = function() {
	var e = this.S();
	try {
		if (8 & this.f || this.x === void 0) return;
		var t = this.x();
		typeof t == "function" && (this.m = t);
	} finally {
		e();
	}
}, WP.prototype.S = function() {
	if (1 & this.f) throw Error("Cycle detected");
	this.f |= 1, this.f &= -9, VP(this), LP(this), DP++;
	var e = TP;
	return TP = this, UP.bind(this, e);
}, WP.prototype.N = function() {
	2 & this.f || (this.f |= 2, this.u = EP, EP = this);
}, WP.prototype.d = function() {
	this.f |= 8, 1 & this.f || HP(this);
}, WP.prototype.dispose = function() {
	this.d();
};
function GP(e, t) {
	var n = new WP(e, t);
	try {
		n.c();
	} catch (e) {
		throw n.d(), e;
	}
	var r = n.d.bind(n);
	return r[Symbol.dispose] = r, r;
}
// ../../node_modules/.pnpm/@dnd-kit+state@0.5.3/node_modules/@dnd-kit/state/dist/index.mjs
var KP = Object.create, qP = Object.defineProperty, JP = Object.defineProperties, YP = Object.getOwnPropertyDescriptor, XP = Object.getOwnPropertyDescriptors, ZP = Object.getOwnPropertySymbols, QP = Object.prototype.hasOwnProperty, $P = Object.prototype.propertyIsEnumerable, eF = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), tF = (e) => {
	throw TypeError(e);
}, nF = (e, t, n) => t in e ? qP(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, rF = (e, t) => {
	for (var n in t ||= {}) QP.call(t, n) && nF(e, n, t[n]);
	if (ZP) for (var n of ZP(t)) $P.call(t, n) && nF(e, n, t[n]);
	return e;
}, iF = (e, t) => JP(e, XP(t)), aF = (e, t) => qP(e, "name", {
	value: t,
	configurable: !0
}), oF = (e) => [
	,
	,
	,
	KP(e?.[eF("metadata")] ?? null)
], sF = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], cF = (e) => e !== void 0 && typeof e != "function" ? tF("Function expected") : e, lF = (e, t, n, r, i) => ({
	kind: sF[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? tF("Already initialized") : i.push(cF(e || null))
}), uF = (e, t) => nF(t, eF("metadata"), e[3]), dF = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, fF = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = sF[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && YP(d < 4 ? i : {
		get [n]() {
			return hF(this, a);
		},
		set [n](e) {
			return _F(this, a, e);
		}
	}, n));
	d ? p && d < 4 && aF(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : aF(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = lF(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => mF(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? hF : vF)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => _F(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? cF(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? tF("Object expected") : (cF(o = s.get) && (v.get = o), cF(o = s.set) && (v.set = o), cF(o = s.init) && g.unshift(o));
	return d || uF(e, i), v && qP(i, n, v), p ? d ^ 4 ? a : v : i;
}, pF = (e, t, n) => t.has(e) || tF("Cannot " + n), mF = (e, t) => Object(t) === t ? e.has(t) : tF("Cannot use the \"in\" operator on this value"), hF = (e, t, n) => (pF(e, t, "read from private field"), n ? n.call(e) : t.get(e)), gF = (e, t, n) => t.has(e) ? tF("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), _F = (e, t, n, r) => (pF(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), vF = (e, t, n) => (pF(e, t, "access private method"), n);
function yF(e, t) {
	if (t) {
		let n;
		return BP(() => {
			let r = e();
			return r && n && t(n, r) ? n : (n = r, r);
		});
	}
	return BP(e);
}
function bF(e, t) {
	if (Object.is(e, t)) return !0;
	if (e === null || t === null) return !1;
	if (typeof e == "function" && typeof t == "function") return e === t;
	if (e instanceof Set && t instanceof Set) {
		if (e.size !== t.size) return !1;
		for (let n of e) if (!t.has(n)) return !1;
		return !0;
	}
	if (Array.isArray(e)) return !Array.isArray(t) || e.length !== t.length ? !1 : !e.some((e, n) => !bF(e, t[n]));
	if (typeof e == "object" && typeof t == "object") {
		let n = Object.keys(e), r = Object.keys(t);
		return n.length === r.length && !n.some((n) => !bF(e[n], t[n]));
	}
	return !1;
}
function Y({ get: e }, t) {
	return {
		init(e) {
			return FP(e);
		},
		get() {
			return e.call(this).value;
		},
		set(t) {
			let n = e.call(this);
			n.peek() !== t && (n.value = t);
		}
	};
}
function xF(e, t) {
	let n = /* @__PURE__ */ new WeakMap();
	return function() {
		let t = n.get(this);
		return t || (t = yF(e.bind(this)), n.set(this, t)), t.value;
	};
}
function SF(e = !0) {
	return function(t, n) {
		n.addInitializer(function() {
			let t = n.kind === "field" || n.static ? this : Object.getPrototypeOf(this), r = Object.getOwnPropertyDescriptor(t, n.name);
			r && Object.defineProperty(t, n.name, iF(rF({}, r), { enumerable: e }));
		});
	};
}
function CF(...e) {
	let t = e.map((e) => GP(e));
	return () => t.forEach((e) => e());
}
var wF, TF, EF, DF, OF, kF = [Y], AF, jF, MF, NF, PF, FF, IF, LF, RF, zF, BF, VF, HF, UF;
OF = [Y], DF = [Y], EF = [SF()], TF = [SF()], wF = [SF()];
var WF = class {
	constructor(e, t = Object.is) {
		this.defaultValue = e, this.equals = t, dF(AF, 5, this), gF(this, FF), gF(this, jF, dF(AF, 8, this)), dF(AF, 11, this), gF(this, IF, dF(AF, 12, this)), dF(AF, 15, this), gF(this, BF, dF(AF, 16, this)), dF(AF, 19, this), this.reset = this.reset.bind(this), this.reset();
	}
	get current() {
		return hF(this, FF, HF);
	}
	get initial() {
		return hF(this, FF, NF);
	}
	get previous() {
		return hF(this, FF, RF);
	}
	set current(e) {
		let t = J(() => hF(this, FF, HF));
		e && t && this.equals(t, e) || CP(() => {
			hF(this, FF, NF) || _F(this, FF, e, PF), _F(this, FF, t, zF), _F(this, FF, e, UF);
		});
	}
	reset(e = this.defaultValue) {
		CP(() => {
			_F(this, FF, void 0, zF), _F(this, FF, e, PF), _F(this, FF, e, UF);
		});
	}
};
AF = oF(null), jF = /* @__PURE__ */ new WeakMap(), FF = /* @__PURE__ */ new WeakSet(), IF = /* @__PURE__ */ new WeakMap(), BF = /* @__PURE__ */ new WeakMap(), MF = fF(AF, 20, "#initial", kF, FF, jF), NF = MF.get, PF = MF.set, LF = fF(AF, 20, "#previous", OF, FF, IF), RF = LF.get, zF = LF.set, VF = fF(AF, 20, "#current", DF, FF, BF), HF = VF.get, UF = VF.set, fF(AF, 2, "current", EF, WF), fF(AF, 2, "initial", TF, WF), fF(AF, 2, "previous", wF, WF), uF(AF, WF);
function GF(e) {
	return J(() => {
		let t = {};
		for (let n in e) Object.defineProperty(t, n, {
			value: e[n],
			enumerable: !0,
			configurable: !0,
			writable: !0
		});
		return t;
	});
}
var KF = Object.create, qF = Object.defineProperty, JF = Object.getOwnPropertyDescriptor, YF = Object.getOwnPropertySymbols, XF = Object.prototype.hasOwnProperty, ZF = Object.prototype.propertyIsEnumerable, QF = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), $F = (e) => {
	throw TypeError(e);
}, eI = Math.pow, tI = (e, t, n) => t in e ? qF(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, nI = (e, t) => {
	for (var n in t ||= {}) XF.call(t, n) && tI(e, n, t[n]);
	if (YF) for (var n of YF(t)) ZF.call(t, n) && tI(e, n, t[n]);
	return e;
}, rI = (e, t) => qF(e, "name", {
	value: t,
	configurable: !0
}), iI = (e) => [
	,
	,
	,
	KF(e?.[QF("metadata")] ?? null)
], aI = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], oI = (e) => e !== void 0 && typeof e != "function" ? $F("Function expected") : e, sI = (e, t, n, r, i) => ({
	kind: aI[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? $F("Already initialized") : i.push(oI(e || null))
}), cI = (e, t) => tI(t, QF("metadata"), e[3]), lI = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, uI = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = aI[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && JF(d < 4 ? i : {
		get [n]() {
			return pI(this, a);
		},
		set [n](e) {
			return hI(this, a, e);
		}
	}, n));
	d ? p && d < 4 && rI(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : rI(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = sI(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => fI(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? pI : gI)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => hI(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? oI(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? $F("Object expected") : (oI(o = s.get) && (v.get = o), oI(o = s.set) && (v.set = o), oI(o = s.init) && g.unshift(o));
	return d || cI(e, i), v && qF(i, n, v), p ? d ^ 4 ? a : v : i;
}, dI = (e, t, n) => t.has(e) || $F("Cannot " + n), fI = (e, t) => Object(t) === t ? e.has(t) : $F("Cannot use the \"in\" operator on this value"), pI = (e, t, n) => (dI(e, t, "read from private field"), n ? n.call(e) : t.get(e)), mI = (e, t, n) => t.has(e) ? $F("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), hI = (e, t, n, r) => (dI(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), gI = (e, t, n) => (dI(e, t, "access private method"), n), _I = class e {
	constructor(e, t) {
		this.x = e, this.y = t;
	}
	static delta(t, n) {
		return new e(t.x - n.x, t.y - n.y);
	}
	static distance(e, t) {
		return Math.hypot(e.x - t.x, e.y - t.y);
	}
	static equals(e, t) {
		return e.x === t.x && e.y === t.y;
	}
	static from({ x: t, y: n }) {
		return new e(t, n);
	}
}, vI = class e {
	constructor(e, t, n, r) {
		this.left = e, this.top = t, this.width = n, this.height = r, this.scale = {
			x: 1,
			y: 1
		};
	}
	get inverseScale() {
		return {
			x: 1 / this.scale.x,
			y: 1 / this.scale.y
		};
	}
	translate(t, n) {
		let { top: r, left: i, width: a, height: o, scale: s } = this, c = new e(i + t, r + n, a, o);
		return c.scale = nI({}, s), c;
	}
	get boundingRectangle() {
		let { width: e, height: t, left: n, top: r, right: i, bottom: a } = this;
		return {
			width: e,
			height: t,
			left: n,
			top: r,
			right: i,
			bottom: a
		};
	}
	get center() {
		let { left: e, top: t, right: n, bottom: r } = this;
		return new _I((e + n) / 2, (t + r) / 2);
	}
	get area() {
		let { width: e, height: t } = this;
		return e * t;
	}
	equals(t) {
		if (!(t instanceof e)) return !1;
		let { left: n, top: r, width: i, height: a } = this;
		return n === t.left && r === t.top && i === t.width && a === t.height;
	}
	containsPoint(e) {
		let { top: t, left: n, bottom: r, right: i } = this;
		return t <= e.y && e.y <= r && n <= e.x && e.x <= i;
	}
	intersectionArea(t) {
		return t instanceof e ? yI(this, t) : 0;
	}
	intersectionRatio(e) {
		let { area: t } = this, n = this.intersectionArea(e);
		return n / (e.area + t - n);
	}
	get bottom() {
		let { top: e, height: t } = this;
		return e + t;
	}
	get right() {
		let { left: e, width: t } = this;
		return e + t;
	}
	get aspectRatio() {
		let { width: e, height: t } = this;
		return e / t;
	}
	get corners() {
		return [
			{
				x: this.left,
				y: this.top
			},
			{
				x: this.right,
				y: this.top
			},
			{
				x: this.left,
				y: this.bottom
			},
			{
				x: this.right,
				y: this.bottom
			}
		];
	}
	static from({ top: t, left: n, width: r, height: i }) {
		return new e(n, t, r, i);
	}
	static delta(e, t, n = {
		x: "center",
		y: "center"
	}) {
		let r = (e, t) => {
			let r = n[t], i = t === "x" ? e.left : e.top, a = t === "x" ? e.width : e.height;
			return r == "start" ? i : r == "end" ? i + a : i + a / 2;
		};
		return _I.delta({
			x: r(e, "x"),
			y: r(e, "y")
		}, {
			x: r(t, "x"),
			y: r(t, "y")
		});
	}
	static intersectionRatio(t, n) {
		return e.from(t).intersectionRatio(e.from(n));
	}
};
function yI(e, t) {
	let n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), i = Math.min(t.left + t.width, e.left + e.width), a = Math.min(t.top + t.height, e.top + e.height), o = i - r, s = a - n;
	return r < i && n < a ? o * s : 0;
}
var bI, xI, SI, CI, wI, TI = class extends (SI = WF, xI = [xF], bI = [xF], SI) {
	constructor(e) {
		let t = _I.from(e);
		super(t, (e, t) => _I.equals(e, t)), lI(wI, 5, this), mI(this, CI, 0), this.velocity = {
			x: 0,
			y: 0
		};
	}
	get delta() {
		return _I.delta(this.current, this.initial);
	}
	get direction() {
		let { current: e, previous: t } = this;
		if (!t) return null;
		let n = {
			x: e.x - t.x,
			y: e.y - t.y
		};
		return !n.x && !n.y ? null : Math.abs(n.x) > Math.abs(n.y) ? n.x > 0 ? "right" : "left" : n.y > 0 ? "down" : "up";
	}
	get current() {
		return super.current;
	}
	set current(e) {
		let { current: t } = this, n = _I.from(e), r = {
			x: n.x - t.x,
			y: n.y - t.y
		}, i = Date.now(), a = i - pI(this, CI), o = (e) => Math.round(e / a * 100);
		CP(() => {
			hI(this, CI, i), this.velocity = {
				x: o(r.x),
				y: o(r.y)
			}, super.current = n;
		});
	}
	reset(e = this.defaultValue) {
		super.reset(_I.from(e)), this.velocity = {
			x: 0,
			y: 0
		};
	}
};
wI = iI(SI), CI = /* @__PURE__ */ new WeakMap(), uI(wI, 2, "delta", xI, TI), uI(wI, 2, "direction", bI, TI), cI(wI, TI);
function EI({ x: e, y: t }, n) {
	let r = Math.abs(e), i = Math.abs(t);
	return typeof n == "number" ? Math.sqrt(eI(r, 2) + eI(i, 2)) > n : "x" in n && "y" in n ? r > n.x && i > n.y : "x" in n ? r > n.x : "y" in n && i > n.y;
}
var DI = /* @__PURE__ */ ((e) => (e.Horizontal = "x", e.Vertical = "y", e))(DI || {}), OI = Object.values(DI), kI = Object.create, AI = Object.defineProperty, jI = Object.defineProperties, MI = Object.getOwnPropertyDescriptor, NI = Object.getOwnPropertyDescriptors, PI = Object.getOwnPropertySymbols, FI = Object.prototype.hasOwnProperty, II = Object.prototype.propertyIsEnumerable, LI = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), RI = (e) => {
	throw TypeError(e);
}, zI = (e, t, n) => t in e ? AI(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, BI = (e, t) => {
	for (var n in t ||= {}) FI.call(t, n) && zI(e, n, t[n]);
	if (PI) for (var n of PI(t)) II.call(t, n) && zI(e, n, t[n]);
	return e;
}, VI = (e, t) => jI(e, NI(t)), HI = (e, t) => AI(e, "name", {
	value: t,
	configurable: !0
}), UI = (e, t) => {
	var n = {};
	for (var r in e) FI.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && PI) for (var r of PI(e)) t.indexOf(r) < 0 && II.call(e, r) && (n[r] = e[r]);
	return n;
}, WI = (e) => [
	,
	,
	,
	kI(e?.[LI("metadata")] ?? null)
], GI = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], KI = (e) => e !== void 0 && typeof e != "function" ? RI("Function expected") : e, qI = (e, t, n, r, i) => ({
	kind: GI[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? RI("Already initialized") : i.push(KI(e || null))
}), JI = (e, t) => zI(t, LI("metadata"), e[3]), X = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, Z = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = GI[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && MI(d < 4 ? i : {
		get [n]() {
			return ZI(this, a);
		},
		set [n](e) {
			return $I(this, a, e);
		}
	}, n));
	d ? p && d < 4 && HI(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : HI(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = qI(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => XI(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? ZI : eL)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => $I(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? KI(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? RI("Object expected") : (KI(o = s.get) && (v.get = o), KI(o = s.set) && (v.set = o), KI(o = s.init) && g.unshift(o));
	return d || JI(e, i), v && AI(i, n, v), p ? d ^ 4 ? a : v : i;
}, YI = (e, t, n) => t.has(e) || RI("Cannot " + n), XI = (e, t) => Object(t) === t ? e.has(t) : RI("Cannot use the \"in\" operator on this value"), ZI = (e, t, n) => (YI(e, t, "read from private field"), n ? n.call(e) : t.get(e)), QI = (e, t, n) => t.has(e) ? RI("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), $I = (e, t, n, r) => (YI(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), eL = (e, t, n) => (YI(e, t, "access private method"), n);
function tL(e, t) {
	return {
		plugin: e,
		options: t
	};
}
function nL(e) {
	return (t) => tL(e, t);
}
function rL(e) {
	return typeof e == "function" ? {
		plugin: e,
		options: void 0
	} : e;
}
var iL = [Y], aL, oL, sL, cL = class {
	constructor(e, t) {
		this.manager = e, this.options = t, QI(this, oL, X(aL, 8, this, !1)), X(aL, 11, this), QI(this, sL, /* @__PURE__ */ new Set());
	}
	enable() {
		this.disabled = !1;
	}
	disable() {
		this.disabled = !0;
	}
	isDisabled() {
		return J(() => this.disabled);
	}
	configure(e) {
		this.options = e;
	}
	registerEffect(e) {
		let t = GP(e.bind(this));
		return ZI(this, sL).add(t), t;
	}
	destroy() {
		ZI(this, sL).forEach((e) => e());
	}
	static configure(e) {
		return tL(this, e);
	}
};
aL = WI(null), oL = /* @__PURE__ */ new WeakMap(), sL = /* @__PURE__ */ new WeakMap(), Z(aL, 4, "disabled", iL, cL, oL), JI(aL, cL);
var lL = class extends cL {}, uL, dL = class {
	constructor(e) {
		this.manager = e, this.instances = /* @__PURE__ */ new Map(), QI(this, uL, []);
	}
	get values() {
		return Array.from(this.instances.values());
	}
	set values(e) {
		let t = e.map(rL).reduce((e, t) => {
			let n = e.find(({ plugin: e }) => e === t.plugin);
			return n ? (n.options = t.options, e) : [...e, t];
		}, []), n = t.map(({ plugin: e }) => e);
		for (let e of ZI(this, uL)) if (!n.includes(e)) {
			if (e.prototype instanceof lL) continue;
			this.unregister(e);
		}
		for (let { plugin: e, options: n } of t) this.register(e, n);
		$I(this, uL, n);
	}
	get(e) {
		return this.instances.get(e);
	}
	register(e, t) {
		let n = this.instances.get(e);
		if (n) return n.options !== t && (n.options = t), n;
		let r = new e(this.manager, t);
		return this.instances.set(e, r), r;
	}
	unregister(e) {
		let t = this.instances.get(e);
		t && (t.destroy(), this.instances.delete(e));
	}
	destroy() {
		for (let e of this.instances.values()) e.destroy();
		this.instances.clear();
	}
};
uL = /* @__PURE__ */ new WeakMap();
function fL(e, t) {
	return e.priority === t.priority ? e.type === t.type ? t.value - e.value : t.type - e.type : t.priority - e.priority;
}
var pL = [], mL, hL, gL = class extends cL {
	constructor(e) {
		super(e), QI(this, mL), QI(this, hL), this.computeCollisions = this.computeCollisions.bind(this), $I(this, hL, FP(pL)), this.destroy = CF(() => {
			let e = this.computeCollisions(), t = J(() => this.manager.dragOperation.position.current);
			if (e !== pL) {
				let e = ZI(this, mL);
				if ($I(this, mL, t), e && t.x == e.x && t.y == e.y) return;
			} else $I(this, mL, void 0);
			ZI(this, hL).value = e;
		}, () => {
			let { dragOperation: e } = this.manager;
			e.status.initialized && this.forceUpdate();
		});
	}
	forceUpdate(e = !0) {
		J(() => {
			e ? ZI(this, hL).value = this.computeCollisions() : $I(this, mL, void 0);
		});
	}
	computeCollisions(e, t) {
		let { registry: n, dragOperation: r } = this.manager, { source: i, shape: a, status: o } = r;
		if (!o.initialized || !a) return pL;
		let s = [], c = [];
		for (let a of e ?? n.droppables) {
			if (a.disabled || i && !a.accepts(i)) continue;
			let e = t ?? a.collisionDetector;
			if (!e) continue;
			c.push(a), a.shape;
			let n = J(() => e({
				droppable: a,
				dragOperation: r
			}));
			n && (a.collisionPriority != null && (n.priority = a.collisionPriority), s.push(n));
		}
		return c.length === 0 ? pL : (s.sort(fL), s);
	}
	get collisions() {
		return ZI(this, hL).value;
	}
};
mL = /* @__PURE__ */ new WeakMap(), hL = /* @__PURE__ */ new WeakMap();
var _L, vL, yL = [Y], bL, xL, SL, CL, wL, TL, EL;
vL = [Y], _L = [Y];
var DL = class e {
	constructor(e, t) {
		QI(this, CL, X(SL, 8, this)), X(SL, 11, this), QI(this, wL), QI(this, TL, X(SL, 12, this)), X(SL, 15, this), QI(this, EL, X(SL, 16, this)), X(SL, 19, this);
		let { effects: n, id: r, data: i = {}, disabled: a = !1, register: o = !0 } = e, s = r;
		$I(this, wL, FP(r)), this.manager = t, this.data = i, this.disabled = a, this.effects = () => [() => {
			let { id: e, manager: t } = this;
			if (e !== s) return s = e, t?.registry.register(this), () => t?.registry.unregister(this);
		}, ...n?.() ?? []], this.register = this.register.bind(this), this.unregister = this.unregister.bind(this), this.destroy = this.destroy.bind(this), t && o && queueMicrotask(this.register);
	}
	get id() {
		let t = ZI(this, wL).value;
		return e.pendingIdChanges?.get(this) ?? t;
	}
	set id(t) {
		t !== (e.pendingIdChanges?.get(this) ?? ZI(this, wL).peek()) && (e.pendingIdChanges || (e.pendingIdChanges = /* @__PURE__ */ new Map(), queueMicrotask(() => {
			var t;
			return eL(t = e, bL, xL).call(t);
		})), e.pendingIdChanges.set(this, t));
	}
	register() {
		return this.manager?.registry.register(this);
	}
	unregister() {
		var e;
		(e = this.manager) == null || e.registry.unregister(this);
	}
	destroy() {
		var e;
		(e = this.manager) == null || e.registry.unregister(this);
	}
};
SL = WI(null), bL = /* @__PURE__ */ new WeakSet(), xL = function() {
	let e = DL.pendingIdChanges;
	DL.pendingIdChanges = null, e && CP(() => {
		for (let [t, n] of e) ZI(t, wL).value = n;
	});
}, CL = /* @__PURE__ */ new WeakMap(), wL = /* @__PURE__ */ new WeakMap(), TL = /* @__PURE__ */ new WeakMap(), EL = /* @__PURE__ */ new WeakMap(), Z(SL, 4, "manager", yL, DL, CL), Z(SL, 4, "data", vL, DL, TL), Z(SL, 4, "disabled", _L, DL, EL), QI(DL, bL), JI(SL, DL), DL.pendingIdChanges = null;
var OL = DL, kL = class {
	constructor() {
		this.map = FP(/* @__PURE__ */ new Map()), this.cleanupFunctions = /* @__PURE__ */ new WeakMap(), this.register = (e, t) => {
			let n = this.map.peek(), r = n.get(e), i = () => this.unregister(e, t);
			if (r === t) return i;
			r && r.id === e && (this.cleanupFunctions.get(r)?.(), this.cleanupFunctions.delete(r));
			let a = new Map(n);
			for (let [r, i] of n) if (i === t && r !== e) {
				a.delete(r);
				break;
			}
			a.set(e, t), this.map.value = a;
			let o = CF(...t.effects());
			return this.cleanupFunctions.set(t, o), i;
		}, this.unregister = (e, t) => {
			let n = this.map.peek();
			if (n.get(e) !== t) return;
			this.cleanupFunctions.get(t)?.(), this.cleanupFunctions.delete(t);
			let r = new Map(n);
			r.delete(e), this.map.value = r;
		};
	}
	[Symbol.iterator]() {
		return this.map.peek().values();
	}
	get value() {
		return this.map.value.values();
	}
	has(e) {
		return this.map.value.has(e);
	}
	get(e) {
		return this.map.value.get(e);
	}
	destroy() {
		for (let e of this) this.cleanupFunctions.get(e)?.(), e.destroy();
		this.map.value = /* @__PURE__ */ new Map();
	}
}, AL, jL, ML, NL, PL, FL, IL, LL, RL, zL, BL, VL = class extends (IL = OL, FL = [Y], PL = [Y], NL = [Y], ML = [xF], jL = [xF], AL = [xF], IL) {
	constructor(e, t) {
		var n = e, { modifiers: r, type: i, sensors: a, plugins: o, effects: s } = n, c = UI(n, [
			"modifiers",
			"type",
			"sensors",
			"plugins",
			"effects"
		]);
		super(VI(BI({}, c), { effects: () => [...s?.() ?? [], () => {
			let { manager: e, plugins: t } = this;
			if (e && t) for (let n of t) {
				let { plugin: t } = rL(n);
				e.registry.plugins.register(t);
			}
		}] }), t), X(LL, 5, this), QI(this, RL, X(LL, 8, this)), X(LL, 11, this), QI(this, zL, X(LL, 12, this)), X(LL, 15, this), QI(this, BL, X(LL, 16, this, this.isDragSource ? "dragging" : "idle")), X(LL, 19, this), this.type = i, this.sensors = a, this.modifiers = r, this.alignment = c.alignment, this.plugins = o;
	}
	pluginConfig(e) {
		if (this.plugins) for (let t of this.plugins) {
			let n = rL(t);
			if (n.plugin === e) return n.options;
		}
	}
	get isDropping() {
		return this.status === "dropping" && this.isDragSource;
	}
	get isDragging() {
		return this.status === "dragging" && this.isDragSource;
	}
	get isDragSource() {
		return this.manager?.dragOperation.source?.id === this.id;
	}
};
LL = WI(IL), RL = /* @__PURE__ */ new WeakMap(), zL = /* @__PURE__ */ new WeakMap(), BL = /* @__PURE__ */ new WeakMap(), Z(LL, 4, "type", FL, VL, RL), Z(LL, 4, "modifiers", PL, VL, zL), Z(LL, 4, "status", NL, VL, BL), Z(LL, 2, "isDropping", ML, VL), Z(LL, 2, "isDragging", jL, VL), Z(LL, 2, "isDragSource", AL, VL), JI(LL, VL);
var HL, UL, WL, GL, KL, qL, JL, YL, XL, ZL, QL, $L, eR, tR = class extends (JL = OL, qL = [Y], KL = [Y], GL = [Y], WL = [Y], UL = [Y], HL = [xF], JL) {
	constructor(e, t) {
		var n = e, { accept: r, collisionDetector: i, collisionPriority: a, type: o } = n, s = UI(n, [
			"accept",
			"collisionDetector",
			"collisionPriority",
			"type"
		]);
		super(s, t), X(YL, 5, this), QI(this, XL, X(YL, 8, this)), X(YL, 11, this), QI(this, ZL, X(YL, 12, this)), X(YL, 15, this), QI(this, QL, X(YL, 16, this)), X(YL, 19, this), QI(this, $L, X(YL, 20, this)), X(YL, 23, this), QI(this, eR, X(YL, 24, this)), X(YL, 27, this), this.accept = r, this.collisionDetector = i, this.collisionPriority = a, this.type = o;
	}
	accepts(e) {
		let { accept: t } = this;
		return t ? typeof t == "function" ? t(e) : e.type ? Array.isArray(t) ? t.includes(e.type) : e.type === t : !1 : !0;
	}
	get isDropTarget() {
		return this.manager?.dragOperation.target?.id === this.id;
	}
};
YL = WI(JL), XL = /* @__PURE__ */ new WeakMap(), ZL = /* @__PURE__ */ new WeakMap(), QL = /* @__PURE__ */ new WeakMap(), $L = /* @__PURE__ */ new WeakMap(), eR = /* @__PURE__ */ new WeakMap(), Z(YL, 4, "accept", qL, tR, XL), Z(YL, 4, "type", KL, tR, ZL), Z(YL, 4, "collisionDetector", GL, tR, QL), Z(YL, 4, "collisionPriority", WL, tR, $L), Z(YL, 4, "shape", UL, tR, eR), Z(YL, 2, "isDropTarget", HL, tR), JI(YL, tR);
var nR = class {
	constructor() {
		this.registry = /* @__PURE__ */ new Map();
	}
	addEventListener(e, t) {
		let { registry: n } = this, r = new Set(n.get(e));
		return r.add(t), n.set(e, r), () => this.removeEventListener(e, t);
	}
	removeEventListener(e, t) {
		let { registry: n } = this, r = new Set(n.get(e));
		r.delete(t), n.set(e, r);
	}
	dispatch(e, ...t) {
		let { registry: n } = this, r = n.get(e);
		if (r) for (let e of r) e(...t);
	}
}, rR = class extends nR {
	constructor(e) {
		super(), this.manager = e;
	}
	dispatch(e, t) {
		let n = [t, this.manager];
		super.dispatch(e, ...n);
	}
};
function iR(e, t = !0) {
	let n = !1;
	return VI(BI({}, e), {
		cancelable: t,
		get defaultPrevented() {
			return n;
		},
		preventDefault() {
			t && (n = !0);
		}
	});
}
var aR = class extends lL {
	constructor(e) {
		super(e);
		let t = (e, t) => e.map(({ id: e }) => e).join("") === t.map(({ id: e }) => e).join(""), n = [];
		this.destroy = CF(() => {
			let { dragOperation: t, collisionObserver: r } = e;
			t.status.initializing && (n = [], r.enable());
		}, () => {
			let { collisionObserver: r, monitor: i } = e, { collisions: a } = r;
			if (r.isDisabled() || OL.pendingIdChanges) return;
			let o = iR({ collisions: a });
			if (i.dispatch("collision", o), o.defaultPrevented || t(a, n)) return;
			n = a;
			let [s] = a;
			J(() => {
				s?.id !== e.dragOperation.target?.id && (r.disable(), e.actions.setDropTarget(s?.id).then(() => {
					r.enable();
				}));
			});
		});
	}
}, oR = /* @__PURE__ */ ((e) => (e[e.Lowest = 0] = "Lowest", e[e.Low = 1] = "Low", e[e.Normal = 2] = "Normal", e[e.High = 3] = "High", e[e.Highest = 4] = "Highest", e))(oR || {}), sR = /* @__PURE__ */ ((e) => (e[e.Collision = 0] = "Collision", e[e.ShapeIntersection = 1] = "ShapeIntersection", e[e.PointerIntersection = 2] = "PointerIntersection", e))(sR || {}), cR, lR, uR, dR, fR, pR, mR, hR = [Y], gR, _R;
mR = [xF], pR = [xF], fR = [xF], dR = [xF], uR = [xF], lR = [xF], cR = [xF];
var vR = class {
	constructor() {
		X(gR, 5, this), QI(this, _R, X(gR, 8, this, "idle")), X(gR, 11, this);
	}
	get current() {
		return this.value;
	}
	get idle() {
		return this.value === "idle";
	}
	get initializationPending() {
		return this.value === "initialization-pending";
	}
	get initializing() {
		return this.value === "initializing";
	}
	get initialized() {
		let { value: e } = this;
		return e !== "idle" && e !== "initialization-pending";
	}
	get dragging() {
		return this.value === "dragging";
	}
	get dropped() {
		return this.value === "dropped";
	}
	set(e) {
		this.value = e;
	}
};
gR = WI(null), _R = /* @__PURE__ */ new WeakMap(), Z(gR, 4, "value", hR, vR, _R), Z(gR, 2, "current", mR, vR), Z(gR, 2, "idle", pR, vR), Z(gR, 2, "initializationPending", fR, vR), Z(gR, 2, "initializing", dR, vR), Z(gR, 2, "initialized", uR, vR), Z(gR, 2, "dragging", lR, vR), Z(gR, 2, "dropped", cR, vR), JI(gR, vR);
var yR = class {
	constructor(e) {
		this.manager = e;
	}
	setDragSource(e) {
		let { dragOperation: t } = this.manager;
		t.sourceIdentifier = typeof e == "string" || typeof e == "number" ? e : e.id;
	}
	setDropTarget(e) {
		return J(() => {
			let { dragOperation: t } = this.manager, n = e ?? null;
			if (t.targetIdentifier === n) return Promise.resolve(!1);
			t.targetIdentifier = n;
			let r = iR({ operation: t.snapshot() });
			return t.status.dragging && this.manager.monitor.dispatch("dragover", r), this.manager.renderer.rendering.then(() => r.defaultPrevented);
		});
	}
	start(e) {
		return J(() => {
			let { dragOperation: t } = this.manager;
			if (e.source != null && this.setDragSource(e.source), !t.source) throw Error("Cannot start a drag operation without a drag source");
			if (!t.status.idle) throw Error("Cannot start a drag operation while another is active");
			let n = new AbortController(), { event: r, coordinates: i } = e;
			CP(() => {
				t.status.set("initialization-pending"), t.shape = null, t.canceled = !1, t.activatorEvent = r ?? null, t.position.reset(i);
			});
			let a = iR({ operation: t.snapshot() });
			return this.manager.monitor.dispatch("beforedragstart", a), a.defaultPrevented ? (t.reset(), n.abort(), n) : (t.status.set("initializing"), t.controller = n, this.manager.renderer.rendering.then(() => {
				if (n.signal.aborted) return;
				let { status: e } = t;
				e.current === "initializing" && CP(() => {
					t.status.set("dragging"), this.manager.monitor.dispatch("dragstart", {
						nativeEvent: r,
						operation: t.snapshot(),
						cancelable: !1
					});
				});
			}), n);
		});
	}
	move(e) {
		return J(() => {
			let { dragOperation: t } = this.manager, { status: n, controller: r } = t;
			if (!n.dragging || !r || r.signal.aborted) return;
			let i = iR({
				nativeEvent: e.event,
				operation: t.snapshot(),
				by: e.by,
				to: e.to
			}, e.cancelable ?? !0);
			(e.propagate ?? !0) && this.manager.monitor.dispatch("dragmove", i), queueMicrotask(() => {
				if (i.defaultPrevented) return;
				let n = e.to ?? {
					x: t.position.current.x + (e.by?.x ?? 0),
					y: t.position.current.y + (e.by?.y ?? 0)
				};
				t.position.current = n;
			});
		});
	}
	stop(e = {}) {
		return J(() => {
			let { dragOperation: t } = this.manager, { controller: n } = t;
			if (!n || n.signal.aborted) return;
			let r, i = () => {
				let e = {
					resume: () => {},
					abort: () => {}
				};
				return r = new Promise((t, n) => {
					e.resume = t, e.abort = n;
				}), e;
			};
			n.abort();
			let a = () => {
				this.manager.renderer.rendering.then(() => {
					t.status.set("dropped");
					let e = J(() => t.source?.status === "dropping"), r = () => {
						t.controller === n && (t.controller = void 0), t.reset();
					};
					if (e) {
						let { source: e } = t, n = GP(() => {
							e?.status === "idle" && (n(), r());
						});
					} else this.manager.renderer.rendering.then(r);
				});
			};
			t.canceled = e.canceled ?? !1, this.manager.monitor.dispatch("dragend", {
				nativeEvent: e.event,
				operation: t.snapshot(),
				canceled: e.canceled ?? !1,
				suspend: i
			}), r ? r.then(a).catch(() => t.reset()) : a();
		});
	}
}, bR = class extends cL {
	constructor(e, t) {
		super(e, t), this.manager = e, this.options = t;
	}
}, xR = class extends AbortController {
	constructor(e, t) {
		super(), this.constraints = e, this.onActivate = t, this.activated = !1;
		for (let t of e ?? []) t.controller = this;
	}
	onEvent(e) {
		if (!this.activated) {
			if (this.constraints?.length) for (let t of this.constraints) t.onEvent(e);
			else this.activate(e);
		}
	}
	activate(e) {
		this.activated || (this.activated = !0, this.onActivate(e));
	}
	abort(e) {
		this.activated = !1, super.abort(e);
	}
}, SR, CR = class {
	constructor(e) {
		this.options = e, QI(this, SR);
	}
	set controller(e) {
		$I(this, SR, e), e.signal.addEventListener("abort", () => this.abort());
	}
	activate(e) {
		var t;
		(t = ZI(this, SR)) == null || t.activate(e);
	}
};
SR = /* @__PURE__ */ new WeakMap();
var wR = class extends cL {
	constructor(e, t) {
		super(e, t), this.manager = e, this.options = t;
	}
	apply(e) {
		return e.transform;
	}
}, TR = class {
	constructor(e) {
		this.draggables = new kL(), this.droppables = new kL(), this.plugins = new dL(e), this.sensors = new dL(e), this.modifiers = new dL(e);
	}
	register(e, t) {
		if (e instanceof VL) return this.draggables.register(e.id, e);
		if (e instanceof tR) return this.droppables.register(e.id, e);
		if (e.prototype instanceof wR) return this.modifiers.register(e, t);
		if (e.prototype instanceof bR) return this.sensors.register(e, t);
		if (e.prototype instanceof cL) return this.plugins.register(e, t);
		throw Error("Invalid instance type");
	}
	unregister(e) {
		if (e instanceof OL) return e instanceof VL ? this.draggables.unregister(e.id, e) : e instanceof tR ? this.droppables.unregister(e.id, e) : () => {};
		if (e.prototype instanceof wR) return this.modifiers.unregister(e);
		if (e.prototype instanceof bR) return this.sensors.unregister(e);
		if (e.prototype instanceof cL) return this.plugins.unregister(e);
		throw Error("Invalid instance type");
	}
	destroy() {
		this.draggables.destroy(), this.droppables.destroy(), this.plugins.destroy(), this.sensors.destroy(), this.modifiers.destroy();
	}
}, ER, DR, OR, kR, AR, jR, MR, NR, PR = [xF], FR, IR, LR, RR, zR, BR, VR, HR, UR, WR;
NR = [Y], MR = [Y], jR = [Y], AR = [Y], kR = [Y], OR = [xF], DR = [xF], ER = [xF];
var GR = class {
	constructor(e) {
		X(RR, 5, this), QI(this, FR), QI(this, IR), QI(this, LR, new WF(void 0, (e, t) => e && t ? e.equals(t) : e === t)), this.status = new vR(), QI(this, zR, X(RR, 8, this, !1)), X(RR, 11, this), QI(this, BR, X(RR, 12, this, null)), X(RR, 15, this), QI(this, VR, X(RR, 16, this, null)), X(RR, 19, this), QI(this, HR, X(RR, 20, this, null)), X(RR, 23, this), QI(this, UR, X(RR, 24, this, [])), X(RR, 27, this), this.position = new TI({
			x: 0,
			y: 0
		}), QI(this, WR, {
			x: 0,
			y: 0
		}), $I(this, FR, e);
	}
	get shape() {
		let { current: e, initial: t, previous: n } = ZI(this, LR);
		return !e || !t ? null : {
			current: e,
			initial: t,
			previous: n
		};
	}
	set shape(e) {
		e ? ZI(this, LR).current = e : ZI(this, LR).reset();
	}
	get source() {
		let e = this.sourceIdentifier;
		if (e == null) return null;
		let t = ZI(this, FR).registry.draggables.get(e);
		return t && $I(this, IR, t), t ?? ZI(this, IR) ?? null;
	}
	get target() {
		let e = this.targetIdentifier;
		return e == null ? null : ZI(this, FR).registry.droppables.get(e) ?? null;
	}
	get transform() {
		let { x: e, y: t } = this.position.delta, n = {
			x: e,
			y: t
		};
		for (let e of this.modifiers) n = e.apply(VI(BI({}, this.snapshot()), { transform: n }));
		return $I(this, WR, n), n;
	}
	snapshot() {
		return J(() => ({
			source: this.source,
			target: this.target,
			activatorEvent: this.activatorEvent,
			transform: ZI(this, WR),
			shape: this.shape ? GF(this.shape) : null,
			position: GF(this.position),
			status: GF(this.status),
			canceled: this.canceled
		}));
	}
	reset() {
		CP(() => {
			this.status.set("idle"), this.sourceIdentifier = null, this.targetIdentifier = null, ZI(this, LR).reset(), this.position.reset({
				x: 0,
				y: 0
			}), $I(this, WR, {
				x: 0,
				y: 0
			}), this.modifiers = [];
		});
	}
};
RR = WI(null), FR = /* @__PURE__ */ new WeakMap(), IR = /* @__PURE__ */ new WeakMap(), LR = /* @__PURE__ */ new WeakMap(), zR = /* @__PURE__ */ new WeakMap(), BR = /* @__PURE__ */ new WeakMap(), VR = /* @__PURE__ */ new WeakMap(), HR = /* @__PURE__ */ new WeakMap(), UR = /* @__PURE__ */ new WeakMap(), WR = /* @__PURE__ */ new WeakMap(), Z(RR, 2, "shape", PR, GR), Z(RR, 4, "canceled", NR, GR, zR), Z(RR, 4, "activatorEvent", MR, GR, BR), Z(RR, 4, "sourceIdentifier", jR, GR, VR), Z(RR, 4, "targetIdentifier", AR, GR, HR), Z(RR, 4, "modifiers", kR, GR, UR), Z(RR, 2, "source", OR, GR), Z(RR, 2, "target", DR, GR), Z(RR, 2, "transform", ER, GR), JI(RR, GR);
var KR = { get rendering() {
	return Promise.resolve();
} };
function qR(e, t) {
	return typeof e == "function" ? e(t) : e ?? t;
}
var JR = class {
	constructor(e) {
		this.destroy = () => {
			this.dragOperation.status.idle || this.actions.stop({ canceled: !0 }), this.dragOperation.modifiers.forEach((e) => e.destroy()), this.registry.destroy(), this.collisionObserver.destroy();
		};
		let t = e ?? {}, n = qR(t.plugins, []), r = qR(t.sensors, []), i = qR(t.modifiers, []), a = t.renderer ?? KR, o = new rR(this), s = new TR(this);
		this.registry = s, this.monitor = o, this.renderer = a, this.actions = new yR(this), this.dragOperation = new GR(this), this.collisionObserver = new gL(this), this.plugins = [aR, ...n], this.modifiers = i, this.sensors = r;
		let { destroy: c } = this, l = CF(() => {
			let e = J(() => this.dragOperation.modifiers), t = this.modifiers;
			for (let n of e) t.includes(n) || n.destroy();
			this.dragOperation.modifiers = (this.dragOperation.source?.modifiers)?.map((e) => {
				let { plugin: t, options: n } = rL(e);
				return new t(this, n);
			}) ?? t;
		});
		this.destroy = () => {
			l(), c();
		};
	}
	get plugins() {
		return this.registry.plugins.values;
	}
	set plugins(e) {
		this.registry.plugins.values = e;
	}
	get modifiers() {
		return this.registry.modifiers.values;
	}
	set modifiers(e) {
		this.registry.modifiers.values = e;
	}
	get sensors() {
		return this.registry.sensors.values;
	}
	set sensors(e) {
		this.registry.sensors.values = e;
	}
}, YR = (e) => {
	throw TypeError(e);
}, XR = (e, t, n) => t.has(e) || YR("Cannot " + n), Q = (e, t, n) => (XR(e, t, "read from private field"), t.get(e)), ZR = (e, t, n) => t.has(e) ? YR("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), QR = (e, t, n, r) => (XR(e, t, "write to private field"), t.set(e, n), n), $R = (e, t, n) => (XR(e, t, "access private method"), n);
function ez(e) {
	return e ? e instanceof KeyframeEffect || "getKeyframes" in e && typeof e.getKeyframes == "function" : !1;
}
function tz(e, t) {
	let n = e.getAnimations(), r = null;
	for (let e of n) {
		if (e.playState !== "running") continue;
		let { effect: n } = e, i = (ez(n) ? n.getKeyframes() : []).filter(t);
		i.length > 0 && (r = [i[i.length - 1], e]);
	}
	return r;
}
function nz(e) {
	let { width: t, height: n, top: r, left: i, bottom: a, right: o } = e.getBoundingClientRect();
	return {
		width: t,
		height: n,
		top: r,
		left: i,
		bottom: a,
		right: o
	};
}
function rz(e) {
	let t = Object.prototype.toString.call(e);
	return t === "[object Window]" || t === "[object global]";
}
function iz(e) {
	return "nodeType" in e;
}
function az(e) {
	return e ? rz(e) ? e : iz(e) ? "defaultView" in e ? e.defaultView ?? window : e.ownerDocument?.defaultView ?? window : window : window;
}
function oz(e) {
	let { Document: t } = az(e);
	return e instanceof t || "nodeType" in e && e.nodeType === Node.DOCUMENT_NODE;
}
function sz(e) {
	return !e || rz(e) ? !1 : e instanceof az(e).HTMLElement || "namespaceURI" in e && typeof e.namespaceURI == "string" && e.namespaceURI.endsWith("html");
}
function cz(e) {
	return e instanceof az(e).SVGElement || "namespaceURI" in e && typeof e.namespaceURI == "string" && e.namespaceURI.endsWith("svg");
}
function lz(e) {
	return e ? rz(e) ? e.document : iz(e) ? oz(e) ? e : sz(e) || cz(e) ? e.ownerDocument : document : document : document;
}
function uz(e) {
	let { documentElement: t } = lz(e), n = az(e).visualViewport, r = n?.width ?? t.clientWidth, i = n?.height ?? t.clientHeight, a = n?.offsetTop ?? 0, o = n?.offsetLeft ?? 0;
	return {
		top: a,
		left: o,
		right: o + r,
		bottom: a + i,
		width: r,
		height: i
	};
}
function dz(e, t) {
	if (fz(e) && e.open === !1) return !1;
	let { overflow: n, overflowX: r, overflowY: i } = getComputedStyle(e);
	return n === "visible" && r === "visible" && i === "visible";
}
function fz(e) {
	return e.tagName === "DETAILS";
}
function pz(e, t = e.getBoundingClientRect(), n = 0) {
	let r = t, { ownerDocument: i } = e, a = i.defaultView ?? window, o = e.parentElement;
	for (; o && o !== i.documentElement;) {
		if (!dz(o)) {
			let e = o.getBoundingClientRect(), t = n * (e.bottom - e.top), i = n * (e.right - e.left), a = n * (e.bottom - e.top), s = n * (e.right - e.left);
			r = {
				top: Math.max(r.top, e.top - t),
				right: Math.min(r.right, e.right + i),
				bottom: Math.min(r.bottom, e.bottom + a),
				left: Math.max(r.left, e.left - s),
				width: 0,
				height: 0
			}, r.width = r.right - r.left, r.height = r.bottom - r.top;
		}
		o = o.parentElement;
	}
	let s = a.visualViewport, c = s?.offsetTop ?? 0, l = s?.offsetLeft ?? 0, u = s?.width ?? a.innerWidth, d = s?.height ?? a.innerHeight, f = n * d, p = n * u;
	return r = {
		top: Math.max(r.top, c - f),
		right: Math.min(r.right, l + u + p),
		bottom: Math.min(r.bottom, c + d + f),
		left: Math.max(r.left, l - p),
		width: 0,
		height: 0
	}, r.width = r.right - r.left, r.height = r.bottom - r.top, r.width < 0 && (r.width = 0), r.height < 0 && (r.height = 0), r;
}
function mz(e) {
	return {
		x: e.clientX,
		y: e.clientY
	};
}
var hz = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
function gz(e = document, t = /* @__PURE__ */ new Set()) {
	if (t.has(e)) return [];
	t.add(e);
	let n = [e];
	for (let r of Array.from(e.querySelectorAll("iframe, frame"))) try {
		let e = r.contentDocument;
		e && !t.has(e) && n.push(...gz(e, t));
	} catch {}
	try {
		let r = e.defaultView;
		if (r && r !== window.top) {
			let i = r.parent;
			i && i.document && i.document !== e && n.push(...gz(i.document, t));
		}
	} catch {}
	return n;
}
function _z() {
	return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
function vz() {
	let e = _z() ? window.visualViewport : null;
	return {
		x: e?.offsetLeft ?? 0,
		y: e?.offsetTop ?? 0
	};
}
function yz(e) {
	return !e || !iz(e) ? !1 : e instanceof az(e).ShadowRoot;
}
function bz(e) {
	if (e && iz(e)) {
		let t = e.getRootNode();
		if (yz(t) || t instanceof Document) return t;
	}
	return lz(e);
}
function xz(e) {
	return e.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Sz(e) {
	let t = "input, textarea, select, canvas, [contenteditable]", n = e.cloneNode(!0), r = Array.from(e.querySelectorAll(t));
	return Array.from(n.querySelectorAll(t)).forEach((e, t) => {
		let n = r[t];
		Cz(e) && Cz(n) && (e.type !== "file" && (e.value = n.value), e.type === "radio" && e.name && (e.name = `Cloned__${e.name}`)), wz(e) && wz(n) && n.width > 0 && n.height > 0 && e.getContext("2d")?.drawImage(n, 0, 0);
	}), n;
}
function Cz(e) {
	return "value" in e;
}
function wz(e) {
	return e.tagName === "CANVAS";
}
function Tz(e, { x: t, y: n }) {
	let r = e.elementFromPoint(t, n);
	if (Ez(r)) {
		let { contentDocument: e } = r;
		if (e) {
			let { left: i, top: a } = r.getBoundingClientRect();
			return Tz(e, {
				x: t - i,
				y: n - a
			});
		}
	}
	return r;
}
function Ez(e) {
	return e?.tagName === "IFRAME";
}
var Dz = /* @__PURE__ */ new WeakMap();
function Oz(e) {
	return e.closest("\n    input:not([disabled]),\n    select:not([disabled]),\n    textarea:not([disabled]),\n    button:not([disabled]),\n    a[href],\n    [contenteditable]:not([contenteditable=\"false\"])\n  ");
}
var kz = class {
	constructor() {
		this.entries = /* @__PURE__ */ new Set(), this.clear = () => {
			for (let e of this.entries) {
				let [t, { type: n, listener: r, options: i }] = e;
				t.removeEventListener(n, r, i);
			}
			this.entries.clear();
		};
	}
	bind(e, t) {
		let n = Array.isArray(e) ? e : [e], r = Array.isArray(t) ? t : [t], i = [];
		for (let e of n) for (let t of r) {
			let { type: n, listener: r, options: a } = t, o = [e, t];
			e.addEventListener(n, r, a), this.entries.add(o), i.push(o);
		}
		let a = this.entries;
		return function() {
			for (let e of i) {
				let [t, { type: n, listener: r, options: i }] = e;
				t.removeEventListener(n, r, i), a.delete(e);
			}
		};
	}
};
function Az(e) {
	let t = e?.ownerDocument.defaultView;
	if (t && t.self !== t.parent) return t.frameElement;
}
function jz(e) {
	let t = /* @__PURE__ */ new Set(), n = Az(e);
	for (; n;) t.add(n), n = Az(n);
	return t;
}
function Mz(e, t) {
	let n = setTimeout(e, t);
	return () => clearTimeout(n);
}
function Nz(e, t) {
	let n = () => performance.now(), r, i;
	return function(...a) {
		let o = this;
		i ? (r?.(), r = Mz(() => {
			e.apply(o, a), i = n();
		}, t - (n() - i))) : (e.apply(o, a), i = n());
	};
}
function Pz(e, t) {
	return e === t ? !0 : !e || !t ? !1 : e.top == t.top && e.left == t.left && e.right == t.right && e.bottom == t.bottom;
}
function Fz(e, t = e.getBoundingClientRect()) {
	let { width: n, height: r } = pz(e, t);
	return n > 0 && r > 0;
}
var Iz = typeof ResizeObserver < "u" ? ResizeObserver : class {
	observe() {}
	unobserve() {}
	disconnect() {}
}, Lz, Rz = class extends Iz {
	constructor(e) {
		super((t) => {
			Q(this, Lz) ? e(t, this) : QR(this, Lz, !0);
		}), ZR(this, Lz, !1);
	}
};
Lz = /* @__PURE__ */ new WeakMap();
var zz = Array.from({ length: 100 }, (e, t) => t / 100), Bz = 75, Vz, Hz, Uz, Wz, Gz, Kz, qz, Jz, Yz, Xz, Zz, Qz = class {
	constructor(e, t, n = {
		debug: !1,
		skipInitial: !1
	}) {
		this.element = e, this.callback = t, ZR(this, Yz), this.disconnect = () => {
			var e, t, n;
			QR(this, qz, !0), (e = Q(this, Uz)) == null || e.disconnect(), (t = Q(this, Wz)) == null || t.disconnect(), Q(this, Gz).disconnect(), (n = Q(this, Kz)) == null || n.remove();
		}, ZR(this, Vz, !0), ZR(this, Hz), ZR(this, Uz), ZR(this, Wz), ZR(this, Gz), ZR(this, Kz), ZR(this, qz, !1), ZR(this, Jz, Nz(() => {
			var e;
			let { element: t } = this;
			if ((e = Q(this, Wz)) == null || e.disconnect(), Q(this, qz) || !Q(this, Vz) || !t.isConnected) return;
			let n = t.ownerDocument ?? document, { innerHeight: r, innerWidth: i } = n.defaultView ?? window, a = t.getBoundingClientRect(), { top: o, left: s, bottom: c, right: l } = pz(t, a), u = -Math.floor(o), d = -Math.floor(s), f = `${u}px ${-Math.floor(i - l)}px ${-Math.floor(r - c)}px ${d}px`;
			this.boundingClientRect = a, QR(this, Wz, new IntersectionObserver((e) => {
				let [n] = e, { intersectionRect: r } = n;
				(n.intersectionRatio === 1 ? vI.intersectionRatio(r, pz(t)) : n.intersectionRatio) !== 1 && Q(this, Jz).call(this);
			}, {
				threshold: zz,
				rootMargin: f,
				root: n
			})), Q(this, Wz).observe(t), $R(this, Yz, Xz).call(this);
		}, Bz)), this.boundingClientRect = e.getBoundingClientRect(), QR(this, Vz, Fz(e, this.boundingClientRect));
		let r = !0;
		this.callback = (e) => {
			r && (r = !1, n.skipInitial) || t(e);
		};
		let i = e.ownerDocument;
		n?.debug && (QR(this, Kz, document.createElement("div")), Q(this, Kz).style.background = "rgba(0,0,0,0.15)", Q(this, Kz).style.position = "fixed", Q(this, Kz).style.pointerEvents = "none", i.body.appendChild(Q(this, Kz))), QR(this, Gz, new IntersectionObserver((t) => {
			var n, r;
			let { boundingClientRect: i, isIntersecting: a } = t[t.length - 1], { width: o, height: s } = i, c = Q(this, Vz);
			QR(this, Vz, a), (o || s) && (c && !a ? ((n = Q(this, Wz)) == null || n.disconnect(), this.callback(null), (r = Q(this, Uz)) == null || r.disconnect(), QR(this, Uz, void 0), Q(this, Kz) && (Q(this, Kz).style.visibility = "hidden")) : Q(this, Jz).call(this), a && !Q(this, Uz) && (QR(this, Uz, new Rz(Q(this, Jz))), Q(this, Uz).observe(e)));
		}, {
			threshold: zz,
			root: i
		})), Q(this, Vz) && !n.skipInitial && this.callback(this.boundingClientRect), Q(this, Gz).observe(e);
	}
};
Vz = /* @__PURE__ */ new WeakMap(), Hz = /* @__PURE__ */ new WeakMap(), Uz = /* @__PURE__ */ new WeakMap(), Wz = /* @__PURE__ */ new WeakMap(), Gz = /* @__PURE__ */ new WeakMap(), Kz = /* @__PURE__ */ new WeakMap(), qz = /* @__PURE__ */ new WeakMap(), Jz = /* @__PURE__ */ new WeakMap(), Yz = /* @__PURE__ */ new WeakSet(), Xz = function() {
	Q(this, qz) || ($R(this, Yz, Zz).call(this), Pz(this.boundingClientRect, Q(this, Hz)) || (this.callback(this.boundingClientRect), QR(this, Hz, this.boundingClientRect)));
}, Zz = function() {
	if (Q(this, Kz)) {
		let { top: e, left: t, width: n, height: r } = pz(this.element);
		Q(this, Kz).style.overflow = "hidden", Q(this, Kz).style.visibility = "visible", Q(this, Kz).style.top = `${Math.floor(e)}px`, Q(this, Kz).style.left = `${Math.floor(t)}px`, Q(this, Kz).style.width = `${Math.floor(n)}px`, Q(this, Kz).style.height = `${Math.floor(r)}px`;
	}
};
var $z = /* @__PURE__ */ new WeakMap(), eB = /* @__PURE__ */ new WeakMap();
function tB(e, t) {
	let n = $z.get(e);
	return n ||= {
		disconnect: new Qz(e, (t) => {
			let n = $z.get(e);
			n && n.callbacks.forEach((e) => e(t));
		}, { skipInitial: !0 }).disconnect,
		callbacks: /* @__PURE__ */ new Set()
	}, n.callbacks.add(t), $z.set(e, n), () => {
		n.callbacks.delete(t), n.callbacks.size === 0 && ($z.delete(e), n.disconnect());
	};
}
function nB(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e) {
		let e = tB(r, t);
		n.add(e);
	}
	return () => n.forEach((e) => e());
}
function rB(e, t) {
	let n = e.ownerDocument;
	if (!eB.has(n)) {
		let e = new AbortController(), t = /* @__PURE__ */ new Set();
		document.addEventListener("scroll", (e) => t.forEach((t) => t(e)), {
			capture: !0,
			passive: !0,
			signal: e.signal
		}), eB.set(n, {
			disconnect: () => e.abort(),
			listeners: t
		});
	}
	let { listeners: r, disconnect: i } = eB.get(n) ?? {};
	return !r || !i ? () => {} : (r.add(t), () => {
		r.delete(t), r.size === 0 && (i(), eB.delete(n));
	});
}
var iB, aB, oB, sB, cB = class {
	constructor(e, t, n) {
		this.callback = t, ZR(this, iB), ZR(this, aB, !1), ZR(this, oB), ZR(this, sB, Nz((e) => {
			if (!Q(this, aB) && e.target && "contains" in e.target && typeof e.target.contains == "function") {
				for (let t of Q(this, oB)) if (e.target.contains(t)) {
					this.callback(Q(this, iB).boundingClientRect);
					break;
				}
			}
		}, Bz));
		let r = jz(e), i = nB(r, t), a = rB(e, Q(this, sB));
		QR(this, oB, r), QR(this, iB, new Qz(e, t, n)), this.disconnect = () => {
			Q(this, aB) || (QR(this, aB, !0), i(), a(), Q(this, iB).disconnect());
		};
	}
};
iB = /* @__PURE__ */ new WeakMap(), aB = /* @__PURE__ */ new WeakMap(), oB = /* @__PURE__ */ new WeakMap(), sB = /* @__PURE__ */ new WeakMap();
function lB(e) {
	return "showPopover" in e && "hidePopover" in e && typeof e.showPopover == "function" && typeof e.hidePopover == "function";
}
function uB(e) {
	try {
		lB(e) && e.isConnected && e.hasAttribute("popover") && !e.matches(":popover-open") && e.showPopover();
	} catch {}
}
var dB = class {
	constructor(e) {
		this.scheduler = e, this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set(), this.flush = () => {
			let { tasks: e, resolvers: t } = this;
			this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set();
			for (let t of e) t();
			for (let e of t) e();
		};
	}
	schedule(e) {
		return this.tasks.add(e), this.pending || (this.pending = !0, this.scheduler(this.flush)), new Promise((e) => this.resolvers.add(e));
	}
}, fB = new dB((e) => {
	typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : e();
}), pB = new dB((e) => setTimeout(e, 50)), mB = /* @__PURE__ */ new Map(), hB = mB.clear.bind(mB);
function gB(e, t = !1) {
	if (!t) return _B(e);
	let n = mB.get(e);
	return n || (n = _B(e), mB.set(e, n), pB.schedule(hB), n);
}
function _B(e) {
	return az(e).getComputedStyle(e);
}
function vB(e) {
	return !hz || !e ? !1 : e === lz(e).scrollingElement;
}
function yB(e) {
	let t = az(e), n = vB(e), r = n ? uz(e) : nz(e), i = t.visualViewport, a = n ? {
		height: i?.height ?? t.innerHeight,
		width: i?.width ?? t.innerWidth
	} : {
		height: e.clientHeight,
		width: e.clientWidth
	}, o = e.scrollWidth - a.width, s = gB(e, !0), c = n ? s.direction === "rtl" : bB(s), l = {
		current: {
			x: e.scrollLeft,
			y: e.scrollTop
		},
		min: {
			x: c ? -o : 0,
			y: 0
		},
		max: {
			x: c ? 0 : o,
			y: e.scrollHeight - a.height
		}
	};
	return {
		rect: r,
		position: l,
		isTop: l.current.y <= l.min.y,
		isLeft: l.current.x <= l.min.x,
		isBottom: l.current.y >= l.max.y,
		isRight: l.current.x >= l.max.x
	};
}
function bB(e) {
	let { direction: t, display: n, writingMode: r } = e, i = r === "vertical-lr" || r === "vertical-rl" || r === "sideways-lr" || r === "sideways-rl", a = i ? r === "vertical-rl" || r === "sideways-rl" : t === "rtl";
	if (n !== "flex" && n !== "inline-flex") return a;
	let { flexDirection: o, flexWrap: s } = e, c = o === "row" || o === "row-reverse";
	return a !== ((i ? !c : c) ? o === "row-reverse" || o === "column-reverse" : s === "wrap-reverse");
}
function xB(e, t, n = yB(e)) {
	let { isTop: r, isBottom: i, isLeft: a, isRight: o, position: s } = n, { x: c, y: l } = t ?? {
		x: 0,
		y: 0
	}, u = !r && s.current.y + l > s.min.y, d = !i && s.current.y + l < s.max.y, f = !a && s.current.x + c > s.min.x, p = !o && s.current.x + c < s.max.x;
	return {
		top: u,
		bottom: d,
		left: f,
		right: p,
		x: f || p,
		y: u || d
	};
}
function SB(e, t = gB(e, !0)) {
	return t.position === "fixed" || t.position === "sticky";
}
function CB(e, t = gB(e, !0)) {
	let n = /(auto|scroll|overlay)/;
	return [
		"overflow",
		"overflowX",
		"overflowY"
	].some((e) => {
		let r = t[e];
		return typeof r == "string" && n.test(r);
	});
}
var wB = {
	excludeElement: !0,
	escapeShadowDOM: !0
};
function TB(e, t = wB) {
	let { limit: n, excludeElement: r, escapeShadowDOM: i } = t, a = /* @__PURE__ */ new Set();
	function o(t) {
		if (n != null && a.size >= n || !t) return a;
		if (oz(t) && t.scrollingElement != null && !a.has(t.scrollingElement)) return a.add(t.scrollingElement), a;
		if (i && yz(t)) return o(t.host);
		if (!sz(t)) return cz(t) ? o(t.parentElement) : a;
		if (a.has(t)) return a;
		let s = gB(t, !0);
		if (r && t === e || CB(t, s) && a.add(t), SB(t, s)) {
			let { scrollingElement: e } = t.ownerDocument;
			return e && a.add(e), a;
		}
		return o(t.parentNode);
	}
	return e ? o(e) : a;
}
function EB(e, t = window.frameElement) {
	let n = {
		x: 0,
		y: 0,
		scaleX: 1,
		scaleY: 1
	};
	if (!e) return n;
	let r = Az(e);
	for (; r;) {
		if (r === t) return n;
		let e = nz(r), { x: i, y: a } = DB(r, e);
		n.x += e.left, n.y += e.top, n.scaleX *= i, n.scaleY *= a, r = Az(r);
	}
	return n;
}
function DB(e, t = nz(e)) {
	let n = Math.round(t.width), r = Math.round(t.height);
	if (sz(e)) return {
		x: n / e.offsetWidth,
		y: r / e.offsetHeight
	};
	let i = gB(e, !0);
	return {
		x: (parseFloat(i.width) || n) / n,
		y: (parseFloat(i.height) || r) / r
	};
}
function OB(e) {
	if (!e || e === "none") return null;
	let t = e.split(" "), n = parseFloat(t[0]), r = parseFloat(t[1]);
	return isNaN(n) && isNaN(r) ? null : {
		x: isNaN(n) ? r : n,
		y: isNaN(r) ? n : r
	};
}
function kB(e) {
	if (!e || e === "none") return null;
	let [t, n, r = "0"] = e.split(" "), i = {
		x: parseFloat(t),
		y: parseFloat(n),
		z: parseInt(r, 10)
	};
	return isNaN(i.x) && isNaN(i.y) ? null : {
		x: isNaN(i.x) ? 0 : i.x,
		y: isNaN(i.y) ? 0 : i.y,
		z: isNaN(i.z) ? 0 : i.z
	};
}
function AB(e) {
	let { scale: t, transform: n, translate: r } = e, i = OB(t), a = kB(r), o = jB(n);
	if (!o && !i && !a) return null;
	let s = {
		x: i?.x ?? 1,
		y: i?.y ?? 1
	}, c = {
		x: a?.x ?? 0,
		y: a?.y ?? 0
	}, l = {
		x: o?.x ?? 0,
		y: o?.y ?? 0,
		scaleX: o?.scaleX ?? 1,
		scaleY: o?.scaleY ?? 1
	};
	return {
		x: c.x + l.x,
		y: c.y + l.y,
		z: a?.z ?? 0,
		scaleX: s.x * l.scaleX,
		scaleY: s.y * l.scaleY
	};
}
function jB(e) {
	if (e.startsWith("matrix3d(")) {
		let t = e.slice(9, -1).split(/, /);
		return {
			x: +t[12],
			y: +t[13],
			scaleX: +t[0],
			scaleY: +t[5]
		};
	}
	if (e.startsWith("matrix(")) {
		let t = e.slice(7, -1).split(/, /);
		return {
			x: +t[4],
			y: +t[5],
			scaleX: +t[0],
			scaleY: +t[3]
		};
	}
	return null;
}
var MB = /* @__PURE__ */ ((e) => (e[e.Idle = 0] = "Idle", e[e.Forward = 1] = "Forward", e[e.Reverse = -1] = "Reverse", e))(MB || {}), NB = {
	x: .2,
	y: .2
}, PB = {
	x: 10,
	y: 10
};
function FB(e, t, n, r = 25, i = NB, a = PB, o = yB(e)) {
	let { x: s, y: c } = t, { rect: l, isTop: u, isBottom: d, isLeft: f, isRight: p } = o, m = EB(e), h = AB(gB(e, !0)), g = h !== null && h?.scaleX < 0, _ = h !== null && h?.scaleY < 0, v = new vI(l.left * m.scaleX + m.x, l.top * m.scaleY + m.y, l.width * m.scaleX, l.height * m.scaleY), y = {
		x: 0,
		y: 0
	}, b = {
		x: 0,
		y: 0
	}, x = {
		height: v.height * i.y,
		width: v.width * i.x
	};
	return x.height > 0 && (!u || _ && !d) && c <= v.top + x.height && n?.y !== 1 && s >= v.left - a.x && s <= v.right + a.x ? (y.y = _ ? 1 : -1, b.y = r * Math.abs((v.top + x.height - c) / x.height)) : x.height > 0 && (!d || _ && !u) && c >= v.bottom - x.height && n?.y !== -1 && s >= v.left - a.x && s <= v.right + a.x && (y.y = _ ? -1 : 1, b.y = r * Math.abs((v.bottom - x.height - c) / x.height)), x.width > 0 && (!p || g && !f) && s >= v.right - x.width && n?.x !== -1 && c >= v.top - a.y && c <= v.bottom + a.y ? (y.x = g ? -1 : 1, b.x = r * Math.abs((v.right - x.width - s) / x.width)) : x.width > 0 && (!f || g && !p) && s <= v.left + x.width && n?.x !== 1 && c >= v.top - a.y && c <= v.bottom + a.y && (y.x = g ? 1 : -1, b.x = r * Math.abs((v.left + x.width - s) / x.width)), {
		direction: y,
		speed: b
	};
}
function IB(e, { block: t = "nearest", inline: n = "nearest" } = {}) {
	if (!sz(e)) return;
	let r = TB(e), i = [];
	for (let a of r) {
		if (!sz(a)) continue;
		let { top: r, left: o } = RB(e, a), s = r, c = o;
		for (let e of i) s -= e.scrollTop, c -= e.scrollLeft;
		if (t !== "none") {
			let n = s < a.scrollTop;
			n !== s + e.offsetHeight > a.scrollTop + a.clientHeight && (a.scrollTop = t === "center" ? s - a.clientHeight / 2 + e.offsetHeight / 2 : n ? s : s + e.offsetHeight - a.clientHeight);
		}
		if (n !== "none") {
			let t = c < a.scrollLeft;
			t !== c + e.offsetWidth > a.scrollLeft + a.clientWidth && (a.scrollLeft = n === "center" ? c - a.clientWidth / 2 + e.offsetWidth / 2 : t ? c : c + e.offsetWidth - a.clientWidth);
		}
		i.push(a);
	}
}
function LB(e) {
	let t = 0, n = 0, r = e;
	for (; r;) {
		t += r.offsetTop, n += r.offsetLeft;
		let e = r.offsetParent;
		if (!sz(e)) break;
		t += e.clientTop, n += e.clientLeft, r = e;
	}
	return {
		top: t,
		left: n
	};
}
function RB(e, t) {
	let n = LB(e), r = LB(t);
	return {
		top: n.top - r.top - t.clientTop,
		left: n.left - r.left - t.clientLeft
	};
}
function zB(e, t, n) {
	let { scaleX: r, scaleY: i, x: a, y: o } = t, s = e.left + a + (1 - r) * parseFloat(n), c = e.top + o + (1 - i) * parseFloat(n.slice(n.indexOf(" ") + 1)), l = r ? e.width * r : e.width, u = i ? e.height * i : e.height;
	return {
		width: l,
		height: u,
		top: c,
		right: s + l,
		bottom: c + u,
		left: s
	};
}
function BB(e, t, n) {
	let { scaleX: r, scaleY: i, x: a, y: o } = t, s = e.left - a - (1 - r) * parseFloat(n), c = e.top - o - (1 - i) * parseFloat(n.slice(n.indexOf(" ") + 1)), l = r ? e.width / r : e.width, u = i ? e.height / i : e.height;
	return {
		width: l,
		height: u,
		top: c,
		right: s + l,
		bottom: c + u,
		left: s
	};
}
function VB({ element: e, keyframes: t, options: n }) {
	return e.animate(t, n).finished;
}
var HB = new dB((e) => setTimeout(e, 0)), UB = /* @__PURE__ */ new Map(), WB = UB.clear.bind(UB);
function GB(e) {
	let t = e.ownerDocument, n = UB.get(t);
	if (n) return n;
	n = t.getAnimations(), UB.set(t, n), HB.schedule(WB);
	let r = n.filter((t) => ez(t.effect) && t.effect.target === e);
	return UB.set(e, r), n;
}
function KB(e, t) {
	let n = GB(e).filter((e) => {
		if (ez(e.effect)) {
			let { target: n } = e.effect;
			if ((n && t.isValidTarget?.call(t, n)) ?? !0) return e.effect.getKeyframes().some((e) => {
				for (let n of t.properties) if (e[n]) return !0;
			});
		}
	}).map((e) => {
		let { effect: t, currentTime: n } = e, r = t?.getComputedTiming().duration;
		if (!(e.pending || e.playState === "finished") && typeof r == "number" && typeof n == "number" && n < r) return e.currentTime = r, () => {
			e.currentTime = n;
		};
	});
	if (n.length > 0) return () => n.forEach((e) => e?.());
}
var qB = class extends vI {
	constructor(e, t = {}) {
		let { frameTransform: n = EB(e), ignoreTransforms: r, getBoundingClientRect: i = nz } = t, a = KB(e, {
			properties: [
				"transform",
				"translate",
				"scale",
				"width",
				"height"
			],
			isValidTarget: (t) => (t !== e || _z()) && t.contains(e)
		}), o = i(e), { top: s, left: c, width: l, height: u } = o, d, f = gB(e), p = AB(f), m = {
			x: p?.scaleX ?? 1,
			y: p?.scaleY ?? 1
		}, h = JB(e, f);
		a?.(), p && (d = BB(o, p, f.transformOrigin), (r || h) && (s = d.top, c = d.left, l = d.width, u = d.height));
		let g = {
			width: d?.width ?? l,
			height: d?.height ?? u
		};
		if (h && !r && d) {
			let e = zB(d, h, f.transformOrigin);
			s = e.top, c = e.left, l = e.width, u = e.height, m.x = h.scaleX, m.y = h.scaleY;
		}
		n && (r || (c *= n.scaleX, l *= n.scaleX, s *= n.scaleY, u *= n.scaleY), c += n.x, s += n.y), super(c, s, l, u), this.scale = m, this.intrinsicWidth = g.width, this.intrinsicHeight = g.height;
	}
};
function JB(e, t) {
	let n = e.getAnimations();
	if (!n.length) return null;
	let r, i, a, o = !1;
	for (let e of n) {
		if (e.playState !== "running") continue;
		let t = ez(e.effect) ? e.effect.getKeyframes() : [], n = t[t.length - 1];
		if (!n) continue;
		let { transform: s, translate: c, scale: l } = n;
		typeof s == "string" && s && (r = s, o = !0), typeof c == "string" && c && (i = c, o = !0), typeof l == "string" && l && (a = l, o = !0);
	}
	return o ? AB({
		transform: r ?? t.transform,
		translate: i ?? t.translate,
		scale: a ?? t.scale
	}) : null;
}
function YB(e) {
	return "style" in e && typeof e.style == "object" && e.style !== null && "setProperty" in e.style && "removeProperty" in e.style && typeof e.style.setProperty == "function" && typeof e.style.removeProperty == "function";
}
var XB = class {
	constructor(e) {
		this.element = e, this.initial = /* @__PURE__ */ new Map();
	}
	set(e, t = "") {
		let { element: n } = this;
		if (YB(n)) for (let [r, i] of Object.entries(e)) {
			let e = `${t}${r}`;
			this.initial.has(e) || this.initial.set(e, n.style.getPropertyValue(e)), n.style.setProperty(e, typeof i == "string" ? i : `${i}px`);
		}
	}
	remove(e, t = "") {
		let { element: n } = this;
		if (YB(n)) for (let r of e) {
			let e = `${t}${r}`;
			n.style.removeProperty(e);
		}
	}
	reset() {
		let { element: e } = this;
		if (YB(e)) {
			for (let [t, n] of this.initial) e.style.setProperty(t, n);
			e.getAttribute("style") === "" && e.removeAttribute("style");
		}
	}
};
function ZB(e) {
	return e ? e instanceof az(e).Element || iz(e) && e.nodeType === Node.ELEMENT_NODE : !1;
}
function QB(e) {
	if (!e) return !1;
	let { KeyboardEvent: t } = az(e.target);
	return e instanceof t;
}
function $B(e) {
	if (!e) return !1;
	let { PointerEvent: t } = az(e.target);
	return e instanceof t;
}
function eV(e) {
	if (!ZB(e)) return !1;
	let { tagName: t } = e;
	return t === "INPUT" || t === "TEXTAREA" || tV(e);
}
function tV(e) {
	return e.hasAttribute("contenteditable") && e.getAttribute("contenteditable") !== "false";
}
var nV = {};
function rV(e) {
	let t = nV[e] == null ? 0 : nV[e] + 1;
	return nV[e] = t, `${e}-${t}`;
}
// ../../node_modules/.pnpm/@dnd-kit+collision@0.5.3/node_modules/@dnd-kit/collision/dist/index.js
var iV = ({ dragOperation: e, droppable: t }) => {
	let n = e.position.current;
	if (!n) return null;
	let { id: r } = t;
	return t.shape && t.shape.containsPoint(n) ? {
		id: r,
		value: 1 / _I.distance(t.shape.center, n),
		type: sR.PointerIntersection,
		priority: oR.High
	} : null;
}, aV = ({ dragOperation: e, droppable: t }) => {
	let { shape: n } = e;
	if (!t.shape || !n?.current) return null;
	let r = n.current.intersectionArea(t.shape);
	if (r) {
		let { position: i } = e, a = _I.distance(t.shape.center, i.current), o = r / (n.current.area + t.shape.area - r) / a;
		return {
			id: t.id,
			value: o,
			type: sR.ShapeIntersection,
			priority: oR.Normal
		};
	}
	return null;
}, oV = (e) => iV(e) ?? aV(e), sV = Object.create, cV = Object.defineProperty, lV = Object.defineProperties, uV = Object.getOwnPropertyDescriptor, dV = Object.getOwnPropertyDescriptors, fV = Object.getOwnPropertySymbols, pV = Object.prototype.hasOwnProperty, mV = Object.prototype.propertyIsEnumerable, hV = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), gV = (e) => {
	throw TypeError(e);
}, _V = (e, t, n) => t in e ? cV(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, vV = (e, t) => {
	for (var n in t ||= {}) pV.call(t, n) && _V(e, n, t[n]);
	if (fV) for (var n of fV(t)) mV.call(t, n) && _V(e, n, t[n]);
	return e;
}, yV = (e, t) => lV(e, dV(t)), bV = (e, t) => cV(e, "name", {
	value: t,
	configurable: !0
}), xV = (e, t) => {
	var n = {};
	for (var r in e) pV.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && fV) for (var r of fV(e)) t.indexOf(r) < 0 && mV.call(e, r) && (n[r] = e[r]);
	return n;
}, SV = (e) => [
	,
	,
	,
	sV(e?.[hV("metadata")] ?? null)
], CV = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], wV = (e) => e !== void 0 && typeof e != "function" ? gV("Function expected") : e, TV = (e, t, n, r, i) => ({
	kind: CV[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? gV("Already initialized") : i.push(wV(e || null))
}), EV = (e, t) => _V(t, hV("metadata"), e[3]), DV = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, OV = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = CV[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && uV(d < 4 ? i : {
		get [n]() {
			return $(this, a);
		},
		set [n](e) {
			return MV(this, a, e);
		}
	}, n));
	d ? p && d < 4 && bV(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : bV(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = TV(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => AV(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? $ : NV)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => MV(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? wV(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? gV("Object expected") : (wV(o = s.get) && (v.get = o), wV(o = s.set) && (v.set = o), wV(o = s.init) && g.unshift(o));
	return d || EV(e, i), v && cV(i, n, v), p ? d ^ 4 ? a : v : i;
}, kV = (e, t, n) => t.has(e) || gV("Cannot " + n), AV = (e, t) => Object(t) === t ? e.has(t) : gV("Cannot use the \"in\" operator on this value"), $ = (e, t, n) => (kV(e, t, "read from private field"), n ? n.call(e) : t.get(e)), jV = (e, t, n) => t.has(e) ? gV("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), MV = (e, t, n, r) => (kV(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), NV = (e, t, n) => (kV(e, t, "access private method"), n), PV = {
	role: "button",
	roleDescription: "draggable"
}, FV = "dnd-kit-description", IV = "dnd-kit-announcement", LV = { draggable: "To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel." }, RV = {
	dragstart({ operation: { source: e } }) {
		if (e) return `Picked up draggable item ${e.id}.`;
	},
	dragover({ operation: { source: e, target: t } }) {
		if (e && e.id !== t?.id) return t ? `Draggable item ${e.id} was moved over droppable target ${t.id}.` : `Draggable item ${e.id} is no longer over a droppable target.`;
	},
	dragend({ operation: { source: e, target: t }, canceled: n }) {
		if (e) return n ? `Dragging was cancelled. Draggable item ${e.id} was dropped.` : t ? `Draggable item ${e.id} was dropped over droppable target ${t.id}` : `Draggable item ${e.id} was dropped.`;
	}
};
function zV(e) {
	let t = e.tagName.toLowerCase();
	return [
		"input",
		"select",
		"textarea",
		"a",
		"button"
	].includes(t);
}
function BV(e) {
	return (e.getAttribute("role") ?? "button") === "button";
}
function VV(e, t) {
	let n = document.createElement("div");
	return n.id = e, n.style.setProperty("display", "none"), n.textContent = t, n;
}
function HV(e) {
	let t = document.createElement("div");
	return t.id = e, t.setAttribute("role", "status"), t.setAttribute("aria-live", "polite"), t.setAttribute("aria-atomic", "true"), t.style.setProperty("position", "fixed"), t.style.setProperty("width", "1px"), t.style.setProperty("height", "1px"), t.style.setProperty("margin", "-1px"), t.style.setProperty("border", "0"), t.style.setProperty("padding", "0"), t.style.setProperty("overflow", "hidden"), t.style.setProperty("clip", "rect(0 0 0 0)"), t.style.setProperty("clip-path", "inset(100%)"), t.style.setProperty("white-space", "nowrap"), t;
}
var UV = ["dragover", "dragmove"], WV = class extends cL {
	constructor(e, t) {
		super(e);
		let { id: n, idPrefix: { description: r = FV, announcement: i = IV } = {}, announcements: a = RV, screenReaderInstructions: o = LV, debounce: s = 500 } = t ?? {}, c = n ? `${r}-${n}` : rV(r), l = n ? `${i}-${n}` : rV(i), u, d, f, p, m = (e = p) => {
			f && e && f?.nodeValue !== e && (f.nodeValue = e);
		}, h = () => fB.schedule(m), g = GV(h, s), _ = Object.entries(a).map(([e, t]) => this.manager.monitor.addEventListener(e, (n, r) => {
			let i = f;
			if (!i) return;
			let a = t?.(n, r);
			a && i.nodeValue !== a && (p = a, UV.includes(e) ? g() : (h(), g.cancel()));
		})), v = () => {
			let e = [];
			u?.isConnected || (u = VV(c, o.draggable), e.push(u)), d?.isConnected || (d = HV(l), f = document.createTextNode(""), d.appendChild(f), e.push(d)), e.length > 0 && document.body.append(...e);
		}, y = /* @__PURE__ */ new Set();
		function b() {
			for (let e of y) e();
		}
		this.registerEffect(() => {
			y.clear();
			for (let e of this.manager.registry.draggables.value) {
				let t = e.handle ?? e.element;
				if (t) {
					u && d || y.add(v), zV(t) && !_z() || t.hasAttribute("tabindex") || y.add(() => t.setAttribute("tabindex", "0")), !t.hasAttribute("role") && t.tagName.toLowerCase() !== "button" && y.add(() => t.setAttribute("role", PV.role)), t.hasAttribute("aria-roledescription") || y.add(() => t.setAttribute("aria-roledescription", PV.roleDescription)), t.hasAttribute("aria-describedby") || y.add(() => t.setAttribute("aria-describedby", c));
					let n = BV(t) ? ["aria-pressed", "aria-grabbed"] : ["aria-grabbed"];
					for (let r of n) {
						let n = String(e.isDragging);
						t.getAttribute(r) !== n && y.add(() => t.setAttribute(r, n));
					}
					let r = String(e.disabled);
					t.getAttribute("aria-disabled") !== r && y.add(() => t.setAttribute("aria-disabled", r));
				}
			}
			y.size > 0 && fB.schedule(b);
		}), this.destroy = () => {
			super.destroy(), u?.remove(), d?.remove(), _.forEach((e) => e());
		};
	}
};
function GV(e, t) {
	let n, r = () => {
		clearTimeout(n), n = setTimeout(e, t);
	};
	return r.cancel = () => clearTimeout(n), r;
}
var KV = /* @__PURE__ */ new Map();
function qV(e) {
	return yz(e) ? e.host.isConnected : e.defaultView != null;
}
var JV, YV, XV, ZV, QV, $V, eH, tH, nH, rH, iH, aH, oH, sH, cH, lH, uH = class extends ($V = lL, QV = [Y], ZV = [Y], XV = [xF], YV = [xF], JV = [xF], $V) {
	constructor(e, t) {
		super(e, t), DV(eH, 5, this), jV(this, aH), jV(this, tH, DV(eH, 8, this, /* @__PURE__ */ new Map())), DV(eH, 11, this), jV(this, nH, DV(eH, 12, this, /* @__PURE__ */ new Set())), DV(eH, 15, this), jV(this, rH, /* @__PURE__ */ new Set()), jV(this, iH, /* @__PURE__ */ new Map()), this.registerEffect(NV(this, aH, oH));
	}
	register(e, t) {
		return J(() => {
			let n = new Map(this.registeredRules);
			n.set(e, t?.retain ?? !1), this.registeredRules = n;
		}), () => {
			J(() => {
				let t = new Map(this.registeredRules);
				t.delete(e), this.registeredRules = t;
			});
		};
	}
	addRoot(e) {
		return J(() => {
			let t = new Set(this.additionalRoots);
			t.add(e), this.additionalRoots = t;
		}), () => {
			J(() => {
				let t = new Set(this.additionalRoots);
				t.delete(e), this.additionalRoots = t;
			});
		};
	}
	get sourceRoot() {
		let { source: e } = this.manager.dragOperation;
		return bz(e?.element ?? null);
	}
	get targetRoot() {
		let { target: e } = this.manager.dragOperation;
		return bz(e?.element ?? null);
	}
	get roots() {
		let { status: e } = this.manager.dragOperation;
		if (e.initializing || e.initialized) {
			let e = [this.sourceRoot, this.targetRoot].filter((e) => e != null);
			return /* @__PURE__ */ new Set([...e, ...this.additionalRoots]);
		}
		return /* @__PURE__ */ new Set();
	}
	destroy() {
		for (let e of $(this, iH).values()) for (let t of e.values()) t();
		$(this, iH).clear(), $(this, rH).clear(), super.destroy();
	}
};
eH = SV($V), tH = /* @__PURE__ */ new WeakMap(), nH = /* @__PURE__ */ new WeakMap(), rH = /* @__PURE__ */ new WeakMap(), iH = /* @__PURE__ */ new WeakMap(), aH = /* @__PURE__ */ new WeakSet(), oH = function() {
	let { roots: e, registeredRules: t } = this;
	for (let t of e) $(this, rH).add(t);
	let n = /* @__PURE__ */ new Map();
	for (let r of $(this, rH)) {
		let i = e.has(r);
		if (!i && !qV(r)) $(this, rH).delete(r);
		else for (let [e, a] of t) {
			if (!i && !a) continue;
			let t = n.get(r);
			t || (t = /* @__PURE__ */ new Set(), n.set(r, t)), t.add(e);
		}
	}
	for (let [e, t] of $(this, iH)) {
		let r = n.get(e);
		for (let [e, n] of t) r?.has(e) || (n(), t.delete(e));
		t.size === 0 && $(this, iH).delete(e);
	}
	for (let [e, t] of n) {
		let n = $(this, iH).get(e);
		n || (n = /* @__PURE__ */ new Map(), $(this, iH).set(e, n));
		for (let r of t) n.has(r) || n.set(r, NV(this, aH, sH).call(this, e, r));
	}
}, sH = function(e, t) {
	let n = KV.get(e);
	n || (n = /* @__PURE__ */ new Map(), KV.set(e, n));
	let r = n.get(t);
	if (!r) {
		let i = oz(e) ? NV(this, aH, cH).call(this, e, n, t) : NV(this, aH, lH).call(this, e, n, t);
		if (!i) return () => {};
		r = i, n.set(t, r);
	}
	r.refCount++;
	let i = !1;
	return () => {
		i || (i = !0, r.refCount--, r.refCount === 0 && r.cleanup());
	};
}, cH = function(e, t, n) {
	let r = e.createElement("style"), { nonce: i } = this.options ?? {};
	i && r.setAttribute("nonce", i), r.textContent = n, e.head.prepend(r);
	let a = new MutationObserver((t) => {
		for (let n of t) for (let t of Array.from(n.removedNodes)) if (t === r) {
			e.head.prepend(r);
			return;
		}
	});
	return a.observe(e.head, { childList: !0 }), {
		refCount: 0,
		cleanup: () => {
			a.disconnect(), r.remove(), t.delete(n), t.size === 0 && KV.delete(e);
		}
	};
}, lH = function(e, t, n) {
	!("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets)) && process.env.NODE_ENV !== "production" && console.error("Cannot inject styles: This browser doesn't support adoptedStyleSheets");
	let { CSSStyleSheet: r } = e.ownerDocument.defaultView ?? {};
	if (!r) return process.env.NODE_ENV !== "production" && console.error("Cannot inject styles: CSSStyleSheet constructor not available"), null;
	let i = new r();
	return i.replaceSync(n), e.adoptedStyleSheets.push(i), {
		refCount: 0,
		cleanup: () => {
			if (yz(e) && e.host?.isConnected) {
				let t = e.adoptedStyleSheets.indexOf(i);
				t !== -1 && e.adoptedStyleSheets.splice(t, 1);
			}
			t.delete(n), t.size === 0 && KV.delete(e);
		}
	};
}, OV(eH, 4, "registeredRules", QV, uH, tH), OV(eH, 4, "additionalRoots", ZV, uH, nH), OV(eH, 2, "sourceRoot", XV, uH), OV(eH, 2, "targetRoot", YV, uH), OV(eH, 2, "roots", JV, uH), EV(eH, uH), uH.configure = nL(uH);
var dH = uH, fH = class extends cL {
	constructor(e, t) {
		super(e, t), this.manager = e;
		let { cursor: n = "grabbing" } = t ?? {}, r = e.registry.plugins.get(dH)?.register(`* { cursor: ${n} !important; }`);
		if (r) {
			let e = this.destroy.bind(this);
			this.destroy = () => {
				r(), e();
			};
		}
	}
}, pH = "data-dnd-", mH = `${pH}dropping`, hH = "--dnd-", gH = `${pH}dragging`, _H = `${pH}placeholder`, vH = [
	gH,
	_H,
	"popover",
	"aria-pressed",
	"aria-grabbing"
], yH = ["view-transition-name"], bH = `
  :is(:root,:host) [${gH}] {
    position: fixed !important;
    pointer-events: none !important;
    touch-action: none;
    z-index: calc(infinity);
    will-change: translate;
    top: var(${hH}top, 0px) !important;
    left: var(${hH}left, 0px) !important;
    right: unset !important;
    bottom: unset !important;
    width: var(${hH}width, auto);
    max-width: var(${hH}width, auto);
    height: var(${hH}height, auto);
    max-height: var(${hH}height, auto);
    transform: var(${hH}transform, none) !important;
    transition: var(${hH}transition) !important;
  }

  :is(:root,:host) [${_H}] {
    transition: none;
  }

  :is(:root,:host) [${_H}='hidden'] {
    visibility: hidden;
  }

  [${gH}] * {
    pointer-events: none !important;
  }

  [${gH}]:not([${mH}]) {
    translate: var(${hH}translate) !important;
  }

  [${gH}][style*='${hH}scale'] {
    scale: var(${hH}scale) !important;
    transform-origin: var(${hH}transform-origin) !important;
  }

  @layer dnd-kit {
    :where([${gH}][popover]) {
      overflow: visible;
      background: unset;
      border: unset;
      margin: unset;
      padding: unset;
      color: inherit;

      &:is(input, button) {
        border: revert;
        background: revert;
      }
    }
  }
  [${gH}]::backdrop, [${pH}overlay]:not([${gH}]) {
    display: none;
    visibility: hidden;
  }
`.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
function xH(e, t = "hidden") {
	return J(() => {
		let { element: n, manager: r } = e;
		if (!n || !r) return;
		let i = SH(n, r.registry.droppables), a = [], o = Sz(n), { remove: s } = o;
		return CH(i, o, a), wH(o, t), o.remove = () => {
			a.forEach((e) => e()), s.call(o);
		}, o;
	});
}
function SH(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) if (r.element && (e === r.element || e.contains(r.element))) {
		let e = `${pH}${rV("dom-id")}`;
		r.element.setAttribute(e, ""), n.set(r, e);
	}
	return n;
}
function CH(e, t, n) {
	for (let [r, i] of e) {
		if (!r.element) continue;
		let e = `[${i}]`, a = t.matches(e) ? t : t.querySelector(e);
		if (r.element.removeAttribute(i), !a) continue;
		let o = r.element;
		r.proxy = a, a.removeAttribute(i), Dz.set(o, a), n.push(() => {
			Dz.delete(o), r.proxy = void 0;
		});
	}
}
function wH(e, t = "hidden") {
	e.setAttribute("inert", "true"), e.setAttribute("tab-index", "-1"), e.setAttribute("aria-hidden", "true"), e.setAttribute(_H, t);
}
function TH(e, t) {
	return e === t || Az(e) === Az(t);
}
function EH(e) {
	let { target: t } = e;
	"newState" in e && e.newState === "closed" && ZB(t) && t.hasAttribute("popover") && requestAnimationFrame(() => uB(t));
}
function DH(e) {
	return e.tagName === "TR";
}
function OH(e, t, n) {
	let r = new MutationObserver((r) => {
		let i = !1;
		for (let n of r) {
			if (n.target !== e) {
				i = !0;
				continue;
			}
			if (n.type !== "attributes") continue;
			let r = n.attributeName;
			if (r.startsWith("aria-") || vH.includes(r)) continue;
			let a = e.getAttribute(r);
			if (r === "style") {
				if (YB(e) && YB(t)) {
					let n = e.style;
					for (let e of Array.from(t.style)) n.getPropertyValue(e) === "" && t.style.removeProperty(e);
					for (let e of Array.from(n)) {
						if (yH.includes(e) || e.startsWith(hH)) continue;
						let r = n.getPropertyValue(e);
						t.style.setProperty(e, r);
					}
				}
			} else a === null ? t.removeAttribute(r) : t.setAttribute(r, a);
		}
		i && n && t.replaceChildren(...e.cloneNode(!0).childNodes);
	});
	return r.observe(e, {
		attributes: !0,
		subtree: !0,
		childList: !0
	}), r;
}
function kH(e, t, n) {
	let r = new MutationObserver((r) => {
		for (let i of r) if (i.addedNodes.length !== 0) for (let r of Array.from(i.addedNodes)) {
			if (r.contains(e) && e.nextElementSibling !== t) {
				e.insertAdjacentElement("afterend", t), uB(n);
				return;
			}
			if (r.contains(t) && t.previousElementSibling !== e) {
				t.insertAdjacentElement("beforebegin", e), uB(n);
				return;
			}
		}
		e.isConnected && t.isConnected && e.nextElementSibling !== t && (e.insertAdjacentElement("afterend", t), uB(n));
	});
	return r.observe(e.ownerDocument.body, {
		childList: !0,
		subtree: !0
	}), r;
}
function AH(e) {
	return new ResizeObserver(() => {
		var t;
		let n = new qB(e.placeholder, {
			frameTransform: e.frameTransform,
			ignoreTransforms: !0
		}), r = e.transformOrigin ?? {
			x: 1,
			y: 1
		}, i = (e.width - n.width) * r.x + e.delta.x, a = (e.height - n.height) * r.y + e.delta.y, o = vz();
		if (e.styles.set({
			width: n.width - e.widthOffset,
			height: n.height - e.heightOffset,
			top: e.top + a + o.y,
			left: e.left + i + o.x
		}, hH), (t = e.getElementMutationObserver()) == null || t.takeRecords(), DH(e.element) && DH(e.placeholder)) {
			let t = Array.from(e.element.cells), n = Array.from(e.placeholder.cells);
			e.getSavedCellWidths() || e.setSavedCellWidths(t.map((e) => e.style.width));
			for (let [e, r] of t.entries()) {
				let t = n[e];
				r.style.width = `${t.getBoundingClientRect().width}px`;
			}
		}
		let s = e.getTranslate() ?? {
			x: 0,
			y: 0
		}, c = e.left + i + o.x + s.x, l = e.top + a + o.y + s.y, u = n.width - e.widthOffset, d = n.height - e.heightOffset, f = e.frameTransform;
		e.dragOperation.shape = new vI(c * f.scaleX + f.x, l * f.scaleY + f.y, u * f.scaleX, d * f.scaleY);
	});
}
var jH = 250, MH = "ease";
function NH(e) {
	var t;
	let { animation: n } = e;
	if (typeof n == "function") {
		let t = n({
			source: e.source,
			element: e.element,
			feedbackElement: e.feedbackElement,
			placeholder: e.placeholder,
			translate: e.translate,
			moved: e.moved
		});
		Promise.resolve(t).then(() => {
			e.cleanup(), requestAnimationFrame(e.restoreFocus);
		});
		return;
	}
	let { duration: r = jH, easing: i = MH } = n ?? {};
	uB(e.feedbackElement);
	let [, a] = tz(e.feedbackElement, (e) => "translate" in e) ?? [];
	a?.pause();
	let o = e.placeholder ?? e.element, s = { frameTransform: TH(e.feedbackElement, o) ? null : void 0 }, c = new qB(e.feedbackElement, s), l = kB(gB(e.feedbackElement).translate) ?? e.translate, u = new qB(o, s), d = vI.delta(c, u, e.alignment), f = {
		x: l.x - d.x,
		y: l.y - d.y
	}, p = Math.round(c.intrinsicHeight) === Math.round(u.intrinsicHeight) ? {} : {
		minHeight: [`${c.intrinsicHeight}px`, `${u.intrinsicHeight}px`],
		maxHeight: [`${c.intrinsicHeight}px`, `${u.intrinsicHeight}px`]
	}, m = Math.round(c.intrinsicWidth) === Math.round(u.intrinsicWidth) ? {} : {
		minWidth: [`${c.intrinsicWidth}px`, `${u.intrinsicWidth}px`],
		maxWidth: [`${c.intrinsicWidth}px`, `${u.intrinsicWidth}px`]
	};
	e.styles.set({ transition: e.transition }, hH), e.feedbackElement.setAttribute(mH, ""), (t = e.getElementMutationObserver()) == null || t.takeRecords(), VB({
		element: e.feedbackElement,
		keyframes: yV(vV(vV({}, p), m), { translate: [`${l.x}px ${l.y}px 0`, `${f.x}px ${f.y}px 0`] }),
		options: {
			duration: xz(az(e.feedbackElement)) ? 0 : e.moved || e.feedbackElement !== e.element ? r : 0,
			easing: i
		}
	}).then(() => {
		e.feedbackElement.removeAttribute(mH), a?.finish(), e.cleanup(), requestAnimationFrame(e.restoreFocus);
	});
}
var PH, FH, IH, LH, RH, zH, BH, VH = class extends (FH = cL, PH = [Y], FH) {
	constructor(e, t) {
		super(e, t), jV(this, RH), jV(this, LH, DV(IH, 8, this)), DV(IH, 11, this), this.state = {
			initial: {},
			current: {}
		};
		let n = e.registry.plugins.get(dH), r = n?.register(bH, { retain: !0 });
		if (r) {
			let e = this.destroy.bind(this);
			this.destroy = () => {
				r(), e();
			};
		}
		this.registerEffect(NV(this, RH, zH).bind(this, n)), this.registerEffect(NV(this, RH, BH));
	}
};
IH = SV(FH), LH = /* @__PURE__ */ new WeakMap(), RH = /* @__PURE__ */ new WeakSet(), zH = function(e) {
	let { overlay: t } = this;
	if (!t || !e) return;
	let n = bz(t);
	if (n) return e.addRoot(n);
}, BH = function() {
	let { state: e, manager: t, options: n } = this, { dragOperation: r } = t, { position: i, source: a, status: o } = r;
	if (o.idle) {
		e.current = {}, e.initial = {};
		return;
	}
	if (!a) return;
	let { element: s } = a, c = a.pluginConfig(VH), l = c?.feedback ?? n?.feedback ?? "default", u = typeof l == "function" ? l(a, t) : l;
	if (!s || u === "none" || !o.initialized || o.initializing) return;
	let { initial: d } = e, f = this.overlay ?? s, p = EB(f), m = EB(s), h = !TH(s, f), g = new qB(s, {
		frameTransform: h ? m : null,
		ignoreTransforms: !h
	}), _ = {
		x: m.scaleX / p.scaleX,
		y: m.scaleY / p.scaleY
	}, { width: v, height: y, top: b, left: x } = g;
	h && (v /= _.x, y /= _.y);
	let S = new XB(f), C = gB(s), { transition: w, translate: T, boxSizing: ee, paddingBlockStart: te, paddingBlockEnd: E, paddingInlineStart: D, paddingInlineEnd: O, borderInlineStartWidth: ne, borderInlineEndWidth: k, borderBlockStartWidth: re, borderBlockEndWidth: A } = C, j = w.split(",").filter((e) => !/^\s*(transform|translate|scale)\b/.test(e)).join(","), ie = AB(C), ae = C.transform, oe = u === "clone", se = ee === "content-box", ce = se ? parseInt(D) + parseInt(O) + parseInt(ne) + parseInt(k) : 0, le = se ? parseInt(te) + parseInt(E) + parseInt(re) + parseInt(A) : 0, M = u !== "move" && !this.overlay ? xH(a, oe ? "clone" : "hidden") : null, ue = J(() => QB(t.dragOperation.activatorEvent));
	if (!d.translate) {
		if (this.overlay && ie) d.translate = {
			x: ie.x,
			y: ie.y
		};
		else if (T !== "none") {
			let e = kB(T);
			e && (d.translate = e);
		}
	}
	if (!d.transformOrigin) {
		let e = J(() => i.current), t = x + (ie?.x ?? 0), n = b + (ie?.y ?? 0);
		d.transformOrigin = {
			x: (e.x - t * p.scaleX - p.x) / (v * p.scaleX),
			y: (e.y - n * p.scaleY - p.y) / (y * p.scaleY)
		};
	}
	let { transformOrigin: de } = d, fe = b * p.scaleY + p.y, pe = x * p.scaleX + p.x;
	if (!d.coordinates && (d.coordinates = {
		x: pe,
		y: fe
	}, _.x !== 1 || _.y !== 1)) {
		let { scaleX: e, scaleY: t } = m, { x: n, y: r } = de;
		d.coordinates.x += (v * e - v) * n, d.coordinates.y += (y * t - y) * r;
	}
	d.dimensions ||= {
		width: v,
		height: y
	}, d.frameTransform ||= p;
	let N = {
		x: d.coordinates.x - pe,
		y: d.coordinates.y - fe
	}, me = {
		width: (d.dimensions.width * d.frameTransform.scaleX - v * p.scaleX) * de.x,
		height: (d.dimensions.height * d.frameTransform.scaleY - y * p.scaleY) * de.y
	}, he = {
		x: N.x / p.scaleX + me.width,
		y: N.y / p.scaleY + me.height
	}, ge = {
		left: x + he.x,
		top: b + he.y
	};
	f.setAttribute(gH, "true");
	let _e = J(() => r.transform), ve = d.translate ?? {
		x: 0,
		y: 0
	}, P = _e.x * p.scaleX + ve.x, ye = _e.y * p.scaleY + ve.y, be = vz();
	S.set({
		width: v - ce,
		height: y - le,
		top: ge.top + be.y,
		left: ge.left + be.x,
		translate: `${P}px ${ye}px 0`,
		transform: this.overlay ? "none" : ae,
		transition: j ? `${j}, translate 0ms linear` : "translate 0ms linear",
		scale: h ? `${_.x} ${_.y}` : "",
		"transform-origin": `${de.x * 100}% ${de.y * 100}%`
	}, hH), M && (s.insertAdjacentElement("afterend", M), n?.rootElement && (typeof n.rootElement == "function" ? n.rootElement(a) : n.rootElement).appendChild(s)), lB(f) && (f.hasAttribute("popover") || f.setAttribute("popover", "manual"), uB(f), f.addEventListener("beforetoggle", EH));
	let xe, Se, Ce, we = AH({
		placeholder: M,
		element: s,
		feedbackElement: f,
		frameTransform: p,
		transformOrigin: de,
		width: v,
		height: y,
		top: b,
		left: x,
		widthOffset: ce,
		heightOffset: le,
		delta: he,
		styles: S,
		dragOperation: r,
		getTranslate: () => e.current.translate,
		getElementMutationObserver: () => xe,
		getSavedCellWidths: () => Ce,
		setSavedCellWidths: (e) => {
			Ce = e;
		}
	}), Te = new qB(f);
	J(() => r.shape = Te);
	let F = az(f), Ee = (e) => {
		this.manager.actions.stop({ event: e });
	}, De = xz(F);
	ue && F.addEventListener("resize", Ee), J(() => a.status) === "idle" && requestAnimationFrame(() => a.status = "dragging"), M && (we.observe(M), xe = OH(s, M, oe), Se = kH(s, M, f));
	let Oe = t.dragOperation.source?.id, ke = () => {
		if (!ue || Oe == null) return;
		let e = t.registry.draggables.get(Oe), n = e?.handle ?? e?.element;
		sz(n) && n.focus();
	}, Ae = () => {
		xe?.disconnect(), Se?.disconnect(), we.disconnect(), F.removeEventListener("resize", Ee), lB(f) && (f.removeEventListener("beforetoggle", EH), f.removeAttribute("popover")), f.removeAttribute(gH), S.reset();
		let t = () => {
			if (Ce && DH(s)) {
				let e = Array.from(s.cells);
				for (let [t, n] of e.entries()) n.style.width = Ce[t] ?? "";
			}
			a.status = "idle";
			let t = e.current.translate != null, n = r.status.dragging;
			M && (!n && t || M.parentElement !== f.parentElement) && f.isConnected && M.replaceWith(f), M?.remove();
		};
		f === this.overlay ? setTimeout(t, 0) : t();
	}, je = n?.dropAnimation, Me = this, Ne = CF(() => {
		let { transform: t, status: i } = r;
		if ((t.x || t.y || e.current.translate) && i.dragging) {
			let i = d.translate ?? {
				x: 0,
				y: 0
			}, a = {
				x: t.x / p.scaleX + i.x,
				y: t.y / p.scaleY + i.y
			}, o = e.current.translate, s = J(() => r.modifiers), c = J(() => r.shape?.current), l = n?.keyboardTransition, u = ue && !De && l !== null ? `${l?.duration ?? 250}ms ${l?.easing ?? "cubic-bezier(0.25, 1, 0.5, 1)"}` : "0ms linear";
			if (S.set({
				transition: j ? `${j}, translate ${u}` : `translate ${u}`,
				translate: `${a.x}px ${a.y}px 0`
			}, hH), xe?.takeRecords(), c && c !== Te && o && !s.length) {
				let e = _I.delta(a, o);
				r.shape = vI.from(c.boundingRectangle).translate(e.x * p.scaleX, e.y * p.scaleY);
			} else r.shape = new qB(f);
			e.current.translate = a;
		}
	}, function() {
		if (r.status.dropped) {
			this.dispose(), a.status = "dropping";
			let n = c?.dropAnimation === void 0 ? Me.dropAnimation === void 0 ? je : Me.dropAnimation : c.dropAnimation, r = e.current.translate, i = r != null;
			if (!r && s !== f && (r = {
				x: 0,
				y: 0
			}), !r || n === null) {
				Ae();
				return;
			}
			t.renderer.rendering.then(() => {
				NH({
					source: a,
					element: s,
					feedbackElement: f,
					placeholder: M,
					translate: r,
					moved: i,
					transition: w,
					alignment: a.alignment,
					styles: S,
					animation: n ?? void 0,
					getElementMutationObserver: () => xe,
					cleanup: Ae,
					restoreFocus: ke
				});
			});
		}
	});
	return () => {
		Ae(), Ne();
	};
}, OV(IH, 4, "overlay", PH, VH, LH), EV(IH, VH), VH.configure = nL(VH);
var HH = VH, UH = !0, WH = !1, GH, KH, qH = [Y], JH = MB.Forward, YH, XH, ZH;
KH = (GH = [Y], MB.Reverse);
var QH = class {
	constructor() {
		jV(this, XH, DV(YH, 8, this, UH)), DV(YH, 11, this), jV(this, ZH, DV(YH, 12, this, UH)), DV(YH, 15, this);
	}
	isLocked(e) {
		return e === MB.Idle ? !1 : e == null ? this[MB.Forward] === UH && this[MB.Reverse] === UH : this[e] === UH;
	}
	unlock(e) {
		e !== MB.Idle && (this[e] = WH);
	}
};
YH = SV(null), XH = /* @__PURE__ */ new WeakMap(), ZH = /* @__PURE__ */ new WeakMap(), OV(YH, 4, JH, qH, QH, XH), OV(YH, 4, KH, GH, QH, ZH), EV(YH, QH);
var $H = [MB.Forward, MB.Reverse], eU = class {
	constructor() {
		this.x = new QH(), this.y = new QH();
	}
	isLocked() {
		return this.x.isLocked() && this.y.isLocked();
	}
}, tU = class extends cL {
	constructor(e) {
		super(e);
		let t = FP(new eU()), n = null;
		this.signal = t, GP(() => {
			let { status: r } = e.dragOperation;
			if (!r.initialized) {
				n = null, t.value = new eU();
				return;
			}
			let { delta: i } = e.dragOperation.position;
			if (n) {
				let e = {
					x: nU(i.x, n.x),
					y: nU(i.y, n.y)
				}, r = t.peek();
				CP(() => {
					for (let t of OI) for (let n of $H) e[t] === n && r[t].unlock(n);
					t.value = r;
				});
			}
			n = i;
		});
	}
	get current() {
		return this.signal.peek();
	}
};
function nU(e, t) {
	return Math.sign(e - t);
}
var rU, iU, aU, oU, sU, cU, lU = class extends (iU = lL, rU = [Y], iU) {
	constructor(e) {
		super(e), jV(this, oU, DV(aU, 8, this, !1)), DV(aU, 11, this), jV(this, sU), jV(this, cU, () => {
			if (!$(this, sU)) return;
			let { element: e, by: t } = $(this, sU);
			t.y && (e.scrollTop += t.y), t.x && (e.scrollLeft += t.x);
		}), this.scroll = (e, t) => {
			if (this.disabled) return !1;
			let n = this.getScrollableElements();
			if (!n) return MV(this, sU, void 0), !1;
			let { position: r } = this.manager.dragOperation, i = r?.current;
			if (i) {
				let { by: r } = e ?? {}, a = r ? {
					x: uU(r.x),
					y: uU(r.y)
				} : void 0, o = a ? void 0 : this.scrollIntentTracker.current;
				if (o?.isLocked()) return !1;
				for (let e of n) {
					let n = yB(e), s = xB(e, r, n);
					if (s.x || s.y) {
						let { speed: s, direction: c } = FB(e, i, a, t?.acceleration, t?.threshold, void 0, n);
						if (o) for (let e of OI) o[e].isLocked(c[e]) && (s[e] = 0, c[e] = 0);
						if (c.x || c.y) {
							let { x: t, y: n } = r ?? c, i = t * s.x, a = n * s.y;
							if (i || a) {
								let t = $(this, sU)?.by;
								if (this.autoScrolling && t && (t.x && !i || t.y && !a)) continue;
								return MV(this, sU, {
									element: e,
									by: {
										x: i,
										y: a
									}
								}), fB.schedule($(this, cU)), !0;
							}
						}
					}
				}
			}
			return MV(this, sU, void 0), !1;
		};
		let t = null, n = null, r = yF(() => {
			let { position: n, source: r } = e.dragOperation;
			if (!n) return null;
			let i = Tz(bz(r?.element), n.current);
			return i && (t = i), i ?? t;
		}), i = yF(() => {
			let t = r.value, { documentElement: i } = lz(t);
			if (!t || t === i) {
				let { target: t } = e.dragOperation, r = t?.element;
				if (r) {
					let e = TB(r, { excludeElement: !1 });
					return n = e, e;
				}
			}
			if (t) {
				let e = TB(t, { excludeElement: !1 });
				return this.autoScrolling && n && e.size < n?.size ? n : (n = e, e);
			}
			return n = null, null;
		}, bF);
		this.getScrollableElements = () => i.value, this.scrollIntentTracker = new tU(e), this.destroy = e.monitor.addEventListener("dragmove", (t) => {
			!this.disabled && !t.defaultPrevented && QB(e.dragOperation.activatorEvent) && t.by && this.scroll({ by: t.by }) && t.preventDefault();
		});
	}
};
aU = SV(iU), oU = /* @__PURE__ */ new WeakMap(), sU = /* @__PURE__ */ new WeakMap(), cU = /* @__PURE__ */ new WeakMap(), OV(aU, 4, "autoScrolling", rU, lU, oU), EV(aU, lU);
function uU(e) {
	return e > 0 ? MB.Forward : e < 0 ? MB.Reverse : MB.Idle;
}
var dU = new class {
	constructor(e) {
		this.scheduler = e, this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set(), this.flush = () => {
			let { tasks: e, resolvers: t } = this;
			this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set();
			for (let t of e) t();
			for (let e of t) e();
		};
	}
	schedule(e) {
		return this.tasks.add(e), this.pending || (this.pending = !0, this.scheduler(this.flush)), new Promise((e) => this.resolvers.add(e));
	}
}((e) => {
	typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : e();
}), fU = 10, pU = class extends cL {
	constructor(e, t) {
		super(e, t);
		let n = e.registry.plugins.get(lU);
		if (!n) throw Error("AutoScroller plugin depends on Scroller plugin");
		this.destroy = GP(() => {
			if (this.disabled) return;
			let { position: t, status: r } = e.dragOperation;
			if (r.dragging) {
				let e = {
					acceleration: this.options?.acceleration,
					threshold: typeof this.options?.threshold == "number" ? {
						x: this.options.threshold,
						y: this.options.threshold
					} : this.options?.threshold
				};
				if (n.scroll(void 0, e)) {
					n.autoScrolling = !0;
					let t = setInterval(() => dU.schedule(() => n.scroll(void 0, e)), fU);
					return () => {
						clearInterval(t);
					};
				}
				n.autoScrolling = !1;
			}
		});
	}
};
pU.configure = nL(pU);
var mU = pU, hU = {
	capture: !0,
	passive: !0
}, gU, _U = class extends lL {
	constructor(e) {
		super(e), jV(this, gU), this.handleScroll = () => {
			$(this, gU) ?? MV(this, gU, setTimeout(() => {
				this.manager.collisionObserver.forceUpdate(!1), MV(this, gU, void 0);
			}, 50));
		};
		let { dragOperation: t } = this.manager;
		this.destroy = GP(() => {
			if (t.status.dragging) {
				let e = t.source?.element?.ownerDocument ?? document;
				return e.addEventListener("scroll", this.handleScroll, hU), () => {
					e.removeEventListener("scroll", this.handleScroll, hU);
				};
			}
		});
	}
};
gU = /* @__PURE__ */ new WeakMap();
var vU = "* { user-select: none !important; -webkit-user-select: none !important; }", yU = class extends cL {
	constructor(e) {
		super(e), this.manager = e;
		let t = e.registry.plugins.get(dH)?.register(vU);
		if (this.destroy = GP(() => {
			let { dragOperation: e } = this.manager;
			if (e.status.initialized) return bU(), document.addEventListener("selectionchange", bU, { capture: !0 }), () => {
				document.removeEventListener("selectionchange", bU, { capture: !0 });
			};
		}), t) {
			let e = this.destroy.bind(this);
			this.destroy = () => {
				t(), e();
			};
		}
	}
};
function bU() {
	var e;
	(e = document.getSelection()) == null || e.removeAllRanges();
}
function xU(e, t) {
	let n = CU(e.key);
	return t.some((e) => CU(e) === n);
}
var SU = /* @__PURE__ */ new Set(/* @__PURE__ */ "alt.altgraph.backspace.capslock.control.delete.end.enter.escape.home.insert.meta.pagedown.pageup.pause.printscreen.shift.space.tab.arrowdown.arrowleft.arrowright.arrowup.f1.f2.f3.f4.f5.f6.f7.f8.f9.f10.f11.f12".split("."));
function CU(e) {
	if (e === " " || e === "Spacebar") return "space";
	if (/^Key[A-Z]$/.test(e)) return e.slice(3).toLowerCase();
	if (/^Digit[0-9]$/.test(e)) return e.slice(5);
	if (e.length === 1) return e.toLowerCase();
	let t = e.toLowerCase();
	return SU.has(t) ? t : e;
}
var wU = Object.freeze({
	offset: 10,
	keyboardCodes: {
		start: ["Space", "Enter"],
		cancel: ["Escape"],
		end: [
			"Space",
			"Enter",
			"Tab"
		],
		up: ["ArrowUp"],
		down: ["ArrowDown"],
		left: ["ArrowLeft"],
		right: ["ArrowRight"]
	},
	preventActivation(e, t) {
		let n = t.handle ?? t.element;
		return e.target !== n;
	}
}), TU, EU = class extends bR {
	constructor(e, t) {
		super(e), this.manager = e, this.options = t, jV(this, TU, []), this.listeners = new kz(), this.handleSourceKeyDown = (e, t, n) => {
			if (this.disabled || e.defaultPrevented || !ZB(e.target) || t.disabled) return;
			let { keyboardCodes: r = wU.keyboardCodes, preventActivation: i = wU.preventActivation } = n ?? {};
			xU(e, r.start) && this.manager.dragOperation.status.idle && (i?.(e, t) || this.handleStart(e, t, n));
		};
	}
	bind(e, t = this.options) {
		return GP(() => {
			let n = e.handle ?? e.element, r = (n) => {
				QB(n) && this.handleSourceKeyDown(n, e, t);
			};
			if (n) return n.addEventListener("keydown", r), () => {
				n.removeEventListener("keydown", r);
			};
		});
	}
	handleStart(e, t, n) {
		let { element: r } = t;
		if (!r) throw Error("Source draggable does not have an associated element");
		e.preventDefault(), e.stopImmediatePropagation(), IB(r);
		let { center: i } = new qB(r);
		if (this.manager.actions.start({
			event: e,
			coordinates: {
				x: i.x,
				y: i.y
			},
			source: t
		}).signal.aborted) return this.cleanup();
		this.sideEffects();
		let a = lz(r), o = [this.listeners.bind(a, [{
			type: "keydown",
			listener: (e) => this.handleKeyDown(e, t, n),
			options: { capture: !0 }
		}])];
		$(this, TU).push(...o);
	}
	handleKeyDown(e, t, n) {
		let { keyboardCodes: r = wU.keyboardCodes } = n ?? {};
		if (xU(e, [...r.end, ...r.cancel])) {
			e.preventDefault();
			let t = xU(e, r.cancel);
			this.handleEnd(e, t);
		} else xU(e, r.up) ? this.handleMove("up", e) : xU(e, r.down) && this.handleMove("down", e), xU(e, r.left) ? this.handleMove("left", e) : xU(e, r.right) && this.handleMove("right", e);
	}
	handleEnd(e, t) {
		this.manager.actions.stop({
			event: e,
			canceled: t
		}), this.cleanup();
	}
	handleMove(e, t) {
		let { shape: n } = this.manager.dragOperation, r = t.shiftKey ? 5 : 1, i = {
			x: 0,
			y: 0
		}, a = this.options?.offset ?? wU.offset;
		if (typeof a == "number" && (a = {
			x: a,
			y: a
		}), n) {
			switch (e) {
				case "up":
					i = {
						x: 0,
						y: -a.y * r
					};
					break;
				case "down":
					i = {
						x: 0,
						y: a.y * r
					};
					break;
				case "left":
					i = {
						x: -a.x * r,
						y: 0
					};
					break;
				case "right": i = {
					x: a.x * r,
					y: 0
				};
			}
			(i.x || i.y) && (t.preventDefault(), this.manager.actions.move({
				event: t,
				by: i
			}));
		}
	}
	sideEffects() {
		let e = this.manager.registry.plugins.get(mU);
		e?.disabled === !1 && (e.disable(), $(this, TU).push(() => {
			e.enable();
		}));
	}
	cleanup() {
		$(this, TU).forEach((e) => e()), MV(this, TU, []);
	}
	destroy() {
		this.cleanup(), this.listeners.clear();
	}
};
TU = /* @__PURE__ */ new WeakMap(), EU.configure = nL(EU), EU.defaults = wU;
var DU = EU, OU, kU = class extends CR {
	constructor() {
		super(...arguments), jV(this, OU);
	}
	onEvent(e) {
		switch (e.type) {
			case "pointerdown":
				MV(this, OU, mz(e));
				break;
			case "pointermove":
				if (!$(this, OU)) return;
				let { x: t, y: n } = mz(e), r = {
					x: t - $(this, OU).x,
					y: n - $(this, OU).y
				}, { tolerance: i } = this.options;
				if (i && EI(r, i)) {
					this.abort();
					return;
				}
				EI(r, this.options.value) && this.activate(e);
				break;
			case "pointerup": this.abort();
		}
	}
	abort() {
		MV(this, OU, void 0);
	}
};
OU = /* @__PURE__ */ new WeakMap();
var AU, jU, MU = class extends CR {
	constructor() {
		super(...arguments), jV(this, AU), jV(this, jU);
	}
	onEvent(e) {
		switch (e.type) {
			case "pointerdown":
				MV(this, jU, mz(e)), MV(this, AU, setTimeout(() => this.activate(e), this.options.value));
				break;
			case "pointermove":
				if (!$(this, jU)) return;
				let { x: t, y: n } = mz(e);
				EI({
					x: t - $(this, jU).x,
					y: n - $(this, jU).y
				}, this.options.tolerance) && this.abort();
				break;
			case "pointerup": this.abort();
		}
	}
	abort() {
		$(this, AU) && (clearTimeout($(this, AU)), MV(this, jU, void 0), MV(this, AU, void 0));
	}
};
AU = /* @__PURE__ */ new WeakMap(), jU = /* @__PURE__ */ new WeakMap();
var NU = class {};
NU.Delay = MU, NU.Distance = kU;
var PU = Object.freeze({
	activationConstraints(e, t) {
		let { pointerType: n, target: r } = e;
		if (n !== "mouse" || !ZB(r) || t.handle !== r && !t.handle?.contains(r)) return n === "touch" ? [new NU.Delay({
			value: 250,
			tolerance: 5
		})] : eV(r) && !e.defaultPrevented ? [new NU.Delay({
			value: 200,
			tolerance: 0
		})] : [new NU.Delay({
			value: 200,
			tolerance: 10
		}), new NU.Distance({ value: 5 })];
	},
	preventActivation(e, t) {
		let { target: n } = e;
		if (n === t.element || n === t.handle || !ZB(n) || t.handle?.contains(n)) return !1;
		let r = Oz(n);
		return r !== t.element && !!r;
	}
}), FU, IU = class extends bR {
	constructor(e, t) {
		super(e), this.manager = e, this.options = t, jV(this, FU, /* @__PURE__ */ new Set()), this.listeners = new kz(), this.latest = {
			event: void 0,
			coordinates: void 0
		}, this.handleMove = () => {
			let { event: e, coordinates: t } = this.latest;
			e && t && this.manager.actions.move({
				event: e,
				to: t
			});
		}, this.handleCancel = this.handleCancel.bind(this), this.handlePointerUp = this.handlePointerUp.bind(this), this.handleKeyDown = this.handleKeyDown.bind(this);
	}
	activationConstraints(e, t, n = this.options) {
		let { activationConstraints: r = PU.activationConstraints } = n ?? {};
		return typeof r == "function" ? r(e, t) : r;
	}
	bind(e, t = this.options) {
		return GP(() => {
			let n = new AbortController(), { signal: r } = n, i = (n) => {
				$B(n) && this.handlePointerDown(n, e, t);
			}, a = [e.handle ?? e.element];
			t?.activatorElements && (a = Array.isArray(t.activatorElements) ? t.activatorElements : t.activatorElements(e));
			for (let e of a) e && (HU(e.ownerDocument.defaultView), e.addEventListener("pointerdown", i, { signal: r }));
			return () => n.abort();
		});
	}
	handlePointerDown(e, t, n) {
		if (this.disabled || !e.isPrimary || e.button !== 0 || !ZB(e.target) || t.disabled || RU(e) || !this.manager.dragOperation.status.idle) return;
		let { preventActivation: r = PU.preventActivation } = n ?? {};
		if (r?.(e, t)) return;
		let { target: i } = e, a = sz(i) && i.draggable && i.getAttribute("draggable") === "true", o = EB(t.element), { x: s, y: c } = mz(e);
		this.initialCoordinates = {
			x: s * o.scaleX + o.x,
			y: c * o.scaleY + o.y
		};
		let l = this.activationConstraints(e, t, n);
		e.sensor = this;
		let u = new xR(l, (e) => this.handleStart(t, e));
		u.signal.onabort = () => this.handleCancel(e), u.onEvent(e), this.controller = u;
		let { pointerId: d } = e, f = (e) => (t) => {
			t.pointerId === d && e(t);
		}, p = gz(), m = this.listeners.bind(p, [
			{
				type: "pointermove",
				listener: f((e) => this.handlePointerMove(e, t))
			},
			{
				type: "pointerup",
				listener: f(this.handlePointerUp),
				options: { capture: !0 }
			},
			{
				type: "pointercancel",
				listener: f(this.handleCancel)
			},
			{
				type: "dragstart",
				listener: a ? this.handleCancel : zU,
				options: { capture: !0 }
			}
		]);
		$(this, FU).add(() => {
			m(), this.initialCoordinates = void 0;
		});
	}
	handlePointerMove(e, t) {
		var n;
		this.controller?.activated === !1 && ((n = this.controller) == null || n.onEvent(e));
		let { status: r } = this.manager.dragOperation;
		if (r.initializing || r.dragging) {
			let n = mz(e), i = EB(t.element);
			n.x = n.x * i.scaleX + i.x, n.y = n.y * i.scaleY + i.y, e.preventDefault(), e.stopPropagation(), this.latest.event = e, this.latest.coordinates = n, r.dragging && fB.schedule(this.handleMove);
		}
	}
	handlePointerUp(e) {
		let { status: t } = this.manager.dragOperation;
		if (!t.idle) {
			e.preventDefault(), e.stopPropagation();
			let n = !t.initialized, r = lz(e.target), i = r.defaultView;
			if (!n && i) {
				let e = (e) => {
					e.target === r.body && e.detail > 0 && (e.preventDefault(), e.stopImmediatePropagation());
				};
				i.addEventListener("click", e, !0), i.setTimeout(() => {
					i.removeEventListener("click", e, !0);
				}, 0);
			}
			this.manager.actions.stop({
				event: e,
				canceled: n
			});
		}
		this.cleanup();
	}
	handleKeyDown(e) {
		e.key === "Escape" && (e.preventDefault(), this.handleCancel(e));
	}
	handleStart(e, t) {
		let { manager: n, initialCoordinates: r } = this;
		if (!r || !n.dragOperation.status.idle || t.defaultPrevented) return;
		let i = n.actions.start({
			coordinates: r,
			event: t,
			source: e
		});
		if (i.signal.aborted) return this.cleanup();
		t.preventDefault();
		let a = lz(t.target).body;
		try {
			a.setPointerCapture(t.pointerId);
		} catch {
			this.handleCancel(t);
			return;
		}
		let o = ZB(t.target) ? [t.target, a] : a, s = this.listeners.bind(o, [
			{
				type: "touchmove",
				listener: zU,
				options: { passive: !1 }
			},
			{
				type: "click",
				listener: zU
			},
			{
				type: "contextmenu",
				listener: zU
			},
			{
				type: "keydown",
				listener: this.handleKeyDown
			}
		]);
		$(this, FU).add(s), n.renderer.rendering.then(() => {
			!i.signal.aborted && n.dragOperation.status.dragging && fB.schedule(this.handleMove);
		});
	}
	handleCancel(e) {
		let { dragOperation: t } = this.manager;
		t.status.initialized && this.manager.actions.stop({
			event: e,
			canceled: !0
		}), this.cleanup();
	}
	cleanup() {
		let { controller: e } = this;
		this.controller = void 0, e && !e.signal.aborted && e.abort(), this.latest = {
			event: void 0,
			coordinates: void 0
		}, $(this, FU).forEach((e) => e()), $(this, FU).clear();
	}
	destroy() {
		this.cleanup(), this.listeners.clear();
	}
};
FU = /* @__PURE__ */ new WeakMap(), IU.configure = nL(IU), IU.defaults = PU;
var LU = IU;
function RU(e) {
	return "sensor" in e;
}
function zU(e) {
	e.preventDefault();
}
function BU() {}
var VU = /* @__PURE__ */ new WeakSet();
function HU(e) {
	e && !VU.has(e) && (e.addEventListener("touchmove", BU, {
		capture: !1,
		passive: !1
	}), VU.add(e));
}
var UU = {
	modifiers: [],
	plugins: [
		WV,
		mU,
		fH,
		HH,
		yU
	],
	sensors: [LU, DU]
}, WU = class extends JR {
	constructor(e = {}) {
		let t = qR(e.plugins, UU.plugins), n = qR(e.sensors, UU.sensors), r = qR(e.modifiers, UU.modifiers);
		super(yV(vV({}, e), {
			plugins: [
				_U,
				lU,
				dH,
				...t
			],
			sensors: n,
			modifiers: r
		}));
	}
}, GU, KU, qU, JU, YU, XU, ZU = class extends (qU = VL, KU = [Y], GU = [Y], qU) {
	constructor(e, t) {
		var n = e, { element: r, effects: i = () => [], handle: a } = n, o = xV(n, [
			"element",
			"effects",
			"handle"
		]);
		super(vV({ effects: () => [...i(), () => {
			let { manager: e } = this;
			if (!e) return;
			let t = (this.sensors?.map(rL) ?? [...e.sensors]).map((t) => {
				let n = t instanceof bR ? t : e.registry.register(t.plugin), r = t instanceof bR ? void 0 : t.options;
				return n.bind(this, r);
			});
			return function() {
				t.forEach((e) => e());
			};
		}] }, o), t), jV(this, YU, DV(JU, 8, this)), DV(JU, 11, this), jV(this, XU, DV(JU, 12, this)), DV(JU, 15, this), this.element = r, this.handle = a;
	}
};
JU = SV(qU), YU = /* @__PURE__ */ new WeakMap(), XU = /* @__PURE__ */ new WeakMap(), OV(JU, 4, "handle", KU, ZU, YU), OV(JU, 4, "element", GU, ZU, XU), EV(JU, ZU);
var QU, $U, eW, tW, nW, rW, iW, aW, oW, sW, cW = class extends (eW = tR, $U = [Y], QU = [Y], eW) {
	constructor(e, t) {
		var n = e, { element: r, effects: i = () => [] } = n, a = xV(n, ["element", "effects"]);
		let { collisionDetector: o = oV } = a, s = (e) => {
			let { manager: t, element: n } = this;
			if (!n || e === null) {
				this.shape = void 0;
				return;
			}
			if (!t) return;
			let r = new qB(n), i = J(() => this.shape);
			return r && i?.equals(r) ? i : (this.shape = r, r);
		}, c = FP(!1);
		super(yV(vV({}, a), {
			collisionDetector: o,
			effects: () => [
				...i(),
				() => {
					let { element: e, manager: t } = this;
					if (!t) return;
					let { dragOperation: n } = t, { source: r } = n;
					c.value = !!(r && n.status.initialized && e && !this.disabled && this.accepts(r));
				},
				() => {
					let { element: e } = this;
					if (c.value && e) {
						let t = new cB(e, s);
						return () => {
							t.disconnect(), this.shape = void 0;
						};
					}
				},
				() => {
					if (this.manager?.dragOperation.status.initialized) return () => {
						this.shape = void 0;
					};
				}
			]
		}), t), jV(this, oW), jV(this, nW, DV(tW, 8, this)), DV(tW, 11, this), jV(this, sW, DV(tW, 12, this)), DV(tW, 15, this), this.element = r, this.refreshShape = () => s();
	}
	set element(e) {
		MV(this, oW, e, aW);
	}
	get element() {
		return this.proxy ?? $(this, oW, iW);
	}
};
tW = SV(eW), nW = /* @__PURE__ */ new WeakMap(), oW = /* @__PURE__ */ new WeakSet(), sW = /* @__PURE__ */ new WeakMap(), rW = OV(tW, 20, "#element", $U, oW, nW), iW = rW.get, aW = rW.set, OV(tW, 4, "proxy", QU, cW, sW), EV(tW, cW);
// ../../node_modules/.pnpm/@dnd-kit+react@0.5.3_react-dom@19.3.1_react@19.3.1/node_modules/@dnd-kit/react/utilities.js
function lW(e) {
	return typeof e == "object" && !!e && "current" in e;
}
function uW(e) {
	if (e != null) return lW(e) ? e.current ?? void 0 : e;
}
// ../../node_modules/.pnpm/@dnd-kit+react@0.5.3_react-dom@19.3.1_react@19.3.1/node_modules/@dnd-kit/react/hooks.js
var dW = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? x : _;
function fW() {
	let e = T(0)[1];
	return h(() => {
		e((e) => e + 1);
	}, [e]);
}
function pW(e, t = !1) {
	let n = w(e.peek()), r = w(!1), i = fW();
	return dW(() => GP(() => {
		let a = n.current, o = e.value;
		if (a !== o) {
			if (n.current = o, !r.current) return;
			t ? ze(i) : i();
		}
	}), [
		e,
		t,
		i
	]), { get value() {
		return r.current = !0, e.peek();
	} };
}
function mW(e, t = [], n = !1) {
	let r = w(e);
	return r.current = e, pW(S(() => yF(() => r.current()), t), n);
}
function hW(e) {
	let t = w(e);
	return dW(() => {
		t.current = e;
	}, [e]), t;
}
function gW(e, t) {
	let n = fW(), r = hW(t), i = S(() => {
		let t = /* @__PURE__ */ new Map();
		return {
			tracked: t,
			propertyCount: FP(0),
			active: !1,
			proxy: e && new Proxy(e, { get(e, n) {
				let r = e[n];
				return t.has(n) || t.set(n, r), r;
			} })
		};
	}, [e]);
	return dW(() => {
		i.propertyCount.value = i.tracked.size;
	}), dW(() => {
		if (!e) return;
		let { tracked: t, propertyCount: a } = i;
		i.active = !0;
		let o = GP(() => {
			a.value;
			let o = !1, s = !1;
			for (let [n, i] of t) {
				let a = e[n];
				Object.is(i, a) || (o = !0, t.set(n, a), s = J(() => r.current?.call(r, n, i, a)) === !0 || s);
			}
			o && (s ? queueMicrotask(() => {
				i.active && ze(n);
			}) : n());
		});
		return () => {
			i.active = !1, o();
		};
	}, [
		e,
		i,
		n,
		r
	]), i.proxy;
}
function _W(e, t, n = _, r = Object.is) {
	let i = w(e);
	n(() => {
		let n = i.current;
		r(e, n) || (i.current = e, t(e, n));
	}, [t, e]);
}
function vW(e, t) {
	let n = w(uW(e));
	dW(() => {
		let r = uW(e);
		r !== n.current && (n.current = r, t(r));
	});
}
// ../../node_modules/.pnpm/@dnd-kit+react@0.5.3_react-dom@19.3.1_react@19.3.1/node_modules/@dnd-kit/react/index.js
var yW = Object.defineProperty, bW = Object.defineProperties, xW = Object.getOwnPropertyDescriptors, SW = Object.getOwnPropertySymbols, CW = Object.prototype.hasOwnProperty, wW = Object.prototype.propertyIsEnumerable, TW = (e, t, n) => t in e ? yW(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, EW = (e, t) => {
	for (var n in t ||= {}) CW.call(t, n) && TW(e, n, t[n]);
	if (SW) for (var n of SW(t)) wW.call(t, n) && TW(e, n, t[n]);
	return e;
}, DW = (e, t) => bW(e, xW(t)), OW = (e, t) => {
	var n = {};
	for (var r in e) CW.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && SW) for (var r of SW(e)) t.indexOf(r) < 0 && wW.call(e, r) && (n[r] = e[r]);
	return n;
}, kW = new WU(), AW = l(kW), jW = p(d(({ children: e }, t) => {
	let [n, r] = T(0), i = w(null), a = w(null), o = S(() => ({
		renderer: { get rendering() {
			return i.current ?? Promise.resolve();
		} },
		trackRendering(e) {
			i.current ||= new Promise((e) => {
				a.current = e;
			}), m(() => {
				e(), r((e) => e + 1);
			});
		}
	}), []);
	return dW(() => {
		var e;
		(e = a.current) == null || e.call(a), i.current = null;
	}, [e, n]), y(t, () => o), null;
})), MW = [void 0, bF];
function NW(e) {
	var t = e, { children: n, onCollision: r, onBeforeDragStart: i, onDragStart: a, onDragMove: o, onDragOver: s, onDragEnd: c } = t, l = OW(t, [
		"children",
		"onCollision",
		"onBeforeDragStart",
		"onDragStart",
		"onDragMove",
		"onDragOver",
		"onDragEnd"
	]);
	let u = w(null), { plugins: d, modifiers: f, sensors: p } = l, m = qR(d, UU.plugins), h = qR(p, UU.sensors), g = qR(f, UU.modifiers), v = hW(i), y = hW(a), b = hW(s), x = hW(o), S = hW(c), C = hW(r), T = PW(() => l.manager ?? new WU(l));
	return _(() => {
		if (!u.current) throw Error("Renderer not found");
		let { renderer: e, trackRendering: t } = u.current, { monitor: n } = T;
		T.renderer = e;
		let r = [
			n.addEventListener("beforedragstart", (e) => {
				let n = v.current;
				n && t(() => n(e, T));
			}),
			n.addEventListener("dragstart", (e) => y.current?.call(y, e, T)),
			n.addEventListener("dragover", (e) => {
				let n = b.current;
				n && t(() => n(e, T));
			}),
			n.addEventListener("dragmove", (e) => {
				let n = x.current;
				n && t(() => n(e, T));
			}),
			n.addEventListener("dragend", (e) => {
				let n = S.current;
				n && t(() => n(e, T));
			}),
			n.addEventListener("collision", (e) => C.current?.call(C, e, T))
		];
		return () => r.forEach((e) => e());
	}, [T]), _W(m, () => T && (T.plugins = m), ...MW), _W(h, () => T && (T.sensors = h), ...MW), _W(g, () => T && (T.modifiers = g), ...MW), /* @__PURE__ */ O(AW.Provider, {
		value: T,
		children: [/* @__PURE__ */ D(jW, {
			ref: u,
			children: n
		}), n]
	});
}
function PW(e) {
	let t = w(null);
	return t.current ||= e(), b(() => () => t.current?.destroy(), []), t.current;
}
function FW() {
	return g(AW);
}
function IW(e) {
	let t = FW() ?? void 0, [n] = T(() => e(t));
	return n.manager !== t && (n.manager = t), dW(n.register, [t, n]), n;
}
function LW(e) {
	let { disabled: t, data: n, element: r, handle: i, id: a, modifiers: o, sensors: s, plugins: c } = e, l = IW((t) => new ZU(DW(EW({}, e), {
		register: !1,
		handle: uW(i),
		element: uW(r)
	}), t)), u = gW(l, RW);
	return _W(a, () => l.id = a), vW(i, (e) => l.handle = e), vW(r, (e) => l.element = e), _W(n, () => n && (l.data = n)), _W(t, () => l.disabled = t === !0), _W(s, () => l.sensors = s, void 0, bF), _W(o, () => l.modifiers = o, void 0, bF), _W(c, () => l.plugins = c, void 0, bF), _W(e.alignment, () => l.alignment = e.alignment), {
		draggable: u,
		get isDragging() {
			return u.isDragging;
		},
		get isDropping() {
			return u.isDropping;
		},
		get isDragSource() {
			return u.isDragSource;
		},
		handleRef: h((e) => {
			l.handle = e ?? void 0;
		}, [l]),
		ref: h((e) => {
			(e || !l.element?.isConnected || l.manager?.dragOperation.status.idle) && (l.element = e ?? void 0);
		}, [l])
	};
}
function RW(e, t, n) {
	return !(e !== "isDragSource" || n || !t);
}
function zW({ children: e, className: t, dropAnimation: n, style: r, tag: i, disabled: a }) {
	let o = w(null), s = FW(), c = mW(() => s?.dragOperation.source, [s]).value ?? null, l = typeof a == "function" ? a(c) : a;
	_(() => {
		if (!o.current || !s || l) return;
		let e = s.plugins.find((e) => e instanceof HH);
		if (e) return e.overlay = o.current, () => {
			e.overlay = void 0;
		};
	}, [s, l]), _(() => {
		if (!s) return;
		let e = s.plugins.find((e) => e instanceof HH);
		if (e) return e.dropAnimation = n, () => {
			e.dropAnimation = void 0;
		};
	}, [s, n]);
	let d = S(() => {
		if (!s) return null;
		let e = new Proxy(s.registry, { get(e, t) {
			return t === "register" || t === "unregister" ? BW : e[t];
		} });
		return new Proxy(s, { get(t, n) {
			return n === "registry" ? e : t[n];
		} });
	}, [s]);
	return /* @__PURE__ */ D(AW.Provider, {
		value: d,
		children: u(i || "div", {
			ref: o,
			className: t,
			style: r,
			"data-dnd-overlay": !0
		}, f())
	});
	function f() {
		return !c || l ? null : typeof e == "function" ? /* @__PURE__ */ D(VW, {
			source: c,
			children: e
		}) : e;
	}
}
function BW() {
	return () => {};
}
function VW({ children: e, source: t }) {
	return e(gW(t));
}
var HW = Object.create, UW = Object.defineProperty, WW = Object.getOwnPropertyDescriptor, GW = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), KW = (e) => {
	throw TypeError(e);
}, qW = (e, t, n) => t in e ? UW(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, JW = (e) => [
	,
	,
	,
	HW(e?.[GW("metadata")] ?? null)
], YW = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], XW = (e) => e !== void 0 && typeof e != "function" ? KW("Function expected") : e, ZW = (e, t, n, r, i) => ({
	kind: YW[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? KW("Already initialized") : i.push(XW(e || null))
}), QW = (e, t) => qW(t, GW("metadata"), e[3]), $W = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) a[i].call(n);
	return r;
}, eG = (e, t, n, r, i, a) => {
	for (var o, s, c, l, u = t & 7, d = !1, f = !1, p = 2, m = YW[u + 5], h = e[p] || (e[p] = []), g = (i = i.prototype, WW(i, n)), _ = r.length - 1; _ >= 0; _--) c = ZW(u, n, s = {}, e[3], h), c.static = d, c.private = f, l = c.access = { has: (e) => n in e }, l.get = (e) => e[n], o = (0, r[_])(g[m], c), s._ = 1, XW(o) && (g[m] = o);
	return g && UW(i, n, g), i;
}, tG = (e, t, n) => t.has(e) || KW("Cannot " + n), nG = (e, t, n) => (tG(e, t, "read from private field"), t.get(e)), rG = (e, t, n) => t.has(e) ? KW("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), iG = (e, t, n, r) => (tG(e, t, "write to private field"), t.set(e, n), n), aG = class e {
	constructor(e, t) {
		this.x = e, this.y = t;
	}
	static delta(t, n) {
		return new e(t.x - n.x, t.y - n.y);
	}
	static distance(e, t) {
		return Math.hypot(e.x - t.x, e.y - t.y);
	}
	static equals(e, t) {
		return e.x === t.x && e.y === t.y;
	}
	static from({ x: t, y: n }) {
		return new e(t, n);
	}
}, oG, sG, cG, lG, uG, dG = class extends (cG = WF, sG = [xF], oG = [xF], cG) {
	constructor(e) {
		let t = aG.from(e);
		super(t, (e, t) => aG.equals(e, t)), $W(uG, 5, this), rG(this, lG, 0), this.velocity = {
			x: 0,
			y: 0
		};
	}
	get delta() {
		return aG.delta(this.current, this.initial);
	}
	get direction() {
		let { current: e, previous: t } = this;
		if (!t) return null;
		let n = {
			x: e.x - t.x,
			y: e.y - t.y
		};
		return !n.x && !n.y ? null : Math.abs(n.x) > Math.abs(n.y) ? n.x > 0 ? "right" : "left" : n.y > 0 ? "down" : "up";
	}
	get current() {
		return super.current;
	}
	set current(e) {
		let { current: t } = this, n = aG.from(e), r = {
			x: n.x - t.x,
			y: n.y - t.y
		}, i = Date.now(), a = i - nG(this, lG), o = (e) => Math.round(e / a * 100);
		CP(() => {
			iG(this, lG, i), this.velocity = {
				x: o(r.x),
				y: o(r.y)
			}, super.current = n;
		});
	}
	reset(e = this.defaultValue) {
		super.reset(aG.from(e)), this.velocity = {
			x: 0,
			y: 0
		};
	}
};
uG = JW(cG), lG = /* @__PURE__ */ new WeakMap(), eG(uG, 2, "delta", sG, dG), eG(uG, 2, "direction", oG, dG), QW(uG, dG);
var fG = /* @__PURE__ */ ((e) => (e.Horizontal = "x", e.Vertical = "y", e))(fG || {});
Object.values(fG);
var pG = ({ dragOperation: e, droppable: t }) => {
	let n = e.position.current;
	if (!n) return null;
	let { id: r } = t;
	return t.shape && t.shape.containsPoint(n) ? {
		id: r,
		value: 1 / aG.distance(t.shape.center, n),
		type: sR.PointerIntersection,
		priority: oR.High
	} : null;
}, mG = ({ dragOperation: e, droppable: t }) => {
	let { shape: n } = e;
	if (!t.shape || !n?.current) return null;
	let r = n.current.intersectionArea(t.shape);
	if (r) {
		let { position: i } = e, a = aG.distance(t.shape.center, i.current), o = r / (n.current.area + t.shape.area - r) / a;
		return {
			id: t.id,
			value: o,
			type: sR.ShapeIntersection,
			priority: oR.Normal
		};
	}
	return null;
}, hG = (e) => pG(e) ?? mG(e);
function gG(e) {
	let { collisionDetector: t, data: n, disabled: r, element: i, id: a, accept: o, type: s } = e, c = IW((t) => new cW(DW(EW({}, e), {
		register: !1,
		element: uW(i)
	}), t)), l = gW(c);
	return _W(a, () => c.id = a), vW(i, (e) => c.element = e), _W(o, () => c.accept = o, void 0, bF), _W(t, () => c.collisionDetector = t ?? hG), _W(n, () => n && (c.data = n)), _W(r, () => c.disabled = r === !0), _W(s, () => c.type = s), {
		droppable: l,
		get isDropTarget() {
			return l.isDropTarget;
		},
		ref: h((e) => {
			(e || !c.element?.isConnected || c.manager?.dragOperation.status.idle) && (c.element = e ?? void 0);
		}, [c])
	};
}
function _G() {
	let e = FW(), t = mW(() => e?.dragOperation.source, [e]), n = mW(() => e?.dragOperation.target, [e]);
	return {
		get source() {
			return t.value;
		},
		get target() {
			return n.value;
		}
	};
}
// src/core/VirtualizedList/virtualized-list.ts
var vG = {
	ARROW_UP: "ArrowUp",
	ARROW_DOWN: "ArrowDown",
	HOME: "Home",
	END: "End",
	PAGE_UP: "PageUp",
	PAGE_DOWN: "PageDown",
	ENTER: "Enter",
	SPACE: "Space"
};
function yG(e) {
	return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function bG(e) {
	return ({ itemTop: t, itemBottom: n, viewportTop: r, viewportBottom: i, locationParams: { align: a, behavior: o, ...s } }) => a === "start" || a === void 0 && t < r + e ? {
		...s,
		behavior: o,
		align: "start",
		offset: -e
	} : a === "end" || a === void 0 && n > i ? {
		...s,
		behavior: o,
		align: "end"
	} : a === "center" ? {
		...s,
		behavior: o,
		align: "center"
	} : null;
}
function xG(e, t) {
	let { items: n, isItemFocusable: r, getItemKey: i, context: a, onKeyDown: o, disableKeyboardNavigation: s, totalCount: c, rangeChanged: l, mapScrollIndex: u, mapRangeIndex: d, scrollerRef: f, scrollPaddingTop: p, ...m } = e, g = w(null), v = w(null), [y, b] = T(e.items[0] ? i(e.items[0]) : void 0), [x, C] = T(void 0), ee = S(() => {
		let e = /* @__PURE__ */ new Map();
		return n.forEach((t, n) => e.set(i(t), n)), e;
	}, [n, i]), [te, E] = T(!1);
	_(() => {
		n.length && (!y || ee.get(y) === void 0) && b(i(n[0]));
	}, [
		n,
		i,
		y,
		ee
	]);
	let D = h((e, t) => {
		let r = Math.max(0, Math.min(e, n.length - 1));
		if (n[r]) {
			let e = i(n[r]);
			b(e);
			let a = u ? u(r) : r, o = typeof p == "function" ? p(r) : p ?? 0;
			g.current?.scrollIntoView({
				index: a,
				align: t,
				behavior: "auto",
				...o > 0 ? { calculateViewLocation: bG(o) } : {}
			});
		}
	}, [
		n,
		i,
		u,
		p
	]), O = h((e, t, i) => {
		let a = n.length, o;
		for (let i = e; t ? i < a : i >= 0; i += t ? 1 : -1) if (r(n[i])) {
			o = i;
			break;
		}
		o !== void 0 && D(o, i);
	}, [
		D,
		n,
		r
	]), ne = h((e) => {
		let t = y ? ee.get(y) : void 0, r = !1;
		if (!e || yG(e)) o?.(e);
		else if (s) o?.(e);
		else {
			if (e.code === vG.ARROW_UP && t !== void 0) O(t - 1, !1), r = !0;
			else if (e.code === vG.ARROW_DOWN && t !== void 0) O(t + 1, !0), r = !0;
			else if (e.code === vG.HOME) D(0), r = !0;
			else if (e.code === vG.END) D(n.length - 1), r = !0;
			else if (e.code === vG.PAGE_DOWN && x && t !== void 0) {
				let e = x.endIndex - x.startIndex;
				O(Math.min(t + e, n.length - 1), !0, "start"), r = !0;
			} else if (e.code === vG.PAGE_UP && x && t !== void 0) {
				let e = x.endIndex - x.startIndex;
				O(Math.max(t - e, 0), !1, "start"), r = !0;
			}
			if (r) {
				if (v.current instanceof HTMLElement) {
					let e = document.activeElement;
					e && e !== v.current && v.current.contains(e) && v.current.focus({ preventScroll: !0 });
				}
				e.stopPropagation(), e.preventDefault();
			} else o?.(e);
		}
	}, [
		D,
		O,
		y,
		ee,
		x,
		n,
		o,
		s
	]), k = h((e) => {
		v.current = e, f?.(e);
	}, [f]), re = h((e, t) => {
		let n = i(e);
		E(!0), b(n), t.stopPropagation();
	}, [i]), A = h((e) => {
		if (e?.currentTarget !== v.current || typeof y != "string") return;
		E(!0);
		let t = ee.get(y);
		t !== void 0 && x && (t < x.startIndex || t > x.endIndex) && D(t), e.stopPropagation(), e.preventDefault();
	}, [
		ee,
		x,
		D,
		y
	]), j = h((e) => {
		e.currentTarget.contains(e.relatedTarget) || E(!1);
	}, []), ie = S(() => ({
		tabIndexKey: y,
		focused: te,
		context: e.context || {}
	}), [
		y,
		te,
		e.context
	]), ae = h((e) => {
		let t = d ? {
			startIndex: d(e.startIndex),
			endIndex: d(e.endIndex)
		} : e;
		C(t), l?.(e);
	}, [l, d]), oe = h((e) => {
		g.current = e, t?.(e);
	}, [t]), se = h((e, t) => i(t), [i]);
	return {
		...m,
		computeItemKey: se,
		ref: oe,
		scrollerRef: k,
		onKeyDown: ne,
		onFocus: A,
		onBlur: j,
		rangeChanged: ae,
		onFocusForGetItemComponent: re,
		context: ie
	};
}
// src/core/VirtualizedList/FlatVirtualizedList/FlatVirtualizedList.tsx
function SG(e) {
	let { getItemComponent: t, scrollHandleRef: n, ...r } = e, { onFocusForGetItemComponent: i, ...a } = xG(r, n), o = h((e, n, r) => t(e, n, r, i), [t, i]);
	return /* @__PURE__ */ D(Fe, {
		itemContent: o,
		data: e.items,
		...a
	});
}
var CG = {
	stickyRoot: "_stickyRoot_3tgsb_12",
	stickyHeader: "_stickyHeader_3tgsb_32",
	stickyRow: "_stickyRow_3tgsb_23"
}, wG = o.forwardRef(function({ item: e, context: t, children: n, ...r }, i) {
	let a = typeof e == "object" && !!e && "header" in e;
	return /* @__PURE__ */ D("div", {
		...r,
		ref: i,
		className: a ? CG.stickyRow : void 0,
		children: n
	});
});
function TG(e) {
	let { getItemComponent: t, groups: n, getGroupHeaderComponent: r, isItemFocusable: i, isGroupHeaderFocusable: a, getItemKey: o, getHeaderKey: s, scrollHandleRef: c, renderStickyHeader: l, ...u } = e, [d, f] = T(0), p = S(() => n.flatMap((e) => [{ header: e.header }, ...e.items.map((e) => ({ item: e }))]), [n]), m = S(() => n.flatMap((e, t) => Array(1 + e.items.length).fill(t)), [n]), g = h((e) => {
		let t = p[e];
		return t && "header" in t ? 0 : d;
	}, [p, d]), v = h((e) => "header" in e ? s(e.header) : o(e.item), [s, o]), y = h((e) => "header" in e ? a(e.header) : i(e.item), [a, i]), { onFocusForGetItemComponent: b, scrollerRef: C, ...ee } = xG({
		...u,
		items: p,
		isItemFocusable: y,
		getItemKey: v,
		scrollPaddingTop: g
	}, c), te = h((e, t) => {
		b({ item: e }, t);
	}, [b]), E = h((e, t) => {
		b({ header: e }, t);
	}, [b]), ne = h((e, n, i) => {
		let a = p[e], o = m[e];
		if ("header" in a) return r(o, a.header, i, E);
		let s = e - (o + 1);
		return t(s, a.item, i, te, o);
	}, [
		p,
		m,
		r,
		t,
		te,
		E
	]), k = w([]), re = w(null), A = w(null), [j, ie] = T(0), ae = h(() => {
		let e = A.current;
		if (!e || m.length === 0) return;
		let t = e.scrollTop, n = k.current, r = n.length ? n[0].index : 0, i = n.length ? n[0].offset : 0;
		for (let e of n) e.offset <= t + 1 && e.offset > i && (i = e.offset, r = e.index);
		let a = m[r] ?? 0;
		ie((e) => e === a ? e : a);
	}, [m]), oe = h((e) => {
		k.current = e.map((e) => ({
			index: e.index,
			offset: e.offset
		})), ae();
	}, [ae]), se = h((e) => {
		C?.(e), A.current = e instanceof HTMLElement ? e : null;
	}, [C]), ce = h((e) => {
		let t = A.current;
		t && (t.scrollTop += e.deltaY * (e.deltaMode === 1 ? 16 : 1));
	}, []);
	x(() => {
		re.current && f(re.current.offsetHeight);
	}, [j, n]), _(() => {
		ae();
	}, [n, ae]);
	let le = Math.min(j, n.length - 1), M = l && le >= 0 ? l(le, n[le].header, ee.context) : null;
	return /* @__PURE__ */ O("div", {
		className: CG.stickyRoot,
		children: [M != null && /* @__PURE__ */ D("div", {
			className: CG.stickyHeader,
			ref: re,
			onWheel: ce,
			children: M
		}), /* @__PURE__ */ D(Fe, {
			itemContent: ne,
			data: p,
			...ee,
			components: { Item: wG },
			scrollerRef: se,
			itemsRendered: oe,
			onScroll: ae
		})]
	});
}
// src/core/VirtualizedList/accessbility.ts
function EG(e, t) {
	switch (e) {
		case "listbox": return { role: "listbox" };
		case "treegrid": return {
			role: "treegrid",
			"aria-rowcount": t
		};
	}
}
function DG(e, t, n) {
	switch (e) {
		case "listbox": return {
			role: "option",
			"aria-posinset": t + 1,
			"aria-setsize": n
		};
		case "treegrid": return {
			role: "row",
			"aria-level": 2,
			"aria-rowindex": t + 1,
			"aria-posinset": n + 1
		};
	}
}
function OG(e, t, n) {
	return {
		role: "row",
		"aria-level": 1,
		"aria-posinset": t + 1,
		"aria-rowindex": e + 1,
		"aria-setsize": n
	};
}
// ../../node_modules/.pnpm/@dnd-kit+abstract@0.5.3/node_modules/@dnd-kit/abstract/modifiers.js
var kG = Object.defineProperty, AG = Object.defineProperties, jG = Object.getOwnPropertyDescriptors, MG = Object.getOwnPropertySymbols, NG = Object.prototype.hasOwnProperty, PG = Object.prototype.propertyIsEnumerable, FG = (e, t, n) => t in e ? kG(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, IG = (e, t) => {
	for (var n in t ||= {}) NG.call(t, n) && FG(e, n, t[n]);
	if (MG) for (var n of MG(t)) PG.call(t, n) && FG(e, n, t[n]);
	return e;
}, LG = (e, t) => AG(e, jG(t)), RG = class extends wR {
	apply({ transform: e }) {
		if (!this.options) return e;
		let { axis: t, value: n } = this.options;
		return LG(IG({}, e), { [t]: n });
	}
};
RG.configure = nL(RG);
var zG = RG, BG = zG.configure({
	axis: "x",
	value: 0
});
zG.configure({
	axis: "y",
	value: 0
});
var VG = class extends wR {
	apply({ transform: e }) {
		let { size: t = 20 } = this.options ?? {}, n = typeof t == "number" ? t : t.x, r = typeof t == "number" ? t : t.y;
		return LG(IG({}, e), {
			x: Math.ceil(e.x / n) * n,
			y: Math.ceil(e.y / r) * r
		});
	}
};
VG.configure = nL(VG);
var HG = {
	header: "_header_1j2sa_8",
	keyboardActive: "_keyboardActive_1j2sa_25",
	container: "_container_1j2sa_33",
	menu: "_menu_1j2sa_37",
	notificationDecoration: "_notificationDecoration_1j2sa_43",
	chevron: "_chevron_1j2sa_48",
	unread: "_unread_1j2sa_70",
	title: "_title_1j2sa_91",
	firstHeader: "_firstHeader_1j2sa_98",
	lastHeader: "_lastHeader_1j2sa_102",
	dropTarget: "_dropTarget_1j2sa_106",
	dropTargetBottom: "_dropTargetBottom_1j2sa_110",
	dropTargetTop: "_dropTargetTop_1j2sa_111",
	dragging: "_dragging_1j2sa_132",
	dragSource: "_dragSource_1j2sa_138",
	stickyBackground: "_stickyBackground_1j2sa_147"
}, UG = { sectionLabel: "_sectionLabel_rnzlx_8" };
// src/room-list/VirtualizedRoomListView/RoomListItemWrapper/RoomListItemView/RoomListItemMoreOptionsMenu.tsx
function WG({ vm: e }) {
	let [t, n] = T(!1);
	return /* @__PURE__ */ D(ve, {
		open: t,
		onOpenChange: n,
		title: U("room_list|room|more_options"),
		showTitle: !1,
		align: "start",
		trigger: /* @__PURE__ */ D(N, {
			tooltip: U("room_list|room|more_options"),
			"aria-label": U("room_list|room|more_options"),
			size: "24px",
			style: { padding: "2px" },
			children: /* @__PURE__ */ D(HC, {})
		}),
		children: /* @__PURE__ */ D(GG, { vm: e })
	});
}
function GG({ vm: e }) {
	let t = H(e), n = t.sections.length > 0, r = S(() => t.sections.some((e) => e.isSelected), [t.sections]);
	return /* @__PURE__ */ O("div", {
		onKeyDown: (e) => e.stopPropagation(),
		children: [
			t.canMarkAsRead && /* @__PURE__ */ D(P, {
				Icon: AC,
				label: U("room_list|more_options|mark_read"),
				onSelect: e.onMarkAsRead,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			}),
			t.canMarkAsUnread && /* @__PURE__ */ D(P, {
				Icon: MC,
				label: U("room_list|more_options|mark_unread"),
				onSelect: e.onMarkAsUnread,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			}),
			t.canChangeSection && /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D(Oe, {
				checked: t.isFavourite,
				Icon: cC,
				label: U("room_list|more_options|favourited"),
				onSelect: e.onToggleFavorite,
				onClick: (e) => e.stopPropagation()
			}), /* @__PURE__ */ D(Oe, {
				checked: t.isLowPriority,
				Icon: iS,
				label: U("room_list|more_options|low_priority"),
				onSelect: e.onToggleLowPriority,
				onClick: (e) => e.stopPropagation()
			})] }),
			/* @__PURE__ */ D(Ce, {}),
			t.canInvite && /* @__PURE__ */ D(P, {
				Icon: ww,
				label: U("action|invite"),
				onSelect: e.onInvite,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			}),
			t.canCopyRoomLink && /* @__PURE__ */ D(P, {
				Icon: wC,
				label: U("room_list|more_options|copy_link"),
				onSelect: e.onCopyRoomLink,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			}),
			t.areSectionsEnabled && t.canChangeSection && /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ O(we, {
				trigger: /* @__PURE__ */ D(P, {
					Icon: oS,
					label: U("room_list|more_options|move_to_section"),
					onSelect: null
				}),
				children: [
					t.sections.map((t) => /* @__PURE__ */ D(P, {
						label: t.name,
						labelProps: { className: UG.sectionLabel },
						onSelect: () => e.onToggleSection(t.tag),
						onClick: (e) => e.stopPropagation(),
						hideChevron: !0,
						"aria-checked": t.isSelected,
						children: t.isSelected && /* @__PURE__ */ D(bS, {
							color: "var(--cpd-color-icon-tertiary)",
							width: "24px",
							height: "24px"
						})
					}, t.tag)),
					n && /* @__PURE__ */ D(Ce, {}),
					/* @__PURE__ */ D(P, {
						label: U("action|new_section"),
						onSelect: e.onCreateSection,
						hideChevron: !0
					})
				]
			}), r && /* @__PURE__ */ D(P, {
				Icon: IC,
				label: U("room_list|more_options|remove_from_section"),
				onSelect: e.onRemoveFromSection,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			})] }),
			/* @__PURE__ */ D(Ce, {}),
			/* @__PURE__ */ D(P, {
				kind: "critical",
				Icon: SC,
				label: U("room_list|more_options|leave_room"),
				onSelect: e.onLeaveRoom,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			})
		]
	});
}
// src/room-list/VirtualizedRoomListView/RoomListItemWrapper/RoomListItemView/RoomListItemContextMenu.tsx
var KG = ({ vm: e, children: t }) => /* @__PURE__ */ D(ae, {
	title: U("room_list|room|more_options"),
	showTitle: !1,
	hasAccessibleAlternative: !0,
	trigger: t,
	children: /* @__PURE__ */ D(GG, { vm: e })
}), qG = ({ hasAnyNotificationOrActivity: e, muted: t, callType: n, isUnsentMessage: r, invited: i, isMention: a, isNotification: o, isActivityNotification: s, count: c }) => !e && !t && !n ? null : /* @__PURE__ */ O(V, {
	align: "center",
	justify: "center",
	gap: "var(--cpd-space-1x)",
	"data-testid": "notification-decoration",
	children: [
		r && /* @__PURE__ */ D(QS, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-critical-primary)"
		}),
		n === "video" && /* @__PURE__ */ D(Aw, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-accent-primary)"
		}),
		n === "voice" && /* @__PURE__ */ D(Bw, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-accent-primary)"
		}),
		i && /* @__PURE__ */ D(XS, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-accent-primary)"
		}),
		a && /* @__PURE__ */ D(PC, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-accent-primary)"
		}),
		(a || o) && /* @__PURE__ */ D(je, { count: c || null }),
		s && /* @__PURE__ */ D(Ae, {}),
		t && /* @__PURE__ */ D(RC, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-tertiary)"
		})
	]
}), JG = /* @__PURE__ */ function(e) {
	return e.AllMessages = "all_messages", e.AllMessagesLoud = "all_messages_loud", e.MentionsOnly = "mentions_only", e.Mute = "mute", e;
}({});
// src/room-list/VirtualizedRoomListView/RoomListItemWrapper/RoomListItemView/RoomListItemNotificationMenu.tsx
function YG({ vm: e }) {
	let t = H(e), [n, r] = T(!1), i = t.roomNotifState === JG.Mute, a = /* @__PURE__ */ D(bS, {
		width: "24px",
		height: "24px",
		color: "var(--cpd-color-icon-primary)"
	});
	return /* @__PURE__ */ D(ve, {
		open: n,
		onOpenChange: r,
		title: U("room_list|notification_options"),
		showTitle: !1,
		align: "start",
		trigger: /* @__PURE__ */ D(N, {
			size: "24px",
			style: { padding: "2px" },
			tooltip: U("room_list|notification_options"),
			"aria-label": U("room_list|notification_options"),
			children: D(i ? RC : BC, {})
		}),
		children: /* @__PURE__ */ O("div", {
			onKeyDown: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ D(P, {
					"aria-selected": t.roomNotifState === JG.AllMessages,
					hideChevron: !0,
					label: U("notifications|default_settings"),
					onSelect: () => e.onSetRoomNotifState(JG.AllMessages),
					onClick: (e) => e.stopPropagation(),
					children: t.roomNotifState === JG.AllMessages && a
				}),
				/* @__PURE__ */ D(P, {
					"aria-selected": t.roomNotifState === JG.AllMessagesLoud,
					hideChevron: !0,
					label: U("notifications|all_messages"),
					onSelect: () => e.onSetRoomNotifState(JG.AllMessagesLoud),
					onClick: (e) => e.stopPropagation(),
					children: t.roomNotifState === JG.AllMessagesLoud && a
				}),
				/* @__PURE__ */ D(P, {
					"aria-selected": t.roomNotifState === JG.MentionsOnly,
					hideChevron: !0,
					label: U("notifications|mentions_keywords"),
					onSelect: () => e.onSetRoomNotifState(JG.MentionsOnly),
					onClick: (e) => e.stopPropagation(),
					children: t.roomNotifState === JG.MentionsOnly && a
				}),
				/* @__PURE__ */ D(P, {
					"aria-selected": t.roomNotifState === JG.Mute,
					hideChevron: !0,
					label: U("notifications|mute_room"),
					onSelect: () => e.onSetRoomNotifState(JG.Mute),
					onClick: (e) => e.stopPropagation(),
					children: t.roomNotifState === JG.Mute && a
				})
			]
		})
	});
}
var XG = {
	roomListItem: "_roomListItem_vaz9j_8",
	hoverMenu: "_hoverMenu_vaz9j_32",
	keyboardActive: "_keyboardActive_vaz9j_42",
	container: "_container_vaz9j_49",
	selected: "_selected_vaz9j_54",
	notificationDecoration: "_notificationDecoration_vaz9j_63",
	dragging: "_dragging_vaz9j_76",
	dragSource: "_dragSource_vaz9j_82",
	content: "_content_vaz9j_86",
	text: "_text_vaz9j_91",
	ellipsis: "_ellipsis_vaz9j_95",
	roomName: "_roomName_vaz9j_96",
	userStatusEmoji: "_userStatusEmoji_vaz9j_107",
	bold: "_bold_vaz9j_131",
	firstItem: "_firstItem_vaz9j_145",
	lastItem: "_lastItem_vaz9j_149"
}, ZG = ({ showMoreOptionsMenu: e, showNotificationMenu: t, vm: n }) => /* @__PURE__ */ O(V, {
	className: XG.hoverMenu,
	align: "center",
	gap: "var(--cpd-space-1x)",
	children: [e && /* @__PURE__ */ D(WG, { vm: n }), t && /* @__PURE__ */ D(YG, { vm: n })]
}), QG = p(function({ vm: e, renderAvatar: t, isDragging: n = !1 }) {
	let r = H(e);
	return /* @__PURE__ */ O(V, {
		className: (0, z.default)(XG.container, { [XG.dragging]: n }),
		gap: "var(--cpd-space-3x)",
		align: "center",
		children: [t(r.room), /* @__PURE__ */ O(V, {
			className: XG.content,
			gap: "var(--cpd-space-2x)",
			align: "center",
			justify: "space-between",
			children: [
				/* @__PURE__ */ O("div", {
					className: XG.ellipsis,
					children: [/* @__PURE__ */ O("div", {
						className: XG.roomName,
						title: r.name,
						"data-testid": "room-name",
						children: [r.name, r.userStatus && /* @__PURE__ */ D(ke, {
							description: r.userStatus.text,
							maxWidth: "30ch",
							maxLines: 1,
							children: /* @__PURE__ */ D(F, {
								as: "span",
								className: XG.userStatusEmoji,
								children: r.userStatus.emoji
							})
						})]
					}), r.messagePreview && /* @__PURE__ */ D(F, {
						as: "div",
						size: "sm",
						className: XG.ellipsis,
						title: r.messagePreview,
						children: r.messagePreview
					})]
				}),
				!n && (r.showMoreOptionsMenu || r.showNotificationMenu) && /* @__PURE__ */ D(ZG, {
					showMoreOptionsMenu: r.showMoreOptionsMenu,
					showNotificationMenu: r.showNotificationMenu,
					vm: e
				}),
				/* @__PURE__ */ D("div", {
					className: XG.notificationDecoration,
					"aria-hidden": !0,
					children: /* @__PURE__ */ D(qG, { ...r.notification })
				})
			]
		})]
	});
});
// src/room-list/VirtualizedRoomListView/RoomListItemWrapper/RoomListItemView/RoomListItemView.tsx
function $G(e, t) {
	return t.isUnsentMessage ? U("room_list|a11y|unsent_message", { roomName: e }) : t.invited ? U("room_list|a11y|invitation", { roomName: e }) : t.isMention && t.count ? U("room_list|a11y|mention", {
		roomName: e,
		count: t.count
	}) : t.hasUnreadCount && t.count ? U("room_list|a11y|unread", {
		roomName: e,
		count: t.count
	}) : t.callType === "voice" ? U("room_list|a11y|voice_call", { roomName: e }) : t.callType === "video" ? U("room_list|a11y|video_call", { roomName: e }) : U("room_list|a11y|default", { roomName: e });
}
var eK = p(function({ vm: e, isSelected: t, isFocused: n, onFocus: r, isFirstItem: i, isLastItem: a, renderAvatar: o, isDragSource: s = !1, ref: c, ...l }) {
	let u = w(null), d = lD([c, u]), f = H(e), [p, m] = T(!1);
	_(() => {
		n && u.current?.focus({ preventScroll: !0 });
	}, [n]);
	let h = (e) => {
		r(f.id, e), !e.currentTarget.contains(e.relatedTarget) && e.currentTarget.matches(":focus-visible") && m(!0);
	}, g = (e) => {
		!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.querySelector("[data-state=\"open\"]") && m(!1);
	}, v = $G(f.name, f.notification);
	return /* @__PURE__ */ D(KG, {
		vm: e,
		children: /* @__PURE__ */ D(V, {
			as: "button",
			ref: d,
			className: (0, z.default)(XG.roomListItem, "mx_RoomListItemView", {
				[XG.keyboardActive]: p,
				[XG.selected]: t,
				[XG.bold]: f.isBold,
				[XG.firstItem]: i,
				[XG.lastItem]: a,
				[XG.dragSource]: s,
				mx_RoomListItemView_selected: t
			}),
			gap: "var(--cpd-space-3x)",
			align: "stretch",
			type: "button",
			"aria-label": v,
			onClick: e.onOpenRoom,
			onFocus: h,
			onBlur: g,
			tabIndex: n ? 0 : -1,
			"aria-selected": l.role === "option" ? t : void 0,
			...l,
			children: /* @__PURE__ */ D(QG, {
				vm: e,
				renderAvatar: o
			})
		})
	});
}), tK = p(function({ vm: e, isDragging: t = !1 }) {
	let { title: n, displaySectionMenu: r, notification: i, isExpanded: a } = H(e);
	return /* @__PURE__ */ O(V, {
		className: (0, z.default)(HG.container, { [HG.dragging]: t }),
		align: "center",
		justify: "space-between",
		gap: "var(--cpd-space-2x)",
		children: [
			/* @__PURE__ */ O(V, {
				align: "center",
				gap: "var(--cpd-space-0-5x)",
				children: [/* @__PURE__ */ D(ES, {
					className: HG.chevron,
					width: "24px",
					height: "24px",
					fill: "var(--cpd-color-icon-secondary)"
				}), /* @__PURE__ */ D("span", {
					className: HG.title,
					children: n
				})]
			}),
			!a && i && /* @__PURE__ */ D("div", {
				className: HG.notificationDecoration,
				"aria-hidden": !0,
				children: /* @__PURE__ */ D(qG, { ...i })
			}),
			r && !t && /* @__PURE__ */ D(nK, { vm: e })
		]
	});
});
function nK({ vm: e }) {
	let [t, n] = T(!1);
	return /* @__PURE__ */ D(ve, {
		open: t,
		onOpenChange: n,
		title: U("room_list|section_header|more_options"),
		showTitle: !1,
		align: "start",
		trigger: /* @__PURE__ */ D(N, {
			className: HG.menu,
			tooltip: U("room_list|section_header|more_options"),
			"aria-label": U("room_list|section_header|more_options"),
			size: "24px",
			style: { padding: "2px" },
			color: "var(--cpd-color-icon-primary)",
			children: /* @__PURE__ */ D(HC, { fill: "var(--cpd-color-icon-primary)" })
		}),
		children: /* @__PURE__ */ O("div", {
			onKeyDown: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ D(P, {
				hideChevron: !0,
				Icon: JS,
				label: U("room_list|section_header|edit_section"),
				onSelect: () => e.editSection(),
				onClick: (e) => e.stopPropagation()
			}), /* @__PURE__ */ D(P, {
				hideChevron: !0,
				Icon: IS,
				label: U("room_list|section_header|remove_section"),
				onSelect: () => e.removeSection(),
				onClick: (e) => e.stopPropagation()
			})]
		})
	});
}
// src/room-list/VirtualizedRoomListView/dragAndDrop.ts
function rK(e) {
	return e?.type === "section";
}
function iK(e) {
	return e?.type === "room";
}
function aK(e, t) {
	switch (e) {
		case "nonDm": return !iK(t) || t.isDm;
		case "dm": return !iK(t) || !t.isDm;
		case "any": return !1;
		case "none": return !0;
	}
}
// src/room-list/VirtualizedRoomListView/RoomListSectionHeaderView/RoomListSectionHeaderView.tsx
var oK = p(function({ vm: e, isFocused: t, onFocus: n, indexInList: r, sectionIndex: i, sectionCount: a, roomCountInSection: o }) {
	let { translate: s } = B(), { id: c, title: l, isExpanded: u, isUnread: d, canBeReordered: f, acceptedRoomKind: p } = H(e), m = i === a - 1, { ref: h, handleRef: g, isDragSource: v } = LW({
		id: c,
		data: {
			type: "section",
			index: i
		},
		plugins: [HH.configure({ feedback: "clone" })],
		modifiers: [BG],
		disabled: !f
	}), { source: y } = _G(), b = y?.data, x = rK(b), { ref: S, isDropTarget: C } = gG({
		id: c,
		data: {
			type: "section",
			index: i
		},
		disabled: v || (x ? !f : aK(p, b))
	}), ee = C && b?.type === "room", te = C && x, E = rK(b) ? b.index : -1, O = te && E > i, ne = te && !O, k = te && O, re = w(u);
	v || (re.current = u);
	let A = v ? re.current : u, j = w(null), ie = lD([
		...f ? [h, g] : [],
		S,
		j
	]);
	_(() => {
		t && j.current?.focus({ preventScroll: !0 });
	}, [t]);
	let [ae, oe] = T(!1), se = (e) => {
		n(c, e), !e.currentTarget.contains(e.relatedTarget) && e.currentTarget.matches(":focus-visible") && oe(!0);
	}, ce = (e) => {
		!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.querySelector("[data-state=\"open\"]") && oe(!1);
	};
	return /* @__PURE__ */ D("div", {
		"aria-expanded": A,
		...OG(r, i, o),
		children: /* @__PURE__ */ D("div", {
			role: "gridcell",
			"aria-expanded": A,
			children: /* @__PURE__ */ D("button", {
				ref: ie,
				type: "button",
				className: (0, z.default)(HG.header, {
					[HG.keyboardActive]: ae,
					[HG.firstHeader]: i === 0,
					[HG.lastHeader]: !u && m,
					[HG.unread]: d,
					[HG.dragSource]: v,
					[HG.dropTarget]: ee,
					[HG.dropTargetBottom]: ne,
					[HG.dropTargetTop]: k
				}),
				onClick: () => !v && e.onClick(),
				onKeyDown: (t) => {
					t.code === "ArrowRight" && !u || t.code === "ArrowLeft" && u ? (t.preventDefault(), t.stopPropagation(), e.onClick()) : t.code === "ArrowRight" && u && o > 0 && (t.preventDefault(), t.stopPropagation(), t.currentTarget.dispatchEvent(new KeyboardEvent("keydown", {
						code: "ArrowDown",
						key: "ArrowDown",
						bubbles: !0
					})));
				},
				"aria-expanded": A,
				onFocus: se,
				onBlur: ce,
				tabIndex: t ? 0 : -1,
				"aria-label": s(d ? "room_list|section_header|toggle_unread" : "room_list|section_header|toggle", { section: l }),
				children: /* @__PURE__ */ D(tK, { vm: e })
			})
		})
	});
}), sK = p(function({ vm: e, isFirst: t }) {
	let { isExpanded: n, isUnread: r } = H(e);
	return /* @__PURE__ */ D("div", {
		className: HG.stickyBackground,
		"aria-hidden": !0,
		children: /* @__PURE__ */ D("button", {
			type: "button",
			className: (0, z.default)(HG.header, {
				[HG.firstHeader]: t,
				[HG.unread]: r
			}),
			"aria-expanded": n,
			onClick: e.onClick,
			tabIndex: -1,
			children: /* @__PURE__ */ D(tK, { vm: e })
		})
	});
}), cK = { dragOverlay: "_dragOverlay_s80l5_8" }, lK = p(function({ vm: e }) {
	return /* @__PURE__ */ D("div", {
		"aria-hidden": !0,
		className: (0, z.default)(HG.header, cK.dragOverlay),
		children: /* @__PURE__ */ D(tK, {
			vm: e,
			isDragging: !0
		})
	});
}), uK = p(function({ roomIndex: e, roomCount: t, roomIndexInSection: n, isInFlatList: r, ...i }) {
	if (r) return /* @__PURE__ */ D(eK, {
		...i,
		...DG("listbox", e, t)
	});
	let a = n === 0;
	return /* @__PURE__ */ D("div", {
		...DG("treegrid", e, n),
		children: /* @__PURE__ */ D("div", {
			role: "gridcell",
			"aria-selected": i.isSelected,
			children: /* @__PURE__ */ D(dK, {
				...i,
				onKeyDown: (e) => {
					e.code === "ArrowLeft" && a && (e.preventDefault(), e.stopPropagation(), e.currentTarget.dispatchEvent(new KeyboardEvent("keydown", {
						code: "ArrowUp",
						key: "ArrowUp",
						bubbles: !0
					})));
				}
			})
		})
	});
});
function dK(e) {
	let t = H(e.vm), { ref: n, handleRef: r, isDragSource: i } = LW({
		id: t.id,
		data: {
			type: "room",
			isDm: t.isDm
		},
		plugins: [HH.configure({ feedback: "clone" })],
		modifiers: [BG],
		disabled: !t.canChangeSection
	}), a = lD([n, r]);
	return /* @__PURE__ */ D(eK, {
		...e,
		ref: t.canChangeSection ? a : void 0,
		isDragSource: i
	});
}
var fK = { dragOverlay: "_dragOverlay_vsda5_8" }, pK = p(function({ vm: e, renderAvatar: t }) {
	return /* @__PURE__ */ D(V, {
		"aria-hidden": !0,
		className: (0, z.default)(XG.roomListItem, fK.dragOverlay),
		gap: "var(--cpd-space-3x)",
		align: "stretch",
		children: /* @__PURE__ */ D(QG, {
			vm: e,
			renderAvatar: t,
			isDragging: !0
		})
	});
});
// src/room-list/VirtualizedRoomListView/RoomListAccessibilityPlugin.ts
function mK(e, t = "polite") {
	let n = document.createElement("div");
	return n.id = e, n.setAttribute("role", t === "assertive" ? "alert" : "status"), n.setAttribute("aria-live", t), n.setAttribute("aria-atomic", "true"), Object.assign(n.style, {
		position: "fixed",
		width: "1px",
		height: "1px",
		margin: "-1px",
		border: "0",
		padding: "0",
		overflow: "hidden",
		clip: "rect(0 0 0 0)",
		clipPath: "inset(100%)",
		whiteSpace: "nowrap"
	}), n;
}
function hK(e, t) {
	let n = document.createElement("div");
	return n.id = e, n.style.display = "none", n.textContent = t, n;
}
var gK = class extends cL {
	liveRegion;
	assertiveRegion;
	instructions;
	unsubscribers = [];
	constructor(e, t) {
		super(e, t);
		let n = crypto.randomUUID(), r = crypto.randomUUID(), i = crypto.randomUUID();
		this.liveRegion = mK(n), this.assertiveRegion = mK(r, "assertive"), document.body.append(this.liveRegion, this.assertiveRegion);
		let a = t?.announcements ?? {};
		for (let [t, n] of Object.entries(a)) {
			if (!n) continue;
			let r;
			r = t === "dragend" ? e.monitor.addEventListener("dragend", (e) => {
				let t = n(e);
				this.announceAssertive(t);
			}) : e.monitor.addEventListener(t, (e) => {
				this.announce(n(e));
			}), this.unsubscribers.push(r);
		}
		t?.instructions && (this.instructions = hK(i, t.instructions), document.body.append(this.instructions), this.registerEffect(() => {
			if (this.instructions) for (let e of this.manager.registry.draggables.value) {
				let t = e.handle ?? e.element;
				t && !t.hasAttribute("aria-describedby") && t.setAttribute("aria-describedby", i);
			}
		}));
	}
	announce(e) {
		e && this.liveRegion.textContent !== e && (this.liveRegion.textContent = e);
	}
	announceAssertive(e) {
		e && (this.assertiveRegion.textContent = "", this.assertiveRegion.textContent = e);
	}
	destroy() {
		super.destroy();
		for (let e of this.unsubscribers) e();
		this.unsubscribers.length = 0, this.liveRegion.remove(), this.assertiveRegion.remove(), this.instructions?.remove();
	}
};
function _K(e) {
	let { translate: t } = B(), n = h((t) => rK(t.data) ? e.getSectionHeaderViewModel(t.id).getSnapshot().title : e.getRoomItemViewModel(t.id)?.getSnapshot().name, [e]), r = S(() => ({
		dragstart: ({ operation: { source: e } }) => {
			if (!e) return;
			let r = n(e);
			if (r !== void 0) return t("room_list|a11y|drag_start", { source: r });
		},
		dragover: ({ operation: { source: r, target: i } }) => {
			if (!r) return;
			let a = n(r);
			if (a === void 0) return;
			if (rK(r.data) && !i) return t("room_list|a11y|drag_over_original", { source: a });
			if (!i) return;
			let o = e.getSectionHeaderViewModel(i.id).getSnapshot().title;
			return rK(r.data) && rK(i.data) ? r.data.index > i.data.index ? t("room_list|a11y|drag_over_before", {
				source: a,
				target: o
			}) : t("room_list|a11y|drag_over_after", {
				source: a,
				target: o
			}) : t("room_list|a11y|drag_over", {
				source: a,
				target: o
			});
		},
		dragend: ({ operation: { source: r, target: i }, canceled: a }) => {
			if (!r) return;
			if (a) return t("room_list|a11y|drag_cancelled");
			let o = n(r);
			if (o === void 0) return;
			if (rK(r.data) && !i) return t("room_list|a11y|drag_end_original", { source: o });
			if (!i) return;
			let s = e.getSectionHeaderViewModel(i.id).getSnapshot().title;
			return rK(r.data) && rK(i.data) ? r.data.index > i.data.index ? t("room_list|a11y|drag_end_before", {
				source: o,
				target: s
			}) : t("room_list|a11y|drag_end_after", {
				source: o,
				target: s
			}) : t("room_list|a11y|drag_end", {
				source: o,
				target: s
			});
		}
	}), [
		e,
		t,
		n
	]), i = t("room_list|a11y|drag_instructions");
	return h((e) => [...e.filter((e) => e !== WV), tL(gK, {
		announcements: r,
		instructions: i
	})], [r, i]);
}
var vK = { roomList: "_roomList_1yq7k_11" }, yK = 1300;
function bK(e, t) {
	let n = 0, r = 0;
	for (let i of e) {
		if (t < r + i.roomIds.length) {
			let e = t - r;
			return e === 0 ? n : n + 1 + e;
		}
		n += i.roomIds.length + 1, r += i.roomIds.length;
	}
	return Math.max(0, n - 1);
}
function xK({ vm: e, renderAvatar: t, onKeyDown: n }) {
	let { translate: r } = B(), { roomListState: i, sections: a, isFlatList: s } = H(e), c = i.activeRoomIndex, l = i.scrollToSectionTag, u = w(void 0), d = w(void 0), f = w(null), p = h((e) => {
		f.current = e;
	}, []), m = w(null), g = w(null), v = w(/* @__PURE__ */ new Map()), y = w(null), b = w(-1), C = h(() => {
		let t = -1;
		for (let [e, n] of v.current) {
			if (!n) continue;
			let r = Number(e.dataset.itemIndex);
			Number.isFinite(r) && r > t && (t = r);
		}
		t !== b.current && (b.current = t, e.updateVisibleFold(t));
	}, [e]), T = h((e) => {
		for (let t of e) v.current.set(t.target, t.isIntersecting);
		C();
	}, [C]), ee = h(() => {
		let e = m.current, t = g.current;
		if (!e || !t) return;
		let n = new Set(e.querySelectorAll("[data-item-index]"));
		for (let e of n) v.current.has(e) || (t.observe(e), v.current.set(e, !1));
		for (let e of v.current.keys()) n.has(e) || (t.unobserve(e), v.current.delete(e));
		C();
	}, [C]), te = h(() => {
		y.current === null && (y.current = requestAnimationFrame(() => {
			y.current = null, ee();
		}));
	}, [ee]), E = h((e) => {
		g.current?.disconnect(), g.current = null, v.current.clear(), b.current = -1, y.current !== null && (cancelAnimationFrame(y.current), y.current = null);
		let t = e instanceof HTMLElement ? e : null;
		m.current = t, t && (g.current = new IntersectionObserver(T, { root: t }), te());
	}, [T, te]), ne = S(() => a.flatMap((e) => e.roomIds), [a]), k = ne.length, re = a.length, A = k + re, j = S(() => a.map((e) => ({
		header: e.id,
		items: e.roomIds
	})), [a]), ie = h((e, t) => {
		let n, r, i = 0, o = 0;
		for (let s of a) {
			let a = i + s.roomIds.length;
			if (n === void 0 && e <= a && (n = o + Math.max(0, e - i - 1)), r === void 0 && t <= a && (r = o + Math.max(0, t - i)), n !== void 0 && r !== void 0) break;
			i = a + 1, o += s.roomIds.length;
		}
		return [n ?? 0, r ?? o];
	}, [a]), ae = h((t) => {
		if (s) e.updateVisibleRooms(t.startIndex, t.endIndex + 1);
		else {
			let [n, r] = ie(t.startIndex, t.endIndex);
			e.updateVisibleRooms(n, r);
		}
		te();
	}, [
		e,
		te,
		s,
		ie
	]), oe = _K(e), se = h((e, n, r, i, a, s) => {
		let { activeRoomIndex: c, roomCount: l, vm: u, isFlatList: d } = r.context, f = c === e, p = u.getRoomItemViewModel(n);
		if (!p) return /* @__PURE__ */ D(o.Fragment, {}, `stale-${e}`);
		let m = r.focused && r.tabIndexKey === n, h = d && e === 0, g = !(!d && !a || e !== l - 1);
		return /* @__PURE__ */ D(uK, {
			vm: p,
			renderAvatar: t,
			isSelected: f,
			isFocused: m,
			onFocus: i,
			roomIndex: e,
			roomIndexInSection: s || 0,
			roomCount: l,
			isFirstItem: h,
			isLastItem: g,
			isInFlatList: d
		}, n);
	}, [t]), ce = h((e, t, n, r, i) => {
		let { sections: a } = n.context, o = a[i].roomIds.findIndex((e) => e === t), s = i === a.length - 1;
		return se(e, t, n, r, s, o);
	}, [se]), le = h((e, t, n, r) => se(e, t, n, r), [se]), M = h((e, t, n, r) => {
		let { vm: i, sectionCount: a, sections: o } = n.context, s = i.getSectionHeaderViewModel(t), c = o.slice(0, e).reduce((e, t) => e + t.roomIds.length + 1, 0), l = o[e].roomIds.length, u = n.focused && n.tabIndexKey === t;
		return /* @__PURE__ */ D(oK, {
			vm: s,
			isFocused: u,
			onFocus: r,
			indexInList: c,
			sectionIndex: e,
			sectionCount: a,
			roomCountInSection: l
		}, t);
	}, []), ue = h((e, t, n) => {
		let r = n.context.vm.getSectionHeaderViewModel(t);
		return /* @__PURE__ */ D(sK, {
			vm: r,
			isFirst: e === 0
		}, t);
	}, []), de = h((e) => e, []), fe = h((e) => e, []), pe = S(() => ({
		spaceId: i.spaceId || "",
		filterKeys: i.filterKeys,
		sections: a,
		activeRoomIndex: c,
		roomCount: k,
		sectionCount: re,
		vm: e,
		isFlatList: s
	}), [
		i.spaceId,
		i.filterKeys,
		a,
		c,
		k,
		re,
		e,
		s
	]), N = S(() => {
		if (c !== void 0) return s ? c : bK(a, c);
	}, [
		c,
		s,
		a
	]), me = h((e) => {
		let { spaceId: t, filterKeys: n } = e.context.context, r = u.current !== t || !by(d.current, n);
		return d.current = n, u.current = t, r ? {
			align: "start",
			index: N ?? 0,
			behavior: "auto"
		} : !1;
	}, [N]);
	x(() => {
		if (l === void 0) return;
		let e = a.findIndex((e) => e.id === l);
		if (e === -1) return;
		let t = a.slice(0, e).reduce((e, t) => e + t.roomIds.length + 1, 0);
		f.current?.scrollIntoView({
			index: t,
			align: "start",
			behavior: "auto"
		});
	}, [l, a]), _(() => (e.setScrollToIndex((e) => f.current?.scrollIntoView({
		index: e,
		align: "center",
		behavior: "auto"
	})), () => e.setScrollToIndex(void 0)), [e]);
	let he = h(() => !0, []), ge = h(() => !0, []), _e = S(() => ({
		top: yK,
		bottom: yK
	}), []), ve = {
		context: pe,
		scrollIntoViewOnChange: me,
		...N === void 0 ? {} : { initialTopMostItemIndex: N },
		"data-testid": "room-list",
		"aria-label": r("room_list|list_title"),
		getItemKey: de,
		isItemFocusable: he,
		rangeChanged: ae,
		scrollerRef: E,
		onKeyDown: n,
		increaseViewportBy: _e,
		className: vK.roomList
	};
	return s ? /* @__PURE__ */ D(SG, {
		...ve,
		...EG("listbox"),
		scrollHandleRef: p,
		items: ne,
		getItemComponent: le
	}) : /* @__PURE__ */ O(NW, {
		onDragStart: (t) => {
			e.onSectionOrRoomDragStart();
		},
		onDragEnd: (t) => {
			let { source: n, target: r } = t.operation;
			e.onSectionOrRoomDragEnd(), !t.canceled && n && r && (rK(n.data) ? e.changeSectionOrder(String(n.id), String(r.id)) : e.changeRoomSection(String(n.id), String(r.id)));
		},
		sensors: [LU.configure({ activationConstraints(e) {
			return e.pointerType === "touch" ? [new NU.Delay({
				value: 250,
				tolerance: 5
			})] : [new NU.Distance({ value: 5 })];
		} }), DU.configure({
			offset: 17,
			keyboardCodes: {
				start: ["Space"],
				cancel: ["Escape"],
				end: ["Space"],
				up: ["ArrowUp"],
				down: ["ArrowDown"],
				left: ["ArrowLeft"],
				right: ["ArrowRight"]
			}
		})],
		plugins: oe,
		children: [/* @__PURE__ */ D(zW, {
			dropAnimation: null,
			children: /* @__PURE__ */ D(CK, {
				vm: e,
				renderAvatar: t
			})
		}), /* @__PURE__ */ D(SK, {
			...ve,
			...EG("treegrid", A),
			scrollHandleRef: p,
			groups: j,
			getHeaderKey: fe,
			getGroupHeaderComponent: M,
			getItemComponent: ce,
			isGroupHeaderFocusable: ge,
			renderStickyHeader: ue
		})]
	});
}
function SK(e) {
	let { source: t } = _G();
	return /* @__PURE__ */ D(TG, {
		...e,
		disableKeyboardNavigation: t !== null
	});
}
function CK({ vm: e, renderAvatar: t }) {
	let { source: n } = _G();
	if (!n) return null;
	if (rK(n.data)) {
		let t = e.getSectionHeaderViewModel(String(n.id));
		return /* @__PURE__ */ D(lK, { vm: t });
	}
	let r = e.getRoomItemViewModel(String(n.id));
	return r ? /* @__PURE__ */ D(pK, {
		vm: r,
		renderAvatar: t
	}) : null;
}
var wK = { toast: "_toast_vbkbz_8" };
// src/room-list/RoomListView/RoomListToast/RoomListToast.tsx
function TK({ type: e, onClose: t, onClick: n }) {
	let { translate: r } = B();
	if (e === "unread_activity") return /* @__PURE__ */ D(De, {
		className: wK.toast,
		Icon: iS,
		onClick: n,
		children: r("room_list|unread_messages")
	});
	let i = r(e === "section_created" ? "room_list|section_created" : "room_list|chat_moved");
	return /* @__PURE__ */ D(De, {
		className: wK.toast,
		onClose: t,
		tooltip: r("action|close"),
		children: i
	});
}
var EK = {
	list: "_list_1hk4o_8",
	scrollbar: "_scrollbar_1hk4o_13"
}, DK = ({ vm: e, renderAvatar: t, onKeyDown: n }) => {
	let r = H(e), i;
	return i = r.isLoadingRooms ? /* @__PURE__ */ D(gP, {}) : r.isRoomListEmpty ? /* @__PURE__ */ D(vP, { vm: e }) : /* @__PURE__ */ D(xK, {
		vm: e,
		renderAvatar: t,
		onKeyDown: n
	}), /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D("div", { children: /* @__PURE__ */ D(mP, {
		filterIds: r.filterIds,
		activeFilterId: r.activeFilterId,
		onToggleFilter: e.onToggleFilter
	}) }), /* @__PURE__ */ D(V, {
		direction: "column",
		className: EK.list,
		children: /* @__PURE__ */ O(Tx, {
			className: EK.scrollbar,
			children: [i, r.toast && /* @__PURE__ */ D(TK, {
				type: r.toast,
				onClose: e.closeToast,
				onClick: e.scrollToUnreadActivity
			})]
		})
	})] });
}, OK = {
	"box-flex": "_box-flex_1odfs_9",
	"box-shrink": "_box-shrink_1odfs_13",
	"box-grow": "_box-grow_1odfs_17"
};
// src/core/utils/Box/Box.ts
function kK({ as: e = "div", flex: t = null, shrink: n = null, grow: r = null, className: i, children: a, ...s }) {
	let c = S(() => {
		let e = {};
		return t && (e["--mx-box-flex"] = t), n && (e["--mx-box-shrink"] = n), r && (e["--mx-box-grow"] = r), e;
	}, [
		t,
		r,
		n
	]);
	return o.createElement(e, {
		...s,
		className: (0, z.default)(i, {
			[OK["box-flex"]]: !!t,
			[OK["box-shrink"]]: !!n,
			[OK["box-grow"]]: !!r
		}),
		style: c
	}, a);
}
// src/resize/group/GroupView.tsx
function AK({ vm: e, children: t }) {
	return H(e), /* @__PURE__ */ D(Be, {
		onLayoutChanged: (t) => {
			let n = t[PK];
			e.onLeftPanelResized(n);
		},
		children: t
	});
}
var jK = {
	separator: "_separator_wo6l2_8",
	content: "_content_wo6l2_21",
	activeSeparatorContainer: "_activeSeparatorContainer_wo6l2_39",
	activeSeparator: "_activeSeparator_wo6l2_39",
	dragIcon: "_dragIcon_wo6l2_98"
};
// src/resize/separator/SeparatorView.tsx
function MK({ vm: e, className: t }) {
	let { translate: n } = B(), { isCollapsed: r } = H(e), i = r ? "bar" : "border", a = /* @__PURE__ */ D(ke, {
		description: n("left_panel|separator_label"),
		placement: "right",
		disabled: i === "border",
		children: /* @__PURE__ */ D("div", {
			className: jK.content,
			children: /* @__PURE__ */ D(KS, {
				className: jK.dragIcon,
				width: "20px",
				height: "12px",
				viewBox: "3.999704360961914 8.999704360961914 16.000295639038086 6.000591278076172",
				transform: "rotate(90)"
			})
		})
	}), o = /* @__PURE__ */ D("div", {
		className: jK.activeSeparatorContainer,
		children: /* @__PURE__ */ D("div", { className: jK.activeSeparator })
	});
	return /* @__PURE__ */ D(Ge, {
		className: (0, z.default)(jK.separator, t),
		onPointerUp: e.onPointerUp,
		onPointerMove: e.onPointerMove,
		onPointerDown: e.onPointerDown,
		"aria-label": n("left_panel|separator_label"),
		"data-separator-type": i,
		onDoubleClick: e.onDoubleClick,
		disableDoubleClick: !0,
		children: i === "bar" ? a : o
	});
}
// src/resize/panel/LeftResizablePanelView.tsx
function NK({ vm: e, className: t, children: n, ...r }) {
	let { initialSize: i, isCollapsed: a } = H(e), [o, s] = Ke();
	_(() => {
		o && e.setPanelHandle(o);
	}, [e, o]);
	let c = i === void 0 ? r.defaultSize : `${i}%`;
	return /* @__PURE__ */ D(Ue, {
		inert: a,
		id: PK,
		className: t,
		collapsible: !0,
		minSize: r.minSize,
		maxSize: r.maxSize,
		defaultSize: c,
		onResize: e.onLeftPanelResize,
		panelRef: s,
		groupResizeBehavior: "preserve-pixel-size",
		children: n
	});
}
// src/resize/index.ts
var PK = "left-panel", FK = {
	description: "_description_1qm4o_8",
	buttons: "_buttons_1qm4o_22"
};
// src/core/toast/GenericToast.tsx
function IK({ description: e, detail: t, primaryLabel: n, PrimaryIcon: r, secondaryLabel: i, SecondaryIcon: a, destructive: o, onPrimaryClick: s, onSecondaryClick: c, overrideWidth: l }) {
	let u = t ? /* @__PURE__ */ D("div", { children: t }) : null;
	return /* @__PURE__ */ O("div", { children: [/* @__PURE__ */ O("div", {
		className: FK.description,
		style: { maxWidth: l },
		children: [e, u]
	}), /* @__PURE__ */ O("div", {
		className: FK.buttons,
		"aria-live": "off",
		"data-testid": "toast-buttons",
		children: [c && i && /* @__PURE__ */ D(A, {
			onClick: c,
			kind: o === "secondary" ? "destructive" : "secondary",
			Icon: a,
			size: "md",
			children: i
		}), /* @__PURE__ */ D(A, {
			onClick: s,
			kind: o === "primary" ? "destructive" : "primary",
			Icon: r,
			size: "md",
			children: n
		})]
	})] });
}
// src/core/utils/ToastContext.ts
var LK = l(null);
LK.displayName = "ToastContext";
function RK() {
	let e = g(LK);
	if (!e) throw Error("Component must be wrapped in <ToastContext.Provider /> to use useToastContext");
	return e;
}
function zK() {
	let e = S(() => new BK(), []), [t, n] = T(e.getActiveToast()), r = h(() => {
		n(e.getActiveToast());
	}, [n, e]);
	return _(() => {
		e.setCallback(r);
	}, [e, r]), [t, e];
}
var BK = class {
	currentToast;
	updateCallback;
	idSeq = 0;
	setCallback(e) {
		this.updateCallback = e;
	}
	displayToast(e) {
		let t = ++this.idSeq;
		return this.currentToast = {
			id: t,
			contents: e
		}, this.updateCallback?.(), () => {
			this.currentToast?.id === t && (this.currentToast = void 0, this.updateCallback?.());
		};
	}
	getActiveToast() {
		return this.currentToast?.contents;
	}
}, VK = class {
	get language() {
		return lx();
	}
	register(e) {
		let t = {};
		for (let n in e) for (let r in e[n]) t[r] = t[r] || {}, t[r][n] = e[n][r];
		for (let e in t) sx(e, t[e]);
	}
	translate(e, t, n) {
		return n ? U(e, t, n) : U(e, t);
	}
	humanizeTime = (e) => RD(e, this);
};
// src/room/avatar/RoomAvatar/RoomAvatarView.tsx
function HK({ vm: e, ref: t }) {
	let { name: n, idName: r, urls: i, type: a, size: o, isClickable: s, className: c, altText: l = "Avatar", title: u, tabIndex: d, role: f, ariaHidden: p } = H(e), [m, g] = T(0);
	_(() => {
		g(0);
	}, [i]);
	let v = h(() => {
		g((e) => e + 1);
	}, []), y = i[m], b = {};
	return f ? b.role = f : s ? (b.role = "button", b["aria-live"] = "off") : y || (b.role = "presentation", b["aria-label"] = void 0), /* @__PURE__ */ D(ne, {
		ref: t,
		src: y,
		id: r ?? "",
		name: n,
		type: a,
		size: o,
		className: c,
		"aria-label": l,
		onError: v,
		title: u,
		onClick: s ? e.onClick : void 0,
		tabIndex: d,
		"aria-hidden": p,
		"data-testid": "avatar-img",
		...b
	});
}
var UK = {
	statusText: "_statusText_t2gx5_8",
	menuStatusText: "_menuStatusText_t2gx5_20"
}, WK = function({ status: e, ref: t, className: n, ...r }) {
	return /* @__PURE__ */ O("div", {
		ref: t,
		...r,
		className: (0, z.default)(UK.statusText, n),
		children: [/* @__PURE__ */ D(F, {
			as: "span",
			className: UK.menuStatusEmoji,
			children: e.emoji
		}), /* @__PURE__ */ D(F, {
			as: "span",
			className: UK.menuStatusText,
			children: e.text
		})]
	});
};
// src/status/UserStatusIconView.tsx
function GK({ vm: e }) {
	let { status: t } = H(e);
	return t ? /* @__PURE__ */ D(ke, {
		description: t.text,
		children: /* @__PURE__ */ D(F, {
			as: "span",
			children: t.emoji
		})
	}) : null;
}
var KK = {
	customThemes: "_customThemes_1kxi0_8",
	form: "_form_1kxi0_15",
	list: "_list_1kxi0_22",
	theme: "_theme_1kxi0_32",
	row: "_row_1kxi0_39",
	name: "_name_1kxi0_45",
	error: "_error_1kxi0_53"
}, qK = {
	InvalidSchema: "InvalidSchema",
	DownloadFailed: "DownloadFailed",
	AlreadyInstalled: "AlreadyInstalled",
	SaveFailed: "SaveFailed"
}, JK = {
	[qK.InvalidSchema]: dx("devtools|custom_themes|error_invalid"),
	[qK.DownloadFailed]: dx("devtools|custom_themes|error_downloading"),
	[qK.AlreadyInstalled]: dx("devtools|custom_themes|error_already_installed"),
	[qK.SaveFailed]: dx("devtools|custom_themes|error_save_failed")
};
function YK({ vm: e }) {
	let { themes: t, url: n, isDownloading: r, error: i } = H(e);
	return /* @__PURE__ */ O("div", {
		className: KK.customThemes,
		children: [/* @__PURE__ */ O(Se, {
			className: KK.form,
			onSubmit: (t) => {
				t.preventDefault(), e.addTheme();
			},
			children: [/* @__PURE__ */ O(ce, {
				name: "customThemeUrl",
				children: [
					/* @__PURE__ */ D(ge, { children: U("devtools|custom_themes|url_label") }),
					/* @__PURE__ */ D(Ee, {
						value: n,
						onChange: (t) => e.setUrl(t.target.value)
					}),
					i ? /* @__PURE__ */ D(se, { children: U(JK[i]) }) : /* @__PURE__ */ D(pe, { children: U("devtools|custom_themes|help") })
				]
			}), /* @__PURE__ */ D(A, {
				type: "submit",
				size: "md",
				disabled: r || n.trim() === "",
				children: U(r ? "devtools|custom_themes|downloading" : "devtools|custom_themes|add")
			})]
		}), t.length > 0 && /* @__PURE__ */ D("ul", {
			className: KK.list,
			"aria-label": U("devtools|custom_themes|installed_heading"),
			children: t.map((t) => /* @__PURE__ */ O("li", {
				className: KK.theme,
				"aria-label": t.name,
				children: [/* @__PURE__ */ O("div", {
					className: KK.row,
					children: [
						/* @__PURE__ */ D("span", {
							className: KK.name,
							children: t.name
						}),
						t.canRefresh && /* @__PURE__ */ D(N, {
							"aria-label": U("devtools|custom_themes|refresh"),
							tooltip: U("devtools|custom_themes|refresh"),
							disabled: t.isRefreshing,
							onClick: () => void e.refreshTheme(t.name),
							children: /* @__PURE__ */ D(iw, {})
						}),
						/* @__PURE__ */ D(N, {
							destructive: !0,
							"aria-label": U("action|delete"),
							tooltip: U("action|delete"),
							disabled: t.isRefreshing,
							onClick: () => void e.removeTheme(t.name),
							children: /* @__PURE__ */ D(IS, {})
						})
					]
				}), t.error && /* @__PURE__ */ D(F, {
					as: "span",
					size: "sm",
					className: KK.error,
					children: U(JK[t.error])
				})]
			}, t.name))
		})]
	});
}
export { JO as ActionBarAction, YO as ActionBarView, Qk as AudioPlayerView, Tx as AutoHideScrollbar, Py as AvatarWithDetails, PO as BACKWARD_LOADING_KEY, iT as Banner, Ry as BaseViewModel, kK as Box, hk as CallDirection, mk as CallType, lf as Clock, qK as CustomThemeError, YK as CustomThemesView, HT as DEFAULT_EVENT_PRESENTATION, GD as DateSeparatorView, rA as DecryptionFailureBodyView, eA as DecryptionFailureReason, bT as DeleteKeyStorageView, ZO as DisambiguatedProfileView, Fy as Disposables, Pk as DmOngoingCallTileView, _k as DmTombstoneCallTileView, SD as DocumentViewerView, Ak as DurationView, rk as E2eMessageSharedIconView, nk as E2ePadlock, $O as E2ePadlockIcon, _D as ElementCallAppTileView, yD as ElementCallMockView, tT as EmojiPicker, sk as EncryptionEventState, ck as EncryptionEventView, JT as EventContentBodyView, WT as EventPresentationProvider, uk as EventPreviewView, ok as EventTileBubble, dk as EventTileView, FO as FORWARD_LOADING_KEY, nT as FacePileView, sE as FileBodyView, aE as FileBodyViewInfoIcon, iE as FileBodyViewState, SG as FlatVirtualizedList, V as Flex, IK as GenericToast, AK as GroupView, TG as GroupedVirtualizedList, XT as HiddenBodyView, QT as HiddenMediaPlaceholder, bD as HistoryVisibilityBadge, VK as I18nApi, gf as I18nContext, IE as ImageBodyView, PE as ImageBodyViewPlaceholder, NE as ImageBodyViewState, BE as ImageReplyBodyView, RE as ImageReplyBodyViewPlaceholder, Gy as KEY_SEPARATOR, PK as LEFT_PANEL_ID, mN as LINKIFIED_DATA_ATTRIBUTE, NK as LeftResizablePanelView, vT as LegacyCryptoUnsupportedView, yN as LinkedText, _N as LinkedTextContext, lN as LinkifyMatrixOpaqueIdType, sN as LinkifyOptionalSlashProtocols, oN as LinkifySupportedProtocols, zk as MJitsiWidgetEventView, Vk as MKeyVerificationRequestView, DD as MarkdownViewerView, rE as MediaBody, VN as MediaPreviewGroupPreview, Hy as MemberAvatarView, fT as MessageComposerUrlPreviewView, pA as MessageTimestampView, HE as MjolnirBodyView, zy as MockViewModel, GG as MoreOptionContent, zT as NotificationBadgeView, qG as NotificationDecoration, cN as PERMITTED_URL_SCHEMES, He as Panel, TD as PdfViewerView, iD as Pill, dD as PillInput, Uk as PinnedMessageBadge, _f as PlayPauseButton, lA as ReactionsRowButtonTooltipView, dA as ReactionsRowButtonView, cA as ReactionsRowView, VT as ReadMarker, eE as RedactedBodyView, Gk as ReplyTileView, Ve as ResizableGroup, GN as RichItem, YN as RichList, qk as RoomAvatarEventView, HK as RoomAvatarView, vP as RoomListEmptyStateView, nP as RoomListHeaderView, QG as RoomListItemContent, KG as RoomListItemContextMenu, pK as RoomListItemDragOverlayView, ZG as RoomListItemHoverMenu, WG as RoomListItemMoreOptionsMenu, YG as RoomListItemNotificationMenu, eK as RoomListItemView, uK as RoomListItemWrapper, gP as RoomListLoadingSkeleton, mP as RoomListPrimaryFilters, iP as RoomListSearchView, tK as RoomListSectionHeaderContent, oK as RoomListSectionHeaderView, sK as RoomListStickySectionHeaderView, TK as RoomListToast, DK as RoomListView, JG as RoomNotifState, jk as RoomOngoingCallTileView, cP as RoomPickerView, pD as RoomStatusBarState, mD as RoomStatusBarView, pk as RoomTombstoneCallTileView, Rk as RootCallTileView, kx as RovingAction, Xx as RovingGridIndexProvider, Ox as RovingStateActionType, Dx as RovingTabIndexContext, Hx as RovingTabIndexProvider, Qx as RovingTabIndexWrapper, gT as SasEmoji, lP as SectionCreationView, jy as SeekBar, We as Separator, MK as SeparatorView, IT as SetStatusView, Iy as Snapshot, WK as StatusTextView, XE as TextualBodyView, JE as TextualBodyViewBodyWrapperKind, qE as TextualBodyViewKind, Yk as TextualEventView, aA as ThreadMessagePreviewView, oA as ThreadSummaryView, nD as TileErrorView, jD as TimelineSeparator, GO as TimelineView, LK as ToastContext, BK as ToastRack, eS as Toolbar, QE as UnknownBodyView, aT as UploadButton, LT as UserMenu, GK as UserStatusIconView, GE as VideoBodyView, WE as VideoBodyViewState, Ly as ViewModelSubscriptions, eD as ViewSourceEventView, xK as VirtualizedRoomListView, Ie as VirtuosoMockContext, OD as WidgetContextMenuView, gD as WidgetPipView, U as _t, _x as _tDom, dx as _td, HN as attachmentIcon, Ex as checkInputableElement, e as clamp, t as defaultNumber, fN as findLinksInString, Fx as findNextSiblingElement, Ix as findPreviousSiblingElement, Zk as formatBytes, cf as formatDateForInput, sf as formatSeconds, dN as generateLinkedTextOptions, EG as getContainerAccessibleProps, OG as getGroupHeaderAccessibleProps, DG as getItemAccessibleProps, Cx as getLangsJson, lx as getLocale, Wy as getNormalizedLanguageKeys, zD as humanizeRelativeTime, RD as humanizeTime, pN as isLinkable, OT as limitUserStatusInputText, UN as linkIcon, ZM as linkifyHtml, AM as linkifyString, gx as lookupString, Uy as normalizeLanguageKey, n as percentageOf, r as percentageWithin, sx as registerTranslations, bx as replaceByRegexes, vx as sanitizeForTranslation, xx as setLanguage, ux as setLocale, cx as setMissingEntryGenerator, yx as substitute, i as sum, zK as useActiveToast, uP as useCollapseFilters, By as useCreateAutoDisposedViewModel, GT as useEventPresentation, B as useI18n, vN as useLinkedTextContext, Vy as useMockedViewModel, Ux as useRovingTabIndex, RK as useToastContext, H as useViewModel, dP as useVisibleFilters };
