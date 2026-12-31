import * as e from "react";
import t, { Children as n, cloneElement as r, createContext as i, createElement as a, forwardRef as o, isValidElement as s, memo as c, startTransition as l, useCallback as u, useContext as d, useEffect as f, useId as p, useImperativeHandle as m, useInsertionEffect as h, useLayoutEffect as g, useMemo as _, useReducer as v, useRef as y, useState as b, useSyncExternalStore as x, version as S } from "react";
import { Fragment as C, jsx as w, jsxs as T } from "react/jsx-runtime";
import { Alert as E, Avatar as D, AvatarStack as ee, Badge as O, Button as k, ChatFilter as te, CheckboxInput as ne, CheckboxMenuItem as re, ContextMenu as ie, Dropdown as ae, ErrorMessage as oe, Field as se, Form as ce, H1 as le, H2 as ue, H3 as de, Heading as A, HelpMessage as fe, IconButton as j, IndicatorIcon as pe, InlineField as me, InlineSpinner as he, Label as ge, Link as _e, Menu as ve, MenuItem as M, MenuTitle as ye, RadioMenuItem as be, ReleaseAnnouncement as xe, Root as Se, Separator as Ce, SettingsToggleInput as we, SubMenu as Te, Submit as Ee, Text as N, TextControl as De, Toast as Oe, ToggleMenuItem as ke, Tooltip as P, Unread as Ae, UnreadCounter as je } from "@vector-im/compound-web";
import { DATA_BY_CATEGORY as Me, getEmojiFromUnicode as Ne } from "@matrix-org/emojibase-bindings";
import { Virtuoso as Pe, VirtuosoMockContext as Fe } from "react-virtuoso";
import Ie, { Text as Le } from "html-react-parser";
import { flushSync as Re } from "react-dom";
import { Group as ze, Group as Be, Panel as Ve, Panel as He, Separator as Ue, Separator as We, usePanelCallbackRef as Ge } from "react-resizable-panels";
import { clamp as Ke, defaultNumber as qe, percentageOf as Je, percentageWithin as Ye, sum as Xe } from "./numbers.js";
// \0rolldown/runtime.js
var Ze = Object.create, Qe = Object.defineProperty, $e = Object.getOwnPropertyDescriptor, et = Object.getOwnPropertyNames, tt = Object.getPrototypeOf, nt = Object.prototype.hasOwnProperty, rt = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), it = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of et(t)) !nt.call(e, i) && i !== n && (r = $e(t, i), Qe(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, at = (e, t, n) => (n = e == null ? {} : Ze(tt(e)), it(t || !e || !e.__esModule || !nt.call(e, "default") ? Qe(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), ot = globalThis.Temporal, st = (e, t) => `Non-positive ${e}: ${t}`, ct = (e, t) => `Non-finite ${e}: ${t}`, lt = (e) => `Cannot convert bigint to ${e}`, ut = "Invalid object", dt = (e, t, n, r) => ft(e, t) + `; must be between ${n}-${r}`, ft = (e, t) => `Invalid ${e}: ${t}`, pt = 1e3, mt = 1e6, ht = 1e9, gt = 6e10, _t = 36e11;
function vt(e) {
	return e === void 0 ? Object.create(null) : Tt(e);
}
function yt(e, t = "number") {
	if (typeof e == "bigint") throw TypeError(lt(t));
	if (e = Number(e), !Number.isFinite(e)) throw RangeError(ct(t, e));
	return e;
}
function bt(e, t) {
	return Math.trunc(yt(e, t)) || 0;
}
function xt(e, t) {
	return St(bt(e, t), t);
}
function St(e, t = "number") {
	if (e <= 0) throw RangeError(st(t, e));
	return e;
}
function Ct(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function wt(e) {
	return e !== null && (typeof e == "object" || typeof e == "function");
}
function Tt(e) {
	if (!wt(e)) throw TypeError(ut);
	return e;
}
// ../../node_modules/.pnpm/temporal-polyfill@1.0.9/node_modules/temporal-polyfill/chunks/internal.js
var Et = ft, Dt = (e) => `Missing ${e}`, Ot = (e, t, n) => ft(e, t) + "; must be " + Object.keys(n).join(), kt = "Cannot use valueOf", At = "Invalid calling context", jt = (e) => "Missing year" + (e ? "/era/eraYear" : ""), Mt = "Invalid leap month", Nt = (e) => ft("Calendar", e), Pt = (e, t) => `Unknown calendar ${e}; might need ${t}`, Ft = (e) => ft("TimeZone", e), It = (e) => `Cannot parse: ${e}`, Lt = Ct, Rt = wt;
function F(e) {
	throw RangeError(e);
}
function zt(e) {
	throw TypeError(e);
}
function Bt(e, t, n, r, i) {
	return Vt(t, ((e, t) => {
		let n = e[t];
		return n === void 0 && zt(Dt(t)), n;
	})(e, t), n, r, i);
}
function Vt(e, t, n, r, i, a) {
	let o = Lt(t, n, r);
	return i && t !== o && F(((e, t, n, r, i) => i ? dt(e, i[t], i[n], i[r]) : dt(e, t, n, r))(e, t, n, r, a)), o;
}
function Ht(e, t = Map, n = 1e4) {
	let r = new t();
	return (t, ...i) => {
		if (r.has(t)) return r.get(t);
		r.size >= n && r.clear();
		let a = e(t, ...i);
		return r.set(t, a), a;
	};
}
var Ut = (e) => Wt({ name: e }, 1), Wt = (e, t) => Kt((e) => ({
	value: e,
	configurable: 1,
	writable: !t
}), e), Gt = (e) => ({ [Symbol.toStringTag]: {
	value: e,
	configurable: 1
} });
function Kt(e, t) {
	let n = {};
	for (let r in t) n[r] = e(t[r], r);
	return n;
}
function qt(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
function Jt(e) {
	let t = {};
	for (let n of e) t[n] = (e) => e[n];
	return t;
}
function Yt(e, t, n = Object.create(null)) {
	for (let r of e) n[r] = t[r];
	return n;
}
function Xt(e, t, n) {
	for (let r of e) if (t[r] !== n[r]) return 0;
	return 1;
}
function Zt(e, t, n) {
	let r = { ...n };
	for (let n = 0; n < t; n++) r[e[n]] = 0;
	return r;
}
function Qt(e, ...t) {
	return (...n) => e(...t, ...n);
}
function $t() {}
function en(e) {
	return e[0].toUpperCase() + e.substring(1);
}
function tn(...e) {
	return [].concat(...e).sort();
}
function nn(e) {
	return RegExp(`^${e}$`);
}
function rn(e) {
	return parseInt(e.padEnd(9, "0"));
}
function an(e) {
	return e === void 0 ? 0 : parseInt(e);
}
function on(e, t) {
	return String(t).padStart(e, "0");
}
var sn = /*@__PURE__*/ Qt(on, 2);
function cn(e, t) {
	return Math.sign(e - t);
}
function ln(e, t) {
	return e < t ? -1 : +(e > t);
}
function un(e, t) {
	let n = e / t;
	return e % t < 0n ? n - 1n : n;
}
function dn(e, t) {
	let n = un(e, t);
	return [n, e - n * t];
}
function fn(e, t) {
	return [Math.floor(e / t), pn(e, t)];
}
function pn(e, t) {
	return (e % t + t) % t;
}
function mn(e, t) {
	return Math.trunc(e / t) || 0;
}
function hn(e, t) {
	return e % t || 0;
}
function gn(e, t = 1) {
	return t * (.5 + e / 5);
}
function _n(e) {
	return Math.abs(e % 1) === .5;
}
var vn = "iso8601", yn = {
	bce: -1,
	ce: 0
};
function bn(e) {
	let t = e.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, "");
	return t === "bc" || t === "b" ? "bce" : t === "ad" || t === "a" ? "ce" : t;
}
function xn(e) {
	return e === void 0 ? "iso8601" : e === 0 ? "gregory" : e.id;
}
var Sn = /^M(\d{2})(L?)$/;
function Cn(e) {
	let t = Sn.exec(e);
	return t || F(((e) => `Invalid monthCode: ${e}`)(e)), [parseInt(t[1]), !!t[2]];
}
function wn(e, t) {
	return "M" + sn(e) + (t ? "L" : "");
}
function Tn(e, t, n) {
	return e + (t || n && e >= n ? 1 : 0);
}
var En = {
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
}, Dn = /*@__PURE__*/ Object.keys(En), On = pt, kn = mt, An = ht, jn = gt, Mn = _t, Nn = 864e11, Pn = [
	1,
	On,
	kn,
	An,
	jn,
	Mn,
	Nn
], Fn = /*@__PURE__*/ BigInt(On), In = /*@__PURE__*/ BigInt(kn), Ln = /*@__PURE__*/ BigInt(An), Rn = /*@__PURE__*/ BigInt(jn), zn = /*@__PURE__*/ BigInt(Mn), Bn = /*@__PURE__*/ BigInt(Nn);
function Vn(e, t) {
	return Number((e << 256n) / t) / 2 ** 256;
}
var Hn = /*@__PURE__*/ Dn.slice(0, 6), Un = /*@__PURE__*/ Jt(Hn), Wn = ["year"], Gn = ["day"], Kn = [
	"day",
	"month",
	"year"
], qn = ["offset"], Jn = ["timeZone"], Yn = ["era", "eraYear"], Xn = [
	"era",
	"eraYear",
	"year"
], Zn = ["month", "monthCode"], Qn = [
	"day",
	"month",
	"monthCode"
], $n = /*@__PURE__*/ tn(Hn), er = /*@__PURE__*/ tn(Yn, Wn), tr = /*@__PURE__*/ tn(Zn, Wn), nr = /*@__PURE__*/ tn(Yn, tr), rr = /*@__PURE__*/ tn(["monthCode"], Wn), ir = /*@__PURE__*/ tn(Yn, rr), ar = /*@__PURE__*/ tn(Gn, ["monthCode"]), or = /*@__PURE__*/ tn(Gn, tr), sr = /*@__PURE__*/ tn(Gn, Yn, tr), cr = /*@__PURE__*/ tn(or, Hn), lr = /*@__PURE__*/ tn(sr, Hn), ur = /*@__PURE__*/ tn(or, Hn, qn), dr = /*@__PURE__*/ tn(sr, Hn, qn), fr = /*@__PURE__*/ tn(or, Hn, qn, Jn), pr = /*@__PURE__*/ tn(sr, Hn, qn, Jn), mr = /*@__PURE__*/ tn(Gn, rr), hr = /*@__PURE__*/ tn(Gn, Yn, rr), gr = /*@__PURE__*/ qt(Hn, 0);
function _r(e) {
	return yr(e, 1), e;
}
var vr = {
	hour: 23,
	minute: 59,
	second: 59
};
function yr(e, t) {
	let n = {};
	for (let r of Hn) n[r] = Vt(r, e[r], 0, vr[r] || 999, t);
	return n;
}
function br(e) {
	return Sr(e) * An + Cr(e);
}
function xr(e) {
	return 1e3 * Sr(e) + e.millisecond;
}
function Sr(e) {
	return 3600 * e.hour + 60 * e.minute + e.second;
}
function Cr(e) {
	return e.millisecond * kn + e.microsecond * On + e.nanosecond;
}
function wr(e) {
	let [t, n] = fn(e, Nn);
	return [Tr(n), t];
}
function Tr(e) {
	let [t, n] = fn(e, kn), [r, i] = fn(n, On);
	return Er(t, r, i);
}
function Er(e, t = 0, n = 0) {
	let [r, i] = fn(e, 36e5), [a, o] = fn(i, 6e4), [s, c] = fn(o, 1e3);
	return {
		hour: r,
		minute: a,
		second: s,
		millisecond: c,
		microsecond: t,
		nanosecond: n
	};
}
function Dr(e) {
	let [t, n] = dn(e, Ln);
	return [Number(t), Number(n)];
}
function Or(e) {
	return Number(un(e, In));
}
function kr(e) {
	return jr(e) + BigInt(br(e));
}
function Ar(e) {
	return Mr(e) + xr(e);
}
function jr(e) {
	return BigInt(Nr(e)) * Bn;
}
function Mr(e) {
	return 864e5 * Nr(e);
}
function Nr(e) {
	return Pr(e.year, e.month, e.day);
}
function Pr(e, t = 1, n = 1) {
	let r = t - 1;
	return e += Math.floor(r / 12), t = pn(r, 12), Date.UTC(e % 400 - 400, t, 0) / 864e5 + 146097 * (mn(e, 400) + 1) + n;
}
function Fr(e) {
	let [t, n] = dn(e, Bn);
	return {
		...Ir(Number(t)),
		...Tr(Number(n))
	};
}
function Ir(e) {
	let t = /* @__PURE__ */ new Date(864e5 * pn(e, 146097));
	return {
		year: t.getUTCFullYear() + 400 * Math.floor(e / 146097),
		month: t.getUTCMonth() + 1,
		day: t.getUTCDate()
	};
}
function Lr(e) {
	return [e, 0];
}
function Rr(e, t) {
	if (!t) return {
		year: 1972,
		month: e
	};
}
function zr(e, t, n) {
	return {
		year: e,
		month: t,
		day: n
	};
}
function Br(e, t) {
	switch (t) {
		case 2: return Hr(e) ? 29 : 28;
		case 4:
		case 6:
		case 9:
		case 11: return 30;
	}
	return 31;
}
function Vr(e) {
	return Hr(e) ? 366 : 365;
}
function Hr(e) {
	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
}
function Ur(e, t, n) {
	return e += mn(n, 12), (t += hn(n, 12)) < 1 ? (e--, t += 12) : t > 12 && (e++, t -= 12), {
		year: e,
		month: t
	};
}
function Wr(e, t, n, r) {
	return 12 * (n - e) + r - t;
}
function Gr(e) {
	return pn(Pr(e.year, e.month, e.day) + 4, 7) || 7;
}
function Kr(e) {
	return Pr(e.year, e.month, e.day) - Pr(e.year) + 1;
}
function qr(e) {
	let t = e.year, n = Math.floor((Kr(e) - Gr(e) + 10) / 7), r = Jr(t);
	return n < 1 ? n = r = Jr(--t) : n > r && (n = 1, r = Jr(++t)), {
		weekOfYear: n,
		yearOfWeek: t,
		De: r
	};
}
function Jr(e) {
	let t = Gr({
		year: e,
		month: 1,
		day: 1
	});
	return t === 4 || t === 3 && Hr(e) ? 53 : 52;
}
function Yr({ year: e }) {
	return e < 1 ? {
		era: "bce",
		eraYear: 1 - e
	} : {
		era: "ce",
		eraYear: e
	};
}
function Xr(e) {
	return Zr(e), _r(e);
}
function Zr(e) {
	return Qr(e, 1), e;
}
function Qr(e, t) {
	let { year: n } = e, r = Bt(e, "month", 1, 12, t);
	return {
		year: n,
		month: r,
		day: Bt(e, "day", 1, Br(n, r), t)
	};
}
function $r(e, t) {
	return e ? e.ae(t) : t;
}
function ei(e, t, n) {
	return e ? e.L(t, n) : Lr(n);
}
function ti(e, t) {
	return e === 0 ? Yr(t) : e && e.h?.(t) || {};
}
function ni(e, t, n, r) {
	return e ? e.de(t, n, r) : zr(t, n, r);
}
function ri(e, t) {
	return e ? e.j(t) : 12;
}
function ii(e, t, n) {
	return e ? e.o(t, n) : Br(t, n);
}
function ai(e, t) {
	let { year: n, month: r } = $r(e, t), [i, a] = ei(e, n, r);
	return wn(i, a);
}
function oi(e, t) {
	let { year: n } = $r(e, t);
	return e ? e.p(n) : Hr(n);
}
function si(e, t) {
	let { year: n } = $r(e, t);
	return ri(e, n);
}
function ci(e, t) {
	let { year: n, month: r } = $r(e, t);
	return ii(e, n, r);
}
function li(e, t) {
	let { year: n } = $r(e, t);
	return e ? e.i(n) : Vr(n);
}
function ui(e, t) {
	if (!e) return Kr(t);
	let { year: n } = $r(e, t), r = ni(e, n, 1, 1);
	return Nr(t) - Nr(r) + 1;
}
function di(e, t) {
	return e === void 0 ? qr(t).weekOfYear : void 0;
}
function fi(e, t) {
	return e === void 0 ? qr(t).yearOfWeek : void 0;
}
var pi = /*@__PURE__*/ Dn.map((e) => e + "s"), mi = /*@__PURE__*/ Jt(pi), hi = /*@__PURE__*/ tn(pi), gi = /*@__PURE__*/ pi.slice(0, 6), _i = /*@__PURE__*/ pi.slice(6), vi = /*@__PURE__*/ _i.slice(1), yi = /*@__PURE__*/ qt(pi, 0), bi = /*@__PURE__*/ qt(gi, 0), xi = /*@__PURE__*/ Qt(Zt, pi);
function Si(e, t) {
	return t ?? F(Dt(e)), t;
}
var Ci = /*@__PURE__*/ Qt(wi, "string");
function wi(e, t, n = e) {
	return typeof t !== e && zt(Et(n, t)), t;
}
function Ti(e, t = "number") {
	return Number.isInteger(e) || F(((e, t) => `Non-integer ${e}: ${t}`)(t, e)), e || 0;
}
function Ei(e) {
	return typeof e == "symbol" && zt("Cannot convert Symbol to string"), String(e);
}
function Di(e) {
	if (!wt(e)) return e;
	let t = e[Symbol.toPrimitive];
	if (t != null) {
		typeof t != "function" && zt();
		let n = Reflect.apply(t, e, ["string"]);
		return wt(n) && zt(), n;
	}
	return Date.prototype[Symbol.toPrimitive].call(e, "string");
}
function Oi(e) {
	return typeof e == "boolean" ? BigInt(+!!e) : typeof e == "string" ? BigInt(e) : (typeof e != "bigint" && zt(`Invalid bigint: ${e}`), e);
}
function ki(e, t) {
	return Ti(yt(e, t), t);
}
var Ai = "smallestUnit", ji = {
	constrain: 0,
	reject: 1
}, Mi = {
	compatible: 0,
	reject: 1,
	earlier: 2,
	later: 3
}, Ni = {
	reject: 0,
	use: 1,
	prefer: 2,
	ignore: 3
}, Pi = {
	auto: 0,
	never: 1,
	critical: 2,
	always: 3
}, Fi = {
	auto: 0,
	never: 1,
	critical: 2
}, Ii = {
	auto: 0,
	never: 1
}, Li = {
	floor: 0,
	halfFloor: 1,
	ceil: 2,
	halfCeil: 3,
	trunc: 4,
	halfTrunc: 5,
	expand: 6,
	halfExpand: 7,
	halfEven: 8
}, Ri = [
	Math.floor,
	(e) => _n(e) ? Math.floor(e) : Math.round(e),
	Math.ceil,
	(e) => _n(e) ? Math.ceil(e) : Math.round(e),
	Math.trunc,
	(e) => _n(e) ? Math.trunc(e) || 0 : Math.round(e),
	(e) => e < 0 ? Math.floor(e) : Math.ceil(e),
	(e) => Math.sign(e) * Math.round(Math.abs(e)) || 0,
	(e) => _n(e) ? (e = Math.trunc(e) || 0) + e % 2 : Math.round(e)
], zi = {
	previous: -1,
	next: 1
};
function Bi(e) {
	let t = e.roundingIncrement;
	if (t === void 0) return 1;
	let n = bt(t, "roundingIncrement");
	return (n < 1 || n > 10 ** 9) && F(Et("roundingIncrement", n)), n;
}
function Vi(e) {
	let t = e.fractionalSecondDigits;
	if (t !== void 0) {
		if (typeof t != "number") {
			if (Ei(t) === "auto") return;
			F(Et("fractionalSecondDigits", t));
		}
		t = Vt("fractionalSecondDigits", Math.floor(t), 0, 9, 1);
	}
	return t;
}
function Hi(e, t, n = 0, r) {
	let i = t[e];
	if (i === void 0) return r ? n : void 0;
	if (i = Ei(i), i === "auto") return r ? n : null;
	let a = En[i];
	return a === void 0 && (a = pi.indexOf(i)), a < 0 && F(Ot(e, i, En)), a;
}
function Ui(e, t, n, r = 0) {
	let i = n[e];
	if (i === void 0) return r;
	let a = Ei(i), o = t[a];
	return o === void 0 && F(Ot(e, a, t)), o;
}
var Wi = /*@__PURE__*/ Qt(Hi, Ai), Gi = /*@__PURE__*/ Qt(Hi, "largestUnit"), Ki = /*@__PURE__*/ Qt(Hi, "unit"), qi = /*@__PURE__*/ Qt(Ui, "overflow", ji), Ji = /*@__PURE__*/ Qt(Ui, "disambiguation", Mi), Yi = /*@__PURE__*/ Qt(Ui, "offset", Ni), Xi = /*@__PURE__*/ Qt(Ui, "calendarName", Pi), Zi = /*@__PURE__*/ Qt(Ui, "timeZoneName", Fi), Qi = /*@__PURE__*/ Qt(Ui, "offset", Ii), $i = /*@__PURE__*/ Qt(Ui, "roundingMode", Li), ea = /*@__PURE__*/ Qt(Ui, "direction", zi);
function ta(e, t) {
	return typeof e == "string" ? ((e, t) => {
		let n = Object.create(null);
		return n[e] = t, n;
	})(t, e) : Tt(e);
}
function na(e, t, n, r) {
	let i = r ? Nn : Pn[t + 1];
	if (i) {
		let n = e * Pn[t];
		(i % n || !r && n === i) && F(Et("roundingIncrement", e));
	} else !n && e > 1 && F(Et("roundingIncrement", e));
	return e;
}
function ra(e, t, n, r) {
	return t != null && Vt(e, t, n, r, 1, Dn), t;
}
function ia(e, t) {
	t > e && F("smallestUnit > largestUnit");
}
function aa(e, t, n, r = 9, i = 0, a = 4) {
	t = vt(t);
	let o = Gi(t, i), s = Bi(t), c = $i(t, a), l = Wi(t, i, 1);
	return o = ra("largestUnit", o, i, r), l = ra(Ai, l, i, r), o == null ? o = Math.max(n, l) : ia(o, l), s = na(s, l, 1), e && (c = ((e) => e < 4 ? (e + 2) % 4 : e)(c)), [
		o,
		l,
		s,
		c
	];
}
function oa(e, t = 6, n) {
	let r = Bi(e = ta(e, Ai)), i = $i(e, 7), a = Wi(e);
	return a = Si(Ai, a), a = ra(Ai, a, 0, t), r = na(r, a, void 0, n), [
		a,
		r,
		i
	];
}
function sa(e, t) {
	return Yt(Kn, e, Yt(Hn, t));
}
var ca = /*@__PURE__*/ BigInt(1e8) * Bn, la = /*@__PURE__*/ BigInt(-1e8) * Bn, ua = la - Bn;
function da(e) {
	let t = 12 * e.year + e.month;
	return (t < -3261848 || t > 3309129) && F("Out-of-bounds date"), e;
}
function fa(e, t = 1) {
	let n = jr(e);
	return (n < (t ? ua : la) || n > ca) && F("Out-of-bounds date"), e;
}
function pa(e) {
	return ma(kr(e)), e;
}
function ma(e) {
	return (e <= ua || e >= ca + Bn) && F("Out-of-bounds date"), e;
}
function ha(e) {
	return (e < la || e > ca) && F("Out-of-bounds date"), e;
}
function ga(e, t) {
	return ha(jr(e) + BigInt(br(e) - t));
}
function _a(e, t, n) {
	return va(e / t, n) * t || 0;
}
function va(e, t) {
	return Ri[t](e);
}
function ya(e, t, n, r) {
	let { me: i, _: a, ee: o } = xa(e, t, r, n), s = o - a;
	return s ? Vn(BigInt(i) * s + BigInt(t) * (n - a), s) : i;
}
function ba(e, t, n, r) {
	let i = Ca(t, e._, e.ee);
	return _a(e.me + i * (e.qe - e.me), n, r);
}
function xa(e, t, n, r) {
	let i = Sa(e, t, n);
	return ((e, t, n, r) => r > 0 ? t <= e && e <= n : n <= e && e <= t)(r, i._, i.ee, Math.sign(t)) || (i = Sa(e + t, t, n)), i;
}
function Sa(e, t, n) {
	let r = e + t;
	return {
		me: e,
		qe: r,
		_: n(e),
		ee: n(r)
	};
}
function Ca(e, t, n) {
	let r = n - t, i = e - t;
	if (!i) return 0;
	let a = i < 0n ? -i : i, o = r < 0n ? -r : r, s = ln(i, 0n) === ln(r, 0n) ? 1 : -1;
	return ln(a, o) <= 0 ? a === o ? s : gn(ln(2n * a, o), s) : Number(i) / Number(r);
}
function wa(e) {
	return { epochNanoseconds: e };
}
function Ta(e, t, n) {
	return {
		calendar: n,
		timeZone: t,
		epochNanoseconds: e
	};
}
function Ea(e, t) {
	return Yt(Hn, e, Da(e, t));
}
function Da(e, t) {
	return Yt(Kn, e, { calendar: t });
}
function Oa(e) {
	return Yt(Hn, e);
}
function ka(e) {
	return Yt(pi, e, { sign: Zo(e) });
}
function Aa(e, t, n, r) {
	return Ta(t === 6 ? Ia(e, r) : La(e, t, n, r), e.timeZone, e.calendar);
}
function ja(e) {
	let [t, n] = Ga(e);
	return Number(n - t) / Mn;
}
function Ma(e) {
	let { timeZone: t, calendar: n } = e;
	return Ta(io(t, sa($a(e), gr)), t, n);
}
function Na(e, t, n, r, i, a, o, s) {
	if (r === 0 && i === 1) return e;
	let c = Zo(e) || 1, [l, u, d] = (Uo(r, s) ? s && r < 6 && n >= 6 ? Ua : Wa : Ha)(c, e, t, n, r, i, a, o);
	return d && r !== 7 && (l = ((e, t, n, r, i, a) => {
		for (let o = r + 1; o <= n; o++) {
			if (o === 7 && n !== 7) continue;
			let r = xi(o, e);
			r[pi[o]] += i;
			let s = ln(t, zo(a, r));
			if (s && s !== i) break;
			e = r;
		}
		return e;
	})(l, u, n, Math.max(6, r), c, o)), l;
}
function Pa(e, t, n, r, i) {
	let a = Ja(ns(e), Qa(n, r), i);
	return {
		...yi,
		...as(a, t)
	};
}
function Fa(e, t, n) {
	let r = Math.max(Math.min(cs(e), 6), 3);
	return as(Ja(ns(e), BigInt(t), n), r);
}
function Ia(e, t) {
	let [n, r] = Ga(e);
	return Ka(e.epochNanoseconds, n, r, t);
}
function La(e, t, n, r) {
	if (t === 0 && n === 1) return e.epochNanoseconds;
	let i = $a(e);
	return to(e.timeZone, Ra(i, t, n, r), i.offsetNanoseconds);
}
function Ra(e, t, n, r) {
	return Ba(e, Za(t, n), r, Pn[t + 1]);
}
function za(e, t, n, r) {
	return Va(e, Za(t, n), r, Pn[t + 1]);
}
function Ba(e, t, n, r) {
	let [i, a] = Va(e, t, n, r), o = sa(vo(e, a), i);
	return pa(o), o;
}
function Va(e, t, n, r = Nn) {
	let i = br(e), a = i % r;
	return wr(i - a + _a(a, t, n));
}
function Ha(e, t, n, r, i, a, o, s) {
	let c = pi[i], l = xi(i, t);
	i === 7 && (t = {
		...t,
		weeks: t.weeks + Math.trunc(t.days / 7)
	});
	let u = mn(t[c], a) * a, d = xa(u, a * e, (e) => (l[c] = e, zo(s, l)), n), f = ba(d, n, a, o);
	return l[c] = f, [
		l,
		f === d.qe ? d.ee : d._,
		f !== u
	];
}
function Ua(e, t, n, r, i, a, o, s) {
	let c = Number(rs(t)), l = Za(i, a), u = _a(c, l, o), d = {
		...t,
		...bi
	}, f = s.V(d), p = s.V({
		...d,
		days: d.days + e
	}), m = Number(p - f);
	Math.sign(m) !== e && F("Out-of-bounds TimeZone gap");
	let h = u - m, g = 0, _;
	h && Math.sign(h) !== e ? _ = f + BigInt(u) : (g += e, u = _a(h, l, o), _ = p + BigInt(u));
	let v = os(u);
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
function Wa(e, t, n, r, i, a, o) {
	let s = ns(t), c = Ja(s, Qa(i, a), o), l = c - s, u = Math.sign(Number(c / Bn) - Number(s / Bn)) === e, d = as(c, Math.min(r, 6));
	return [
		{
			...t,
			...d
		},
		n + l,
		u
	];
}
function Ga(e) {
	let { timeZone: t } = e, n = sa($a(e), gr), r = sa(vo(n, 1), gr);
	return [io(t, n), io(t, r)];
}
function Ka(e, t, n, r) {
	return va(Ca(e < n ? e : n - 1n, t, n), r) ? n : t;
}
function qa(e) {
	return _a(e, jn, 7);
}
function Ja(e, t, n) {
	return Xa(e, t, n, e / t % 2n);
}
function Ya(e, t, n) {
	let [r, i] = dn(e, Bn), a = r * Bn;
	return a + Xa(i, t, n, a / t + i / t & 1n);
}
function Xa(e, t, n, r) {
	let i = e / t, a = e % t, o = 0;
	a && (o = gn(ln(2n * (a < 0n ? -a : a), t), Math.sign(Number(a))));
	let s = va(Number(r) + o, n);
	return (i - r + BigInt(s)) * t;
}
function Za(e, t) {
	return Pn[e] * t;
}
function Qa(e, t) {
	return BigInt(Pn[e]) * BigInt(t);
}
var $a = /*@__PURE__*/ Ht(eo, WeakMap);
function eo(e) {
	let { epochNanoseconds: t, timeZone: n } = e, r = n.B(t);
	return {
		...Fr(t + BigInt(r)),
		offsetNanoseconds: r
	};
}
function to(e, t, n) {
	return no(e, t, n, 2, 0);
}
function no(e, t, n, r = 0, i = 0, a, o) {
	if (o || n !== void 0 && r === 1) return ga(t, n || 0);
	let s = e.N(t);
	if (n !== void 0 && r !== 3) {
		fa(t, 0);
		let e = ((e, t, n, r) => {
			let i = kr(t);
			r && (n = qa(n));
			for (let t of e) {
				let e = Number(i - t);
				if (r && (e = qa(e)), e === n) return t;
			}
		})(s, t, n, a);
		if (e !== void 0) return e;
		r === 0 && F("Invalid TimeZone offset");
	}
	return ro(e, t, i, s);
}
function ro(e, t, n = 0, r = e.N(t)) {
	if (r.length === 1) return r[0];
	if (n === 1 && F("Ambiguous offset"), r.length) return r[+(n === 3)];
	let i = kr(t), a = ((e, t) => {
		let n = e.B(t - Bn);
		return ((e) => (e > Nn && F("Out-of-bounds TimeZone gap"), e))(e.B(t + Bn) - n);
	})(e, i), o = Fr(i + BigInt(a * (n === 2 ? -1 : 1)));
	return (r = e.N(o))[n === 2 ? 0 : r.length - 1];
}
function io(e, t) {
	let n = e.N(t);
	if (n.length) return n[0];
	let r = kr(t) - Bn;
	return e.C(r, 1);
}
function ao(e, t, n, r = 0) {
	let i = cs(n, 7);
	return n[pi[i]] && Vt("unit", i, 8, 9, 1, pi), fo(e, uo(e, fa(fo(e, t)), n, r));
}
function oo(e, t, n = 0) {
	let { calendar: r, epochNanoseconds: i, timeZone: a } = e, o = rs(t), s = i;
	if (ss(t)) {
		let i = $a(e);
		s = ro(a, sa(uo(r, i, {
			...t,
			...bi
		}, n), i)) + o;
	} else s += o;
	return {
		...e,
		epochNanoseconds: ha(s)
	};
}
function so(e, t, n, r = 0) {
	let [i, a] = co(t, n);
	return pa(sa(uo(e, t, {
		...n,
		...bi,
		days: n.days + a
	}, r), i));
}
function co(e, t) {
	return go(e, rs(t));
}
function lo(e, t) {
	return _o(e, (Vt("unit", cs(n = t), 0, 5, 1, pi), rs(n)));
	var n;
}
function uo(e, t, n, r = 0) {
	let { years: i, months: a, weeks: o, days: s } = n, c;
	if (s += Number(rs(n) / Bn), i || a) c = po(e, t, i, a, r);
	else {
		if (!o && !s) return t;
		c = t;
	}
	return (o || s) && (c = vo(c, 7 * o + s)), fa(c);
}
function fo(e, t) {
	return vo(t, 1 - $r(e, t).day);
}
function po(e, t, n, r, i) {
	let { year: a, month: o, day: s } = $r(e, t);
	if (n) {
		let [t, r] = ei(e, a, o);
		a += n, o = Vt("month", ho(e, a, t, r, i), 1, ri(e, a), i);
	}
	if (r) {
		let t = mo(e, a, o, r);
		({year: a, month: o} = t);
	}
	return s = Vt("day", s, 1, ii(e, a, o), i), ni(e, a, o, s);
}
function mo(e, t, n, r) {
	return e ? e.ne(t, n, r) : Ur(t, n, r);
}
function ho(e, t, n, r, i) {
	let a = e ? e.q(t) : void 0;
	if (r) {
		let t = e ? e.l : void 0;
		if (a !== void 0 && (t < 0 || a === n + 1)) return a;
		if (i === 1 && F(Mt), t < 0) return -t;
	}
	return Tn(n, 0, a);
}
function go(e, t) {
	let n = Number(t / Bn), r = Number(t % Bn), [i, a] = wr(br(e) + r);
	return [i, n + a];
}
function _o(e, t) {
	return ha(e + t);
}
function vo(e, t) {
	return t ? Ir(Nr(e) + t) : e;
}
function yo(e, t) {
	return bo(xn(e), xn(t)), e;
}
function bo(e, t) {
	e !== t && F(((e, t) => `Mismatching calendars: ${e} and ${t}`)(e, t));
}
function xo(e, t) {
	return e.m !== t.m && F(`Mismatching time zones: ${e.id} and ${t.id}`), e;
}
function So(e) {
	return e.timeZone.id;
}
function Co(e, t, n, r, i, a, o) {
	return r < 6 ? ko(t.epochNanoseconds, n.epochNanoseconds, r, i, a, o) : ((e, t, n, r, i, a, o) => {
		let s = xo(t.timeZone, n.timeZone), c = n.epochNanoseconds;
		if (c === t.epochNanoseconds) return yi;
		let l;
		return l = Ao(s, e, t, n, r), l = Na(l, c, r, i, a, o, Bo(e, s, t), 1), l;
	})(e, t, n, r, i, a, o);
}
function wo(e, t, n, r, i, a, o) {
	return r <= 6 ? ko(kr(t), kr(n), r, i, a, o) : ((e, t, n, r, i, a, o) => {
		let s = kr(n), c = ln(s, kr(t));
		if (!c) return yi;
		let l;
		return l = Mo(e, t, n, c, r), l = Na(l, s, r, i, a, o, ((e, t) => ({
			re: kr(t),
			V: (n) => kr(sa(uo(e, t, n), t))
		}))(e, t)), l;
	})(e, t, n, r, i, a, o);
}
function To(e, t, n, r, i, a, o) {
	let s = fo(e, t), c = fo(e, n);
	return Fo(s, c) ? Oo(e, fa(s), fa(c), r, i, a, o, 8) : yi;
}
function Eo(e, t, n, r, i, a, o, s = 6) {
	return r === 6 ? ko(jr(t), jr(n), r, i, a, o) : Oo(e, t, n, r, i, a, o, s);
}
function Do(e, t, n, r, i, a) {
	let o = _a(br(t) - br(e), Za(r, i), a);
	return {
		...yi,
		...os(o, n)
	};
}
function Oo(e, t, n, r, i, a, o, s = 6) {
	let c = jr(n);
	if (!Fo(t, n)) return yi;
	let l;
	return l = Po(e, t, n, r), i === s && a === 1 || (l = Na(l, c, r, i, a, o, Vo(e, t))), l;
}
function ko(e, t, n, r, i, a) {
	return {
		...yi,
		...as(Ja(t - e, Qa(r, i), a), n)
	};
}
function Ao(e, t, n, r, i) {
	return i < 6 ? {
		...yi,
		...as(r.epochNanoseconds - n.epochNanoseconds, i)
	} : ((e, n, r) => {
		let a = ln(r.epochNanoseconds, n.epochNanoseconds);
		if (!a) return yi;
		if (!Fo($a(n), $a(r))) return {
			...yi,
			...as(r.epochNanoseconds - n.epochNanoseconds, 5)
		};
		let [o, s, c] = No(e, n, r, a);
		return {
			...(l = o, u = s, Po(t, l, u, i)),
			...os(c)
		};
		var l, u;
	})(e, n, r);
}
function jo(e, t, n, r) {
	let i = kr(t), a = kr(n), o = ln(a, i);
	return o ? r <= 6 ? {
		...yi,
		...as(a - i, r)
	} : Mo(e, t, n, o, r) : yi;
}
function Mo(e, t, n, r, i) {
	let a = n, o = br(n) - br(t);
	return Math.sign(o) === -r && (a = vo(n, -r), o += Nn * r), {
		...Po(e, t, a, i),
		...os(o)
	};
}
function No(e, t, n, r) {
	let i = $a(t), a = $a(n), o = n.epochNanoseconds, s = 0, c = br(a) - br(i);
	Math.sign(c) === -r && s++;
	let l = r > 0 ? 2 : 1;
	for (;; s++) {
		let t = vo(a, s * -r), n = ro(e, sa(t, i));
		if (s === l || ln(o, n) !== -r) return [
			i,
			t,
			Number(o - n)
		];
	}
}
function Po(e, t, n, r) {
	if (r <= 7) return ((e, t, n) => {
		let r = Io(t, n);
		return e ? {
			...yi,
			weeks: mn(r, 7),
			days: hn(r, 7)
		} : {
			...yi,
			days: r
		};
	})(r === 7, t, n);
	let i = Fo(n, t), a = 0, o = 0, s = 0;
	if (i) {
		let { year: c, month: l, day: u } = $r(e, t), { year: d, month: f, day: p } = $r(e, n), m = cn(u, p), h = l;
		if (r === 9 && (a = d - c)) {
			let [t, n] = ei(e, c, l), [r, o] = ei(e, d, f);
			h = ho(e, d, t, n, 0), (i * (cn(2 * t + Number(n), 2 * r + Number(o)) || m) > 0 || i * (cn(h, f) || m) > 0) && (a -= i, h = ho(e, c + a, t, n, 0));
		}
		o = (e ? e.he(c + a, h, d, f) : Wr(c + a, h, d, f)) - (i * m > 0 ? i : 0), s = Io(a || o ? po(e, t, a, o, 0) : t, n);
	}
	return {
		...yi,
		years: a,
		months: o,
		days: s
	};
}
function Fo(e, t) {
	return cn(e.year, t.year) || cn(e.month, t.month) || cn(e.day, t.day);
}
function Io(e, t) {
	return Nr(t) - Nr(e);
}
function Lo(e, t, n) {
	return Ho(e) ? ((e, t, n) => {
		let { calendar: r, timeZone: i } = e, a = oo(e, t);
		return [
			Ao(i, r, e, a, n),
			a.epochNanoseconds,
			Bo(r, i, e)
		];
	})(e, t, n) : ((e, t, n) => {
		let { calendar: r } = e, i = pa(sa(e, gr)), a = so(r, i, t);
		return [
			jo(r, i, a, n),
			kr(a),
			Vo(r, e)
		];
	})(e, t, n);
}
function Ro(e, t) {
	return t.days + Nr(uo(e.calendar, e, {
		...t,
		...bi,
		days: 0
	})) - Nr(e);
}
function zo(e, t) {
	return ss(t) ? e.V(t) : e.re;
}
function Bo(e, t, n) {
	let r = $a(n);
	return {
		re: n.epochNanoseconds,
		V: (n) => ro(t, sa(uo(e, r, n), r))
	};
}
function Vo(e, t) {
	return {
		re: jr(t),
		V: (n) => jr(uo(e, t, n))
	};
}
function Ho(e) {
	return "timeZone" in e;
}
function Uo(e, t) {
	return e <= 6 - !!t;
}
function Wo(e, t, n) {
	let r = {};
	for (let i = t; i >= 0; i--) {
		let t = Pn[i];
		r[n[i]] = mn(e, t), e = hn(e, t);
	}
	return r;
}
var Go = 2 ** 53;
function Ko(e, t, n) {
	let r = Math.max(cs(t), cs(n));
	return Vt("unit", r, 0, 6, 1, pi), ((e, t, n, r) => ka(Qo(((e, t, n, r) => {
		let i = ns(e) + ns(t) * BigInt(r ? -1 : 1);
		return Number.isFinite(Number(i / Bn)) || F("Out-of-bounds date"), {
			...yi,
			...as(i, n)
		};
	})(t, n, r, e))))(e, t, n, r);
}
function qo(e, t, n) {
	let r = cs(t), [i, a, o, s, c] = ((e, t, n) => {
		e = ta(e, Ai);
		let r = Gi(e), i = n(e.relativeTo), a = Bi(e), o = $i(e, 7), s = Wi(e);
		return r === void 0 && s === void 0 && F("Required smallestUnit or largestUnit"), s ??= 0, r ??= Math.max(s, t), ia(r, s), a = na(a, s, 1), a > 1 && s > 5 && r !== s && F("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit"), [
			r,
			s,
			a,
			o,
			i
		];
	})(n, r, e);
	if (!c && Math.max(r, i) <= 6) return ka(Qo(Pa(t, i, a, o, s)));
	c || F("Missing relativeTo");
	let l = Ho(c);
	if (!t.sign && (!l || i < 6)) return t;
	let [u, d, f] = Lo(c, t, Math.max(i, 3));
	return ka(i < 3 ? Pa(u, i, a, o, s) : Na(u, d, i, a, o, s, f, l));
}
function Jo(e) {
	return e.sign === -1 ? Yo(e) : e;
}
function Yo(e) {
	return ka(Xo(e));
}
function Xo(e) {
	let t = {};
	for (let n of pi) t[n] = -1 * e[n] || 0;
	return t;
}
function Zo(e, t = pi) {
	let n = 0;
	for (let r of t) {
		let t = Math.sign(e[r]);
		t && (n && n !== t && F("Cannot mix duration signs"), n = t);
	}
	return n;
}
function Qo(e) {
	for (let t of vi) es(t, e[t]);
	return $o(e), e;
}
function $o(e) {
	let t = ns(e);
	return ts(Number(t / Ln)), t;
}
function es(e, t) {
	return Vt(e, t, -0xffffffff, 0xffffffff, 1);
}
function ts(e) {
	Number.isSafeInteger(e) || F("Out-of-bounds duration");
}
function ns(e) {
	return BigInt(e.days) * Bn + rs(e);
}
function rs(e) {
	return BigInt(e.hours) * zn + BigInt(e.minutes) * Rn + is(e);
}
function is(e) {
	return BigInt(e.seconds) * Ln + BigInt(e.milliseconds) * In + BigInt(e.microseconds) * Fn + BigInt(e.nanoseconds);
}
function as(e, t = 6) {
	let n = Number(e / Bn), r = Number(e % Bn), i = Pn[t], a = t <= 3 ? Number(e / BigInt(i)) : Nn / i * n + mn(r, i);
	Number.isFinite(a) || F("Out-of-bounds date"), t <= 3 && Math.abs(a) / (An / Pn[t]) >= Go && F("Out-of-bounds date");
	let o = Wo(r, t, pi);
	return o[pi[t]] = a, o;
}
function os(e, t = 5) {
	return Wo(e, t, pi);
}
function ss(e) {
	return !!Zo(e, _i);
}
function cs(e, t = 9) {
	for (; t > 0 && !e[pi[t]]; t--);
	return t;
}
function ls(e, t) {
	return ln(e.epochNanoseconds, t.epochNanoseconds);
}
function us(e, t, n, r) {
	let i = e(vt(r).relativeTo), a = Math.max(cs(t), cs(n));
	if (Xt(pi, t, n)) return 0;
	if (Uo(a, i && Ho(i))) return ln(ns(t), ns(n));
	if (i || F("Missing relativeTo"), Ho(i)) return ln(oo(i, t).epochNanoseconds, oo(i, n).epochNanoseconds);
	let o = Ro(i, t), s = Ro(i, n);
	return ln($o({
		...t,
		days: o
	}), $o({
		...n,
		days: s
	}));
}
function ds(e, t) {
	return fs(e, t) || ps(e, t);
}
function fs(e, t) {
	return cn(Nr(e), Nr(t));
}
function ps(e, t) {
	return cn(br(e), br(t));
}
function ms(e, t) {
	return !ls(e, t);
}
function hs(e, t) {
	return !ls(e, t) && e.timeZone.m === t.timeZone.m && e.calendar === t.calendar;
}
function gs(e, t) {
	return !ds(e, t) && e.calendar === t.calendar;
}
function _s(e, t) {
	return !fs(e, t) && e.calendar === t.calendar;
}
function vs(e, t) {
	return !fs(e, t) && e.calendar === t.calendar;
}
function ys(e, t) {
	return !fs(e, t) && e.calendar === t.calendar;
}
function bs(e, t) {
	return !ps(e, t);
}
function xs(e) {
	return e === 0 ? yn : e ? e.k : void 0;
}
function Ss(e, t, n = t) {
	return xs(e) ? n : t;
}
function Cs(e, t) {
	let n = t || void 0, r = xs(t), { era: i, eraYear: a, year: o } = e;
	if (o !== void 0 && (o = bt(o, "year")), a !== void 0 && (a = bt(a, "eraYear")), i !== void 0 || a !== void 0) {
		i !== void 0 && a !== void 0 || zt("Mismatching era/eraYear"), r || F("Forbidden era/eraYear");
		let e = bn(i), t = r[e];
		t === void 0 && F(((e) => `Invalid era: ${e}`)(i));
		let s = n?.$ ? n.$(a, e, t) : Es(a, t);
		o !== void 0 && o !== s && F("Mismatching year/eraYear"), o = s;
	} else o === void 0 && zt(jt(r));
	return o;
}
function ws(e, t, n, r, i) {
	let { month: a, monthCode: o } = e;
	if (o !== void 0) {
		let e = ((e, t, n, r, i = Cn(t)) => {
			let a = e ? e.q(n) : void 0, [o, s] = i, c = Tn(o, s, a);
			if (s) {
				let t = e ? e.l : void 0;
				t === void 0 && F(Mt), t > 0 ? (c > t && F(Mt), a !== c && (r === 1 && F(Mt), c = Tn(o, 0, a))) : (c !== -t && F(Mt), a === void 0 && r === 1 && F(Mt));
			}
			return c;
		})(t, o, n, i, r);
		a !== void 0 && a !== e && F("Mismatching month/monthCode"), a = e, i = 1;
	} else a === void 0 && zt("Missing month/monthCode");
	return Vt("month", a, 1, ri(t, n), i);
}
function Ts(e, t, n, r, i) {
	return Bt(e, "day", 1, ii(t, n, r), i);
}
function Es(e, t) {
	return (t + e) * (Math.sign(t) || 1) || 0;
}
function Ds(e, t) {
	return yr(Yt(Hn, {
		...gr,
		...e
	}), t);
}
var Os = /^([+-])([01]\d|2[0-3])(?:(:?)([0-5]\d)(?:\3([0-5]\d)(?:[.,](\d{1,9}))?)?)?$/;
function ks(e) {
	let t = As(e);
	return t === void 0 && F(It(e)), t;
}
function As(e, t) {
	let n = Os.exec(e);
	if (n) return t && n[5] && F(It(e)), ((e) => e && e !== "+" ? -1 : 1)(n[1]) * (parseInt(n[2]) * Mn + an(n[4]) * jn + an(n[5]) * An + rn(n[6] || ""));
}
var js = {
	era: Ei,
	month: xt,
	monthCode(e, t) {
		return Ci(Di(e), t);
	},
	day: xt
}, Ms = /*@__PURE__*/ qt(Hn, bt), Ns = /*@__PURE__*/ qt(pi, ki), Ps = /*@__PURE__*/ Object.assign({}, js, Ms), Fs = {
	offset(e) {
		return ks(Ci(Di(e)));
	},
	...Ps
};
function Is(e, t, n, r, i = !r) {
	let a = {}, o = 0;
	for (let i of t) {
		let t = e[i];
		if (t !== void 0) {
			o = 1;
			let e = n[i];
			e && (t = e(t, i)), a[i] = t;
		} else r && r.includes(i) && zt(Dt(i));
	}
	return i && !o && zt("No valid fields: " + t.join()), a;
}
function I(e) {
	return e === void 0 ? 0 : qi(Tt(e));
}
function Ls(e, t = 0) {
	e = vt(e);
	let n = Ji(e), r = Yi(e, t);
	return [
		qi(e),
		r,
		n
	];
}
function Rs(e) {
	return Ji(vt(e));
}
function zs(e, t, n) {
	let r = xs(t);
	e.year !== void 0 || e.era !== void 0 && e.eraYear !== void 0 || zt(jt(r)), e.monthCode === void 0 && e.month === void 0 && zt("Missing month/monthCode"), n || e.day !== void 0 || zt(Dt("day"));
	let i = qs(e);
	return [Cs(e, t), i];
}
function Bs(e, t) {
	let n = t === void 0, r = xs(t);
	e.day === void 0 && zt(Dt("day")), n || e.month === void 0 || e.year !== void 0 || e.era !== void 0 && e.eraYear !== void 0 || zt(jt(r));
	let i = qs(e);
	return [e.eraYear !== void 0 || e.year !== void 0 ? Cs(e, t) : void 0, i];
}
function Vs(e, t = gr, n) {
	let r = sa(e, t);
	return pa(r), Ea(r, n);
}
function Hs(e, t, n, r, i) {
	let a = ws(e, t, n, r, i);
	return Da(fa(ni(t, n, a, Ts(e, t, n, a, i))), t);
}
function Us(e, t, n, r, i) {
	return Gs(t, n, ws(e, t, n, r, i));
}
function Ws(e, t, n, r, i) {
	let a = t === void 0, o = n, s, c, l;
	if (o === void 0 && a && (o = 1972), o !== void 0) {
		a || fa(ni(t, o, 1, 1));
		let n = ws(e, t, o, r, i);
		s = Ts(e, t, o, n, i), [c, l] = ei(t, o, n);
	} else {
		e.monthCode === void 0 && zt("Missing month/monthCode"), [c, l] = r;
		let n = t ? t.te : 1972;
		if (n !== void 0) s = Ts(e, t, n, ws(e, t, n, r, i), i);
		else {
			let n = i === 0 && t ? t.fe?.(c, l, e.day) : void 0;
			s = n === void 0 ? e.day : n;
		}
	}
	return Ks(t, c, l, s, e.day, i);
}
function Gs(e, t, n) {
	return Da(da(ni(e, t, n, 1)), e);
}
function Ks(e, t, n, r, i, a) {
	let o = n;
	o && ((e && e.R?.[t]) ?? 1 / 0) < i && (a === 1 && F(Mt), o = 0, r = Lt(i, 1, (e && e.O) ?? 1 / 0));
	let s = e ? e.u(t, !!o, r) : Rr(t, !!o);
	for (; !s && a === 0 && r > 1;) r--, s = e ? e.u(t, !!o, r) : Rr(t, !!o);
	s || F("Cannot guess year");
	let { year: c, month: l } = s;
	return Da(fa(ni(e, c, l, r)), e);
}
function qs(e) {
	if (e.monthCode !== void 0) return Cn(e.monthCode);
}
var Js = Intl.DateTimeFormat;
function Ys(e, t) {
	t < -864e13 && F("Out-of-bounds date");
	let n = e.formatToParts(t), r = {};
	for (let e of n) r[e.type] = e.value;
	return r;
}
var Xs = {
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
}, Zs = -4e9;
function Qs(e, t = 4) {
	let n = Vi(e);
	return [$i(e, 4), ...tc(ra(Ai, Wi(e), 0, t), n)];
}
function $s(e) {
	return Xi(vt(e));
}
function ec(e, t) {
	return Qs(vt(e), t);
}
function tc(e, t) {
	return e == null ? [t === void 0 ? 1 : 10 ** (9 - t), t] : [Pn[e], e < 4 ? 9 - 3 * e : -1];
}
function nc(e, t, n) {
	let [r, i, a, o] = ((e) => {
		let t = Vi(e = vt(e)), n = $i(e, 4), r = Wi(e);
		return [
			e.timeZone,
			n,
			...tc(ra(Ai, r, 0, 4), t)
		];
	})(n), s = r !== void 0;
	return ((e, t, n, r, i, a) => {
		n = Ya(n, BigInt(i), r);
		let o = t.B(n);
		return mc(Fr(n + BigInt(o)), a) + (e ? yc(qa(o)) : "Z");
	})(s, Mc(s ? e(r) : "UTC"), t.epochNanoseconds, i, a, o);
}
function rc(e, t) {
	let n = ((e) => {
		e = vt(e);
		let t = Xi(e), n = Vi(e), r = Qi(e), i = $i(e, 4), a = Wi(e);
		return [
			t,
			Zi(e),
			r,
			i,
			...tc(ra(Ai, a, 0, 4), n)
		];
	})(t);
	return ((e, t, n, r, i, a, o, s, c, l) => {
		r = Ya(r, BigInt(c), s);
		let u = n.B(r);
		return mc(Fr(r + BigInt(u)), l) + yc(qa(u), o) + bc(t, a) + xc(e, i);
	})(e.calendar, e.timeZone.id, e.timeZone, e.epochNanoseconds, ...n);
}
function ic(e, t) {
	let n = ((e) => (e = vt(e), [Xi(e), ...Qs(e)]))(t);
	return ((e, t, n, r, i, a) => mc(Ba(t, i, r), a) + xc(e, n))(e.calendar, e, ...n);
}
function ac(e, t) {
	return n = e.calendar, r = e, i = $s(t), hc(r) + xc(n, i);
	var n, r, i;
}
function oc(e, t) {
	return cc(e.calendar, gc, e, $s(t));
}
function sc(e, t) {
	return cc(e.calendar, _c, e, $s(t));
}
function cc(e, t, n, r) {
	return r === 1 ? e === void 0 ? t(n) : hc(n) : r > 1 || r === 0 && e !== void 0 ? hc(n) + Sc(xn(e), r === 2) : t(n);
}
function lc(e, t) {
	return ((e, t, n, r) => vc(Va(e, n, t)[0], r))(e, ...ec(t));
}
function uc(e, t) {
	let [n, r, i] = ec(t, 3);
	return r > 1 && ((e = {
		...e,
		...Fa(e, r, n)
	}).sign = Zo(e), Qo(e)), dc(e, i);
}
function dc(e, t) {
	let { sign: n } = e, r = n === -1 ? Xo(e) : e, { hours: i, minutes: a } = r, o = is(r), s = Number(o / Ln), c = Number(o % Ln);
	ts(s);
	let l = wc(c, t), u = t >= 0 || !n || l;
	return (n < 0 ? "-" : "") + "P" + fc({
		Y: pc(r.years),
		M: pc(r.months),
		W: pc(r.weeks),
		D: pc(r.days)
	}) + (i || a || s || u ? "T" + fc({
		H: pc(i),
		M: pc(a),
		S: pc(s, u) + l
	}) : "");
}
function fc(e) {
	let t = [];
	for (let n in e) {
		let r = e[n];
		r && t.push(r, n);
	}
	return t.join("");
}
function pc(e, t) {
	if (!e && !t) return "";
	let n = Object.create(null);
	return n.useGrouping = 0, e.toLocaleString("fullwide", n);
}
function mc(e, t) {
	return hc(e) + "T" + vc(e, t);
}
function hc(e) {
	return gc(e) + "-" + sn(e.day);
}
function gc(e) {
	let { year: t } = e;
	return (t < 0 || t > 9999 ? Tc(t) + on(6, Math.abs(t)) : on(4, t)) + "-" + sn(e.month);
}
function _c(e) {
	return sn(e.month) + "-" + sn(e.day);
}
function vc(e, t) {
	let n = [sn(e.hour), sn(e.minute)];
	return t !== -1 && n.push(sn(e.second) + ((e, t, n, r) => wc(e * kn + t * On + n, r))(e.millisecond, e.microsecond, e.nanosecond, t)), n.join(":");
}
function yc(e, t = 0) {
	if (t === 1) return "";
	let [n, r] = fn(Math.abs(e), Mn), [i, a] = fn(r, jn), [o, s] = fn(a, An);
	return Tc(e) + sn(n) + ":" + sn(i) + (o || s ? ":" + sn(o) + wc(s) : "");
}
function bc(e, t) {
	return t === 1 ? "" : "[" + (t === 2 ? "!" : "") + e + "]";
}
function xc(e, t) {
	return t > 1 || t === 0 && e !== void 0 ? Sc(xn(e), t === 2) : "";
}
function Sc(e, t) {
	return "[" + (t ? "!" : "") + "u-ca=" + e + "]";
}
var Cc = /0+$/;
function wc(e, t) {
	let n = on(9, e);
	return n = t === void 0 ? n.replace(Cc, "") : n.slice(0, t), n ? "." + n : "";
}
function Tc(e) {
	return e < 0 ? "-" : "+";
}
var Ec = /^(AC|AE|AG|AR|AS|BE|BS|CA|CN|CS|CT|EA|EC|IE|IS|JS|MI|NE|NS|PL|PN|PR|PS|SS|VS)T$/, Dc = /[^\w\/:+-]+/;
function Oc(e) {
	return kc(Ci(e));
}
function kc(e) {
	return Ac(e).id;
}
var Ac = /*@__PURE__*/ Ht((e) => {
	let t = e.toUpperCase(), n = ((e) => {
		let t = As(e, 1);
		if (t !== void 0) return {
			id: yc(t),
			X: t,
			m: t
		};
	})(t);
	return n ? {
		kind: "fixed",
		...n
	} : jc(t === "UTC" ? "UTC" : ((e) => (Dc.test(e) && F(Ft(e)), Ec.test(e) && F("Forbidden ICU TimeZone"), e.toLowerCase().split("/").map((e, t) => (e.length <= 3 || /\d/.test(e)) && !/etc|yap/.test(e) ? e.toUpperCase() : e.replace(/baja|dumont|[a-z]+/g, (e, n) => e.length <= 2 && !t || e === "in" || e === "chat" ? e.toUpperCase() : e.length > 2 || !n ? en(e).replace(/island|noronha|murdo|rivadavia|urville/, en) : e)).join("/")))(e));
}), jc = /*@__PURE__*/ Ht((e) => {
	if (e === "UTC") return {
		kind: "utc",
		id: e,
		m: e
	};
	let t = ((e) => new Js("en-u-hc-h23", {
		calendar: "iso8601",
		timeZone: e,
		era: "short",
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	}))(e);
	return {
		kind: "named",
		id: e,
		format: t,
		m: t.resolvedOptions().timeZone
	};
});
function Mc(e) {
	let t = Ac(e);
	return Nc(t.id, t);
}
var Nc = /*@__PURE__*/ Ht((e, t) => t.kind === "named" ? new Fc(e, t.m, t.format) : new Pc(e, t.m, t.kind === "fixed" ? t.X : 0)), Pc = class {
	constructor(e, t, n) {
		this.id = e, this.m = t, this.X = n;
	}
	B() {
		return this.X;
	}
	N(e) {
		return [ga(e, this.X)];
	}
	C() {}
}, Fc = class {
	constructor(e, t, n) {
		this.id = e, this.m = t, this.oe = ((e, t) => {
			let n = Ht(e), r = Ht(Ic), i = 86400 * t;
			function a(e) {
				let [t, a] = Lc(e, i), o = Rc(t), c = Rc(a), l = n(o), u = n(c);
				return l === u ? l : s(r(o, c), l, u, e);
			}
			function o(e, t, a, o = e) {
				let [c, l] = Lc(e, i), u = i * t, d = () => t < 0 ? l > a : c < a;
				for (; d();) {
					let e = Rc(c), i = Rc(l), a = n(e), d = n(i);
					if (a !== d) {
						let n = r(e, i);
						s(n, a, d);
						let c = n[0];
						if ((cn(c, o) || 1) === t) return c;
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
					if (!(t > 0 && e >= 864e10)) return t < 0 ? e <= Zs ? void 0 : e > 4e9 ? o(e, -1, e - 94867200) ?? o(4e9, -1, Zs) : o(e, -1, Zs) : o(Math.max(e, Zs) - 1, 1, Math.max(e, Math.floor(Date.now() / 1e3)) + 94867200, e);
				}
			};
		})(((e) => (t) => {
			let n = Ys(e, 1e3 * t);
			return 86400 * Pr(((e) => {
				let t = e.relatedYear;
				if (t !== void 0) return parseInt(t);
				let n = parseInt(e.year);
				return e.era !== void 0 && bn(e.era) === "bce" ? 1 - n : n;
			})(n), parseInt(n.month), parseInt(n.day)) + 3600 * parseInt(n.hour) + 60 * parseInt(n.minute) + parseInt(n.second) - t;
		})(n), ((e) => Xs[e.split("/").pop()] || 19)(e));
	}
	B(e) {
		return this.oe.ze(((e) => Dr(e)[0])(e)) * An;
	}
	N(e) {
		let t = 86400 * Nr(e) + Sr(e), n = Cr(e);
		return this.oe.Ae(t).map((e) => ha(BigInt(e) * Ln + BigInt(n)));
	}
	C(e, t) {
		let [n, r] = Dr(e), i = this.oe.C(n + (t > 0 || r ? 1 : 0), t);
		if (i !== void 0) return BigInt(i) * Ln;
	}
};
function Ic(e, t) {
	return [e, t];
}
function Lc(e, t) {
	let n = Math.floor(e / t) * t;
	return [n, n + t];
}
function Rc(e) {
	return Lt(e, -1e10, 864e10);
}
function zc(e, t, n) {
	let r = Is(n, Ss(t, fr, pr), Fs, [], 0), i = r.timeZone !== void 0, [a, o] = zs(r, t), s = Hs(r, t, a, o, 0);
	if (i) {
		let n = Ds(r), i = Mc(e(r.timeZone));
		return {
			epochNanoseconds: no(i, sa(s, n), r.offset),
			timeZone: i,
			calendar: t
		};
	}
	return s;
}
function Bc(e, t, n, r) {
	let i = Is(n, Ss(t, fr, pr), Fs, Jn, 0), a = e(i.timeZone), [o, s] = zs(i, t), [c, l, u] = Ls(r), d = Hs(i, t, o, s, c), f = Ds(i, c), p = Mc(a);
	return Ta(no(p, sa(d, f), i.offset, l, u), p, t);
}
function Vc(e, t, n) {
	let r = Is(t, Ss(e, cr, lr), Ps, [], 0), [i, a] = zs(r, e), o = I(n);
	return Vs(Hs(r, e, i, a, o), Ds(r, o), e);
}
function Hc(e, t, n, r = []) {
	let i = Is(t, Ss(e, or, sr), js, r), [a, o] = zs(i, e);
	return Hs(i, e, a, o, I(n));
}
function Uc(e, t, n, r) {
	let i = Is(t, Ss(e, tr, nr), js, r), [a, o] = zs(i, e, 1);
	return Us(i, e, a, o, I(n));
}
function Wc(e, t, n, r) {
	let i = Is(n, Ss(e, or, sr), js, Gn, 0);
	t && i.month !== void 0 && i.monthCode === void 0 && i.year === void 0 && (i.year = 1972);
	let [a, o] = Bs(i, e);
	return Ws(i, e, a, o, I(r));
}
function Gc(e, t) {
	return Ds(Is(e, $n, Ms, [], 1), I(t));
}
function Kc(e) {
	let t = Is(e, hi, Ns);
	return ka(Qo({
		...yi,
		...t
	}));
}
function qc(e) {
	F(It(e));
}
function Jc(e) {
	let t = gl(e = Ci(Di(e))), n;
	return t || qc(e), t.I ? n = 0 : t.offset ? n = ks(t.offset) : qc(e), wa(ga(t, n));
}
function Yc(e, t) {
	let n = gl(Ci(e));
	return n && n.timeZoneId ? ol(n, t, void 0) : sl(al(e), t);
}
function Xc(e, t, n) {
	let r = gl(Ci(e));
	return r && r.timeZoneId || qc(e), ol(r, t, n);
}
function Zc(e, t) {
	let n = al(e);
	return pa(n), {
		...sa(n, n),
		calendar: t(n.calendarId)
	};
}
function Qc(e, t) {
	return sl(al(e), t);
}
function $c(e, t) {
	let n = _l(Ci(e)) || al(e), r = t(n.calendarId);
	return Da(da(fo(r, da(n))), r);
}
function el(e, t) {
	let n = vl(Ci(e)) || al(e);
	if (n.calendarId === "iso8601") return Da({
		...n,
		year: 1972
	}, t("iso8601"));
	let { calendar: r } = sl(n, t), { year: i, month: a, day: o } = $r(r, n), [s, c] = ei(r, i, a), l = r ? r.u(s, c, o) : Rr(s, c);
	return l || F("Cannot guess year"), Da(fa(ni(r, l.year, l.month, o)), r);
}
function tl(e) {
	let t = gl(e = Ci(e)) || bl(e);
	return (!t || !t.se || t.I || _l(e) || vl(e)) && qc(e), Oa(t);
}
function nl(e) {
	let t = ml.exec(Ci(e));
	t && !hl.test(e) || qc(e);
	let n = Wo(3600 * rn(t[7] || "") + 60 * rn(t[9] || "") + rn(t[11] || ""), 4, pi), r = {
		...n,
		years: an(t[2]),
		months: an(t[3]),
		weeks: an(t[4]),
		days: an(t[5]),
		hours: an(t[6]),
		minutes: an(t[8]) + n.minutes,
		seconds: an(t[10]) + n.seconds
	};
	return ka(Qo(t[1] === "-" ? Xo(r) : r));
}
function rl(e) {
	let t = gl(e) || _l(e) || vl(e) || bl(e);
	return t ? t.calendarId : e;
}
function il(e) {
	let t = gl(e);
	return t && (t.timeZoneId || t.I && "UTC" || t.offset) || e;
}
function al(e) {
	let t = gl(Ci(e));
	return t && !t.I || qc(e), t;
}
function ol(e, t, n) {
	let r = Mc(kc(e.timeZoneId)), i;
	if (e.se) {
		let t = e.offset ? ks(e.offset) : void 0, [, o, s] = Ls(n);
		i = no(r, e, t, o, s, !(r.X || e.offset === void 0 || (a = e.offset, a.length > 6)), e.I);
	} else Ls(n), i = io(r, e);
	var a;
	return ha(i), Ta(i, r, t(e.calendarId));
}
function sl(e, t) {
	return Da(fa(e), t(e.calendarId));
}
function cl(e, t = "") {
	return `([01]\\d|2[0-3])(?:(:?)([0-5]\\d)(?:\\${e}([0-5]\\d${t})(?:[.,](\\d{1,9}))?)?)?`;
}
var ll = "((?!-0{6})[+-]\\d{6}|\\d{4})(-?)(0[1-9]|1[0-2])\\2(0[1-9]|[12]\\d|3[01])(?:[Tt ]" + cl(6, "|60") + "(?:([Zz])|(([+-])" + cl(14) + "))?)?", ul = /*@__PURE__*/ nn("((?!-0{6})[+-]\\d{6}|\\d{4})-?(0[1-9]|1[0-2])(?:\\[!?([+-](?:[01]\\d|2[0-3])(?::?[0-5]\\d)?|[a-zA-Z._][\\w.+-]*(?:/[a-zA-Z._][\\w.+-]*)*)\\])?((?:\\[!?[a-z_][a-z\\d_-]*=[a-zA-Z\\d]+(?:-[a-zA-Z\\d]+)*\\])*)"), dl = /*@__PURE__*/ nn("(?:--)?(0[1-9]|1[0-2])-?(0[1-9]|[12]\\d|3[01])(?:\\[!?([+-](?:[01]\\d|2[0-3])(?::?[0-5]\\d)?|[a-zA-Z._][\\w.+-]*(?:/[a-zA-Z._][\\w.+-]*)*)\\])?((?:\\[!?[a-z_][a-z\\d_-]*=[a-zA-Z\\d]+(?:-[a-zA-Z\\d]+)*\\])*)"), fl = /*@__PURE__*/ nn(ll + "(?:\\[!?([+-](?:[01]\\d|2[0-3])(?::?[0-5]\\d)?|[a-zA-Z._][\\w.+-]*(?:/[a-zA-Z._][\\w.+-]*)*)\\])?((?:\\[!?[a-z_][a-z\\d_-]*=[a-zA-Z\\d]+(?:-[a-zA-Z\\d]+)*\\])*)"), pl = /\[(!?)([^=]+)=([^\]]+)/g, ml = /^([+-])?P(\d+Y)?(\d+M)?(\d+W)?(\d+D)?(?:T(?:(\d+)(?:[.,](\d{1,9}))?H)?(?:(\d+)(?:[.,](\d{1,9}))?M)?(?:(\d+)(?:[.,](\d{1,9}))?S)?)?$/i, hl = /[PT]$|[.,]\d+[HMS]./i;
function gl(e) {
	let t = fl.exec(e);
	if (t) return Zr(((e) => ({
		year: parseInt(e[1]),
		month: parseInt(e[3]),
		day: parseInt(e[4]),
		...wr(rn(e[9] || ""))[0],
		hour: an(e[5]),
		minute: an(e[7]),
		second: Math.min(an(e[8]), 59),
		...xl(e[18], e[19]),
		se: !!e[5],
		I: !!e[10],
		offset: e[11]
	}))(t));
}
function _l(e) {
	let t = ul.exec(e);
	return t ? yl(((e) => ({
		year: parseInt(e[1]),
		month: parseInt(e[2]),
		day: 1,
		...xl(e[3], e[4])
	}))(t)) : void 0;
}
function vl(e) {
	let t = dl.exec(e);
	if (t) {
		let e = ((e) => ({
			year: 1972,
			month: parseInt(e[1]),
			day: parseInt(e[2]),
			...xl(e[3], e[4])
		}))(t);
		if (Xt(Kn, n = e, Qr(n))) return yl(e);
	}
	var n;
}
function yl(e) {
	return e.calendarId !== "iso8601" && qc(e.calendarId), e;
}
function bl(e) {
	let t = gl(e.replace(/^t?/i, "0000-01-01T"));
	return t && !t.I ? t : void 0;
}
function xl(e, t) {
	let n, r = [];
	return t.replace(pl, (e, t, i, a) => (i === "u-ca" ? (r.push(a.toLowerCase()), n ||= t) : t && qc(e), "")), r.length > 1 && n && qc(t), {
		timeZoneId: e,
		calendarId: r[0] || "iso8601"
	};
}
function Sl(e, t, n) {
	let r = Object.assign(Object.create(null), t);
	return Cl(r, n, Zn), xs(e) && (Cl(r, n, Xn), e && e.je && Cl(r, n, Qn, Yn)), r;
}
function Cl(e, t, n, r) {
	let i = 0, a = [];
	for (let e of n) t[e] === void 0 ? a.push(e) : i = 1;
	if (Object.assign(e, t), i) for (let t of r || a) delete e[t];
}
function wl(e, t, n) {
	let r = Ss(e, ur, dr), i = $a(t), { year: a, month: o, day: s } = $r(e, i), c = {
		year: a,
		monthCode: Nl(e, a, o),
		day: s,
		hour: i.hour,
		minute: i.minute,
		second: i.second,
		millisecond: i.millisecond,
		microsecond: i.microsecond,
		nanosecond: i.nanosecond,
		offset: i.offsetNanoseconds
	}, l = Is(n, r, Fs), u = Sl(e, c, l);
	return [{
		...c,
		...l
	}, u];
}
function Tl(e, t, n) {
	let r = Ss(e, cr, lr), { year: i, month: a, day: o } = $r(e, t), s = {
		year: i,
		monthCode: Nl(e, i, a),
		day: o,
		hour: t.hour,
		minute: t.minute,
		second: t.second,
		millisecond: t.millisecond,
		microsecond: t.microsecond,
		nanosecond: t.nanosecond
	}, c = Is(n, r, Ps), l = Sl(e, s, c);
	return [{
		...s,
		...c
	}, l];
}
function El(e, t, n) {
	let r = Ss(e, or, sr), { year: i, month: a, day: o } = $r(e, t);
	return Sl(e, {
		year: i,
		monthCode: Nl(e, i, a),
		day: o
	}, Is(n, r, js));
}
function Dl(e, t, n) {
	let r = Ss(e, tr, nr), { year: i, month: a } = $r(e, t);
	return Sl(e, {
		year: i,
		monthCode: Nl(e, i, a)
	}, Is(n, r, js));
}
function Ol(e, t, n) {
	let r = Ss(e, or, sr), { year: i, month: a, day: o } = $r(e, t);
	return Sl(e, {
		monthCode: Nl(e, i, a),
		day: o
	}, Is(n, r, js));
}
function kl(e, t, n, r, i, a, o, s) {
	let { calendar: c, timeZone: l } = e;
	return Ta(no(l, sa(Hs(n, c, r, i, a), yr(t, a)), t.offset, o, s), l, c);
}
function Al(e, t, n, r, i, a) {
	return Vs(Hs(t, n, r, i, a), yr(e, a), n);
}
function jl(e, t) {
	return {
		...Yt($n, e),
		...Is(t, $n, Ms)
	};
}
function Ml(e, t) {
	return ka((n = e, r = t, Qo({
		...n,
		...Is(r, hi, Ns)
	})));
	var n, r;
}
function Nl(e, t, n) {
	let [r, i] = ei(e, t, n);
	return wn(r, i);
}
function Pl(e, t, n) {
	let [r, i] = ((e, t) => {
		let n = t((e = ta(e, "unit")).relativeTo), r = Ki(e);
		return r = Si("unit", r), [r, n];
	})(n, e), a = cs(t), o = Math.max(r, a), s = i && Ho(i);
	if (!i && Uo(o, s)) return Fl(t, r);
	if (i || F("Missing relativeTo"), !t.sign && (!s || r < 6)) return 0;
	let [c, l, u] = Lo(i, t, Math.max(r, 3));
	return Uo(r, s) ? Fl(c, r) : ((e, t, n, r) => {
		let i = pi[n], a = xi(n, e);
		return ya(e[i], Zo(e) || 1, t, (e) => (a[i] = e, zo(r, a)));
	})(c, l, r, u);
}
function Fl(e, t) {
	return Vn(ns(e), BigInt(Pn[t]));
}
function Il(e, t, n) {
	return Ta(e.epochNanoseconds, t, n);
}
function Ll(e) {
	return wa(e.epochNanoseconds);
}
function Rl(e) {
	return Ea($a(e), e.calendar);
}
function zl(e) {
	return Da($a(e), e.calendar);
}
function Bl(e) {
	return Oa($a(e));
}
function Vl(e, t, n) {
	return Ta(ha(ro(t, e, n)), t, e.calendar);
}
function Hl(e, t, n) {
	let r;
	return r = n ? ro(t, sa(e, n)) : io(t, sa(e, gr)), Ta(r, t, e.calendar);
}
function Ul(e, t, n) {
	return ql(e, Yt(Ss(e, rr, ir), t), Is(Tt(n), Gn, js, []));
}
function Wl(e, t, n) {
	let r = Ss(e, Wn, er);
	return ql(e, Yt(ar, t), Is(Tt(n), r, js, []));
}
function Gl(e, t) {
	let n = Is(t, ar, js), [r, i] = Bs(n, e);
	return Ws(n, e, r, i, 0);
}
function Kl(e, t) {
	let n = Is(t, Ss(e, rr, ir), js), [r, i] = zs(n, e, 1);
	return Us(n, e, r, i, 0);
}
function ql(e, t, n) {
	let r = Ss(e, mr, hr), i = Sl(e, t, n);
	i = Is(i, r, js, []);
	let [a, o] = zs(i, e);
	return Hs(i, e, a, o, 0);
}
function Jl(e) {
	return wa(ha(BigInt(ki(e)) * In));
}
function Yl(e) {
	return wa(ha(Oi(e)));
}
function Xl(e) {
	return e.timeZone = "UTC", ["full", "long"].includes(e.timeStyle) && (e.timeStyle = "medium"), e;
}
function Zl(e, t) {
	return e.timeZone !== void 0 && zt("Cannot specify TimeZone"), e.timeZone = t, e;
}
function Ql(e, t, n) {
	(n || t.calendar !== void 0) && bo(xn(t.calendar), e.resolvedOptions().calendar);
}
function $l(e, t, n, r, i) {
	let a = new Set(e), o = new Set(t), s = new Set(n);
	return (e, t) => {
		let n, c, l = {}, u = {}, d = {}, f = 0, p = 0;
		for (let t of Object.keys(e)) {
			let r = e[t];
			r === void 0 || s.has(t) || (a.has(t) ? t === "dateStyle" ? n = r : t === "timeStyle" ? c = r : l[t] = r : t === "era" ? u[t] = r : o.has(t) ? t === "dateStyle" || t === "timeStyle" ? p = 1 : f = 1 : d[t] = r);
		}
		let m = n !== void 0, h = c !== void 0, g = m || h, _ = Object.keys(l).length > 0, v = f || p, y = _ || m || h, b = Object.keys(u).length > 0;
		(!t && v || t && v && !y || g && (_ || b || f)) && zt("Invalid formatting options");
		let x = {};
		return g || y || Object.assign(x, r), Object.assign(x, l, u, d), m && (i ? Object.assign(x, i[n]) : x.dateStyle = n), h && (x.timeStyle = c), x;
	};
}
var eu = {
	year: "numeric",
	month: "numeric",
	day: "numeric"
}, tu = {
	hour: "numeric",
	minute: "numeric",
	second: "numeric"
}, nu = /*@__PURE__*/ Object.assign({}, eu, tu), ru = [
	"weekday",
	"year",
	"month",
	"day",
	"dateStyle"
], iu = [
	"dayPeriod",
	"hour",
	"minute",
	"second",
	"fractionalSecondDigits",
	"timeStyle"
], au = /*@__PURE__*/ ru.concat(iu), ou = /*@__PURE__*/ ["weekday", "day"].concat(iu), su = /*@__PURE__*/ ["weekday", "year"].concat(iu), cu = /*@__PURE__*/ $l(au, [], [], nu), lu = /*@__PURE__*/ $l(au, [], [], {
	...nu,
	timeZoneName: "short"
}), uu = /*@__PURE__*/ $l(au, [], ["timeZoneName"], nu), du = /*@__PURE__*/ $l(ru, iu, ["timeZoneName"], eu), fu = /*@__PURE__*/ $l(iu, ru, ["timeZoneName", "era"], tu), pu = /*@__PURE__*/ $l([
	"year",
	"month",
	"dateStyle"
], ou, ["timeZoneName"], {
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
}), mu = /*@__PURE__*/ $l([
	"month",
	"day",
	"dateStyle"
], su, ["timeZoneName", "era"], {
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
function hu(e, t) {
	let { timeZone: n } = e, r = sa($a(e), t || gr);
	return Ta(t ? ro(n, r) : io(n, r), n, e.calendar);
}
function gu(e) {
	let t = ea(ta(e, "direction"), 0);
	return t || F(Et("direction", t)), t;
}
function _u(e) {
	let t = vu(), n = e.B(t);
	return Fr(t + BigInt(n));
}
function vu() {
	return BigInt(Date.now()) * In;
}
function yu() {
	return new Js().resolvedOptions().timeZone || "UTC";
}
// ../../node_modules/.pnpm/temporal-polyfill@1.0.9/node_modules/temporal-polyfill/chunks/apiHelpers.js
var bu = "PlainYearMonth", xu = "PlainMonthDay", Su = "PlainDate", Cu = "PlainDateTime", wu = "PlainTime", Tu = "ZonedDateTime", Eu = "Instant", Du = "Duration";
function Ou(e, t, n, ...r) {
	return Object.defineProperties(t, Ut(e)), Object.defineProperties(t.prototype, Gt("Temporal." + e)), Object.defineProperties(t.prototype, Kt((e) => ({
		get() {
			return e(n(this));
		},
		configurable: 1
	}), Object.assign({}, ...r))), t;
}
var ku = $t.name !== "noop" || globalThis.process ? $t : (e) => {
	Object.defineProperty(e, "_str_", { value: e.toJSON() });
};
function Au() {
	zt(At);
}
function ju() {
	zt(kt);
}
var Mu = {
	era(e) {
		return ti(e.calendar, e).era;
	},
	eraYear(e) {
		return ti(e.calendar, e).eraYear;
	},
	year(e) {
		return $r(e.calendar, e).year;
	},
	month(e) {
		return $r(e.calendar, e).month;
	},
	monthCode(e) {
		return ai(e.calendar, e);
	}
}, Nu = {
	era(e) {
		return ti(e.calendar, e).era;
	},
	eraYear(e) {
		return ti(e.calendar, e).eraYear;
	},
	year(e) {
		return $r(e.calendar, e).year;
	},
	month(e) {
		return $r(e.calendar, e).month;
	},
	monthCode(e) {
		return ai(e.calendar, e);
	},
	day(e) {
		return $r(e.calendar, e).day;
	}
}, Pu = {
	monthCode(e) {
		return ai(e.calendar, e);
	},
	day(e) {
		return $r(e.calendar, e).day;
	}
}, Fu = {
	daysInMonth(e) {
		return ci(e.calendar, e);
	},
	daysInYear(e) {
		return li(e.calendar, e);
	},
	monthsInYear(e) {
		return si(e.calendar, e);
	},
	inLeapYear(e) {
		return oi(e.calendar, e);
	}
}, Iu = {
	dayOfWeek(e) {
		return Gr(e);
	},
	dayOfYear(e) {
		return ui(e.calendar, e);
	},
	weekOfYear(e) {
		return di(e.calendar, e);
	},
	yearOfWeek(e) {
		return fi(e.calendar, e);
	},
	daysInWeek() {
		return 7;
	},
	daysInMonth(e) {
		return ci(e.calendar, e);
	},
	daysInYear(e) {
		return li(e.calendar, e);
	},
	monthsInYear(e) {
		return si(e.calendar, e);
	},
	inLeapYear(e) {
		return oi(e.calendar, e);
	}
};
function Lu(e, t, n, r) {
	let [i, a, o, s] = aa(e, r, 3, 5);
	return Uu(e, ko(t.epochNanoseconds, n.epochNanoseconds, i, a, o, s));
}
function Ru(e, t, n, r) {
	let i = yo(t.calendar, n.calendar), [a, o, s, c] = aa(e, r, 5);
	return Uu(e, Co(i, t, n, a, o, s, c));
}
function zu(e, t, n, r) {
	let i = yo(t.calendar, n.calendar), [a, o, s, c] = aa(e, r, 6);
	return Uu(e, wo(i, t, n, a, o, s, c));
}
function Bu(e, t, n, r) {
	let i = yo(t.calendar, n.calendar), [a, o, s, c] = aa(e, r, 6, 9, 6);
	return Uu(e, Eo(i, t, n, a, o, s, c));
}
function Vu(e, t, n, r) {
	let i = yo(t.calendar, n.calendar), [a, o, s, c] = aa(e, r, 9, 9, 8);
	return Uu(e, To(i, t, n, a, o, s, c));
}
function Hu(e, t, n, r) {
	let [i, a, o, s] = aa(e, r, 5, 5);
	return Uu(e, Do(t, n, i, a, o, s));
}
function Uu(e, t) {
	return ka(e ? Xo(t) : t);
}
function Wu(e, t, n) {
	let { calendar: r } = e, i = El(r, e, t), [a, o] = zs(i, r);
	return Hs(i, r, a, o, I(n));
}
function Gu(e, t, n) {
	let { calendar: r } = e, [i, a] = Tl(r, e, t), [o, s] = zs(a, r);
	return Al(i, a, r, o, s, I(n));
}
function Ku(e, t, n) {
	let { calendar: r } = e, i = Dl(r, e, t), [a, o] = zs(i, r, 1);
	return Us(i, r, a, o, I(n));
}
function qu(e, t, n) {
	let { calendar: r } = e, i = Ol(r, e, t), [a, o] = Bs(i, r);
	return Ws(i, r, a, o, I(n));
}
function Ju(e, t, n) {
	return Ds(jl(e, t), I(n));
}
function Yu(e, t, n) {
	let { calendar: r } = e, [i, a] = wl(r, e, t), [o, s] = zs(a, r), [c, l, u] = Ls(n, 2);
	return kl(e, i, a, o, s, c, l, u);
}
// ../../node_modules/.pnpm/temporal-polyfill@1.0.9/node_modules/temporal-polyfill/chunks/classApi-basic.js
function Xu(e) {
	let t = Ci(e).toLowerCase();
	return t === "iso8601" ? void 0 : t === "gregory" ? 0 : void F(Pt(e, "temporal-polyfill/full"));
}
function Zu(e = vn) {
	return Xu(e);
}
var Qu = /*@__PURE__*/ new WeakMap(), $u = /*@__PURE__*/ Ou(Tu, class {
	constructor(e, t, n = void 0) {
		let r = ha(Oi(e)), i = Mc(Oc(t)), a = Zu(n);
		id(this, Ta(r, i, a));
	}
	static from(e, t = void 0) {
		return ed(rd(e, t));
	}
	static compare(e, t) {
		return ls(rd(e), rd(t));
	}
	get calendarId() {
		return xn(L(this).calendar);
	}
	get timeZoneId() {
		return L(this).timeZone.id;
	}
	get epochMilliseconds() {
		return Or(L(this).epochNanoseconds);
	}
	get epochNanoseconds() {
		return L(this).epochNanoseconds;
	}
	get offset() {
		return yc($a(L(this)).offsetNanoseconds);
	}
	get offsetNanoseconds() {
		return $a(L(this)).offsetNanoseconds;
	}
	get hoursInDay() {
		return ja(L(this));
	}
	with(e, t = void 0) {
		return ed(Yu(L(this), kd(e), t));
	}
	withCalendar(e) {
		return ed({
			...L(this),
			calendar: ef(e)
		});
	}
	withTimeZone(e) {
		return ed({
			...L(this),
			timeZone: Mc(ad(e))
		});
	}
	withPlainTime(e = void 0) {
		return ed(hu(L(this), Id(e)));
	}
	add(e, t = void 0) {
		return ed(oo(L(this), sf(e), I(t)));
	}
	subtract(e, t = void 0) {
		return ed(oo(L(this), Xo(sf(e)), I(t)));
	}
	until(e, t = void 0) {
		return rf(Ru(0, L(this), rd(e), t));
	}
	since(e, t = void 0) {
		return rf(Ru(1, L(this), rd(e), t));
	}
	round(e) {
		let t = L(this), [n, r, i] = oa(e);
		return ed(Aa(t, n, r, i));
	}
	startOfDay() {
		return ed(Ma(L(this)));
	}
	equals(e) {
		return hs(L(this), rd(e));
	}
	toInstant() {
		return cd(Ll(L(this)));
	}
	toPlainDateTime() {
		return Bd(Rl(L(this)));
	}
	toPlainDate() {
		return qd(zl(L(this)));
	}
	toPlainTime() {
		return Md(Bl(L(this)));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = L(this), r = new Js(e, Zl(lu(t), So(n)));
		return Ql(r, n), r.format(Or(n.epochNanoseconds));
	}
	toString(e = void 0) {
		return rc(L(this), e);
	}
	toJSON() {
		return rc(L(this));
	}
	getTimeZoneTransition(e) {
		let t = L(this), n = t.timeZone.C(t.epochNanoseconds, gu(e));
		return n === void 0 ? null : ed({
			...t,
			epochNanoseconds: n
		});
	}
	valueOf() {
		return ju();
	}
}, td, Nu, Iu, Un);
function ed(e) {
	return id(Object.create($u.prototype), e);
}
function L(e) {
	return nd(e) || Au();
}
function td(e) {
	let t = L(e);
	return {
		...$a(t),
		calendar: t.calendar
	};
}
function nd(e) {
	return Qu.get(e);
}
function rd(e, t) {
	if (Rt(e)) {
		let n = nd(e);
		return n ? (Ls(t), n) : Bc(ad, Qd(e), e, t);
	}
	return Xc(e, Xu, t);
}
function id(e, t) {
	return Qu.set(e, t), ku(e), e;
}
function ad(e) {
	if (Rt(e)) {
		let t = nd(e);
		return t || zt(Ft(e)), t.timeZone.id;
	}
	return ((e) => kc(il(Ci(e))))(e);
}
var od = /*@__PURE__*/ new WeakMap(), sd = /*@__PURE__*/ Ou(Eu, class {
	constructor(e) {
		let t = ha(Oi(e));
		pd(this, wa(t));
	}
	static from(e) {
		return cd(dd(e));
	}
	static fromEpochMilliseconds(e) {
		return cd(Jl(e));
	}
	static fromEpochNanoseconds(e) {
		return cd(Yl(e));
	}
	static compare(e, t) {
		return ls(dd(e), dd(t));
	}
	get epochMilliseconds() {
		return Or(ld(this).epochNanoseconds);
	}
	get epochNanoseconds() {
		return ld(this).epochNanoseconds;
	}
	add(e) {
		return cd(wa(lo(ld(this).epochNanoseconds, sf(e))));
	}
	subtract(e) {
		return cd(wa(lo(ld(this).epochNanoseconds, Xo(sf(e)))));
	}
	until(e, t = void 0) {
		return rf(Lu(0, ld(this), dd(e), t));
	}
	since(e, t = void 0) {
		return rf(Lu(1, ld(this), dd(e), t));
	}
	round(e) {
		let t = ld(this), [n, r, i] = oa(e, 5, 1);
		return cd(wa(Ya(t.epochNanoseconds, Qa(n, r), i)));
	}
	equals(e) {
		return ms(ld(this), dd(e));
	}
	toZonedDateTimeISO(e) {
		return ed(Il(ld(this), Mc(ad(e))));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = ld(this);
		return new Js(e, cu(t)).format(Or(n.epochNanoseconds));
	}
	toString(e = void 0) {
		return nc(ad, ld(this), e);
	}
	toJSON() {
		return nc(ad, ld(this));
	}
	valueOf() {
		return ju();
	}
});
function cd(e) {
	return pd(Object.create(sd.prototype), e);
}
function ld(e) {
	return ud(e) || Au();
}
function ud(e) {
	return od.get(e);
}
function dd(e) {
	if (Rt(e)) {
		let t = ud(e);
		if (t) return t;
		let n = nd(e);
		if (n) return wa(n.epochNanoseconds);
	}
	return Jc(e);
}
var { toTemporalInstant: fd } = { toTemporalInstant() {
	let e = Date.prototype.valueOf.call(this);
	return cd(wa(BigInt(Ti(e)) * In));
} };
function pd(e, t) {
	return od.set(e, t), ku(e), e;
}
var md = /*@__PURE__*/ new WeakMap(), hd = /*@__PURE__*/ Ou(xu, class {
	constructor(e, t, n = void 0, r) {
		let i = bt(e), a = bt(t), o = Zu(n), s = fa(Zr({
			year: bt(r ?? 1972),
			month: i,
			day: a
		}));
		bd(this, Da(s, o));
	}
	static from(e, t = void 0) {
		return gd(yd(e, t));
	}
	get calendarId() {
		return xn(_d(this).calendar);
	}
	with(e, t = void 0) {
		return gd(qu(_d(this), kd(e), t));
	}
	equals(e) {
		return ys(_d(this), yd(e));
	}
	toPlainDate(e) {
		return qd(Wl(_d(this).calendar, this, e));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = _d(this), r = new Js(e, Xl(mu(t)));
		return Ql(r, n, 1), r.format(Mr(n));
	}
	toString(e = void 0) {
		return sc(_d(this), e);
	}
	toJSON() {
		return sc(_d(this));
	}
	valueOf() {
		return ju();
	}
}, _d, Pu);
function gd(e) {
	return bd(Object.create(hd.prototype), e);
}
function _d(e) {
	return vd(e) || Au();
}
function vd(e) {
	return md.get(e);
}
function yd(e, t) {
	if (Rt(e)) {
		let n = vd(e);
		if (n) return I(t), n;
		let r = $d(e);
		return Wc(r === void 0 ? void 0 : r, r === void 0, e, t);
	}
	let n = el(e, Xu);
	return I(t), n;
}
function bd(e, t) {
	return md.set(e, t), ku(e), e;
}
var xd = /*@__PURE__*/ new WeakMap(), Sd = /*@__PURE__*/ Ou(bu, class {
	constructor(e, t, n = void 0, r) {
		let i = bt(e), a = bt(t), o = Zu(n), s = da(Zr({
			year: i,
			month: a,
			day: bt(r ?? 1)
		}));
		Dd(this, Da(s, o));
	}
	static from(e, t = void 0) {
		return Cd(Ed(e, t));
	}
	static compare(e, t) {
		return fs(Ed(e), Ed(t));
	}
	get calendarId() {
		return xn(wd(this).calendar);
	}
	with(e, t = void 0) {
		return Cd(Ku(wd(this), kd(e), t));
	}
	add(e, t = void 0) {
		let n = wd(this);
		return Cd(Da(ao(n.calendar, n, sf(e), I(t)), n.calendar));
	}
	subtract(e, t = void 0) {
		let n = wd(this);
		return Cd(Da(ao(n.calendar, n, Xo(sf(e)), I(t)), n.calendar));
	}
	until(e, t = void 0) {
		return rf(Vu(0, wd(this), Ed(e), t));
	}
	since(e, t = void 0) {
		return rf(Vu(1, wd(this), Ed(e), t));
	}
	equals(e) {
		return vs(wd(this), Ed(e));
	}
	toPlainDate(e) {
		return qd(Ul(wd(this).calendar, this, e));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = wd(this), r = new Js(e, Xl(pu(t)));
		return Ql(r, n, 1), r.format(Mr(n));
	}
	toString(e = void 0) {
		return oc(wd(this), e);
	}
	toJSON() {
		return oc(wd(this));
	}
	valueOf() {
		return ju();
	}
}, wd, Mu, Fu);
function Cd(e) {
	return Dd(Object.create(Sd.prototype), e);
}
function wd(e) {
	return Td(e) || Au();
}
function Td(e) {
	return xd.get(e);
}
function Ed(e, t) {
	if (Rt(e)) {
		let n = Td(e);
		return n ? (I(t), n) : Uc(Qd(e), e, t);
	}
	let n = $c(e, Xu);
	return I(t), n;
}
function Dd(e, t) {
	return xd.set(e, t), ku(e), e;
}
function Od(e) {
	if (!Rt(e)) return;
	let t = ud(e);
	return t ? [Eu, t] : (t = nd(e), t ? [Tu, t] : (t = Hd(e), t ? [Cu, t] : (t = Yd(e), t ? [Su, t] : (t = Pd(e), t ? [wu, t] : (t = Td(e), t ? [bu, t] : (t = vd(e), t ? [xu, t] : (t = of(e), t ? [Du, t] : void 0)))))));
}
function kd(e) {
	return (Od(e) || e.calendar !== void 0 || e.timeZone !== void 0) && zt("Invalid bag"), e;
}
var Ad = /*@__PURE__*/ new WeakMap(), jd = /*@__PURE__*/ Ou(wu, class {
	constructor(e = 0, t = 0, n = 0, r = 0, i = 0, a = 0) {
		let o = _r(Kt(bt, {
			hour: e,
			minute: t,
			second: n,
			millisecond: r,
			microsecond: i,
			nanosecond: a
		}));
		Ld(this, Oa(o));
	}
	static from(e, t = void 0) {
		return Md(Fd(e, t));
	}
	static compare(e, t) {
		return ps(Fd(e), Fd(t));
	}
	with(e, t = void 0) {
		return Md(Ju(Nd(this), kd(e), t));
	}
	add(e) {
		return Md(co(Nd(this), sf(e))[0]);
	}
	subtract(e) {
		return Md(co(Nd(this), Xo(sf(e)))[0]);
	}
	until(e, t = void 0) {
		return rf(Hu(0, Nd(this), Fd(e), t));
	}
	since(e, t = void 0) {
		return rf(Hu(1, Nd(this), Fd(e), t));
	}
	round(e) {
		let t = Nd(this), [n, r, i] = oa(e, 5);
		return Md(za(t, n, r, i)[0]);
	}
	equals(e) {
		return bs(Nd(this), Fd(e));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = Nd(this);
		return new Js(e, Xl(fu(t))).format(xr(n));
	}
	toString(e = void 0) {
		return lc(Nd(this), e);
	}
	toJSON() {
		return lc(Nd(this));
	}
	valueOf() {
		return ju();
	}
}, Nd, Un);
function Md(e) {
	return Ld(Object.create(jd.prototype), e);
}
function Nd(e) {
	return Pd(e) || Au();
}
function Pd(e) {
	return Ad.get(e);
}
function Fd(e, t) {
	if (Rt(e)) {
		let n = Pd(e);
		if (n) return I(t), n;
		let r = Hd(e);
		if (r) return I(t), Oa(r);
		let i = nd(e);
		return i ? (I(t), Bl(i)) : Gc(e, t);
	}
	let n = tl(e);
	return I(t), n;
}
function Id(e) {
	return e === void 0 ? void 0 : Fd(e);
}
function Ld(e, t) {
	return Ad.set(e, t), ku(e), e;
}
var Rd = /*@__PURE__*/ new WeakMap(), zd = /*@__PURE__*/ Ou(Cu, class {
	constructor(e, t, n, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = void 0) {
		let u = pa(Xr(Kt(bt, {
			year: e,
			month: t,
			day: n,
			hour: r,
			minute: i,
			second: a,
			millisecond: o,
			microsecond: s,
			nanosecond: c
		}))), d = Zu(l);
		Wd(this, Ea(u, d));
	}
	static from(e, t = void 0) {
		return Bd(Ud(e, t));
	}
	static compare(e, t) {
		return ds(Ud(e), Ud(t));
	}
	get calendarId() {
		return xn(Vd(this).calendar);
	}
	with(e, t = void 0) {
		return Bd(Gu(Vd(this), kd(e), t));
	}
	withCalendar(e) {
		return Bd(Ea(Vd(this), ef(e)));
	}
	withPlainTime(e = void 0) {
		let t = Vd(this);
		return Bd(Vs(t, Id(e), t.calendar));
	}
	add(e, t = void 0) {
		let n = Vd(this);
		return Bd(Ea(so(n.calendar, n, sf(e), I(t)), n.calendar));
	}
	subtract(e, t = void 0) {
		let n = Vd(this);
		return Bd(Ea(so(n.calendar, n, Xo(sf(e)), I(t)), n.calendar));
	}
	until(e, t = void 0) {
		return rf(zu(0, Vd(this), Ud(e), t));
	}
	since(e, t = void 0) {
		return rf(zu(1, Vd(this), Ud(e), t));
	}
	round(e) {
		let t = Vd(this), [n, r, i] = oa(e);
		return Bd(Ea(Ra(t, n, r, i), t.calendar));
	}
	equals(e) {
		return gs(Vd(this), Ud(e));
	}
	toZonedDateTime(e, t = void 0) {
		return ed(Vl(Vd(this), Mc(ad(e)), Rs(t)));
	}
	toPlainDate() {
		let e = Vd(this);
		return qd(Da(e, e.calendar));
	}
	toPlainTime() {
		return Md(Oa(Vd(this)));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = Vd(this), r = new Js(e, Xl(uu(t)));
		return Ql(r, n), r.format(Ar(n));
	}
	toString(e = void 0) {
		return ic(Vd(this), e);
	}
	toJSON() {
		return ic(Vd(this));
	}
	valueOf() {
		return ju();
	}
}, Vd, Nu, Iu, Un);
function Bd(e) {
	return Wd(Object.create(zd.prototype), e);
}
function Vd(e) {
	return Hd(e) || Au();
}
function Hd(e) {
	return Rd.get(e);
}
function Ud(e, t) {
	if (Rt(e)) {
		let n = Hd(e);
		if (n) return I(t), n;
		let r = Yd(e);
		if (r) return I(t), Ea(sa(r, gr), r.calendar);
		let i = nd(e);
		return i ? (I(t), Rl(i)) : Vc(Qd(e), e, t);
	}
	let n = Zc(e, Xu);
	return I(t), n;
}
function Wd(e, t) {
	return Rd.set(e, t), ku(e), e;
}
var Gd = /*@__PURE__*/ new WeakMap(), Kd = /*@__PURE__*/ Ou(Su, class {
	constructor(e, t, n, r = void 0) {
		let i = fa(Zr(Kt(bt, {
			year: e,
			month: t,
			day: n
		}))), a = Zu(r);
		Zd(this, Da(i, a));
	}
	static from(e, t = void 0) {
		return qd(Xd(e, t));
	}
	static compare(e, t) {
		return fs(Xd(e), Xd(t));
	}
	get calendarId() {
		return xn(Jd(this).calendar);
	}
	with(e, t = void 0) {
		return qd(Wu(Jd(this), kd(e), t));
	}
	withCalendar(e) {
		return qd(Da(Jd(this), ef(e)));
	}
	add(e, t = void 0) {
		let n = Jd(this);
		return qd(Da(uo(n.calendar, n, sf(e), I(t)), n.calendar));
	}
	subtract(e, t = void 0) {
		let n = Jd(this);
		return qd(Da(uo(n.calendar, n, Xo(sf(e)), I(t)), n.calendar));
	}
	until(e, t = void 0) {
		return rf(Bu(0, Jd(this), Xd(e), t));
	}
	since(e, t = void 0) {
		return rf(Bu(1, Jd(this), Xd(e), t));
	}
	equals(e) {
		return _s(Jd(this), Xd(e));
	}
	toZonedDateTime(e) {
		let t = Rt(e) ? {
			timeZone: e.timeZone,
			plainTime: e.plainTime
		} : { timeZone: e }, n = Jd(this), r = ad(t.timeZone), i = t.plainTime, a = i === void 0 ? void 0 : Fd(i);
		return ed(Hl(n, Mc(r), a));
	}
	toPlainDateTime(e = void 0) {
		let t = Jd(this);
		return Bd(Vs(t, Id(e), t.calendar));
	}
	toPlainYearMonth() {
		return Cd(Kl(Jd(this).calendar, this));
	}
	toPlainMonthDay() {
		return gd(Gl(Jd(this).calendar, this));
	}
	toLocaleString(e = void 0, t = {}) {
		let n = Jd(this), r = new Js(e, Xl(du(t)));
		return Ql(r, n), r.format(Mr(n));
	}
	toString(e = void 0) {
		return ac(Jd(this), e);
	}
	toJSON() {
		return ac(Jd(this));
	}
	valueOf() {
		return ju();
	}
}, Jd, Nu, Iu);
function qd(e) {
	return Zd(Object.create(Kd.prototype), e);
}
function Jd(e) {
	return Yd(e) || Au();
}
function Yd(e) {
	return Gd.get(e);
}
function Xd(e, t) {
	if (Rt(e)) {
		let n = Yd(e);
		if (n) return I(t), n;
		let r = Hd(e);
		if (r) return I(t), Da(r, r.calendar);
		let i = nd(e);
		return i ? (I(t), zl(i)) : Hc(Qd(e), e, t);
	}
	let n = Qc(e, Xu);
	return I(t), n;
}
function Zd(e, t) {
	return Gd.set(e, t), ku(e), e;
}
function Qd(e) {
	let t = $d(e);
	return t === void 0 ? void 0 : t;
}
function $d(e) {
	let { calendar: t } = e;
	if (t !== void 0) return ef(t);
}
function ef(e) {
	if (Rt(e)) {
		let t = Yd(e) || Hd(e) || nd(e) || vd(e) || Td(e);
		return t || zt(Nt(e)), t.calendar;
	}
	return ((e) => Xu(rl(Ci(e))))(e);
}
var tf = /*@__PURE__*/ new WeakMap(), nf = /*@__PURE__*/ Ou(Du, class {
	constructor(e = 0, t = 0, n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0) {
		let u = Qo(Kt(ki, {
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
		lf(this, ka(u));
	}
	static from(e) {
		return rf(sf(e));
	}
	static compare(e, t, n = void 0) {
		return us(cf, sf(e), sf(t), n);
	}
	get sign() {
		return af(this).sign;
	}
	get blank() {
		return !af(this).sign;
	}
	with(e) {
		return rf(Ml(af(this), e));
	}
	negated() {
		return rf(Yo(af(this)));
	}
	abs() {
		return rf(Jo(af(this)));
	}
	add(e) {
		return rf(Ko(0, af(this), sf(e)));
	}
	subtract(e) {
		return rf(Ko(1, af(this), sf(e)));
	}
	round(e) {
		return rf(qo(cf, af(this), e));
	}
	total(e) {
		return Pl(cf, af(this), e);
	}
	toLocaleString(e = void 0, t) {
		let n = af(this);
		return Intl.DurationFormat ? new Intl.DurationFormat(e, t).format(n) : uc(n, t);
	}
	toString(e = void 0) {
		return uc(af(this), e);
	}
	toJSON() {
		return uc(af(this));
	}
	valueOf() {
		return ju();
	}
}, af, mi);
function rf(e) {
	return lf(Object.create(nf.prototype), e);
}
function af(e) {
	return of(e) || Au();
}
function of(e) {
	return tf.get(e);
}
function sf(e) {
	return Rt(e) ? of(e) || Kc(e) : nl(e);
}
function cf(e) {
	if (e !== void 0) {
		if (Rt(e)) {
			let t = nd(e);
			if (t) return t;
			let n = Yd(e);
			if (n) return n;
			let r = Hd(e);
			return r ? Da(r, r.calendar) : zc(ad, Qd(e), e);
		}
		return Yc(e, Xu);
	}
}
function lf(e, t) {
	return tf.set(e, t), ku(e), e;
}
var uf = /*@__PURE__*/ Object.defineProperties({}, {
	...Gt("Temporal.Now"),
	...Wt({
		timeZoneId() {
			return yu();
		},
		instant() {
			return cd(wa(vu()));
		},
		zonedDateTimeISO(e = yu()) {
			let t = Mc(ad(e));
			return ed(Ta(vu(), t));
		},
		plainDateTimeISO(e = yu()) {
			return Bd(Ea(_u(Mc(ad(e)))));
		},
		plainDateISO(e = yu()) {
			return qd(Da(_u(Mc(ad(e)))));
		},
		plainTimeISO(e = yu()) {
			return Md(Oa(_u(Mc(ad(e)))));
		}
	})
}), df = /*@__PURE__*/ Object.defineProperties({}, {
	...Gt("Temporal"),
	...Wt({
		PlainYearMonth: Sd,
		PlainMonthDay: hd,
		PlainDate: Kd,
		PlainTime: jd,
		PlainDateTime: zd,
		ZonedDateTime: $u,
		Instant: sd,
		Duration: nf,
		Now: uf
	})
}), ff = ot || df;
ot && Date.prototype.toTemporalInstant;
// src/core/utils/DateUtils.ts
var R = /* @__PURE__ */ at((/* @__PURE__ */ rt(((e, t) => {
	var n;
	(function() {
		var e = {}.hasOwnProperty;
		function r() {
			for (var e = "", t = 0; t < arguments.length; t++) {
				var n = arguments[t];
				n && (e = a(e, i(n)));
			}
			return e;
		}
		function i(t) {
			if (typeof t == "string" || typeof t == "number") return t;
			if (typeof t != "object") return "";
			if (Array.isArray(t)) return r.apply(null, t);
			if (t.toString !== Object.prototype.toString && !t.toString.toString().includes("[native code]")) return t.toString();
			var n = "";
			for (var i in t) e.call(t, i) && t[i] && (n = a(n, i));
			return n;
		}
		function a(e, t) {
			return t ? e ? e + " " + t : e + t : e;
		}
		t !== void 0 && t.exports ? (r.default = r, t.exports = r) : typeof n == "function" && typeof n.amd == "object" && n.amd ? n("classnames", [], function() {
			return r;
		}) : window.classNames = r;
	})();
})))(), 1);
function pf(e, t) {
	let n = e < 0;
	e = Math.abs(e);
	let r = t?.hoursMinLength ?? 2, i = Math.floor(e / 3600), a = i.toFixed(0).padStart(r, "0"), o = i > 0 ? 2 : t?.minutesMinLength ?? 2, s = Math.floor(e % 3600 / 60).toFixed(0).padStart(o, "0"), c = Math.round(e % 3600 % 60).toFixed(0).padStart(2, "0"), l = "";
	return i > 0 && (l += `${a}:`), l += `${s}:${c}`, n && (l = "-" + l), l;
}
function mf(e) {
	return `${`${e.getFullYear()}`.padStart(4, "0")}-${`${e.getMonth() + 1}`.padStart(2, "0")}-${`${e.getDate()}`.padStart(2, "0")}`;
}
// src/audio/Clock/Clock.tsx
function hf({ seconds: e, className: t, minutesMinLength: n, hoursMinLength: r, ...i }) {
	let a = _(() => Math.floor(e), [e]), o = _(() => gf(a), [a]);
	return /* @__PURE__ */ w("time", {
		dateTime: o,
		className: (0, R.default)("mx_Clock", t),
		...i,
		children: pf(e, {
			minutesMinLength: n,
			hoursMinLength: r
		})
	});
}
function gf(e) {
	if (!isNaN(e)) return new ff.Duration(0, 0, 0, 0, 0, 0, Math.round(e)).round({
		smallestUnit: "seconds",
		largestUnit: "hours"
	}).toString();
}
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/play-solid.js
function _f(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m8.98 4.677 9.921 5.58c1.36.764 1.36 2.722 0 3.486l-9.92 5.58C7.647 20.073 6 19.11 6 17.58V6.42c0-1.53 1.647-2.493 2.98-1.743" })
	});
}
_f.displayName = "PlaySolidIcon";
var vf = o(_f);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/pause-solid.js
function yf(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M8 4a2 2 0 0 0-2 2v12a2 2 0 1 0 4 0V6a2 2 0 0 0-2-2m8 0a2 2 0 0 0-2 2v12a2 2 0 1 0 4 0V6a2 2 0 0 0-2-2" })
	});
}
yf.displayName = "PauseSolidIcon";
var bf = o(yf), xf = { button: "_button_13syj_8" }, Sf = i(null);
Sf.displayName = "I18nContext";
function z() {
	let e = d(Sf);
	if (!e) throw Error("useI18n must be used within an I18nContext.Provider");
	return e;
}
// src/audio/PlayPauseButton/PlayPauseButton.tsx
function Cf({ disabled: e = !1, playing: t = !1, togglePlay: n, className: r, ...i }) {
	let { translate: a } = z(), o = a(t ? "action|pause" : "action|play");
	return /* @__PURE__ */ w(j, {
		size: "32px",
		"aria-label": o,
		tooltip: o,
		onClick: n,
		className: (0, R.default)(xf.button, r),
		disabled: e,
		...i,
		children: w(t ? bf : vf, {})
	});
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_freeGlobal.js
var wf = typeof global == "object" && global && global.Object === Object && global, Tf = typeof self == "object" && self && self.Object === Object && self, Ef = wf || Tf || Function("return this")(), Df = Ef.Symbol, Of = Object.prototype, kf = Of.hasOwnProperty, Af = Of.toString, jf = Df ? Df.toStringTag : void 0;
function Mf(e) {
	var t = kf.call(e, jf), n = e[jf];
	try {
		e[jf] = void 0;
		var r = !0;
	} catch {}
	var i = Af.call(e);
	return r && (t ? e[jf] = n : delete e[jf]), i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_objectToString.js
var Nf = Object.prototype.toString;
function Pf(e) {
	return Nf.call(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetTag.js
var Ff = "[object Null]", If = "[object Undefined]", Lf = Df ? Df.toStringTag : void 0;
function Rf(e) {
	return e == null ? e === void 0 ? If : Ff : Lf && Lf in Object(e) ? Mf(e) : Pf(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObjectLike.js
function zf(e) {
	return typeof e == "object" && !!e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSymbol.js
var Bf = "[object Symbol]";
function Vf(e) {
	return typeof e == "symbol" || zf(e) && Rf(e) == Bf;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayMap.js
function Hf(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArray.js
var Uf = Array.isArray, Wf = 1 / 0, Gf = Df ? Df.prototype : void 0, Kf = Gf ? Gf.toString : void 0;
function qf(e) {
	if (typeof e == "string") return e;
	if (Uf(e)) return Hf(e, qf) + "";
	if (Vf(e)) return Kf ? Kf.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -Wf ? "-0" : t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_trimmedEndIndex.js
var Jf = /\s/;
function Yf(e) {
	for (var t = e.length; t-- && Jf.test(e.charAt(t)););
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseTrim.js
var Xf = /^\s+/;
function Zf(e) {
	return e && e.slice(0, Yf(e) + 1).replace(Xf, "");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObject.js
function Qf(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toNumber.js
var $f = NaN, ep = /^[-+]0x[0-9a-f]+$/i, tp = /^0b[01]+$/i, np = /^0o[0-7]+$/i, rp = parseInt;
function ip(e) {
	if (typeof e == "number") return e;
	if (Vf(e)) return $f;
	if (Qf(e)) {
		var t = typeof e.valueOf == "function" ? e.valueOf() : e;
		e = Qf(t) ? t + "" : t;
	}
	if (typeof e != "string") return e === 0 ? e : +e;
	e = Zf(e);
	var n = tp.test(e);
	return n || np.test(e) ? rp(e.slice(2), n ? 2 : 8) : ep.test(e) ? $f : +e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/identity.js
function ap(e) {
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isFunction.js
var op = "[object AsyncFunction]", sp = "[object Function]", cp = "[object GeneratorFunction]", lp = "[object Proxy]";
function up(e) {
	if (!Qf(e)) return !1;
	var t = Rf(e);
	return t == sp || t == cp || t == op || t == lp;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_coreJsData.js
var dp = Ef["__core-js_shared__"], fp = function() {
	var e = /[^.]+$/.exec(dp && dp.keys && dp.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function pp(e) {
	return !!fp && fp in e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toSource.js
var mp = Function.prototype.toString;
function hp(e) {
	if (e != null) {
		try {
			return mp.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsNative.js
var gp = /[\\^$.*+?()[\]{}|]/g, _p = /^\[object .+?Constructor\]$/, vp = Function.prototype, yp = Object.prototype, bp = vp.toString, xp = yp.hasOwnProperty, Sp = RegExp("^" + bp.call(xp).replace(gp, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Cp(e) {
	return !Qf(e) || pp(e) ? !1 : (up(e) ? Sp : _p).test(hp(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getValue.js
function wp(e, t) {
	return e?.[t];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getNative.js
function Tp(e, t) {
	var n = wp(e, t);
	return Cp(n) ? n : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_WeakMap.js
var Ep = Tp(Ef, "WeakMap"), Dp = Object.create, Op = function() {
	function e() {}
	return function(t) {
		if (!Qf(t)) return {};
		if (Dp) return Dp(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}();
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_apply.js
function kp(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyArray.js
function Ap(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_shortOut.js
var jp = 800, Mp = 16, Np = Date.now;
function Pp(e) {
	var t = 0, n = 0;
	return function() {
		var r = Np(), i = Mp - (r - n);
		if (n = r, i > 0) {
			if (++t >= jp) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/constant.js
function Fp(e) {
	return function() {
		return e;
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_defineProperty.js
var Ip = function() {
	try {
		var e = Tp(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}(), Lp = Pp(Ip ? function(e, t) {
	return Ip(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: Fp(t),
		writable: !0
	});
} : ap);
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayEach.js
function Rp(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isIndex.js
var zp = 0x1fffffffffffff, Bp = /^(?:0|[1-9]\d*)$/;
function Vp(e, t) {
	var n = typeof e;
	return t ??= zp, !!t && (n == "number" || n != "symbol" && Bp.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignValue.js
function Hp(e, t, n) {
	t == "__proto__" && Ip ? Ip(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/eq.js
function Up(e, t) {
	return e === t || e !== e && t !== t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assignValue.js
var Wp = Object.prototype.hasOwnProperty;
function Gp(e, t, n) {
	var r = e[t];
	(!(Wp.call(e, t) && Up(r, n)) || n === void 0 && !(t in e)) && Hp(e, t, n);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyObject.js
function Kp(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? Hp(n, s, c) : Gp(n, s, c);
	}
	return n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overRest.js
var qp = Math.max;
function Jp(e, t, n) {
	return t = qp(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = qp(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), kp(e, this, s);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isLength.js
var Yp = 0x1fffffffffffff;
function Xp(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Yp;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArrayLike.js
function Zp(e) {
	return e != null && Xp(e.length) && !up(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isPrototype.js
var Qp = Object.prototype;
function $p(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Qp);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseTimes.js
function em(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsArguments.js
var tm = "[object Arguments]";
function nm(e) {
	return zf(e) && Rf(e) == tm;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArguments.js
var rm = Object.prototype, im = rm.hasOwnProperty, am = rm.propertyIsEnumerable, om = nm(function() {
	return arguments;
}()) ? nm : function(e) {
	return zf(e) && im.call(e, "callee") && !am.call(e, "callee");
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubFalse.js
function sm() {
	return !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isBuffer.js
var cm = typeof exports == "object" && exports && !exports.nodeType && exports, lm = cm && typeof module == "object" && module && !module.nodeType && module, um = lm && lm.exports === cm ? Ef.Buffer : void 0, dm = (um ? um.isBuffer : void 0) || sm, fm = "[object Arguments]", pm = "[object Array]", mm = "[object Boolean]", hm = "[object Date]", gm = "[object Error]", _m = "[object Function]", vm = "[object Map]", ym = "[object Number]", bm = "[object Object]", xm = "[object RegExp]", Sm = "[object Set]", Cm = "[object String]", wm = "[object WeakMap]", Tm = "[object ArrayBuffer]", Em = "[object DataView]", Dm = "[object Float32Array]", Om = "[object Float64Array]", km = "[object Int8Array]", Am = "[object Int16Array]", jm = "[object Int32Array]", Mm = "[object Uint8Array]", Nm = "[object Uint8ClampedArray]", Pm = "[object Uint16Array]", Fm = "[object Uint32Array]", Im = {};
Im[Dm] = Im[Om] = Im[km] = Im[Am] = Im[jm] = Im[Mm] = Im[Nm] = Im[Pm] = Im[Fm] = !0, Im[fm] = Im[pm] = Im[Tm] = Im[mm] = Im[Em] = Im[hm] = Im[gm] = Im[_m] = Im[vm] = Im[ym] = Im[bm] = Im[xm] = Im[Sm] = Im[Cm] = Im[wm] = !1;
function Lm(e) {
	return zf(e) && Xp(e.length) && !!Im[Rf(e)];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnary.js
function Rm(e) {
	return function(t) {
		return e(t);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nodeUtil.js
var zm = typeof exports == "object" && exports && !exports.nodeType && exports, Bm = zm && typeof module == "object" && module && !module.nodeType && module, Vm = Bm && Bm.exports === zm && wf.process, Hm = function() {
	try {
		return Bm && Bm.require && Bm.require("util").types || Vm && Vm.binding && Vm.binding("util");
	} catch {}
}(), Um = Hm && Hm.isTypedArray, Wm = Um ? Rm(Um) : Lm, Gm = Object.prototype.hasOwnProperty;
function Km(e, t) {
	var n = Uf(e), r = !n && om(e), i = !n && !r && dm(e), a = !n && !r && !i && Wm(e), o = n || r || i || a, s = o ? em(e.length, String) : [], c = s.length;
	for (var l in e) (t || Gm.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || Vp(l, c))) && s.push(l);
	return s;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overArg.js
function qm(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeys.js
var Jm = qm(Object.keys, Object), Ym = Object.prototype.hasOwnProperty;
function Xm(e) {
	if (!$p(e)) return Jm(e);
	var t = [];
	for (var n in Object(e)) Ym.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keys.js
function Zm(e) {
	return Zp(e) ? Km(e) : Xm(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeysIn.js
function Qm(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseKeysIn.js
var $m = Object.prototype.hasOwnProperty;
function eh(e) {
	if (!Qf(e)) return Qm(e);
	var t = $p(e), n = [];
	for (var r in e) (r != "constructor" || !t && $m.call(e, r)) && n.push(r);
	return n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keysIn.js
function th(e) {
	return Zp(e) ? Km(e, !0) : eh(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKey.js
var nh = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, rh = /^\w*$/;
function ih(e, t) {
	if (Uf(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || Vf(e) ? !0 : rh.test(e) || !nh.test(e) || t != null && e in Object(t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeCreate.js
var ah = Tp(Object, "create"), oh = "__lodash_hash_undefined__", sh = Object.prototype.hasOwnProperty, ch = Object.prototype.hasOwnProperty, lh = "__lodash_hash_undefined__";
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Hash.js
function uh(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
uh.prototype.clear = function() {
	this.__data__ = ah ? ah(null) : {}, this.size = 0;
}, uh.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, uh.prototype.get = function(e) {
	var t = this.__data__;
	if (ah) {
		var n = t[e];
		return n === oh ? void 0 : n;
	}
	return sh.call(t, e) ? t[e] : void 0;
}, uh.prototype.has = function(e) {
	var t = this.__data__;
	return ah ? t[e] !== void 0 : ch.call(t, e);
}, uh.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = ah && t === void 0 ? lh : t, this;
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assocIndexOf.js
function dh(e, t) {
	for (var n = e.length; n--;) if (Up(e[n][0], t)) return n;
	return -1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheDelete.js
var fh = Array.prototype.splice;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_ListCache.js
function ph(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
ph.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, ph.prototype.delete = function(e) {
	var t = this.__data__, n = dh(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : fh.call(t, n, 1), --this.size, !0);
}, ph.prototype.get = function(e) {
	var t = this.__data__, n = dh(t, e);
	return n < 0 ? void 0 : t[n][1];
}, ph.prototype.has = function(e) {
	return dh(this.__data__, e) > -1;
}, ph.prototype.set = function(e, t) {
	var n = this.__data__, r = dh(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Map.js
var mh = Tp(Ef, "Map");
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKeyable.js
function hh(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getMapData.js
function gh(e, t) {
	var n = e.__data__;
	return hh(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_MapCache.js
function _h(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
_h.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new uh(),
		map: new (mh || ph)(),
		string: new uh()
	};
}, _h.prototype.delete = function(e) {
	var t = gh(this, e).delete(e);
	return this.size -= +!!t, t;
}, _h.prototype.get = function(e) {
	return gh(this, e).get(e);
}, _h.prototype.has = function(e) {
	return gh(this, e).has(e);
}, _h.prototype.set = function(e, t) {
	var n = gh(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/memoize.js
var vh = "Expected a function";
function yh(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(vh);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (yh.Cache || _h)(), n;
}
yh.Cache = _h;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_memoizeCapped.js
var bh = 500;
function xh(e) {
	var t = yh(e, function(e) {
		return n.size === bh && n.clear(), e;
	}), n = t.cache;
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stringToPath.js
var Sh = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Ch = /\\(\\)?/g, wh = xh(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(Sh, function(e, n, r, i) {
		t.push(r ? i.replace(Ch, "$1") : n || e);
	}), t;
});
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toString.js
function Th(e) {
	return e == null ? "" : qf(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_castPath.js
function Eh(e, t) {
	return Uf(e) ? e : ih(e, t) ? [e] : wh(Th(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toKey.js
var Dh = 1 / 0;
function Oh(e) {
	if (typeof e == "string" || Vf(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -Dh ? "-0" : t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGet.js
function kh(e, t) {
	t = Eh(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[Oh(t[n++])];
	return n && n == r ? e : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayPush.js
function Ah(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isFlattenable.js
var jh = Df ? Df.isConcatSpreadable : void 0;
function Mh(e) {
	return Uf(e) || om(e) || !!(jh && e && e[jh]);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseFlatten.js
function Nh(e, t, n, r, i) {
	var a = -1, o = e.length;
	for (n ||= Mh, i ||= []; ++a < o;) {
		var s = e[a];
		t > 0 && n(s) ? t > 1 ? Nh(s, t - 1, n, r, i) : Ah(i, s) : r || (i[i.length] = s);
	}
	return i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/flatten.js
function Ph(e) {
	return e != null && e.length ? Nh(e, 1) : [];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_flatRest.js
function Fh(e) {
	return Lp(Jp(e, void 0, Ph), e + "");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getPrototype.js
var Ih = qm(Object.getPrototypeOf, Object), Lh = "[object Object]", Rh = Function.prototype, zh = Object.prototype, Bh = Rh.toString, Vh = zh.hasOwnProperty, Hh = Bh.call(Object);
function Uh(e) {
	if (!zf(e) || Rf(e) != Lh) return !1;
	var t = Ih(e);
	if (t === null) return !0;
	var n = Vh.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && Bh.call(n) == Hh;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseSlice.js
function Wh(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_castSlice.js
function Gh(e, t, n) {
	var r = e.length;
	return n = n === void 0 ? r : n, !t && n >= r ? e : Wh(e, t, n);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hasUnicode.js
var Kh = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
function qh(e) {
	return Kh.test(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_asciiToArray.js
function Jh(e) {
	return e.split("");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_unicodeToArray.js
var Yh = "\\ud800-\\udfff", Xh = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", Zh = "\\ufe0e\\ufe0f", Qh = "[" + Yh + "]", $h = "[" + Xh + "]", eg = "\\ud83c[\\udffb-\\udfff]", tg = "(?:" + $h + "|" + eg + ")", ng = "[^" + Yh + "]", rg = "(?:\\ud83c[\\udde6-\\uddff]){2}", ig = "[\\ud800-\\udbff][\\udc00-\\udfff]", ag = "\\u200d", og = tg + "?", sg = "[" + Zh + "]?", cg = "(?:" + ag + "(?:" + [
	ng,
	rg,
	ig
].join("|") + ")" + sg + og + ")*", lg = sg + og + cg, ug = "(?:" + [
	ng + $h + "?",
	$h,
	rg,
	ig,
	Qh
].join("|") + ")", dg = RegExp(eg + "(?=" + eg + ")|" + ug + lg, "g");
function fg(e) {
	return e.match(dg) || [];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stringToArray.js
function pg(e) {
	return qh(e) ? fg(e) : Jh(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_createCaseFirst.js
function mg(e) {
	return function(t) {
		t = Th(t);
		var n = qh(t) ? pg(t) : void 0, r = n ? n[0] : t.charAt(0), i = n ? Gh(n, 1).join("") : t.slice(1);
		return r[e]() + i;
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/upperFirst.js
var hg = mg("toUpperCase");
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/capitalize.js
function gg(e) {
	return hg(Th(e).toLowerCase());
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackSet.js
var _g = 200;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Stack.js
function vg(e) {
	var t = this.__data__ = new ph(e);
	this.size = t.size;
}
vg.prototype.clear = function() {
	this.__data__ = new ph(), this.size = 0;
}, vg.prototype.delete = function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, vg.prototype.get = function(e) {
	return this.__data__.get(e);
}, vg.prototype.has = function(e) {
	return this.__data__.has(e);
}, vg.prototype.set = function(e, t) {
	var n = this.__data__;
	if (n instanceof ph) {
		var r = n.__data__;
		if (!mh || r.length < _g - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new _h(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssign.js
function yg(e, t) {
	return e && Kp(t, Zm(t), e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignIn.js
function bg(e, t) {
	return e && Kp(t, th(t), e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneBuffer.js
var xg = typeof exports == "object" && exports && !exports.nodeType && exports, Sg = xg && typeof module == "object" && module && !module.nodeType && module, Cg = Sg && Sg.exports === xg ? Ef.Buffer : void 0, wg = Cg ? Cg.allocUnsafe : void 0;
function Tg(e, t) {
	if (t) return e.slice();
	var n = e.length, r = wg ? wg(n) : new e.constructor(n);
	return e.copy(r), r;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayFilter.js
function Eg(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubArray.js
function Dg() {
	return [];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbols.js
var Og = Object.prototype.propertyIsEnumerable, kg = Object.getOwnPropertySymbols, Ag = kg ? function(e) {
	return e == null ? [] : (e = Object(e), Eg(kg(e), function(t) {
		return Og.call(e, t);
	}));
} : Dg;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbols.js
function jg(e, t) {
	return Kp(e, Ag(e), t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbolsIn.js
var Mg = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) Ah(t, Ag(e)), e = Ih(e);
	return t;
} : Dg;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbolsIn.js
function Ng(e, t) {
	return Kp(e, Mg(e), t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetAllKeys.js
function Pg(e, t, n) {
	var r = t(e);
	return Uf(e) ? r : Ah(r, n(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeys.js
function Fg(e) {
	return Pg(e, Zm, Ag);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeysIn.js
function Ig(e) {
	return Pg(e, th, Mg);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_DataView.js
var Lg = Tp(Ef, "DataView"), Rg = Tp(Ef, "Promise"), zg = Tp(Ef, "Set"), Bg = "[object Map]", Vg = "[object Object]", Hg = "[object Promise]", Ug = "[object Set]", Wg = "[object WeakMap]", Gg = "[object DataView]", Kg = hp(Lg), qg = hp(mh), Jg = hp(Rg), Yg = hp(zg), Xg = hp(Ep), Zg = Rf;
(Lg && Zg(new Lg(/* @__PURE__ */ new ArrayBuffer(1))) != Gg || mh && Zg(new mh()) != Bg || Rg && Zg(Rg.resolve()) != Hg || zg && Zg(new zg()) != Ug || Ep && Zg(new Ep()) != Wg) && (Zg = function(e) {
	var t = Rf(e), n = t == Vg ? e.constructor : void 0, r = n ? hp(n) : "";
	if (r) switch (r) {
		case Kg: return Gg;
		case qg: return Bg;
		case Jg: return Hg;
		case Yg: return Ug;
		case Xg: return Wg;
	}
	return t;
});
var Qg = Zg, $g = Object.prototype.hasOwnProperty;
function e_(e) {
	var t = e.length, n = new e.constructor(t);
	return t && typeof e[0] == "string" && $g.call(e, "index") && (n.index = e.index, n.input = e.input), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Uint8Array.js
var t_ = Ef.Uint8Array;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneArrayBuffer.js
function n_(e) {
	var t = new e.constructor(e.byteLength);
	return new t_(t).set(new t_(e)), t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneDataView.js
function r_(e, t) {
	var n = t ? n_(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneRegExp.js
var i_ = /\w*$/;
function a_(e) {
	var t = new e.constructor(e.source, i_.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneSymbol.js
var o_ = Df ? Df.prototype : void 0, s_ = o_ ? o_.valueOf : void 0;
function c_(e) {
	return s_ ? Object(s_.call(e)) : {};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneTypedArray.js
function l_(e, t) {
	var n = t ? n_(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneByTag.js
var u_ = "[object Boolean]", d_ = "[object Date]", f_ = "[object Map]", p_ = "[object Number]", m_ = "[object RegExp]", h_ = "[object Set]", g_ = "[object String]", __ = "[object Symbol]", v_ = "[object ArrayBuffer]", y_ = "[object DataView]", b_ = "[object Float32Array]", x_ = "[object Float64Array]", S_ = "[object Int8Array]", C_ = "[object Int16Array]", w_ = "[object Int32Array]", T_ = "[object Uint8Array]", E_ = "[object Uint8ClampedArray]", D_ = "[object Uint16Array]", O_ = "[object Uint32Array]";
function k_(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case v_: return n_(e);
		case u_:
		case d_: return new r(+e);
		case y_: return r_(e, n);
		case b_:
		case x_:
		case S_:
		case C_:
		case w_:
		case T_:
		case E_:
		case D_:
		case O_: return l_(e, n);
		case f_: return new r();
		case p_:
		case g_: return new r(e);
		case m_: return a_(e);
		case h_: return new r();
		case __: return c_(e);
	}
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneObject.js
function A_(e) {
	return typeof e.constructor == "function" && !$p(e) ? Op(Ih(e)) : {};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsMap.js
var j_ = "[object Map]";
function M_(e) {
	return zf(e) && Qg(e) == j_;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isMap.js
var N_ = Hm && Hm.isMap, P_ = N_ ? Rm(N_) : M_, F_ = "[object Set]";
function I_(e) {
	return zf(e) && Qg(e) == F_;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSet.js
var L_ = Hm && Hm.isSet, R_ = L_ ? Rm(L_) : I_, z_ = 1, B_ = 2, V_ = 4, H_ = "[object Arguments]", U_ = "[object Array]", W_ = "[object Boolean]", G_ = "[object Date]", K_ = "[object Error]", q_ = "[object Function]", J_ = "[object GeneratorFunction]", Y_ = "[object Map]", X_ = "[object Number]", Z_ = "[object Object]", Q_ = "[object RegExp]", $_ = "[object Set]", e1 = "[object String]", t1 = "[object Symbol]", n1 = "[object WeakMap]", r1 = "[object ArrayBuffer]", i1 = "[object DataView]", a1 = "[object Float32Array]", o1 = "[object Float64Array]", s1 = "[object Int8Array]", c1 = "[object Int16Array]", l1 = "[object Int32Array]", u1 = "[object Uint8Array]", d1 = "[object Uint8ClampedArray]", f1 = "[object Uint16Array]", p1 = "[object Uint32Array]", m1 = {};
m1[H_] = m1[U_] = m1[r1] = m1[i1] = m1[W_] = m1[G_] = m1[a1] = m1[o1] = m1[s1] = m1[c1] = m1[l1] = m1[Y_] = m1[X_] = m1[Z_] = m1[Q_] = m1[$_] = m1[e1] = m1[t1] = m1[u1] = m1[d1] = m1[f1] = m1[p1] = !0, m1[K_] = m1[q_] = m1[n1] = !1;
function h1(e, t, n, r, i, a) {
	var o, s = t & z_, c = t & B_, l = t & V_;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!Qf(e)) return e;
	var u = Uf(e);
	if (u) {
		if (o = e_(e), !s) return Ap(e, o);
	} else {
		var d = Qg(e), f = d == q_ || d == J_;
		if (dm(e)) return Tg(e, s);
		if (d == Z_ || d == H_ || f && !i) {
			if (o = c || f ? {} : A_(e), !s) return c ? Ng(e, bg(o, e)) : jg(e, yg(o, e));
		} else {
			if (!m1[d]) return i ? e : {};
			o = k_(e, d, s);
		}
	}
	a ||= new vg();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), R_(e) ? e.forEach(function(r) {
		o.add(h1(r, t, n, r, e, a));
	}) : P_(e) && e.forEach(function(r, i) {
		o.set(i, h1(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? Ig : Fg : c ? th : Zm)(e);
	return Rp(m || e, function(r, i) {
		m && (i = r, r = e[i]), Gp(o, i, h1(r, t, n, i, e, a));
	}), o;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setCacheAdd.js
var g1 = "__lodash_hash_undefined__";
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_SetCache.js
function _1(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.__data__ = new _h(); ++t < n;) this.add(e[t]);
}
_1.prototype.add = _1.prototype.push = function(e) {
	return this.__data__.set(e, g1), this;
}, _1.prototype.has = function(e) {
	return this.__data__.has(e);
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arraySome.js
function v1(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
	return !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cacheHas.js
function y1(e, t) {
	return e.has(t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalArrays.js
var b1 = 1, x1 = 2;
function S1(e, t, n, r, i, a) {
	var o = n & b1, s = e.length, c = t.length;
	if (s != c && !(o && c > s)) return !1;
	var l = a.get(e), u = a.get(t);
	if (l && u) return l == t && u == e;
	var d = -1, f = !0, p = n & x1 ? new _1() : void 0;
	for (a.set(e, t), a.set(t, e); ++d < s;) {
		var m = e[d], h = t[d];
		if (r) var g = o ? r(h, m, d, t, e, a) : r(m, h, d, e, t, a);
		if (g !== void 0) {
			if (g) continue;
			f = !1;
			break;
		}
		if (p) {
			if (!v1(t, function(e, t) {
				if (!y1(p, t) && (m === e || i(m, e, n, r, a))) return p.push(t);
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
function C1(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e, r) {
		n[++t] = [r, e];
	}), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setToArray.js
function w1(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e) {
		n[++t] = e;
	}), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalByTag.js
var T1 = 1, E1 = 2, D1 = "[object Boolean]", O1 = "[object Date]", k1 = "[object Error]", A1 = "[object Map]", j1 = "[object Number]", M1 = "[object RegExp]", N1 = "[object Set]", P1 = "[object String]", F1 = "[object Symbol]", I1 = "[object ArrayBuffer]", L1 = "[object DataView]", R1 = Df ? Df.prototype : void 0, z1 = R1 ? R1.valueOf : void 0;
function B1(e, t, n, r, i, a, o) {
	switch (n) {
		case L1:
			if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
			e = e.buffer, t = t.buffer;
		case I1: return !(e.byteLength != t.byteLength || !a(new t_(e), new t_(t)));
		case D1:
		case O1:
		case j1: return Up(+e, +t);
		case k1: return e.name == t.name && e.message == t.message;
		case M1:
		case P1: return e == t + "";
		case A1: var s = C1;
		case N1:
			var c = r & T1;
			if (s ||= w1, e.size != t.size && !c) return !1;
			var l = o.get(e);
			if (l) return l == t;
			r |= E1, o.set(e, t);
			var u = S1(s(e), s(t), r, i, a, o);
			return o.delete(e), u;
		case F1: if (z1) return z1.call(e) == z1.call(t);
	}
	return !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalObjects.js
var V1 = 1, H1 = Object.prototype.hasOwnProperty;
function U1(e, t, n, r, i, a) {
	var o = n & V1, s = Fg(e), c = s.length;
	if (c != Fg(t).length && !o) return !1;
	for (var l = c; l--;) {
		var u = s[l];
		if (!(o ? u in t : H1.call(t, u))) return !1;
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
var W1 = 1, G1 = "[object Arguments]", K1 = "[object Array]", q1 = "[object Object]", J1 = Object.prototype.hasOwnProperty;
function Y1(e, t, n, r, i, a) {
	var o = Uf(e), s = Uf(t), c = o ? K1 : Qg(e), l = s ? K1 : Qg(t);
	c = c == G1 ? q1 : c, l = l == G1 ? q1 : l;
	var u = c == q1, d = l == q1, f = c == l;
	if (f && dm(e)) {
		if (!dm(t)) return !1;
		o = !0, u = !1;
	}
	if (f && !u) return a ||= new vg(), o || Wm(e) ? S1(e, t, n, r, i, a) : B1(e, t, c, n, r, i, a);
	if (!(n & W1)) {
		var p = u && J1.call(e, "__wrapped__"), m = d && J1.call(t, "__wrapped__");
		if (p || m) {
			var h = p ? e.value() : e, g = m ? t.value() : t;
			return a ||= new vg(), i(h, g, n, r, a);
		}
	}
	return f ? (a ||= new vg(), U1(e, t, n, r, i, a)) : !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsEqual.js
function X1(e, t, n, r, i) {
	return e === t ? !0 : e == null || t == null || !zf(e) && !zf(t) ? e !== e && t !== t : Y1(e, t, n, r, X1, i);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/now.js
var Z1 = function() {
	return Ef.Date.now();
}, Q1 = "Expected a function", $1 = Math.max, e0 = Math.min;
function t0(e, t, n) {
	var r, i, a, o, s, c, l = 0, u = !1, d = !1, f = !0;
	if (typeof e != "function") throw TypeError(Q1);
	t = ip(t) || 0, Qf(n) && (u = !!n.leading, d = "maxWait" in n, a = d ? $1(ip(n.maxWait) || 0, t) : a, f = "trailing" in n ? !!n.trailing : f);
	function p(t) {
		var n = r, a = i;
		return r = i = void 0, l = t, o = e.apply(a, n), o;
	}
	function m(e) {
		return l = e, s = setTimeout(_, t), u ? p(e) : o;
	}
	function h(e) {
		var n = e - c, r = e - l, i = t - n;
		return d ? e0(i, a - r) : i;
	}
	function g(e) {
		var n = e - c, r = e - l;
		return c === void 0 || n >= t || n < 0 || d && r >= a;
	}
	function _() {
		var e = Z1();
		if (g(e)) return v(e);
		s = setTimeout(_, h(e));
	}
	function v(e) {
		return s = void 0, f && r ? p(e) : (r = i = void 0, o);
	}
	function y() {
		var e = Z1(), n = g(e);
		if (r = arguments, i = this, c = e, n) {
			if (s === void 0) return m(c);
			if (d) return clearTimeout(s), s = setTimeout(_, t), p(c);
		}
		return s === void 0 && (s = setTimeout(_, t)), o;
	}
	return y.cancel = function() {
		s !== void 0 && clearTimeout(s), l = 0, r = c = i = s = void 0;
	}, y.flush = function() {
		return s === void 0 ? o : v(Z1());
	}, y;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/last.js
function n0(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_parent.js
function r0(e, t) {
	return t.length < 2 ? e : kh(e, Wh(t, 0, -1));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isEqual.js
function i0(e, t) {
	return X1(e, t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnset.js
var a0 = Object.prototype.hasOwnProperty;
function o0(e, t) {
	t = Eh(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = Oh(t[n]);
		if (i === "__proto__" && !a0.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = r0(e, t);
	return a == null || delete a[Oh(n0(t))];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_customOmitClone.js
function s0(e) {
	return Uh(e) ? void 0 : e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/omit.js
var c0 = 1, l0 = 2, u0 = 4, d0 = Fh(function(e, t) {
	var n = {};
	if (e == null) return n;
	var r = !1;
	t = Hf(t, function(t) {
		return t = Eh(t, e), r ||= t.length > 1, t;
	}), Kp(e, Ig(e), n), r && (n = h1(n, c0 | l0 | u0, s0));
	for (var i = t.length; i--;) o0(n, t[i]);
	return n;
}), f0 = "Expected a function";
function p0(e, t, n) {
	var r = !0, i = !0;
	if (typeof e != "function") throw TypeError(f0);
	return Qf(n) && (r = "leading" in n ? !!n.leading : r, i = "trailing" in n ? !!n.trailing : i), t0(e, t, {
		leading: r,
		maxWait: t,
		trailing: i
	});
}
var m0 = { seekBar: "_seekBar_16dv7_14" };
// src/audio/SeekBar/SeekBar.tsx
function h0({ value: e = 0, className: t, ...n }) {
	let { translate: r } = z(), [i, a] = b(e), o = _(() => p0(a, 10), []);
	return f(() => {
		o(e);
	}, [e, o]), f(() => () => {
		o.cancel();
	}, [o]), /* @__PURE__ */ w("input", {
		type: "range",
		className: (0, R.default)(m0.seekBar, t),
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
var g0 = {
	avatarWithDetails: "_avatarWithDetails_10imw_8",
	title: "_title_10imw_17",
	details: "_details_10imw_28"
}, _0 = { flex: "_flex_4dswl_9" };
// src/core/utils/Flex/Flex.ts
function B({ as: e = "div", display: n = "flex", direction: r = "row", align: i = "start", justify: a = "start", gap: o = "0", wrap: s = "nowrap", className: c, children: l, ...u }) {
	let d = _(() => ({
		"--mx-flex-display": n,
		"--mx-flex-direction": r,
		"--mx-flex-align": i,
		"--mx-flex-justify": a,
		"--mx-flex-gap": o,
		"--mx-flex-wrap": s
	}), [
		i,
		r,
		n,
		o,
		a,
		s
	]);
	return t.createElement(e, {
		...u,
		className: (0, R.default)(_0.flex, c),
		style: d
	}, l);
}
// src/core/AvatarWithDetails/AvatarWithDetails.tsx
function v0({ as: e, className: t, details: n, avatar: r, title: i, ...a }) {
	return /* @__PURE__ */ T(e || "div", {
		className: (0, R.default)(g0.avatarWithDetails, t),
		...a,
		children: [r, /* @__PURE__ */ T(B, {
			direction: "column",
			children: [/* @__PURE__ */ w("span", {
				className: g0.title,
				children: i
			}), /* @__PURE__ */ w("span", {
				className: g0.details,
				children: n
			})]
		})]
	});
}
// src/core/viewmodel/Disposables.ts
var y0 = class {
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
}, b0 = class {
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
}, x0 = class {
	listeners = /* @__PURE__ */ new Set();
	add = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	emit = () => {
		for (let e of this.listeners) e();
	};
}, S0 = class {
	subs;
	snapshot;
	props;
	disposables = new y0();
	constructor(e, t) {
		this.props = e, this.subs = new x0(), this.snapshot = new b0(t, () => {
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
}, C0 = class {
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
function w0(e) {
	let [t, n] = b(e);
	return f(() => {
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
function T0(e, t) {
	return _(() => {
		let n = new C0(e);
		return Object.assign(n, t), n;
	}, [e, t]);
}
// src/core/viewmodel/useViewModel.ts
function V(e) {
	return x(e.subscribe, e.getSnapshot, e.getSnapshot);
}
// src/core/MemberAvatar/MemberAvatarView.tsx
function E0(e) {
	let { name: t, id: n, url: r, size: i } = V(e.vm);
	return /* @__PURE__ */ w(D, {
		className: e.classNames,
		name: t,
		id: n,
		src: r,
		size: i
	});
}
// ../../node_modules/.pnpm/matrix-web-i18n@3.6.0_supports-color@8.1.1/node_modules/matrix-web-i18n/lib/utils.js
function D0(e) {
	return e.toLowerCase().replace("_", "-");
}
function O0(e) {
	let t = [], n = D0(e), r = n.split("-");
	return r.length === 2 && r[0] === r[1] ? t.push(r[0]) : (t.push(n), r.length === 2 && t.push(r[0])), t;
}
// ../../node_modules/.pnpm/matrix-web-i18n@3.6.0_supports-color@8.1.1/node_modules/matrix-web-i18n/lib/index.js
var k0 = "|", A0 = /* @__PURE__ */ rt(((e, t) => {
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
})), j0 = /* @__PURE__ */ rt(((e) => {
	var t;
	(function() {
		var n = {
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
		function r(e) {
			return a(s(e), arguments);
		}
		function i(e, t) {
			return r.apply(null, [e].concat(t || []));
		}
		function a(e, t) {
			for (var i = 1, a = e.length, o, s = "", c = 0, l, u, d, f, p, m, h; c < a; c++) if (typeof e[c] == "string") s += e[c];
			else if (typeof e[c] == "object") {
				if (u = e[c], u.keys) for (o = t[i], l = 0; l < u.keys.length; l++) {
					if (o == null) throw Error(r("[sprintf] Cannot access property \"%s\" of undefined value \"%s\"", u.keys[l], u.keys[l - 1]));
					o = o[u.keys[l]];
				}
				else o = u.param_no ? t[u.param_no] : t[i++];
				if (n.not_type.test(u.type) && n.not_primitive.test(u.type) && o instanceof Function && (o = o()), n.numeric_arg.test(u.type) && typeof o != "number" && isNaN(o)) throw TypeError(r("[sprintf] expecting number but found %T", o));
				switch (n.number.test(u.type) && (m = o >= 0), u.type) {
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
				n.json.test(u.type) ? s += o : (n.number.test(u.type) && (!m || u.sign) ? (h = m ? "+" : "-", o = o.toString().replace(n.sign, "")) : h = "", f = u.pad_char ? u.pad_char === "0" ? "0" : u.pad_char.charAt(1) : " ", p = u.width - (h + o).length, d = u.width && p > 0 ? f.repeat(p) : "", s += u.align ? h + o + d : f === "0" ? h + d + o : d + h + o);
			}
			return s;
		}
		var o = Object.create(null);
		function s(e) {
			if (o[e]) return o[e];
			for (var t = e, r, i = [], a = 0; t;) {
				if ((r = n.text.exec(t)) !== null) i.push(r[0]);
				else if ((r = n.modulo.exec(t)) !== null) i.push("%");
				else if ((r = n.placeholder.exec(t)) !== null) {
					if (r[2]) {
						a |= 1;
						var s = [], c = r[2], l = [];
						if ((l = n.key.exec(c)) !== null) for (s.push(l[1]); (c = c.substring(l[0].length)) !== "";) if ((l = n.key_access.exec(c)) !== null) s.push(l[1]);
						else if ((l = n.index_access.exec(c)) !== null) s.push(l[1]);
						else throw SyntaxError("[sprintf] failed to parse named argument key");
						else throw SyntaxError("[sprintf] failed to parse named argument key");
						r[2] = s;
					} else a |= 2;
					if (a === 3) throw Error("[sprintf] mixing positional and named placeholders is not (yet) supported");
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
				t = t.substring(r[0].length);
			}
			return o[e] = i;
		}
		e !== void 0 && (e.sprintf = r, e.vsprintf = i), typeof window < "u" && (window.sprintf = r, window.vsprintf = i, typeof t == "function" && t.amd && t(function() {
			return {
				sprintf: r,
				vsprintf: i
			};
		}));
	})();
})), M0 = /* @__PURE__ */ rt(((e, t) => {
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
})), N0 = /* @__PURE__ */ rt(((e, t) => {
	var n = [].indexOf;
	t.exports = function(e, t) {
		if (n) return e.indexOf(t);
		for (var r = 0; r < e.length; ++r) if (e[r] === t) return r;
		return -1;
	};
})), P0 = /* @__PURE__ */ rt(((e, t) => {
	var n = Array.prototype, r = n.concat, i = n.slice, a = N0();
	t.exports = function(e) {
		var t = {}, o = r.apply(n, i.call(arguments, 1));
		for (var s in e) a(o, s) === -1 && (t[s] = e[s]);
		return t;
	};
})), F0 = /* @__PURE__ */ rt(((e, t) => {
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
})), I0 = /* @__PURE__ */ rt(((e, t) => {
	t.exports = F0();
})), L0 = /* @__PURE__ */ rt(((e, t) => {
	var n = I0();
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
})), R0 = /* @__PURE__ */ rt(((e, t) => {
	t.exports = function(e, t) {
		var n;
		return t === 0 && "zero" in e && (n = "zero"), n ||= t === 1 ? "one" : "other", e[n];
	};
})), z0 = /* @__PURE__ */ rt(((e, t) => {
	t.exports = { counterpart: {
		names: F0(),
		pluralize: R0(),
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
})), B0 = /* @__PURE__ */ at((/* @__PURE__ */ rt(((e, t) => {
	var n = A0(), r = Array.isArray, i = function(e) {
		return Object.prototype.toString.call(e) === "[object Date]";
	}, a = j0().sprintf, o = M0(), s = P0(), c = L0(), l = "counterpart";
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
		}, this.registerTranslations("en", z0()), this.setMaxListeners(0);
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
})))(), 1), V0 = "i18n/";
B0.default.setSeparator("|");
var H0 = "en";
B0.default.setFallbackLocale(H0);
function U0(e, t) {
	B0.default.registerTranslations(e, t);
}
function W0(e) {
	B0.default.setMissingEntryGenerator(e);
}
function G0() {
	return B0.default.getLocale();
}
function K0(e) {
	return B0.default.setLocale(e);
}
function q0(e) {
	return e;
}
function J0(e) {
	return typeof e == "string" && !e.startsWith("missing translation:");
}
var Y0 = (e, t) => {
	let n = B0.default.translate(e, {
		...t,
		fallbackLocale: B0.default.getLocale()
	});
	if (J0(n)) return { translated: n };
	let r = B0.default.translate(e, {
		...t,
		locale: H0
	});
	return J0(r) ? {
		translated: r,
		isFallback: !0
	} : {
		translated: e,
		isFallback: !0
	};
};
function X0(e, t) {
	let n = {
		...t,
		interpolate: !1
	};
	return n && typeof n == "object" && Object.keys(n).forEach((e) => {
		n[e] === void 0 && (console.warn("safeCounterpartTranslate called with undefined interpolation name: " + e), n[e] = "undefined"), n[e] === null && (console.warn("safeCounterpartTranslate called with null interpolation name: " + e), n[e] = "null");
	}), Y0(e, n);
}
var Z0 = (e, t) => e;
function H(e, t, n) {
	let { translated: r } = X0(e, t);
	return Z0(tv(r, t, n), e);
}
function Q0(e) {
	return X0(e, {}).translated;
}
function $0(e, t, n) {
	let { translated: r, isFallback: i } = X0(e, t), a = tv(r, t, n);
	return Z0(i ? /* @__PURE__ */ w("span", {
		lang: "en",
		children: a
	}) : a, e);
}
function ev(e) {
	return e.replace(/%\(([^)]*)\)/g, "%\xA0($1)");
}
function tv(e, t, n) {
	let r = e;
	if (t !== void 0) {
		let e = {};
		for (let n in t) e[`%\\(${n}\\)s`] = t[n];
		r = nv(r, e);
	}
	if (n !== void 0) {
		let e = {};
		for (let t in n) e[`(<${t}>(.*?)<\\/${t}>|<${t}>|<${t}\\s*\\/>)`] = n[t];
		r = nv(r, e);
	}
	return r;
}
function nv(e, n) {
	let r = [e], i = !1;
	for (let t in n) {
		let a = new RegExp(t, "g"), o = !1;
		for (let e = 0; e < r.length; e++) {
			let s = r[e];
			if (typeof s != "string") continue;
			let c = a.exec(s);
			if (!c) continue;
			o = !0;
			let l = s.slice(0, c.index), u = [], d;
			for (; c;) {
				d = c;
				let e = c.slice(2), r;
				r = n[t] instanceof Function ? n[t](...e) : n[t], typeof r == "object" && (i = !0), (typeof r != "string" || r !== "") && u.push(r), c = a.exec(s);
				let o;
				if (c) {
					let e = d.index + d[0].length;
					o = s.slice(e, c.index);
				} else o = s.slice(d.index + d[0].length);
				o && u.push(o);
			}
			r.splice(e, 1, ...u), l !== "" && r.splice(e, 0, l);
		}
		o || t !== "%\\(count\\)s" && t !== "%\\(locale\\)s" && console.log(`Could not find ${a} in ${e}`);
	}
	return i ? t.createElement("span", null, ...r) : r.join("");
}
async function rv(e) {
	let t = await av(), n = e in t ? e : "en", r = await iv(V0 + t[n]);
	B0.default.registerTranslations(n, r), B0.default.setLocale(n);
}
async function iv(e) {
	console.log("Loading language from", e);
	let t = await fetch(e, { method: "GET" });
	if (!t.ok) throw Error(`Failed to load ${e}, got ${t.status}`);
	return t.json();
}
async function av() {
	let e = `${V0}languages.json?${Date.now()}`, t = await fetch(e, { method: "GET" });
	if (!t.ok) throw Error(`Failed to load ${e}, got ${t.status}`);
	return t.json();
}
var ov = { scrollbar: "_scrollbar_1d5jg_8" };
// src/core/utils/Scrollbar/AutoHideScrollbar.ts
function sv(e) {
	let { as: n = "div", className: r, onScroll: i, tabIndex: a, wrappedRef: o, children: s, ...c } = e, l = t.useRef(null), u = t.useRef(o);
	u.current = o;
	let d = t.useCallback((e) => {
		l.current = e;
	}, []);
	return t.useLayoutEffect(() => (u.current?.(l.current), () => {
		u.current?.(null);
	}), []), t.useLayoutEffect(() => {
		let e = l.current;
		if (e && i) return e.addEventListener("scroll", i, { passive: !0 }), () => {
			e.removeEventListener("scroll", i);
		};
	}, [i]), t.createElement(n, {
		...c,
		ref: d,
		className: (0, R.default)(ov.scrollbar, r),
		tabIndex: a ?? -1
	}, s);
}
// src/core/roving/RovingTabIndex.tsx
function cv(e) {
	return e instanceof Element && e.matches("input:not([type=\"radio\"]):not([type=\"checkbox\"]), textarea, select, [contenteditable=true]");
}
var lv = i({
	state: { nodes: [] },
	dispatch: () => {}
});
lv.displayName = "RovingTabIndexContext";
var uv = /* @__PURE__ */ function(e) {
	return e.Register = "REGISTER", e.Unregister = "UNREGISTER", e.SetFocus = "SET_FOCUS", e.Update = "UPDATE", e;
}({}), dv = /* @__PURE__ */ function(e) {
	return e.Home = "HOME", e.End = "END", e.ArrowLeft = "ARROW_LEFT", e.ArrowUp = "ARROW_UP", e.ArrowRight = "ARROW_RIGHT", e.ArrowDown = "ARROW_DOWN", e.Tab = "TAB", e;
}({}), fv = (e, t) => {
	if (e === t) return 0;
	let n = e.compareDocumentPosition(t);
	return n & Node.DOCUMENT_POSITION_FOLLOWING || n & Node.DOCUMENT_POSITION_CONTAINED_BY ? -1 : n & Node.DOCUMENT_POSITION_PRECEDING || n & Node.DOCUMENT_POSITION_CONTAINS ? 1 : 0;
}, pv = (e, t) => t >= e.length ? vv(e, e.length - 1) : _v(e, t) || vv(e, t), mv = (e, t) => {
	e.activeNode = pv(e.nodes, t), document.activeElement === document.body && setTimeout(() => e.activeNode?.focus(), 0);
}, hv = (e, t) => {
	switch (t.type) {
		case "REGISTER": return e.activeNode ??= t.payload.node, e.nodes.includes(t.payload.node) ? e : (e.nodes.push(t.payload.node), e.nodes.sort(fv), { ...e });
		case "UNREGISTER": {
			let n = e.nodes.indexOf(t.payload.node);
			return n === -1 ? e : (e.nodes.splice(n, 1)[0] === e.activeNode && mv(e, n), { ...e });
		}
		case "SET_FOCUS": return e.activeNode === t.payload.node ? e : (e.activeNode = t.payload.node, { ...e });
		case "UPDATE": return e.nodes.sort(fv), { ...e };
		default: return e;
	}
}, gv = (e, t, n, r) => {
	if (r === 1) {
		for (let i = t; i < n; i += r) if (e[i]?.offsetParent !== null) return e[i];
	} else for (let i = t; i > n; i += r) if (e[i]?.offsetParent !== null) return e[i];
}, _v = (e, t, n = !1) => {
	let r = gv(e, t, e.length, 1);
	return r || !n ? r : gv(e.slice(0, t), 0, t, 1);
}, vv = (e, t, n = !1) => {
	let r = gv(e, t, -1, -1);
	if (r || !n) return r;
	let i = e.slice(t + 1);
	return gv(i, i.length - 1, -1, -1);
}, yv = (e) => {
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
}, bv = (e, t, n, r = !1) => {
	if (e.length === 0 || !t) return;
	let i = e.indexOf(t) + (n ? -1 : 1);
	return n ? vv(e, i, r) : _v(e, i, r);
}, xv = (e, t, n, r) => e === "TAB" ? {
	handled: !0,
	focusNode: bv(t, n, r)
} : { handled: !1 }, Sv = (e, t, n, r, i) => ({
	HOME: {
		enabled: t,
		getFocusNode: (e) => _v(e.nodes, 0)
	},
	END: {
		enabled: t,
		getFocusNode: (e) => vv(e.nodes, e.nodes.length - 1)
	},
	ARROW_DOWN: {
		enabled: n,
		getFocusNode: (e) => bv(e.nodes, e.activeNode, !1, i)
	},
	ARROW_RIGHT: {
		enabled: r,
		getFocusNode: (e) => bv(e.nodes, e.activeNode, !1, i)
	},
	ARROW_UP: {
		enabled: n,
		getFocusNode: (e) => bv(e.nodes, e.activeNode, !0, i)
	},
	ARROW_LEFT: {
		enabled: r,
		getFocusNode: (e) => bv(e.nodes, e.activeNode, !0, i)
	},
	TAB: {
		enabled: !1,
		getFocusNode: () => void 0
	}
}), Cv = (e, t, n, r, i, a) => {
	if (!e) return { handled: !1 };
	let o = Sv(t, n, r, i, a)[e];
	return o?.enabled ? {
		handled: !0,
		focusNode: o.getFocusNode(t)
	} : { handled: !1 };
}, wv = ({ children: e, handleHomeEnd: t, handleUpDown: n, handleLeftRight: r, handleLoop: i, handleInputFields: a, scrollIntoView: o, onKeyDown: s, getAction: c = yv }) => {
	let [l, d] = v(hv, { nodes: [] }), f = _(() => ({
		state: l,
		dispatch: d
	}), [l]), p = u((e) => {
		if (s && (s(e, f.state, f.dispatch), e.defaultPrevented)) return;
		let l = c(e), { handled: u, focusNode: p } = !a && cv(e.target) ? xv(l, f.state.nodes, f.state.activeNode, e.shiftKey) : Cv(l, f.state, t ?? !1, n ?? !1, r ?? !1, i ?? !1);
		u && (e.preventDefault(), e.stopPropagation()), p && (p.focus(), d({
			type: "SET_FOCUS",
			payload: { node: p }
		}), o && p.scrollIntoView(o));
	}, [
		f,
		c,
		s,
		t,
		n,
		r,
		i,
		a,
		o
	]), m = u(() => {
		d({ type: "UPDATE" });
	}, []);
	return /* @__PURE__ */ w(lv.Provider, {
		value: f,
		children: e({
			onKeyDownHandler: p,
			onDragEndHandler: m
		})
	});
}, Tv = (e) => {
	let t = d(lv), n = y(null);
	e && (n = e);
	let r = u((e) => {
		e ? (n.current = e, t.dispatch({
			type: "REGISTER",
			payload: { node: e }
		})) : (t.dispatch({
			type: "UNREGISTER",
			payload: { node: n.current }
		}), n.current = null);
	}, []);
	return [
		u(() => {
			n.current ? t.dispatch({
				type: "SET_FOCUS",
				payload: { node: n.current }
			}) : console.warn("useRovingTabIndex.onFocus called but the react ref does not point to any DOM element!");
		}, []),
		t.state.activeNode === n.current,
		r,
		n
	];
}, Ev = (e) => e.parentElement ?? void 0, Dv = (e) => {
	let t = e.children[0];
	return t instanceof HTMLElement ? t : void 0;
}, Ov = (e) => e === dv.ArrowLeft || e === dv.ArrowRight || e === dv.ArrowUp || e === dv.ArrowDown, kv = (e, t, n) => {
	if (!t.activeNode) return;
	let r = t.nodes.indexOf(t.activeNode);
	if (r !== -1) {
		if (e === dv.ArrowLeft) return vv(t.nodes, r - 1, n);
		if (e === dv.ArrowRight) return _v(t.nodes, r + 1, n);
	}
}, Av = (e, t, n, r, i) => {
	if (!t.activeNode) return;
	let a = r(t.activeNode), o = n(t.activeNode);
	if (!a || !o) return;
	let s = Array.from(a.children).indexOf(o), c = t.nodes.indexOf(t.activeNode);
	if (s === -1 || c === -1) return;
	let l = e === dv.ArrowUp ? c - s - 1 : c - s + a.children.length, u = r(t.nodes[l]);
	if (u) {
		if (!(u instanceof HTMLElement) || u.offsetParent === null || u.children.length === 0) return;
		let e = Math.min(s, u.children.length - 1), n = i(u.children[e]);
		if (n?.offsetParent && t.nodes.includes(n)) return n;
	}
}, jv = (e, t, n, r) => typeof e == "function" ? e(t, n, r) : e ?? !0, Mv = ({ children: e, getAction: t, getGridCell: n = Ev, getRow: r, getRovingNode: i = Dv, handleInputFields: a, handleLoop: o, moveFocus: s, onGridNavigation: c, onKeyDown: l, scrollIntoView: d, ...f }) => {
	let p = u((e) => r?.(e) ?? n(e)?.parentElement ?? void 0, [n, r]), m = u((e, r, u) => {
		if (l?.(e, r, u), e.defaultPrevented) return;
		let f = t?.(e) ?? Nv(e);
		if (!Ov(f) || !r.activeNode || !a && e.target instanceof HTMLElement && cv(e.target)) return;
		let m = f === dv.ArrowUp || f === dv.ArrowDown ? Av(f, r, n, p, i) : kv(f, r, o);
		e.preventDefault(), e.stopPropagation(), m && (jv(s, m, e, r) && m.focus(), u({
			type: uv.SetFocus,
			payload: { node: m }
		}), d && m.scrollIntoView(d), c?.(e, m, r, u));
	}, [
		t,
		n,
		i,
		a,
		o,
		s,
		c,
		l,
		p,
		d
	]);
	return /* @__PURE__ */ w(wv, {
		...f,
		getAction: t,
		handleInputFields: a,
		handleLoop: o,
		onKeyDown: m,
		scrollIntoView: d,
		children: e
	});
}, Nv = (e) => {
	switch (e.key) {
		case "ArrowLeft": return dv.ArrowLeft;
		case "ArrowUp": return dv.ArrowUp;
		case "ArrowRight": return dv.ArrowRight;
		case "ArrowDown": return dv.ArrowDown;
		default: return;
	}
}, Pv = ({ children: e, inputRef: t }) => {
	let [n, r, i] = Tv(t);
	return e({
		onFocus: n,
		isActive: r,
		ref: i
	});
}, Fv = (e) => {
	switch (e.key) {
		case "ArrowUp": return dv.ArrowUp;
		case "ArrowDown": return dv.ArrowDown;
		default: return;
	}
}, Iv = ({ children: e, ref: t, getAction: n, ...r }) => /* @__PURE__ */ w(wv, {
	handleHomeEnd: !0,
	handleLeftRight: !0,
	handleUpDown: !0,
	onKeyDown: (e) => {
		let t = e.target;
		if (t.tagName === "INPUT") return;
		let r = !0;
		switch (n?.(e) ?? Fv(e)) {
			case dv.ArrowUp:
			case dv.ArrowDown:
				t.hasAttribute("aria-haspopup") && t.click();
				break;
			default: r = !1;
		}
		r && (e.preventDefault(), e.stopPropagation());
	},
	getAction: n,
	children: ({ onKeyDownHandler: n }) => /* @__PURE__ */ w("div", {
		...r,
		onKeyDown: n,
		role: "toolbar",
		ref: t,
		children: e
	})
}), U = {
	picker: "_picker_113gc_9",
	body: "_body_113gc_20",
	header: "_header_113gc_26",
	anchor: "_anchor_113gc_31",
	anchorSelected: "_anchorSelected_113gc_68",
	search: "_search_113gc_72",
	searchIcon: "_searchIcon_113gc_107",
	category: "_category_113gc_118",
	categoryLabel: "_categoryLabel_113gc_122",
	list: "_list_113gc_127",
	row: "_row_113gc_134",
	itemWrapper: "_itemWrapper_113gc_139",
	bodyShowHighlight: "_bodyShowHighlight_113gc_150",
	item: "_item_113gc_139",
	itemSelected: "_itemSelected_113gc_169",
	previewName: "_previewName_113gc_176",
	footer: "_footer_113gc_182",
	previewEmoji: "_previewEmoji_113gc_192",
	previewText: "_previewText_113gc_197",
	name: "_name_113gc_206",
	shortcode: "_shortcode_113gc_210",
	quick: "_quick_113gc_221",
	quickHeader: "_quickHeader_113gc_226"
}, Lv = (e) => {
	switch (e.key) {
		case "ArrowLeft": return dv.ArrowLeft;
		case "ArrowRight": return dv.ArrowRight;
		case "Home": return dv.Home;
		case "End": return dv.End;
		default: return;
	}
}, Rv = ({ categories: e, enabledCategories: n, selectedCategory: r, onAnchorClick: i, pickerBodyId: a, getAction: o }) => {
	let s = u((t, r) => {
		t += e.length;
		let i = [
			...e,
			...e,
			...e
		];
		for (; t < i.length && t >= 0;) {
			if (n.includes(i[t].id)) return t % e.length;
			t += r > 0 ? 1 : -1;
		}
	}, [e, n]), c = u((t, n = 1) => {
		let r = e[s(t, n)];
		r && (i(r.id), f.current[r.id]?.current?.focus());
	}, [
		e,
		s,
		i
	]), l = u((t) => {
		let n = e.findIndex((e) => e.id === r);
		c(n + t, t);
	}, [
		e,
		r,
		c
	]), d = u((t) => {
		let n = !0;
		switch (o?.(t) ?? Lv(t)) {
			case dv.ArrowLeft:
				l(-1);
				break;
			case dv.ArrowRight:
				l(1);
				break;
			case dv.Home:
				c(0);
				break;
			case dv.End:
				c(e.length - 1, -1);
				break;
			default: n = !1;
		}
		n && (t.preventDefault(), t.stopPropagation());
	}, [
		o,
		l,
		c,
		e.length
	]), f = y({});
	if (!f.current.recent) for (let n of e) f.current[n.id] = t.createRef();
	return /* @__PURE__ */ w("nav", {
		className: U.header,
		role: "tablist",
		"aria-label": H("emoji|categories"),
		onKeyDown: d,
		children: e.map((e) => {
			let t = (0, R.default)(U.anchor, { [U.anchorSelected]: e.id === r });
			return /* @__PURE__ */ w("button", {
				type: "button",
				disabled: !n.includes(e.id),
				ref: f.current[e.id],
				className: t,
				onClick: () => i(e.id),
				title: H(e.untranslatedName),
				role: "tab",
				tabIndex: e.id === r ? 0 : -1,
				"aria-selected": e.id === r,
				"aria-controls": a,
				children: e.emoji
			}, e.id);
		})
	});
};
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/arrow-down.js
function zv(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 4.5a1 1 0 0 1 1 1v10.586l4.293-4.293a1 1 0 0 1 1.414 1.414l-6 6a1 1 0 0 1-1.414 0l-6-6a1 1 0 1 1 1.414-1.414L11 16.086V5.5a1 1 0 0 1 1-1" })
	});
}
zv.displayName = "ArrowDownIcon";
var Bv = o(zv);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/arrow-right.js
function Vv(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M11.793 5.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 0 1-1.414-1.414L16.086 13H5.5a1 1 0 1 1 0-2h10.586l-4.293-4.293a1 1 0 0 1 0-1.414" })
	});
}
Vv.displayName = "ArrowRightIcon";
var Hv = o(Vv);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/ask-to-join.js
function Uv(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 18.156q.478 0 .802-.323.323-.324.323-.802h-2.25q0 .478.323.802.324.323.802.323M8.063 16.47h7.874a.54.54 0 0 0 .394-.169.54.54 0 0 0 0-.788.54.54 0 0 0-.393-.168h-.563V12.7q0-1.237-.675-2.25a3 3 0 0 0-1.856-1.294v-.281a.82.82 0 0 0-.24-.605.82.82 0 0 0-.604-.239.82.82 0 0 0-.844.844v.281A3 3 0 0 0 9.3 10.45a3.97 3.97 0 0 0-.675 2.25v2.644h-.562a.54.54 0 0 0-.394.168.54.54 0 0 0 0 .788.54.54 0 0 0 .394.169M3 19.844V9.719q0-.534.24-1.013.238-.478.66-.787l6.75-5.063q.31-.225.647-.337.338-.113.703-.113.366 0 .703.113.337.112.647.337L20.1 7.92q.422.309.66.787.24.479.24 1.013v10.125q0 .927-.66 1.589-.662.66-1.59.66H5.25q-.928 0-1.59-.66-.66-.66-.66-1.59m2.25 0h13.5V9.719L12 4.656 5.25 9.72z" })
	});
}
Uv.displayName = "AskToJoinIcon";
var Wv = o(Uv);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/attachment.js
function Gv(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M11.5 22q-2.3 0-3.9-1.6T6 16.5V6q0-1.65 1.175-2.825T10 2t2.825 1.175T14 6v9.5q0 1.05-.725 1.775T11.5 18t-1.775-.725T9 15.5V6.75A.73.73 0 0 1 9.75 6a.73.73 0 0 1 .75.75v8.75q0 .424.287.712.288.288.713.288.424 0 .713-.288a.97.97 0 0 0 .287-.712V6q0-1.05-.725-1.775T10 3.5t-1.775.725T7.5 6v10.5q0 1.65 1.175 2.825T11.5 20.5t2.825-1.175T15.5 16.5V6.75a.73.73 0 0 1 .75-.75.73.73 0 0 1 .75.75v9.75q0 2.3-1.6 3.9T11.5 22" })
	});
}
Gv.displayName = "AttachmentIcon";
var Kv = o(Gv);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/block.js
function qv(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 22a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22m0-2q3.35 0 5.675-2.325T20 12q0-1.35-.437-2.6A8 8 0 0 0 18.3 7.1L7.1 18.3q1.05.825 2.3 1.262T12 20m-6.3-3.1L16.9 5.7a8 8 0 0 0-2.3-1.263A7.8 7.8 0 0 0 12 4Q8.65 4 6.325 6.325T4 12q0 1.35.438 2.6A8 8 0 0 0 5.7 16.9" })
	});
}
qv.displayName = "BlockIcon";
var Jv = o(qv);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chat-problem.js
function Yv(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M12.713 16.713A.97.97 0 0 1 12 17a.97.97 0 0 1-.713-.288A.97.97 0 0 1 11 16q0-.424.287-.713A.97.97 0 0 1 12 15q.424 0 .713.287.287.288.287.713 0 .424-.287.712m0-3.999A.97.97 0 0 1 12 13a.97.97 0 0 1-.713-.287A.97.97 0 0 1 11 12V8q0-.424.287-.713A.97.97 0 0 1 12 7q.424 0 .713.287Q13 7.576 13 8v4q0 .424-.287.713" }), /*#__PURE__*/ w("path", { d: "M2.95 16.3a10.2 10.2 0 0 1-.712-2.1A10.2 10.2 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22q-1.125 0-2.2-.238a10.2 10.2 0 0 1-2.1-.712L2.75 22.5a.94.94 0 0 1-1-.25.94.94 0 0 1-.25-1zm4.2 2.8a1 1 0 0 1 .275-.062q.15-.013.275-.013.225 0 .438.038.212.036.412.137a7.4 7.4 0 0 0 1.675.6Q11.1 20 12 20q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12q0 .9.2 1.775t.6 1.675q.176.325.188.688t-.088.712l-.95 3.2z" })]
	});
}
Yv.displayName = "ChatProblemIcon";
var Xv = o(Yv);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chat.js
function Zv(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m1.5 21.25 1.45-4.95a10.2 10.2 0 0 1-.712-2.1A10.2 10.2 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22q-1.125 0-2.2-.238a10.2 10.2 0 0 1-2.1-.712L2.75 22.5a.94.94 0 0 1-1-.25.94.94 0 0 1-.25-1m2.45-1.2 3.2-.95a1 1 0 0 1 .275-.062q.15-.013.275-.013.225 0 .438.038.212.036.412.137a7.4 7.4 0 0 0 1.675.6Q11.1 20 12 20q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12q0 .9.2 1.775t.6 1.675q.176.325.188.688t-.088.712z" })
	});
}
Zv.displayName = "ChatIcon";
var Qv = o(Zv);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/check-circle.js
function $v(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m10.6 13.8-2.15-2.15a.95.95 0 0 0-.7-.275.95.95 0 0 0-.7.275.95.95 0 0 0-.275.7q0 .425.275.7L9.9 15.9q.3.3.7.3t.7-.3l5.65-5.65a.95.95 0 0 0 .275-.7.95.95 0 0 0-.275-.7.95.95 0 0 0-.7-.275.95.95 0 0 0-.7.275zM12 22a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12t2.325 5.675T12 20" })
	});
}
$v.displayName = "CheckCircleIcon";
var ey = o($v);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/check.js
function ty(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M9.55 17.575q-.2 0-.375-.062a.9.9 0 0 1-.325-.213L4.55 13q-.274-.274-.262-.713.012-.437.287-.712a.95.95 0 0 1 .7-.275q.425 0 .7.275L9.55 15.15l8.475-8.475q.274-.275.713-.275.437 0 .712.275.275.274.275.713 0 .437-.275.712l-9.2 9.2q-.15.15-.325.212a1.1 1.1 0 0 1-.375.063" })
	});
}
ty.displayName = "CheckIcon";
var ny = o(ty);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chevron-down.js
function ry(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 14.95q-.2 0-.375-.062a.9.9 0 0 1-.325-.213l-4.6-4.6a.95.95 0 0 1-.275-.7q0-.425.275-.7a.95.95 0 0 1 .7-.275q.425 0 .7.275l3.9 3.9 3.9-3.9a.95.95 0 0 1 .7-.275q.425 0 .7.275a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7l-4.6 4.6q-.15.15-.325.212a1.1 1.1 0 0 1-.375.063" })
	});
}
ry.displayName = "ChevronDownIcon";
var iy = o(ry);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chevron-left.js
function ay(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m13.3 17.3-4.6-4.6a.9.9 0 0 1-.213-.325A1.1 1.1 0 0 1 8.425 12q0-.2.062-.375A.9.9 0 0 1 8.7 11.3l4.6-4.6a.95.95 0 0 1 .7-.275q.425 0 .7.275a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7L10.8 12l3.9 3.9a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275" })
	});
}
ay.displayName = "ChevronLeftIcon";
var oy = o(ay);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chevron-right.js
function sy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M8.7 17.3a.95.95 0 0 1-.275-.7q0-.425.275-.7l3.9-3.9-3.9-3.9a.95.95 0 0 1-.275-.7q0-.425.275-.7a.95.95 0 0 1 .7-.275q.425 0 .7.275l4.6 4.6q.15.15.213.325.062.175.062.375t-.062.375a.9.9 0 0 1-.213.325l-4.6 4.6a.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275" })
	});
}
sy.displayName = "ChevronRightIcon";
var cy = o(sy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/chevron-up.js
function ly(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m12 10.775-3.9 3.9a.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275.95.95 0 0 1-.275-.7q0-.425.275-.7l4.6-4.6q.15-.15.325-.212Q11.8 8.4 12 8.4t.375.063a.9.9 0 0 1 .325.212l4.6 4.6a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275z" })
	});
}
ly.displayName = "ChevronUpIcon";
var uy = o(ly);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/close.js
function dy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M6.293 6.293a1 1 0 0 1 1.414 0L12 10.586l4.293-4.293a1 1 0 1 1 1.414 1.414L13.414 12l4.293 4.293a1 1 0 0 1-1.414 1.414L12 13.414l-4.293 4.293a1 1 0 0 1-1.414-1.414L10.586 12 6.293 7.707a1 1 0 0 1 0-1.414" })
	});
}
dy.displayName = "CloseIcon";
var fy = o(dy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/collapse-all.js
function py(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m12 16.975-3.9 3.9a.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275.95.95 0 0 1-.275-.7q0-.425.275-.7l3.875-3.875q.575-.575 1.425-.575t1.425.575l3.875 3.875a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275zm0-9.8 3.9-3.9A.95.95 0 0 1 16.6 3q.425 0 .7.275a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7L13.425 8.55q-.575.575-1.425.575t-1.425-.575L6.7 4.675a.95.95 0 0 1-.275-.7q0-.425.275-.7A.95.95 0 0 1 7.4 3q.425 0 .7.275z" })
	});
}
py.displayName = "CollapseAllIcon";
var my = o(py);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/collapse.js
function hy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 11.034a1 1 0 0 0 .29.702l.005.005c.18.18.43.29.705.29h8a1 1 0 0 0 0-2h-5.586L22 3.445a1 1 0 0 0-1.414-1.414L14 8.617V3.031a1 1 0 1 0-2 0zm0 1.963a1 1 0 0 0-.29-.702l-.005-.004A1 1 0 0 0 11 12H3a1 1 0 1 0 0 2h5.586L2 20.586A1 1 0 1 0 3.414 22L10 15.414V21a1 1 0 0 0 2 0z" })
	});
}
hy.displayName = "CollapseIcon";
var gy = o(hy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/delete.js
function _y(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M7 21q-.824 0-1.412-.587A1.93 1.93 0 0 1 5 19V6a.97.97 0 0 1-.713-.287A.97.97 0 0 1 4 5q0-.424.287-.713A.97.97 0 0 1 5 4h4q0-.424.287-.712A.97.97 0 0 1 10 3h4q.424 0 .713.288Q15 3.575 15 4h4q.424 0 .712.287Q20 4.576 20 5t-.288.713A.97.97 0 0 1 19 6v13q0 .824-.587 1.413A1.93 1.93 0 0 1 17 21zM7 6v13h10V6zm2 10q0 .424.287.712Q9.576 17 10 17t.713-.288A.97.97 0 0 0 11 16V9a.97.97 0 0 0-.287-.713A.97.97 0 0 0 10 8a.97.97 0 0 0-.713.287A.97.97 0 0 0 9 9zm4 0q0 .424.287.712.288.288.713.288.424 0 .713-.288A.97.97 0 0 0 15 16V9a.97.97 0 0 0-.287-.713A.97.97 0 0 0 14 8a.97.97 0 0 0-.713.287A.97.97 0 0 0 13 9z" })
	});
}
_y.displayName = "DeleteIcon";
var vy = o(_y);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/devices.js
function yy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M3.5 20q-.625 0-1.062-.437A1.45 1.45 0 0 1 2 18.5q0-.625.438-1.062A1.45 1.45 0 0 1 3.5 17H4V6q0-.824.588-1.412A1.93 1.93 0 0 1 6 4h14q.424 0 .712.287Q21 4.576 21 5t-.288.713A.97.97 0 0 1 20 6H6v11h4.5q.624 0 1.063.438.437.437.437 1.062t-.437 1.063A1.45 1.45 0 0 1 10.5 20zM15 20a.97.97 0 0 1-.713-.288A.97.97 0 0 1 14 19V9q0-.424.287-.713A.97.97 0 0 1 15 8h6q.424 0 .712.287Q22 8.576 22 9v10q0 .424-.288.712A.97.97 0 0 1 21 20zm1-3h4v-7h-4z" })
	});
}
yy.displayName = "DevicesIcon";
var by = o(yy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/dial-pad.js
function xy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 18.6c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8M6.6 2.4c-.99 0-1.8.81-1.8 1.8S5.61 6 6.6 6s1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m0 5.4c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m0 5.4c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8M17.4 6c.99 0 1.8-.81 1.8-1.8s-.81-1.8-1.8-1.8-1.8.81-1.8 1.8.81 1.8 1.8 1.8M12 13.2c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m5.4 0c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m0-5.4c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m-5.4 0c-.99 0-1.8.81-1.8 1.8s.81 1.8 1.8 1.8 1.8-.81 1.8-1.8-.81-1.8-1.8-1.8m0-5.4c-.99 0-1.8.81-1.8 1.8S11.01 6 12 6s1.8-.81 1.8-1.8-.81-1.8-1.8-1.8" })
	});
}
xy.displayName = "DialPadIcon";
var Sy = o(xy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/document.js
function Cy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M9 18h6q.424 0 .713-.288A.97.97 0 0 0 16 17a.97.97 0 0 0-.287-.712A.97.97 0 0 0 15 16H9a.97.97 0 0 0-.713.288A.97.97 0 0 0 8 17q0 .424.287.712Q8.576 18 9 18m0-4h6q.424 0 .713-.287A.97.97 0 0 0 16 13a.97.97 0 0 0-.287-.713A.97.97 0 0 0 15 12H9a.97.97 0 0 0-.713.287A.97.97 0 0 0 8 13q0 .424.287.713Q8.576 14 9 14m-3 8q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 20V4q0-.824.588-1.412A1.93 1.93 0 0 1 6 2h7.175a1.98 1.98 0 0 1 1.4.575l4.85 4.85q.275.275.425.638.15.361.15.762V20q0 .824-.587 1.413A1.93 1.93 0 0 1 18 22zm7-14V4H6v16h12V9h-4a.97.97 0 0 1-.713-.287A.97.97 0 0 1 13 8" })
	});
}
Cy.displayName = "DocumentIcon";
var wy = o(Cy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/download.js
function Ty(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 15.575q-.2 0-.375-.062a.9.9 0 0 1-.325-.213l-3.6-3.6a.95.95 0 0 1-.275-.7q0-.425.275-.7.274-.275.712-.288t.713.263L11 12.15V5q0-.424.287-.713A.97.97 0 0 1 12 4q.424 0 .713.287Q13 4.576 13 5v7.15l1.875-1.875q.274-.274.713-.263.437.014.712.288a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7l-3.6 3.6q-.15.15-.325.212a1.1 1.1 0 0 1-.375.063M6 20q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 18v-2q0-.424.287-.713A.97.97 0 0 1 5 15q.424 0 .713.287Q6 15.576 6 16v2h12v-2q0-.424.288-.713A.97.97 0 0 1 19 15q.424 0 .712.287.288.288.288.713v2q0 .824-.587 1.413A1.93 1.93 0 0 1 18 20z" })
	});
}
Ty.displayName = "DownloadIcon";
var Ey = o(Ty);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/drag-list.js
function Dy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M5 15a.97.97 0 0 1-.713-.287A.97.97 0 0 1 4 14q0-.424.287-.713A.97.97 0 0 1 5 13h14q.424 0 .712.287.288.288.288.713 0 .424-.288.713A.97.97 0 0 1 19 15zm0-4a.97.97 0 0 1-.713-.287A.97.97 0 0 1 4 10q0-.424.287-.713A.97.97 0 0 1 5 9h14q.424 0 .712.287Q20 9.576 20 10t-.288.713A.97.97 0 0 1 19 11z" })
	});
}
Dy.displayName = "DragListIcon";
var Oy = o(Dy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/edit.js
function ky(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", {
			fillRule: "evenodd",
			d: "M15.706 2.637a2 2 0 0 1 2.829 0l2.828 2.828a2 2 0 0 1 0 2.829L9.605 20.052a1 1 0 0 1-.465.263L3.483 21.73a1 1 0 0 1-1.212-1.213l1.414-5.657a1 1 0 0 1 .263-.465zm1.224 7.262L14.102 7.07l-8.544 8.544-.943 3.771 3.771-.943z",
			clipRule: "evenodd"
		})
	});
}
ky.displayName = "EditIcon";
var Ay = o(ky);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/email-solid.js
function jy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m0 5.111a1 1 0 0 0 .514.874l7 3.89a1 1 0 0 0 .972 0l7-3.89a1 1 0 1 0-.972-1.748L12 11.856 5.486 8.237A1 1 0 0 0 4 9.111" })
	});
}
jy.displayName = "EmailSolidIcon";
var My = o(jy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/error-solid.js
function Ny(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 17q.424 0 .713-.288A.97.97 0 0 0 13 16a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 15a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 16q0 .424.287.712.288.288.713.288m0-4q.424 0 .713-.287A.97.97 0 0 0 13 12V8a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 7a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 8v4q0 .424.287.713.288.287.713.287m0 9a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22" })
	});
}
Ny.displayName = "ErrorSolidIcon";
var Py = o(Ny);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/error.js
function Fy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 17q.424 0 .713-.288A.97.97 0 0 0 13 16a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 15a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 16q0 .424.287.712.288.288.713.288m0-4q.424 0 .713-.287A.97.97 0 0 0 13 12V8a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 7a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 8v4q0 .424.287.713.288.287.713.287m0 9a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12t2.325 5.675T12 20" })
	});
}
Fy.displayName = "ErrorIcon";
var Iy = o(Fy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/expand-all.js
function Ly(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m12 19.2 3.9-3.9a.95.95 0 0 1 .7-.275q.425 0 .7.275a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7l-3.875 3.875q-.575.575-1.425.575t-1.425-.575L6.7 16.7a.95.95 0 0 1-.275-.7q0-.425.275-.7a.95.95 0 0 1 .7-.275q.425 0 .7.275zm0-14.25-3.9 3.9a.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275.95.95 0 0 1-.275-.7q0-.425.275-.7l3.875-3.875Q11.15 3 12 3t1.425.575L17.3 7.45a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275z" })
	});
}
Ly.displayName = "ExpandAllIcon";
var Ry = o(Ly);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/expand.js
function zy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M21 3.997a1 1 0 0 0-.29-.702l-.005-.004A1 1 0 0 0 20 3h-8a1 1 0 1 0 0 2h5.586L5 17.586V12a1 1 0 1 0-2 0v8.003a1 1 0 0 0 .29.702l.005.004c.18.18.43.291.705.291h8a1 1 0 1 0 0-2H6.414L19 6.414V12a1 1 0 1 0 2 0z" })
	});
}
zy.displayName = "ExpandIcon";
var By = o(zy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/explore.js
function Vy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 13a.97.97 0 0 1-.713-.287A.97.97 0 0 1 11 12q0-.424.287-.713A.97.97 0 0 1 12 11q.424 0 .713.287.287.288.287.713 0 .424-.287.713A.97.97 0 0 1 12 13m0 9a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12t2.325 5.675T12 20m0 0q-3.35 0-5.675-2.325T4 12t2.325-5.675T12 4t5.675 2.325T20 12t-2.325 5.675T12 20m1.675-5.85q.15-.075.275-.2t.2-.275l2.925-6.25q.125-.25-.062-.437-.188-.188-.438-.063l-6.25 2.925q-.15.075-.275.2t-.2.275l-2.925 6.25q-.125.25.063.438.186.186.437.062z" })
	});
}
Vy.displayName = "ExploreIcon";
var Hy = o(Vy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/favourite.js
function Uy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M13.905 9.378 12 5.52l-1.905 3.86-4.259.618 3.082 3.004-.727 4.242L12 15.24l3.81 2.003-.728-4.242 3.082-3.004zM8.767 7.55l2.336-4.733a1 1 0 0 1 1.794 0l2.336 4.733 5.223.76a1 1 0 0 1 .555 1.705L17.23 13.7l.892 5.202a1 1 0 0 1-1.45 1.054L12 17.5l-4.672 2.456a1 1 0 0 1-1.451-1.054l.892-5.202-3.78-3.685a1 1 0 0 1 .555-1.706z" })
	});
}
Uy.displayName = "FavouriteIcon";
var Wy = o(Uy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/file-error.js
function Gy(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M6 22q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 20V4q0-.824.588-1.412A1.93 1.93 0 0 1 6 2h7.175a1.98 1.98 0 0 1 1.4.575l4.85 4.85q.275.275.425.638.15.361.15.762v3.516A6 6 0 0 0 18 12V9h-4a.97.97 0 0 1-.713-.287A.97.97 0 0 1 13 8V4H6v16h6.341c.264.745.67 1.423 1.187 2z" }), /*#__PURE__*/ w("path", { d: "M18 14a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0v-3a1 1 0 0 1 1-1m-1 7a1 1 0 1 1 2 0 1 1 0 0 1-2 0" })]
	});
}
Gy.displayName = "FileErrorIcon";
var Ky = o(Gy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/history.js
function qy(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M18.93 8A8 8 0 1 1 4 12a1 1 0 1 0-2 0c0 5.523 4.477 10 10 10s10-4.477 10-10a10 10 0 0 0-.832-4A10 10 0 0 0 12 2a9.99 9.99 0 0 0-8 3.999V4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1h4a1 1 0 0 0 0-2H5.755A7.99 7.99 0 0 1 12 4a8 8 0 0 1 6.93 4" }), /*#__PURE__*/ w("path", { d: "M13 8a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l2.83 2.83a1 1 0 0 0 1.414-1.414L13 11.586z" })]
	});
}
qy.displayName = "HistoryIcon";
var Jy = o(qy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/home.js
function Yy(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", {
			fillRule: "evenodd",
			d: "M16 11v8h3V9.177l-7-3.889-7 3.889V19h3v-8zm-6 10H5a2 2 0 0 1-2-2V9.177a2 2 0 0 1 1.029-1.748l7-3.89a2 2 0 0 1 1.942 0l7 3.89A2 2 0 0 1 21 9.177V19a2 2 0 0 1-2 2h-5v-8h-4z",
			clipRule: "evenodd"
		})
	});
}
Yy.displayName = "HomeIcon";
var Xy = o(Yy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/image-error.js
function Zy(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M5 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.803a6 6 0 0 1-.72-2H5v-3.172l4-4 3.585 3.585a6 6 0 0 1 1.172-1.656l-3.343-3.343a2 2 0 0 0-2.828 0L5 13V5h14v7.083c.718.12 1.393.368 2 .72V5a2 2 0 0 0-2-2z" }), /*#__PURE__*/ w("path", { d: "M17 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0m1 5a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0v-3a1 1 0 0 1 1-1m-1 7a1 1 0 1 1 2 0 1 1 0 0 1-2 0" })]
	});
}
Zy.displayName = "ImageErrorIcon";
var Qy = o(Zy);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/info.js
function $y(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M11.288 7.288A.97.97 0 0 1 12 7q.424 0 .713.287Q13 7.576 13 8t-.287.713A.97.97 0 0 1 12 9a.97.97 0 0 1-.713-.287A.97.97 0 0 1 11 8q0-.424.287-.713m.001 4.001A.97.97 0 0 1 12 11q.424 0 .713.287.287.288.287.713v4q0 .424-.287.712A.97.97 0 0 1 12 17a.97.97 0 0 1-.713-.288A.97.97 0 0 1 11 16v-4q0-.424.287-.713" }), /*#__PURE__*/ w("path", {
			fillRule: "evenodd",
			d: "M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-2 0a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
			clipRule: "evenodd"
		})]
	});
}
$y.displayName = "InfoIcon";
var e2 = o($y);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/inline-code.js
function t2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M14.958 5.62a1 1 0 0 0-1.916-.574l-4 13.333a1 1 0 0 0 1.916.575zM5.974 7.232a1 1 0 0 0-1.409.128l-3.333 4a1 1 0 0 0 0 1.28l3.333 4a1 1 0 1 0 1.537-1.28L3.302 12l2.8-3.36a1 1 0 0 0-.128-1.408m12.053 0a1 1 0 0 1 1.408.128l3.333 4a1 1 0 0 1 0 1.28l-3.333 4a1 1 0 1 1-1.537-1.28l2.8-3.36-2.8-3.36a1 1 0 0 1 .128-1.408" })
	});
}
t2.displayName = "InlineCodeIcon";
var n2 = o(t2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/leave.js
function r2(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M14 13q.424 0 .713-.287A.97.97 0 0 0 15 12a.97.97 0 0 0-.287-.713A.97.97 0 0 0 14 11a.97.97 0 0 0-.713.287A.97.97 0 0 0 13 12q0 .424.287.713.288.287.713.287" }), /*#__PURE__*/ w("path", { d: "M10.385 21.788A1 1 0 0 1 10 21V3a1.003 1.003 0 0 1 1.242-.97l8 2A1 1 0 0 1 20 5v14a1 1 0 0 1-.758.97l-8 2a1 1 0 0 1-.857-.182M18 5.781l-6-1.5v15.438l6-1.5zM9 6H7v12h2v2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2z" })]
	});
}
r2.displayName = "LeaveIcon";
var i2 = o(r2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/link.js
function a2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 19.071q-1.467 1.467-3.536 1.467-2.067 0-3.535-1.467t-1.467-3.535q0-2.07 1.467-3.536L7.05 9.879q.3-.3.707-.3t.707.3.301.707-.3.707l-2.122 2.121a2.9 2.9 0 0 0-.884 2.122q0 1.237.884 2.12.884.885 2.121.885t2.122-.884l2.121-2.121q.3-.3.707-.3t.707.3.3.707q0 .405-.3.707zm-1.414-4.243q-.3.3-.707.301a.97.97 0 0 1-.707-.3q-.3-.3-.301-.708 0-.405.3-.707l4.243-4.242q.3-.3.707-.3t.707.3.3.707-.3.707zm6.364-.707q-.3.3-.707.3a.97.97 0 0 1-.707-.3q-.3-.3-.301-.707 0-.405.3-.707l2.122-2.121q.884-.885.884-2.121 0-1.238-.884-2.122a2.9 2.9 0 0 0-2.121-.884q-1.237 0-2.122.884l-2.121 2.122q-.3.3-.707.3a.97.97 0 0 1-.707-.3q-.3-.3-.3-.708 0-.405.3-.707L12 4.93q1.467-1.467 3.536-1.467t3.535 1.467 1.467 3.536T19.071 12z" })
	});
}
a2.displayName = "LinkIcon";
var o2 = o(a2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/lock-solid.js
function s2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M6 22q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 20V10q0-.825.588-1.412A1.93 1.93 0 0 1 6 8h1V6q0-2.075 1.463-3.537Q9.926 1 12 1q2.075 0 3.537 1.463Q17 3.925 17 6v2h1q.824 0 1.413.588Q20 9.175 20 10v10q0 .824-.587 1.413A1.93 1.93 0 0 1 18 22zM9 8h6V6q0-1.25-.875-2.125A2.9 2.9 0 0 0 12 3q-1.25 0-2.125.875A2.9 2.9 0 0 0 9 6z" })
	});
}
s2.displayName = "LockSolidIcon";
var c2 = o(s2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/lock.js
function l2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M6 22q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 20V10q0-.825.588-1.412A1.93 1.93 0 0 1 6 8h1V6q0-2.075 1.463-3.537Q9.926 1 12 1q2.075 0 3.537 1.463Q17 3.925 17 6v2h1q.824 0 1.413.588Q20 9.175 20 10v10q0 .824-.587 1.413A1.93 1.93 0 0 1 18 22zm0-2h12V10H6zM9 8h6V6q0-1.25-.875-2.125A2.9 2.9 0 0 0 12 3q-1.25 0-2.125.875A2.9 2.9 0 0 0 9 6z" })
	});
}
l2.displayName = "LockIcon";
var u2 = o(l2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/mark-as-read.js
function d2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M21.324 9.13c0-.66-.339-1.237-.862-1.558l-7.37-4.318a1.81 1.81 0 0 0-1.851 0L3.87 7.572C3.348 7.892 3 8.47 3 9.13v9.167c0 1.008.825 1.833 1.833 1.833H19.5a1.84 1.84 0 0 0 1.833-1.833zm-10.129 3.978-6.6-4.124 6.646-3.896a1.81 1.81 0 0 1 1.851 0l6.646 3.896-6.6 4.124a1.85 1.85 0 0 1-1.943 0" })
	});
}
d2.displayName = "MarkAsReadIcon";
var f2 = o(d2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/mark-as-unread.js
function p2(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M20 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4" }), /*#__PURE__*/ w("path", {
			fillRule: "evenodd",
			d: "M17 5H5a2 2 0 0 0-2 2v10.4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7.83a3 3 0 0 1-2 0q-.316-.113-.595-.288L12 11.89 5 7.138V7h12.764A3 3 0 0 1 17 5m-4.438 8.927L19 9.555V17.4H5V9.555l6.438 4.372a1 1 0 0 0 1.124 0",
			clipRule: "evenodd"
		})]
	});
}
p2.displayName = "MarkAsUnreadIcon";
var m2 = o(p2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/mention.js
function h2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 4a8 8 0 1 0 0 16 1 1 0 1 1 0 2C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10v1.5a3.5 3.5 0 0 1-6.396 1.966A5 5 0 1 1 17 12v1.5a1.5 1.5 0 0 0 3 0V12a8 8 0 0 0-8-8m3 8a3 3 0 1 0-6 0 3 3 0 0 0 6 0" })
	});
}
h2.displayName = "MentionIcon";
var g2 = o(h2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/minus.js
function _2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M6 13a.97.97 0 0 1-.713-.287A.97.97 0 0 1 5 12q0-.424.287-.713A.97.97 0 0 1 6 11h12q.424 0 .712.287.288.288.288.713 0 .424-.288.713A.97.97 0 0 1 18 13z" })
	});
}
_2.displayName = "MinusIcon";
var v2 = o(_2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/notifications-off-solid.js
function y2(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "m4.917 2.083 17 17a1 1 0 0 1-1.414 1.414L19.006 19H4.414c-.89 0-1.337-1.077-.707-1.707L5 16v-6s0-2.034 1.096-3.91L3.504 3.498a1 1 0 0 1 1.414-1.414M19 13.35 9.136 3.484C9.93 3.181 10.874 3 12 3c7 0 7 7 7 7z" }), /*#__PURE__*/ w("path", { d: "M10 20h4a2 2 0 0 1-4 0" })]
	});
}
y2.displayName = "NotificationsOffSolidIcon";
var b2 = o(y2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/notifications-solid.js
function x2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M20.293 17.293c.63.63.184 1.707-.707 1.707H4.414c-.89 0-1.337-1.077-.707-1.707L5 16v-6s0-7 7-7 7 7 7 7v6zM12 22a2 2 0 0 1-2-2h4a2 2 0 0 1-2 2" })
	});
}
x2.displayName = "NotificationsSolidIcon";
var S2 = o(x2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/overflow-horizontal.js
function C2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M6 14q-.824 0-1.412-.588A1.93 1.93 0 0 1 4 12q0-.825.588-1.412A1.93 1.93 0 0 1 6 10q.824 0 1.412.588Q8 11.175 8 12t-.588 1.412A1.93 1.93 0 0 1 6 14m6 0q-.825 0-1.412-.588A1.93 1.93 0 0 1 10 12q0-.825.588-1.412A1.93 1.93 0 0 1 12 10q.825 0 1.412.588Q14 11.175 14 12t-.588 1.412A1.93 1.93 0 0 1 12 14m6 0q-.824 0-1.413-.588A1.93 1.93 0 0 1 16 12q0-.825.587-1.412A1.93 1.93 0 0 1 18 10q.824 0 1.413.588Q20 11.175 20 12t-.587 1.412A1.93 1.93 0 0 1 18 14" })
	});
}
C2.displayName = "OverflowHorizontalIcon";
var w2 = o(C2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/pin-solid.js
function T2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M5.769 2.857A.5.5 0 0 1 6.119 2h11.762a.5.5 0 0 1 .35.857L16.15 4.9a.5.5 0 0 0-.15.357v4.487a.5.5 0 0 0 .15.356l3.7 3.644a.5.5 0 0 1 .15.356v1.4a.5.5 0 0 1-.5.5H13v6a1 1 0 1 1-2 0v-6H4.5a.5.5 0 0 1-.5-.5v-1.4a.5.5 0 0 1 .15-.356l3.7-3.644A.5.5 0 0 0 8 9.744V5.257a.5.5 0 0 0-.15-.357z" })
	});
}
T2.displayName = "PinSolidIcon";
var E2 = o(T2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/pin.js
function D2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", {
			fillRule: "evenodd",
			d: "M6.119 2a.5.5 0 0 0-.35.857L7.85 4.9a.5.5 0 0 1 .15.357v4.487a.5.5 0 0 1-.15.356l-3.7 3.644A.5.5 0 0 0 4 14.1v1.4a.5.5 0 0 0 .5.5H11v6a1 1 0 1 0 2 0v-6h6.5a.5.5 0 0 0 .5-.5v-1.4a.5.5 0 0 0-.15-.356l-3.7-3.644a.5.5 0 0 1-.15-.356V5.257a.5.5 0 0 1 .15-.357l2.081-2.043a.5.5 0 0 0-.35-.857zM10 4h4v5.744a2.5 2.5 0 0 0 .746 1.781L17.26 14H6.74l2.514-2.475A2.5 2.5 0 0 0 10 9.744z",
			clipRule: "evenodd"
		})
	});
}
D2.displayName = "PinIcon";
var O2 = o(D2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/plus.js
function k2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M11 13H6a.97.97 0 0 1-.713-.287A.97.97 0 0 1 5 12q0-.424.287-.713A.97.97 0 0 1 6 11h5V6q0-.424.287-.713A.97.97 0 0 1 12 5q.424 0 .713.287Q13 5.576 13 6v5h5q.424 0 .712.287.288.288.288.713 0 .424-.288.713A.97.97 0 0 1 18 13h-5v5q0 .424-.287.712A.97.97 0 0 1 12 19a.97.97 0 0 1-.713-.288A.97.97 0 0 1 11 18z" })
	});
}
k2.displayName = "PlusIcon";
var A2 = o(k2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/preferences.js
function j2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", {
			fillRule: "evenodd",
			d: "M6.5 2h11a4.5 4.5 0 1 1 0 9h-11a4.5 4.5 0 0 1 0-9m0 2h7.258A4.5 4.5 0 0 0 13 6.5c0 .925.28 1.785.758 2.5H6.5a2.5 2.5 0 0 1 0-5M15 6.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0m-13 11A4.5 4.5 0 0 1 6.5 13h11a4.5 4.5 0 1 1 0 9h-11q-.233 0-.46-.023A4.5 4.5 0 0 1 2 17.5m8.242-2.5H17.5a2.5 2.5 0 0 1 0 5h-7.258A4.5 4.5 0 0 0 11 17.5c0-.925-.28-1.785-.758-2.5M6.5 15a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",
			clipRule: "evenodd"
		})
	});
}
j2.displayName = "PreferencesIcon";
var M2 = o(j2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/reaction-add.js
function N2(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M14.74 2.38C13.87 2.133 12.95 2 12 2 6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10c0-.95-.133-1.87-.38-2.74a5 5 0 0 1-1.886.687 8 8 0 1 1-5.68-5.68c.1-.684.339-1.323.687-1.887" }), /*#__PURE__*/ w("path", { d: "M15.536 14.121a1 1 0 0 1 0 1.415A5 5 0 0 1 12 17c-1.38 0-2.632-.56-3.535-1.464a1 1 0 1 1 1.414-1.415A3 3 0 0 0 12 15c.829 0 1.577-.335 2.121-.879a1 1 0 0 1 1.415 0M8.5 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m8.5-1.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0M18 6h-1a.97.97 0 0 1-.712-.287A.97.97 0 0 1 16 5q0-.424.288-.713A.97.97 0 0 1 17 4h1V3q0-.424.288-.712A.97.97 0 0 1 19 2q.424 0 .712.288Q20 2.575 20 3v1h1q.424 0 .712.287Q22 4.576 22 5t-.288.713A.97.97 0 0 1 21 6h-1v1q0 .424-.288.713A.97.97 0 0 1 19 8a.97.97 0 0 1-.712-.287A.97.97 0 0 1 18 7z" })]
	});
}
N2.displayName = "ReactionAddIcon";
var P2 = o(N2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/reaction.js
function F2(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M15.536 15.536a1 1 0 0 0-1.415-1.415 3 3 0 0 1-2.12.879 3 3 0 0 1-2.122-.879 1 1 0 1 0-1.414 1.415A5 5 0 0 0 12 17c1.38 0 2.632-.56 3.536-1.464M10 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m5.5 1.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" }), /*#__PURE__*/ w("path", { d: "M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-2 0a8 8 0 1 0-16 0 8 8 0 0 0 16 0" })]
	});
}
F2.displayName = "ReactionIcon";
var I2 = o(F2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/reply.js
function L2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M9.405 5.708c.39-.39.39-1.025 0-1.416a.996.996 0 0 0-1.412 0L3.294 9.006a1.004 1.004 0 0 0 0 1.416l4.699 4.714a.996.996 0 0 0 1.412 0c.39-.39.39-1.025 0-1.416l-3.043-3.053h9.153c1.887 0 3.485 1.604 3.485 3.666C19 16.396 17.402 18 15.515 18h-2.093a1 1 0 1 0 0 2h2.093C18.58 20 21 17.425 21 14.333s-2.419-5.666-5.485-5.666H6.456z" })
	});
}
L2.displayName = "ReplyIcon";
var R2 = o(L2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/restart.js
function z2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M18.93 8A8 8 0 1 1 4 12a1 1 0 1 0-2 0c0 5.523 4.477 10 10 10s10-4.477 10-10a10 10 0 0 0-.832-4A10 10 0 0 0 12 2a9.99 9.99 0 0 0-8 3.999V4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1h4a1 1 0 0 0 0-2H5.755A7.99 7.99 0 0 1 12 4a8 8 0 0 1 6.93 4" })
	});
}
z2.displayName = "RestartIcon";
var B2 = o(z2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/room.js
function V2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m8.566 17-.944 4.094q-.086.406-.372.656t-.687.25q-.543 0-.887-.469a1.18 1.18 0 0 1-.2-1.031l.801-3.5H3.158q-.572 0-.916-.484a1.27 1.27 0 0 1-.2-1.078 1.12 1.12 0 0 1 1.116-.938H6.85l1.145-5h-3.12q-.57 0-.915-.484a1.27 1.27 0 0 1-.2-1.078A1.12 1.12 0 0 1 4.875 7h3.691l.945-4.094q.085-.406.372-.656.286-.25.686-.25.544 0 .887.469.345.468.2 1.031l-.8 3.5h4.578l.944-4.094q.085-.406.372-.656.286-.25.687-.25.543 0 .887.469t.2 1.031L17.723 7h3.119q.573 0 .916.484.343.485.2 1.079a1.12 1.12 0 0 1-1.116.937H17.15l-1.145 5h3.12q.57 0 .915.484.343.485.2 1.079a1.12 1.12 0 0 1-1.116.937h-3.691l-.944 4.094q-.087.406-.373.656t-.686.25q-.544 0-.887-.469a1.18 1.18 0 0 1-.2-1.031l.8-3.5zm.573-2.5h4.578l1.144-5h-4.578z" })
	});
}
V2.displayName = "RoomIcon";
var H2 = o(V2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/search.js
function U2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M15.05 16.463a7.5 7.5 0 1 1 1.414-1.414l3.243 3.244a1 1 0 0 1-1.414 1.414zM16 10.5a5.5 5.5 0 1 0-11 0 5.5 5.5 0 0 0 11 0" })
	});
}
U2.displayName = "SearchIcon";
var W2 = o(U2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/section.js
function G2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M16 7a.97.97 0 0 0-.713.287A.97.97 0 0 0 15 8q0 .424.287.713Q15.576 9 16 9t.712-.287A.97.97 0 0 0 17 8a.97.97 0 0 0-.288-.713A.97.97 0 0 0 16 7m0 4a.97.97 0 0 0-.713.287A.97.97 0 0 0 15 12q0 .424.287.713.288.287.713.287.424 0 .712-.287A.97.97 0 0 0 17 12a.97.97 0 0 0-.288-.713A.97.97 0 0 0 16 11m0 4a.97.97 0 0 0-.713.287A.97.97 0 0 0 15 16q0 .424.287.712.288.288.713.288.424 0 .712-.288A.97.97 0 0 0 17 16a.97.97 0 0 0-.288-.713A.97.97 0 0 0 16 15m-4-8H8a.97.97 0 0 0-.713.287A.97.97 0 0 0 7 8q0 .424.287.713Q7.576 9 8 9h4q.424 0 .713-.287A.97.97 0 0 0 13 8a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 7m0 4H8a.97.97 0 0 0-.713.287A.97.97 0 0 0 7 12q0 .424.287.713Q7.576 13 8 13h4q.424 0 .713-.287A.97.97 0 0 0 13 12a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 11m0 4H8a.97.97 0 0 0-.713.287A.97.97 0 0 0 7 16q0 .424.287.712Q7.576 17 8 17h4q.424 0 .713-.288A.97.97 0 0 0 13 16a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 15m7-12q.824 0 1.413.587Q21 4.176 21 5v14q0 .824-.587 1.413A1.93 1.93 0 0 1 19 21H5q-.824 0-1.412-.587A1.93 1.93 0 0 1 3 19V5q0-.824.587-1.412A1.93 1.93 0 0 1 5 3zm0 2H5v14h14z" })
	});
}
G2.displayName = "SectionIcon";
var K2 = o(G2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/send-solid.js
function q2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m21.211 12.895-16.14 8.07c-.785.392-1.658-.342-1.406-1.182L5.7 13h6.55a1 1 0 1 0 0-2H5.7L3.665 4.217c-.252-.84.621-1.574 1.405-1.182l16.141 8.07a1 1 0 0 1 0 1.79" })
	});
}
q2.displayName = "SendSolidIcon";
var J2 = o(q2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/settings.js
function Y2(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0m-2 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0" }), /*#__PURE__*/ w("path", { d: "M11.312 2h1.376A2.31 2.31 0 0 1 15 4.312v.247l.002.003c.01.014.031.033.064.047.03.013.056.013.07.01h.002l.177-.177a2.31 2.31 0 0 1 3.27 0l.973.974a2.31 2.31 0 0 1 0 3.269l-.177.177v.003a.13.13 0 0 0 .01.07.15.15 0 0 0 .047.063l.003.002h.247A2.31 2.31 0 0 1 22 11.312v1.376A2.31 2.31 0 0 1 19.688 15h-.247l-.003.002a.15.15 0 0 0-.047.064.13.13 0 0 0-.01.07v.002l.177.177a2.31 2.31 0 0 1 0 3.27l-.974.973a2.31 2.31 0 0 1-3.269 0l-.177-.177h-.003a.13.13 0 0 0-.07.01.15.15 0 0 0-.063.047l-.002.003v.247A2.31 2.31 0 0 1 12.688 22h-1.376A2.31 2.31 0 0 1 9 19.688v-.247l-.002-.003a.15.15 0 0 0-.064-.047.13.13 0 0 0-.07-.01h-.002l-.177.177a2.31 2.31 0 0 1-3.27 0l-.973-.974a2.31 2.31 0 0 1 0-3.269l.177-.177v-.003a.14.14 0 0 0-.01-.07.15.15 0 0 0-.047-.063L4.559 15h-.247A2.31 2.31 0 0 1 2 12.688v-1.376A2.31 2.31 0 0 1 4.312 9h.247l.003-.002a.15.15 0 0 0 .047-.064.14.14 0 0 0 .01-.07v-.002l-.177-.177a2.31 2.31 0 0 1 0-3.27l.974-.973a2.31 2.31 0 0 1 3.269 0l.177.177h.003a.14.14 0 0 0 .07-.01.15.15 0 0 0 .063-.047L9 4.559v-.247A2.31 2.31 0 0 1 11.312 2M11 4.312v.257c0 .893-.59 1.593-1.299 1.887-.716.297-1.622.21-2.248-.418l-.182-.182a.31.31 0 0 0-.441 0l-.974.974a.31.31 0 0 0 0 .44l.182.183c.627.626.715 1.531.418 2.248C6.162 10.41 5.462 11 4.569 11h-.257a.31.31 0 0 0-.312.312v1.376c0 .172.14.312.312.312h.257c.893 0 1.593.59 1.887 1.299.297.716.21 1.622-.418 2.248l-.182.182a.31.31 0 0 0 0 .441l.974.973a.31.31 0 0 0 .44 0l.183-.181c.626-.627 1.532-.715 2.248-.418.709.294 1.299.994 1.299 1.887v.257c0 .172.14.312.312.312h1.376c.172 0 .312-.14.312-.312v-.257c0-.893.59-1.593 1.299-1.887.716-.297 1.622-.21 2.249.418l.181.181c.122.122.32.122.441 0l.973-.973a.31.31 0 0 0 0-.44l-.181-.183c-.627-.626-.715-1.532-.418-2.248.294-.709.994-1.299 1.887-1.299h.257c.172 0 .312-.14.312-.312v-1.376a.31.31 0 0 0-.312-.312h-.257c-.893 0-1.593-.59-1.887-1.299-.297-.717-.21-1.622.418-2.248l.181-.182a.31.31 0 0 0 0-.441l-.973-.974a.31.31 0 0 0-.44 0l-.183.182c-.626.627-1.532.715-2.248.418C13.59 6.162 13 5.462 13 4.569v-.257A.31.31 0 0 0 12.688 4h-1.376a.31.31 0 0 0-.312.312" })]
	});
}
Y2.displayName = "SettingsIcon";
var X2 = o(Y2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/sign-out.js
function Z2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M9 12.031q0-.424.288-.712A.97.97 0 0 1 10 11.03h7.15l-1.875-1.875a.96.96 0 0 1-.3-.7q0-.4.325-.725a.93.93 0 0 1 .712-.287.98.98 0 0 1 .688.287l3.6 3.6q.15.15.212.325.063.175.063.375 0 .201-.062.375a.9.9 0 0 1-.213.325l-3.6 3.6q-.3.3-.712.288a.98.98 0 0 1-.688-.288 1.02 1.02 0 0 1-.312-.712.93.93 0 0 1 .287-.713l1.875-1.875H10a.97.97 0 0 1-.712-.287A.97.97 0 0 1 9 12.03m-6-7q0-.824.588-1.412A1.93 1.93 0 0 1 5 3.03h6q.424 0 .713.288.287.287.287.712t-.287.713A.97.97 0 0 1 11 5.03H5v14h6q.424 0 .713.288.287.287.287.712t-.287.713a.97.97 0 0 1-.713.287H5q-.824 0-1.412-.587A1.93 1.93 0 0 1 3 19.03z" })
	});
}
Z2.displayName = "SignOutIcon";
var Q2 = o(Z2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/threads-solid.js
function $2(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M4 3h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6l-2.293 2.293c-.63.63-1.707.184-1.707-.707V5a2 2 0 0 1 2-2m3 7h10q.424 0 .712-.287A.97.97 0 0 0 18 9a.97.97 0 0 0-.288-.713A.97.97 0 0 0 17 8H7a.97.97 0 0 0-.713.287A.97.97 0 0 0 6 9q0 .424.287.713Q6.576 10 7 10m0 4h6q.424 0 .713-.287A.97.97 0 0 0 14 13a.97.97 0 0 0-.287-.713A.97.97 0 0 0 13 12H7a.97.97 0 0 0-.713.287A.97.97 0 0 0 6 13q0 .424.287.713Q6.576 14 7 14" })
	});
}
$2.displayName = "ThreadsSolidIcon";
var e4 = o($2);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/threads.js
function t4(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M7 10a.97.97 0 0 1-.713-.287A.97.97 0 0 1 6 9q0-.424.287-.713A.97.97 0 0 1 7 8h10q.424 0 .712.287Q18 8.576 18 9t-.288.713A.97.97 0 0 1 17 10zm0 4a.97.97 0 0 1-.713-.287A.97.97 0 0 1 6 13q0-.424.287-.713A.97.97 0 0 1 7 12h6q.424 0 .713.287.287.288.287.713 0 .424-.287.713A.97.97 0 0 1 13 14z" }), /*#__PURE__*/ w("path", { d: "M3.707 21.293c-.63.63-1.707.184-1.707-.707V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6zM6 17h14V5H4v13.172l.586-.586A2 2 0 0 1 6 17" })]
	});
}
t4.displayName = "ThreadsIcon";
var n4 = o(t4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/unpin.js
function r4(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", {
			fillRule: "evenodd",
			d: "M5.457 2.083a1 1 0 0 0-1.414 1.414L8.04 7.494v2.25a.5.5 0 0 1-.15.356l-3.7 3.644a.5.5 0 0 0-.15.356v1.4a.5.5 0 0 0 .5.5h6.5v6a1 1 0 0 0 2 0v-6h3.506l4.497 4.497a1 1 0 0 0 1.414-1.414zM14.546 14 10.04 9.494v.25a2.5 2.5 0 0 1-.746 1.781L6.78 14z",
			clipRule: "evenodd"
		}), /*#__PURE__*/ w("path", { d: "M14.04 4v3.85l2.015 2.015a.5.5 0 0 1-.015-.12V5.257a.5.5 0 0 1 .15-.357l2.081-2.043a.5.5 0 0 0-.35-.857h-9.73l2 2z" })]
	});
}
r4.displayName = "UnpinIcon";
var i4 = o(r4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/user-add.js
function a4(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M10 12q-1.65 0-2.825-1.175T6 8t1.175-2.825T10 4t2.825 1.175T14 8t-1.175 2.825T10 12m-8 6v-.8q0-.85.438-1.562.437-.713 1.162-1.088a14.8 14.8 0 0 1 3.15-1.163A13.8 13.8 0 0 1 10 13q1.65 0 3.25.387 1.6.388 3.15 1.163.724.375 1.163 1.087Q18 16.35 18 17.2v.8q0 .824-.587 1.413A1.93 1.93 0 0 1 16 20H4q-.824 0-1.412-.587A1.93 1.93 0 0 1 2 18m2 0h12v-.8a.97.97 0 0 0-.5-.85q-1.35-.675-2.725-1.012a11.6 11.6 0 0 0-5.55 0Q5.85 15.675 4.5 16.35a.97.97 0 0 0-.5.85zm6-8q.825 0 1.412-.588Q12 8.826 12 8q0-.824-.588-1.412A1.93 1.93 0 0 0 10 6q-.825 0-1.412.588A1.93 1.93 0 0 0 8 8q0 .825.588 1.412Q9.175 10 10 10m7 1h2v2q0 .424.288.713.287.287.712.287.424 0 .712-.287A.97.97 0 0 0 21 13v-2h2q.424 0 .712-.287A.97.97 0 0 0 24 10a.97.97 0 0 0-.288-.713A.97.97 0 0 0 23 9h-2V7a.97.97 0 0 0-.288-.713A.97.97 0 0 0 20 6a.97.97 0 0 0-.712.287A.97.97 0 0 0 19 7v2h-2a.97.97 0 0 0-.712.287A.97.97 0 0 0 16 10q0 .424.288.713.287.287.712.287" })
	});
}
a4.displayName = "UserAddIcon";
var o4 = o(a4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/user-profile-solid.js
function s4(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M12 15q-1.65 0-2.825-1.175T8 11t1.175-2.825T12 7t2.825 1.175T16 11t-1.175 2.825T12 15" }), /*#__PURE__*/ w("path", { d: "M19.528 18.583A9.96 9.96 0 0 0 22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 2.52.933 4.824 2.472 6.583A9.98 9.98 0 0 0 12 22a9.98 9.98 0 0 0 7.528-3.417M8.75 16.388q-1.373.332-2.709.95a8 8 0 1 1 11.918 0 14.7 14.7 0 0 0-2.709-.95A13.8 13.8 0 0 0 12 16q-1.65 0-3.25.387" })]
	});
}
s4.displayName = "UserProfileSolidIcon";
var c4 = o(s4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/video-call-declined-solid.js
function l4(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M2 8a4 4 0 0 1 4-4h10a2 2 0 0 1 2 2v4.286l3.35-2.871a1 1 0 0 1 1.65.76v7.65a1 1 0 0 1-1.65.76L18 13.715V18a2 2 0 0 1-2 2H6a4 4 0 0 1-4-4zm10.828 6.828q.3-.3.3-.707 0-.405-.3-.707L11.414 12l1.414-1.414q.3-.3.3-.707t-.3-.707-.707-.301q-.405 0-.707.3L10 10.587 8.586 9.172q-.3-.3-.707-.301-.407 0-.707.3t-.3.708q0 .405.3.707L8.586 12l-1.414 1.414q-.3.3-.3.707t.3.707.707.3q.405 0 .707-.3L10 13.414l1.414 1.414q.3.3.707.3t.707-.3" })
	});
}
l4.displayName = "VideoCallDeclinedSolidIcon";
var u4 = o(l4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/video-call-solid.js
function d4(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M6 4h10a2 2 0 0 1 2 2v4.286l3.35-2.871a1 1 0 0 1 1.65.76v7.65a1 1 0 0 1-1.65.76L18 13.715V18a2 2 0 0 1-2 2H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4" })
	});
}
d4.displayName = "VideoCallSolidIcon";
var f4 = o(d4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/video-call.js
function p4(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M2 8a4 4 0 0 1 4-4h10a2 2 0 0 1 2 2v4.286l3.35-2.871a1 1 0 0 1 1.65.76v7.65a1 1 0 0 1-1.65.76L18 13.715V18a2 2 0 0 1-2 2H6a4 4 0 0 1-4-4zm4-2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10V6zm15 7.652v-3.303L19.073 12z" })
	});
}
p4.displayName = "VideoCallIcon";
var m4 = o(p4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/visibility-off.js
function h4(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m16.1 13.3-1.45-1.45q.225-1.175-.675-2.2t-2.325-.8L10.2 7.4q.424-.2.863-.3A4.2 4.2 0 0 1 12 7q1.875 0 3.188 1.312Q16.5 9.625 16.5 11.5q0 .5-.1.938t-.3.862m3.2 3.15-1.45-1.4a11 11 0 0 0 1.688-1.588A9 9 0 0 0 20.8 11.5q-1.25-2.524-3.588-4.013Q14.875 6 12 6q-.724 0-1.425.1a10 10 0 0 0-1.375.3L7.65 4.85A11.1 11.1 0 0 1 12 4q3.575 0 6.425 1.887T22.7 10.8a.8.8 0 0 1 .1.313q.025.188.025.387a2 2 0 0 1-.125.7 10.9 10.9 0 0 1-3.4 4.25m-.2 5.45-3.5-3.45q-.874.274-1.762.413Q12.95 19 12 19q-3.575 0-6.425-1.887T1.3 12.2a.8.8 0 0 1-.1-.312 3 3 0 0 1 0-.763.8.8 0 0 1 .1-.3Q1.825 9.7 2.55 8.75A13.3 13.3 0 0 1 4.15 7L2.075 4.9a.93.93 0 0 1-.275-.688q0-.412.3-.712a.95.95 0 0 1 .7-.275q.425 0 .7.275l17 17q.275.275.288.688a.93.93 0 0 1-.288.712.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275M5.55 8.4q-.725.65-1.325 1.425A9 9 0 0 0 3.2 11.5q1.25 2.524 3.588 4.012T12 17q.5 0 .975-.062.475-.063.975-.138l-.9-.95q-.274.075-.525.113A3.5 3.5 0 0 1 12 16q-1.875 0-3.187-1.312Q7.5 13.375 7.5 11.5q0-.274.038-.525.037-.25.112-.525z" })
	});
}
h4.displayName = "VisibilityOffIcon";
var g4 = o(h4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/visibility-on.js
function _4(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M12 16q1.875 0 3.188-1.312Q16.5 13.375 16.5 11.5t-1.312-3.187T12 7 8.813 8.313 7.5 11.5t1.313 3.188T12 16m0-1.8q-1.125 0-1.912-.787A2.6 2.6 0 0 1 9.3 11.5q0-1.125.787-1.912A2.6 2.6 0 0 1 12 8.8q1.125 0 1.912.787.788.788.788 1.913t-.787 1.912A2.6 2.6 0 0 1 12 14.2m0 4.8q-3.475 0-6.35-1.837Q2.775 15.324 1.3 12.2a.8.8 0 0 1-.1-.312 3 3 0 0 1 0-.775.8.8 0 0 1 .1-.313q1.475-3.125 4.35-4.962Q8.525 4 12 4t6.35 1.838T22.7 10.8a.8.8 0 0 1 .1.313 3 3 0 0 1 0 .774.8.8 0 0 1-.1.313q-1.475 3.125-4.35 4.963Q15.475 19 12 19m0-2a9.54 9.54 0 0 0 5.188-1.488A9.77 9.77 0 0 0 20.8 11.5a9.77 9.77 0 0 0-3.613-4.012A9.54 9.54 0 0 0 12 6a9.55 9.55 0 0 0-5.187 1.487A9.77 9.77 0 0 0 3.2 11.5a9.77 9.77 0 0 0 3.613 4.012A9.54 9.54 0 0 0 12 17" })
	});
}
_4.displayName = "VisibilityOnIcon";
var v4 = o(_4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/voice-call-declined-solid.js
function y4(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "M7.623 3.04a1.07 1.07 0 0 1 1.086.929l.542 3.954q.039.27-.038.504a1.1 1.1 0 0 1-.272.427l-1.64 1.64Q7.806 11.5 8.456 12.4c.433.601 1.444 1.697 1.444 1.697.013.012 1.098 1.014 1.696 1.444q.9.65 1.909 1.153l1.64-1.64q.194-.194.426-.27a1.1 1.1 0 0 1 .504-.04l3.953.543q.407.058.67.358.26.301.26.728l.04 3.527q0 .427-.33.756-.33.33-.756.33a16 16 0 0 1-6.57-1.105 16.2 16.2 0 0 1-5.563-3.663 16.1 16.1 0 0 1-3.653-5.573 16.3 16.3 0 0 1-1.116-6.56q0-.426.329-.756Q3.67 3 4.095 3zM20.25 3q.405 0 .707.3.3.301.3.708t-.3.707l-1.414 1.414 1.414 1.414q.3.3.3.707t-.3.707-.707.3-.707-.3l-1.414-1.414-1.414 1.414q-.3.3-.707.3t-.707-.3T15 8.25q0-.406.3-.707l1.415-1.414L15.3 4.715q-.3-.3-.301-.707 0-.407.3-.707t.71-.301q.405 0 .707.3l1.414 1.415L19.543 3.3q.3-.3.707-.301" })
	});
}
y4.displayName = "VoiceCallDeclinedSolidIcon";
var b4 = o(y4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/voice-call-solid.js
function x4(e, t) {
	return /*#__PURE__*/ w("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: /*#__PURE__*/ w("path", { d: "m20.958 16.374.039 3.527q0 .427-.33.756-.33.33-.756.33a16 16 0 0 1-6.57-1.105 16.2 16.2 0 0 1-5.563-3.663 16.1 16.1 0 0 1-3.653-5.573 16.3 16.3 0 0 1-1.115-6.56q0-.427.33-.757T4.095 3l3.528.039a1.07 1.07 0 0 1 1.085.93l.543 3.954q.039.271-.039.504a1.1 1.1 0 0 1-.271.426l-1.64 1.64q.505 1.008 1.154 1.909c.433.6 1.444 1.696 1.444 1.696s1.095 1.01 1.696 1.444q.9.65 1.909 1.153l1.64-1.64q.193-.193.426-.27t.504-.04l3.954.543q.406.059.668.359t.262.727" })
	});
}
x4.displayName = "VoiceCallSolidIcon";
var S4 = o(x4);
// ../../node_modules/.pnpm/@vector-im+compound-design-tokens@https+++codeload.github.com+tchapgouv+compound-design_a8a9385ff0e9921b0aa967ab69456d2d/node_modules/@vector-im/compound-design-tokens/assets/web/icons/volume-on-solid.js
function C4(e, t) {
	return /*#__PURE__*/ T("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "1em",
		height: "1em",
		fill: "currentColor",
		viewBox: "0 0 24 24",
		ref: t,
		...e,
		children: [/*#__PURE__*/ w("path", { d: "M3 14v-4a2 2 0 0 1 2-2h2l3.293-3.293c.63-.63 1.707-.184 1.707.707v13.172c0 .89-1.077 1.337-1.707.707L7 16H5a2 2 0 0 1-2-2m11.122-5.536a1 1 0 0 1 1.414 0A5 5 0 0 1 17 12c0 1.38-.56 2.632-1.464 3.536a1 1 0 0 1-1.415-1.415 3 3 0 0 0 .88-2.121c0-.829-.335-1.577-.88-2.121a1 1 0 0 1 0-1.415" }), /*#__PURE__*/ w("path", { d: "M16.95 5.636a1 1 0 0 1 1.414 0A8.98 8.98 0 0 1 21 12a8.98 8.98 0 0 1-2.636 6.364 1 1 0 0 1-1.414-1.414A6.98 6.98 0 0 0 19 12a6.98 6.98 0 0 0-2.05-4.95 1 1 0 0 1 0-1.414" })]
	});
}
C4.displayName = "VolumeOnSolidIcon";
var w4 = o(C4), T4 = ({ query: e, onChange: t, onEnter: n, onKeyDown: r, inputRef: i, controlsId: a }) => {
	let o = d(lv);
	f(() => {
		i.current?.focus();
	}, [i]);
	let s = u((e) => {
		e.key === "Enter" ? (n(), e.stopPropagation(), e.preventDefault()) : r(e);
	}, [n, r]), c;
	return c = e ? /* @__PURE__ */ w("button", {
		type: "button",
		onClick: () => t(""),
		title: H("emoji_picker|cancel_search_label"),
		children: /* @__PURE__ */ w(fy, {})
	}) : /* @__PURE__ */ w("span", {
		className: U.searchIcon,
		children: /* @__PURE__ */ w(W2, {})
	}), /* @__PURE__ */ T("div", {
		className: U.search,
		children: [/* @__PURE__ */ w("input", {
			autoFocus: !0,
			type: "text",
			placeholder: H("action|search"),
			"aria-label": H("action|search"),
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
}, E4 = ({ emoji: e }) => {
	let { unicode: t, label: n, shortcodes: [r] } = e;
	return /* @__PURE__ */ T("div", {
		className: U.footer,
		children: [/* @__PURE__ */ w("div", {
			className: U.previewEmoji,
			children: t
		}), /* @__PURE__ */ T("div", {
			className: U.previewText,
			children: [/* @__PURE__ */ w("div", {
				className: (0, R.default)(U.name, U.previewName),
				children: n
			}), /* @__PURE__ */ w("div", {
				className: U.shortcode,
				children: r
			})]
		})]
	});
};
// src/core/EmojiPicker/RovingButton.tsx
function D4({ onClick: e, disabled: t, focusOnMouseOver: n, onFocus: r, onMouseOver: i, onKeyDown: a, onKeyUp: o, role: s = "button", children: c, ...l }) {
	let [u, d, f] = Tv(), p = {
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
	}, /* @__PURE__ */ w("div", {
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
var O4 = t.memo(function({ onClick: e, onMouseEnter: t, onMouseLeave: n, emoji: r, selectedEmojis: i, disabled: a, id: o, className: s }) {
	let c = i?.has(r.unicode), l = u(() => t(r), [t, r]), d = u(() => n(r), [n, r]);
	return /* @__PURE__ */ w(D4, {
		id: o,
		onClick: (t) => e(t, r),
		onMouseEnter: l,
		onMouseLeave: d,
		className: s,
		disabled: a || void 0,
		role: i ? "checkbox" : void 0,
		"aria-checked": c,
		focusOnMouseOver: !0,
		children: /* @__PURE__ */ w("div", {
			className: (0, R.default)(U.item, { [U.itemSelected]: c }),
			children: r.unicode
		})
	});
}), k4 = [
	"👍",
	"👎",
	"😄",
	"🎉",
	"😕",
	"❤️",
	"🚀",
	"👀"
].map((e) => {
	let t = Ne(e);
	if (!t) throw Error(`Emoji ${e} doesn't exist in emojibase`);
	return t;
}), A4 = ({ selectedEmojis: e, onClick: n, getAction: r }) => {
	let [i, a] = b(void 0), o = u((e) => {
		a(e);
	}, []), s = u(() => {
		a(void 0);
	}, []);
	return /* @__PURE__ */ T("section", {
		className: (0, R.default)(U.footer, U.quick, U.category),
		children: [/* @__PURE__ */ w(A, {
			as: "h2",
			className: (0, R.default)(U.quickHeader, U.categoryLabel),
			children: i ? /* @__PURE__ */ T(t.Fragment, { children: [/* @__PURE__ */ w("span", {
				className: U.name,
				children: i.label
			}), /* @__PURE__ */ w("span", {
				className: U.shortcode,
				children: i.shortcodes[0]
			})] }) : H("emoji|quick_reactions")
		}), /* @__PURE__ */ w(Iv, {
			className: U.list,
			"aria-label": H("emoji|quick_reactions"),
			getAction: r,
			children: k4.map((t) => /* @__PURE__ */ w(O4, {
				emoji: t,
				onClick: n,
				onMouseEnter: o,
				onMouseLeave: s,
				selectedEmojis: e,
				className: U.itemWrapper
			}, t.hexcode))
		})]
	});
}, j4 = "‍", M4 = [
	{
		id: "recent",
		untranslatedName: q0("emoji|category_frequently_used"),
		emoji: "🕒"
	},
	{
		id: "people",
		untranslatedName: q0("emoji|category_smileys_people"),
		emoji: "😀"
	},
	{
		id: "nature",
		untranslatedName: q0("emoji|category_animals_nature"),
		emoji: "🐕"
	},
	{
		id: "foods",
		untranslatedName: q0("emoji|category_food_drink"),
		emoji: "🍎"
	},
	{
		id: "activity",
		untranslatedName: q0("emoji|category_activities"),
		emoji: "⚽️"
	},
	{
		id: "places",
		untranslatedName: q0("emoji|category_travel_places"),
		emoji: "🚗"
	},
	{
		id: "objects",
		untranslatedName: q0("emoji|category_objects"),
		emoji: "💡"
	},
	{
		id: "symbols",
		untranslatedName: q0("emoji|category_symbols"),
		emoji: "⁉️"
	},
	{
		id: "flags",
		untranslatedName: q0("emoji|category_flags"),
		emoji: "🏁"
	}
], N4 = {
	List: ({ ref: e, ...t }) => /* @__PURE__ */ w("div", {
		...t,
		ref: e,
		className: U.list,
		role: "grid",
		"aria-multiselectable": !0
	}),
	Item: ({ item: e, ...t }) => e.type === "header" ? /* @__PURE__ */ w("div", {
		...t,
		role: "row"
	}) : /* @__PURE__ */ w("div", {
		...t,
		role: "row",
		className: U.row
	})
};
function P4(e) {
	return Array.from(new Set((e ?? []).map(Ne).filter((e) => !!e)));
}
function F4(e, t) {
	return t.includes(j4) && (t = t.split(j4, 2)[0]), e.label.toLowerCase().includes(t) || (Array.isArray(e.emoticon) ? e.emoticon.some((e) => e.includes(t)) : e.emoticon?.includes(t)) || e.shortcodes.some((e) => e.toLowerCase().includes(t)) || e.unicode.split(j4).includes(t);
}
function I4(e, t) {
	return t === "" ? e : e.filter((e) => F4(e, t)).sort((e, n) => {
		let r = e.shortcodes[0].indexOf(t), i = n.shortcodes[0].indexOf(t);
		return r == -1 || i == -1 ? i - r : r == 0 && i == 0 ? e.shortcodes[0].length - n.shortcodes[0].length : r - i;
	});
}
function L4({ selectedEmojis: e, onChoose: t, onFinished: n, isEmojiDisabled: r, recentEmojis: i, onRecordRecent: a, getAction: o, showQuickReactions: s = !0 }) {
	let [c, l] = b(""), [d, f] = b(void 0), [m, h] = b(!1), [g, v] = b(null), x = y(null), S = y(null), C = _(() => P4(i), [i]), E = c.toLowerCase().trim(), { dataByCategory: D, enabledCategories: ee } = _(() => {
		let e = {}, t = [];
		for (let n of M4) {
			let r = I4(n.id === "recent" ? C : Me[n.id], E);
			e[n.id] = r, r.length > 0 && t.push(n.id);
		}
		return {
			dataByCategory: e,
			enabledCategories: t
		};
	}, [E, C]), [O, k] = b(C.length > 0 ? "recent" : "people"), te = u((e) => {
		v(e);
	}, []), ne = _(() => {
		let e = [];
		for (let t of M4) {
			let n = D[t.id];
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
	}, [D]), re = u((e) => {
		let t = /* @__PURE__ */ new Set();
		for (let n = e.startIndex; n <= e.endIndex; n++) {
			let e = ne[n];
			e && t.add(e.type === "header" ? e.category.id : e.categoryId);
		}
		k(M4.find((e) => t.has(e.id))?.id ?? "people");
	}, [ne]), ie = u((e) => e?.parentElement ?? void 0, []), ae = u((e) => ie(e)?.parentElement ?? void 0, [ie]), oe = u((e) => {
		let t = e.children[0];
		return t instanceof HTMLElement ? t : void 0;
	}, []), se = u((e, t, n) => {
		t.activeNode && [
			"ArrowDown",
			"ArrowRight",
			"ArrowLeft",
			"ArrowUp"
		].includes(e.key) && !m && (h(!0), t.nodes.length > 0 && n({
			type: uv.SetFocus,
			payload: { node: t.nodes[0] }
		}), e.preventDefault(), e.stopPropagation());
	}, [m]), ce = u(() => document.activeElement !== x.current, []), le = u((e, t, n) => {
		ae(n.activeNode) !== ae(t) && t.scrollIntoView({
			behavior: "auto",
			block: "center",
			inline: "center"
		});
	}, [ae]), ue = u((e) => {
		let t = ne.findIndex((t) => t.type === "header" && t.category.id === e);
		t >= 0 && S.current?.scrollToIndex({
			index: t,
			align: "start"
		});
	}, [ne]), de = u((e) => {
		l(e), h(e.trim() !== "");
	}, []), fe = u(() => {
		m && ((g?.querySelector("[role=\"gridcell\"] [tabindex=\"0\"]"))?.click(), n());
	}, [
		m,
		g,
		n
	]), j = u((e) => {
		f(e);
	}, []), pe = u(() => {
		f(void 0);
	}, []), me = u((e, r) => {
		t(r.unicode) !== !1 && a?.(r.unicode), e.key === "Enter" && n();
	}, [
		t,
		a,
		n
	]), he = p(), ge = u((t, n) => {
		if (n.type === "header") {
			let e = n.category;
			return /* @__PURE__ */ w("div", {
				className: U.category,
				"data-category-id": e.id,
				role: "gridcell",
				children: /* @__PURE__ */ w(A, {
					as: "h2",
					className: U.categoryLabel,
					children: H(e.untranslatedName)
				})
			});
		}
		return n.emojis.map((t) => /* @__PURE__ */ w("div", {
			role: "gridcell",
			className: U.itemWrapper,
			children: /* @__PURE__ */ w(O4, {
				id: `${he}-${n.categoryId}-${t.hexcode}`,
				emoji: t,
				selectedEmojis: e,
				onClick: me,
				onMouseEnter: j,
				onMouseLeave: pe,
				disabled: r?.(t.unicode)
			})
		}, t.hexcode));
	}, [
		e,
		me,
		j,
		pe,
		r,
		he
	]), _e = p();
	return /* @__PURE__ */ w(Mv, {
		getGridCell: ie,
		getRow: ae,
		getRovingNode: oe,
		handleInputFields: !0,
		moveFocus: ce,
		onGridNavigation: le,
		onKeyDown: se,
		getAction: o,
		children: ({ onKeyDownHandler: t }) => /* @__PURE__ */ T("section", {
			className: U.picker,
			onKeyDown: t,
			"aria-label": H("emoji_picker|emoji_picker"),
			children: [
				/* @__PURE__ */ w(Rv, {
					categories: M4,
					enabledCategories: ee,
					selectedCategory: O,
					onAnchorClick: ue,
					pickerBodyId: _e,
					getAction: o
				}),
				/* @__PURE__ */ w(T4, {
					query: c,
					onChange: de,
					onEnter: fe,
					onKeyDown: t,
					inputRef: x,
					controlsId: _e
				}),
				/* @__PURE__ */ w(sv, {
					id: _e,
					className: (0, R.default)(U.body, { [U.bodyShowHighlight]: m }),
					wrappedRef: te,
					children: g && /* @__PURE__ */ w(Pe, {
						ref: S,
						customScrollParent: g,
						data: ne,
						defaultItemHeight: 35,
						components: N4,
						itemContent: ge,
						rangeChanged: re
					})
				}),
				s && (d ? /* @__PURE__ */ w(E4, { emoji: d }) : /* @__PURE__ */ w(A4, {
					onClick: me,
					selectedEmojis: e,
					getAction: o
				}))
			]
		})
	});
}
// src/core/FacePile/FacePileView.tsx
function R4(e) {
	let { memberAvatarViewModels: t } = V(e.vm);
	return t.length === 0 ? null : /* @__PURE__ */ w(ee, {
		className: e.classNames,
		children: t.map((e) => /* @__PURE__ */ w(E0, { vm: e }, e.getSnapshot().id))
	});
}
var z4 = {
	banner: "_banner_n7ud0_8",
	content: "_content_n7ud0_38",
	icon: "_icon_n7ud0_50",
	actions: "_actions_n7ud0_61"
};
// src/room/composer/Banner/Banner.tsx
function B4({ type: e, children: t, avatar: n, className: r, actions: i, onClose: a, ...o }) {
	let s = (0, R.default)(z4.banner, r), c = _(() => {
		switch (e) {
			case "critical": return /* @__PURE__ */ w(Iy, { fontSize: 24 });
			case "info": return /* @__PURE__ */ w(e2, { fontSize: 24 });
			case "success": return /* @__PURE__ */ w(ey, { fontSize: 24 });
			default: return /* @__PURE__ */ w(e2, { fontSize: 24 });
		}
	}, [e]);
	return /* @__PURE__ */ T("div", {
		...o,
		className: s,
		"data-type": e,
		children: [
			/* @__PURE__ */ w("div", {
				className: z4.icon,
				children: n ?? c
			}),
			/* @__PURE__ */ w("div", {
				className: z4.content,
				children: t
			}),
			/* @__PURE__ */ T("div", {
				className: z4.actions,
				children: [i, a && /* @__PURE__ */ w(k, {
					kind: "secondary",
					size: "md",
					onClick: a,
					children: H("action|dismiss")
				})]
			})
		]
	});
}
// src/room/composer/UploadButton/UploadButton.tsx
function V4({ vm: e, defaultOpen: t = !1, ...n }) {
	let r = z(), [i, a] = b(t), { options: o } = V(e), s = u((t) => {
		t.ctrlKey && (t.preventDefault(), t.stopPropagation(), e.onUploadOptionSelected(o[0].type));
	}, [o, e]);
	if (o.length === 1) {
		let { label: t, icon: r } = o[0];
		return /* @__PURE__ */ w(j, {
			size: "26px",
			...n,
			tooltip: t,
			"aria-label": t,
			onClick: () => e.onUploadOptionSelected(o[0].type),
			children: w(r || Kv, {})
		});
	}
	let c = /* @__PURE__ */ w(j, {
		...n,
		size: "26px",
		tooltip: r.translate("common|attachment"),
		onClick: s,
		title: r.translate("common|attachment"),
		children: /* @__PURE__ */ w(Kv, {})
	});
	return /* @__PURE__ */ w(ve, {
		side: "top",
		title: r.translate("common|attachment"),
		showTitle: !1,
		trigger: c,
		open: i,
		onOpenChange: (e) => a(e),
		children: o.map((t) => /* @__PURE__ */ w(M, {
			label: t.label,
			Icon: t.icon,
			onSelect: () => e.onUploadOptionSelected(t.type)
		}, t.label))
	});
}
var H4 = {
	wrapper: "_wrapper_qrosm_8",
	headerActions: "_headerActions_qrosm_12",
	collapse: "_collapse_qrosm_17",
	collapsed: "_collapsed_qrosm_21",
	heading: "_heading_qrosm_31",
	list: "_list_qrosm_37",
	card: "_card_qrosm_49",
	thumbnail: "_thumbnail_qrosm_58",
	thumbnailImage: "_thumbnailImage_qrosm_78",
	thumbnailLogo: "_thumbnailLogo_qrosm_92",
	text: "_text_qrosm_98",
	title: "_title_qrosm_104",
	host: "_host_qrosm_105",
	limitToggle: "_limitToggle_qrosm_128",
	removePreview: "_removePreview_qrosm_134",
	clearAll: "_clearAll_qrosm_140"
}, U4 = 3;
function W4(e) {
	try {
		return new URL(e).hostname.toLowerCase().replace(/^www\./, "");
	} catch {
		return e;
	}
}
function G4({ entry: e }) {
	switch (e.status) {
		case "loading": return /* @__PURE__ */ w(B, {
			align: "center",
			justify: "center",
			className: H4.thumbnail,
			children: /* @__PURE__ */ w(he, {})
		});
		case "loaded": {
			let { image: t, siteIcon: n } = e.preview;
			if (t?.imageThumb) return /* @__PURE__ */ w(B, {
				align: "center",
				justify: "center",
				className: (0, R.default)(H4.thumbnail, H4.thumbnailImage),
				children: /* @__PURE__ */ w("img", {
					src: t.imageThumb,
					alt: t.alt ?? ""
				})
			});
			if (n) return /* @__PURE__ */ w(B, {
				align: "center",
				justify: "center",
				className: (0, R.default)(H4.thumbnail, H4.thumbnailLogo),
				children: /* @__PURE__ */ w("img", {
					src: n,
					alt: ""
				})
			});
			break;
		}
	}
	return /* @__PURE__ */ w(B, {
		align: "center",
		justify: "center",
		className: H4.thumbnail,
		children: /* @__PURE__ */ w(o2, { "aria-hidden": !0 })
	});
}
function K4({ entry: e, removePreview: t, removeButtonRef: n }) {
	let { translate: r } = z(), i = u(() => {
		t?.(e.matched_url);
	}, [t, e.matched_url]), a = W4(e.matched_url), o, s = a, c = !1;
	switch (e.status) {
		case "loaded":
			o = e.preview.title, c = e.preview.showTooltipOnLink;
			break;
		case "loading":
			o = r("composer|url_preview|loading");
			break;
		case "failed": o = a, s = r("composer|url_preview|failed");
	}
	let l = e.status === "loaded" ? e.preview.title : a, d = /* @__PURE__ */ w(N, {
		as: "a",
		type: "body",
		weight: "semibold",
		size: "md",
		className: H4.title,
		href: e.matched_url,
		target: "_blank",
		rel: "noreferrer noopener",
		children: o
	});
	return /* @__PURE__ */ T(B, {
		as: "li",
		align: "stretch",
		className: H4.card,
		children: [
			/* @__PURE__ */ w(G4, { entry: e }),
			/* @__PURE__ */ T(B, {
				direction: "column",
				align: "stretch",
				justify: "center",
				className: H4.text,
				children: [c ? /* @__PURE__ */ w(P, {
					label: e.matched_url,
					children: d
				}) : d, /* @__PURE__ */ w(N, {
					as: "span",
					size: "sm",
					className: H4.host,
					children: s
				})]
			}),
			t && /* @__PURE__ */ w(j, {
				ref: n,
				size: "28px",
				onClick: i,
				className: H4.removePreview,
				"aria-label": `${r("composer|url_preview|remove")} ${l}`,
				children: /* @__PURE__ */ w(fy, { "aria-hidden": !0 })
			})
		]
	});
}
function q4({ vm: e, className: t, removePreview: n, onAllRemoved: r, collapsed: i = !1, toggleCollapsed: a, togglePreviewLimit: o }) {
	let { translate: s } = z(), { entries: c, showAllPreviews: l = !1 } = V(e), d = p(), m = _(() => c.filter((e) => e.include), [c]), h = y(/* @__PURE__ */ new Map()), g = y(m.map((e) => e.matched_url));
	f(() => {
		let e = g.current, t = m.map((e) => e.matched_url);
		g.current = t;
		let n = e.findIndex((e) => !t.includes(e));
		if (n === -1 || document.activeElement && document.activeElement !== document.body) return;
		if (t.length === 0) {
			r?.();
			return;
		}
		let i = t[Math.min(n, t.length - 1)];
		h.current.get(i)?.focus();
	}, [m, r]);
	let v = u(() => {
		m.forEach((e) => n?.(e.matched_url));
	}, [m, n]);
	if (m.length === 0) return null;
	let b = o !== void 0 && m.length > 3, x = b && !l ? m.slice(0, 3) : m;
	return /* @__PURE__ */ T(B, {
		direction: "column",
		align: "stretch",
		gap: "var(--cpd-space-2x)",
		className: (0, R.default)(H4.wrapper, t),
		children: [
			/* @__PURE__ */ T(B, {
				align: "center",
				justify: "space-between",
				gap: "var(--cpd-space-4x)",
				children: [/* @__PURE__ */ w(N, {
					as: "div",
					size: "sm",
					weight: "semibold",
					className: H4.heading,
					children: s("composer|url_preview|n_links", { count: m.length })
				}), (n || a) && /* @__PURE__ */ T(B, {
					align: "center",
					gap: "var(--cpd-space-2x)",
					className: H4.headerActions,
					children: [n && /* @__PURE__ */ w(N, {
						as: "button",
						type: "button",
						size: "sm",
						weight: "medium",
						className: H4.clearAll,
						onClick: v,
						children: s("composer|url_preview|clear_all")
					}), a && /* @__PURE__ */ w(j, {
						size: "28px",
						className: (0, R.default)(H4.collapse, { [H4.collapsed]: i }),
						onClick: a,
						"aria-expanded": !i,
						"aria-controls": d,
						"aria-label": s(i ? "composer|url_preview|expand" : "composer|url_preview|collapse"),
						children: /* @__PURE__ */ w(iy, { "aria-hidden": !0 })
					})]
				})]
			}),
			/* @__PURE__ */ w(B, {
				as: "ul",
				direction: "column",
				align: "stretch",
				gap: "var(--cpd-space-2x)",
				id: d,
				className: H4.list,
				hidden: i,
				children: x.map((e) => /* @__PURE__ */ w(K4, {
					entry: e,
					removePreview: n,
					removeButtonRef: (t) => {
						t ? h.current.set(e.matched_url, t) : h.current.delete(e.matched_url);
					}
				}, e.matched_url))
			}),
			b && !i && /* @__PURE__ */ w(k, {
				className: H4.limitToggle,
				kind: "tertiary",
				size: "md",
				onClick: o,
				children: l ? s("composer|url_preview|show_fewer") : s("composer|url_preview|show_n_more", { count: m.length - 3 })
			})
		]
	});
}
// src/crypto/SasEmoji/SasEmojiTranslate.ts
var J4 = new Map((/* @__PURE__ */ JSON.parse("[{\"number\":0,\"emoji\":\"🐶\",\"description\":\"Dog\",\"unicode\":\"U+1F436\",\"translated_descriptions\":{\"ar\":\"كلب\",\"bg\":\"Куче\",\"ca\":\"Gos\",\"cs\":\"Pes\",\"de\":\"Hund\",\"eo\":\"Hundo\",\"es\":\"Perro\",\"et\":\"Koer\",\"fa\":\"سگ\",\"fi\":\"Koira\",\"fr\":\"Chien\",\"hr\":\"pas\",\"hu\":\"Kutya\",\"id\":\"Anjing\",\"it\":\"Cane\",\"ja\":\"犬\",\"nb_NO\":\"Hund\",\"nl\":\"Hond\",\"pt\":\"Cão\",\"pt_BR\":\"Cachorro\",\"ru\":\"Собака\",\"si\":\"බල්ලා\",\"sk\":\"Pes\",\"sq\":\"Qen\",\"sr\":\"пас\",\"sv\":\"Hund\",\"szl\":null,\"tzm\":\"Aydi\",\"uk\":\"Пес\",\"vi\":\"Chó\",\"zh_Hans\":\"狗\",\"zh_Hant\":\"狗\"}},{\"number\":1,\"emoji\":\"🐱\",\"description\":\"Cat\",\"unicode\":\"U+1F431\",\"translated_descriptions\":{\"ar\":\"هِرَّة\",\"bg\":\"Котка\",\"ca\":\"Gat\",\"cs\":\"Kočka\",\"de\":\"Katze\",\"eo\":\"Kato\",\"es\":\"Gato\",\"et\":\"Kass\",\"fa\":\"گربه\",\"fi\":\"Kissa\",\"fr\":\"Chat\",\"hr\":\"mačka\",\"hu\":\"Macska\",\"id\":\"Kucing\",\"it\":\"Gatto\",\"ja\":\"猫\",\"nb_NO\":\"Katt\",\"nl\":\"Kat\",\"pt\":\"Gato\",\"pt_BR\":\"Gato\",\"ru\":\"Кошка\",\"si\":\"පූසා\",\"sk\":\"Mačka\",\"sq\":\"Mace\",\"sr\":\"мачка\",\"sv\":\"Katt\",\"szl\":null,\"tzm\":\"Amuc\",\"uk\":\"Кіт\",\"vi\":\"Mèo\",\"zh_Hans\":\"猫\",\"zh_Hant\":\"貓\"}},{\"number\":2,\"emoji\":\"🦁\",\"description\":\"Lion\",\"unicode\":\"U+1F981\",\"translated_descriptions\":{\"ar\":\"أَسَد\",\"bg\":\"Лъв\",\"ca\":\"Lleó\",\"cs\":\"Lev\",\"de\":\"Löwe\",\"eo\":\"Leono\",\"es\":\"León\",\"et\":\"Lõvi\",\"fa\":\"شیر\",\"fi\":\"Leijona\",\"fr\":\"Lion\",\"hr\":\"lav\",\"hu\":\"Oroszlán\",\"id\":\"Singa\",\"it\":\"Leone\",\"ja\":\"ライオン\",\"nb_NO\":\"Løve\",\"nl\":\"Leeuw\",\"pt\":\"Leão\",\"pt_BR\":\"Leão\",\"ru\":\"Лев\",\"si\":\"සිංහයා\",\"sk\":\"Lev\",\"sq\":\"Luan\",\"sr\":\"лав\",\"sv\":\"Lejon\",\"szl\":null,\"tzm\":\"Izem\",\"uk\":\"Лев\",\"vi\":\"Sư tử\",\"zh_Hans\":\"狮子\",\"zh_Hant\":\"獅子\"}},{\"number\":3,\"emoji\":\"🐎\",\"description\":\"Horse\",\"unicode\":\"U+1F40E\",\"translated_descriptions\":{\"ar\":\"حِصَان\",\"bg\":\"Кон\",\"ca\":\"Cavall\",\"cs\":\"Kůň\",\"de\":\"Pferd\",\"eo\":\"Ĉevalo\",\"es\":\"Caballo\",\"et\":\"Hobune\",\"fa\":\"اسب\",\"fi\":\"Hevonen\",\"fr\":\"Cheval\",\"hr\":\"konj\",\"hu\":\"Ló\",\"id\":\"Kuda\",\"it\":\"Cavallo\",\"ja\":\"馬\",\"nb_NO\":\"Hest\",\"nl\":\"Paard\",\"pt\":\"Cavalo\",\"pt_BR\":\"Cavalo\",\"ru\":\"Лошадь\",\"si\":\"අශ්වයා\",\"sk\":\"Kôň\",\"sq\":\"Kalë\",\"sr\":\"коњ\",\"sv\":\"Häst\",\"szl\":null,\"tzm\":\"Ayyis\",\"uk\":\"Кінь\",\"vi\":\"Ngựa\",\"zh_Hans\":\"马\",\"zh_Hant\":\"馬\"}},{\"number\":4,\"emoji\":\"🦄\",\"description\":\"Unicorn\",\"unicode\":\"U+1F984\",\"translated_descriptions\":{\"ar\":\"حصان وحيد القرن\",\"bg\":\"Еднорог\",\"ca\":\"Unicorn\",\"cs\":\"Jednorožec\",\"de\":\"Einhorn\",\"eo\":\"Unukorno\",\"es\":\"Unicornio\",\"et\":\"Ükssarvik\",\"fa\":\"تک شاخ\",\"fi\":\"Yksisarvinen\",\"fr\":\"Licorne\",\"hr\":\"jednorog\",\"hu\":\"Egyszarvú\",\"id\":\"Unicorn\",\"it\":\"Unicorno\",\"ja\":\"ユニコーン\",\"nb_NO\":\"Enhjørning\",\"nl\":\"Eenhoorn\",\"pt\":\"Unicórnio\",\"pt_BR\":\"Unicórnio\",\"ru\":\"Единорог\",\"si\":null,\"sk\":\"Jednorožec\",\"sq\":\"Njëbrirësh\",\"sr\":\"једнорог\",\"sv\":\"Enhörning\",\"szl\":null,\"tzm\":null,\"uk\":\"Єдиноріг\",\"vi\":\"Kỳ lân\",\"zh_Hans\":\"独角兽\",\"zh_Hant\":\"獨角獸\"}},{\"number\":5,\"emoji\":\"🐷\",\"description\":\"Pig\",\"unicode\":\"U+1F437\",\"translated_descriptions\":{\"ar\":\"خِنزِير\",\"bg\":\"Прасе\",\"ca\":\"Porc\",\"cs\":\"Prase\",\"de\":\"Schwein\",\"eo\":\"Porko\",\"es\":\"Cerdo\",\"et\":\"Siga\",\"fa\":\"خوک\",\"fi\":\"Sika\",\"fr\":\"Cochon\",\"hr\":\"svinja\",\"hu\":\"Malac\",\"id\":\"Babi\",\"it\":\"Maiale\",\"ja\":\"ブタ\",\"nb_NO\":\"Gris\",\"nl\":\"Varken\",\"pt\":\"Porco\",\"pt_BR\":\"Porco\",\"ru\":\"Свинья\",\"si\":null,\"sk\":\"Prasa\",\"sq\":\"Derr\",\"sr\":\"прасе\",\"sv\":\"Gris\",\"szl\":null,\"tzm\":\"Ilef\",\"uk\":\"Свиня\",\"vi\":\"Heo\",\"zh_Hans\":\"猪\",\"zh_Hant\":\"豬\"}},{\"number\":6,\"emoji\":\"🐘\",\"description\":\"Elephant\",\"unicode\":\"U+1F418\",\"translated_descriptions\":{\"ar\":\"فِيل\",\"bg\":\"Слон\",\"ca\":\"Elefant\",\"cs\":\"Slon\",\"de\":\"Elefant\",\"eo\":\"Elefanto\",\"es\":\"Elefante\",\"et\":\"Elevant\",\"fa\":\"فیل\",\"fi\":\"Norsu\",\"fr\":\"Éléphant\",\"hr\":\"slon\",\"hu\":\"Elefánt\",\"id\":\"Gajah\",\"it\":\"Elefante\",\"ja\":\"ゾウ\",\"nb_NO\":\"Elefant\",\"nl\":\"Olifant\",\"pt\":\"Elefante\",\"pt_BR\":\"Elefante\",\"ru\":\"Слон\",\"si\":null,\"sk\":\"Slon\",\"sq\":\"Elefant\",\"sr\":\"слон\",\"sv\":\"Elefant\",\"szl\":null,\"tzm\":\"Ilu\",\"uk\":\"Слон\",\"vi\":\"Voi\",\"zh_Hans\":\"大象\",\"zh_Hant\":\"大象\"}},{\"number\":7,\"emoji\":\"🐰\",\"description\":\"Rabbit\",\"unicode\":\"U+1F430\",\"translated_descriptions\":{\"ar\":\"أَرنَب\",\"bg\":\"Заек\",\"ca\":\"Conill\",\"cs\":\"Králík\",\"de\":\"Hase\",\"eo\":\"Kuniklo\",\"es\":\"Conejo\",\"et\":\"Jänes\",\"fa\":\"خرگوش\",\"fi\":\"Kani\",\"fr\":\"Lapin\",\"hr\":\"zec\",\"hu\":\"Nyúl\",\"id\":\"Kelinci\",\"it\":\"Coniglio\",\"ja\":\"うさぎ\",\"nb_NO\":\"Kanin\",\"nl\":\"Konijn\",\"pt\":\"Coelho\",\"pt_BR\":\"Coelho\",\"ru\":\"Кролик\",\"si\":null,\"sk\":\"Zajac\",\"sq\":\"Lepur\",\"sr\":\"зец\",\"sv\":\"Kanin\",\"szl\":null,\"tzm\":\"Agnin\",\"uk\":\"Кріль\",\"vi\":\"Thỏ\",\"zh_Hans\":\"兔子\",\"zh_Hant\":\"兔子\"}},{\"number\":8,\"emoji\":\"🐼\",\"description\":\"Panda\",\"unicode\":\"U+1F43C\",\"translated_descriptions\":{\"ar\":\"باندَا\",\"bg\":\"Панда\",\"ca\":\"Panda\",\"cs\":\"Panda\",\"de\":\"Panda\",\"eo\":\"Pando\",\"es\":\"Panda\",\"et\":\"Panda\",\"fa\":\"پاندا\",\"fi\":\"Panda\",\"fr\":\"Panda\",\"hr\":\"panda\",\"hu\":\"Panda\",\"id\":\"Panda\",\"it\":\"Panda\",\"ja\":\"パンダ\",\"nb_NO\":\"Panda\",\"nl\":\"Panda\",\"pt\":\"Panda\",\"pt_BR\":\"Panda\",\"ru\":\"Панда\",\"si\":null,\"sk\":\"Panda\",\"sq\":\"Panda\",\"sr\":\"панда\",\"sv\":\"Panda\",\"szl\":null,\"tzm\":null,\"uk\":\"Панда\",\"vi\":\"Gấu trúc\",\"zh_Hans\":\"熊猫\",\"zh_Hant\":\"熊貓\"}},{\"number\":9,\"emoji\":\"🐓\",\"description\":\"Rooster\",\"unicode\":\"U+1F413\",\"translated_descriptions\":{\"ar\":\"دِيك\",\"bg\":\"Петел\",\"ca\":\"Gall\",\"cs\":\"Kohout\",\"de\":\"Hahn\",\"eo\":\"Virkoko\",\"es\":\"Gallo\",\"et\":\"Kukk\",\"fa\":\"خروس\",\"fi\":\"Kukko\",\"fr\":\"Coq\",\"hr\":\"kokot\",\"hu\":\"Kakas\",\"id\":\"Ayam\",\"it\":\"Gallo\",\"ja\":\"ニワトリ\",\"nb_NO\":\"Hane\",\"nl\":\"Haan\",\"pt\":\"Galo\",\"pt_BR\":\"Galo\",\"ru\":\"Петух\",\"si\":null,\"sk\":\"Kohút\",\"sq\":\"Këndes\",\"sr\":\"петао\",\"sv\":\"Tupp\",\"szl\":null,\"tzm\":\"Ayaẓiḍ\",\"uk\":\"Когут\",\"vi\":\"Gà trống\",\"zh_Hans\":\"公鸡\",\"zh_Hant\":\"公雞\"}},{\"number\":10,\"emoji\":\"🐧\",\"description\":\"Penguin\",\"unicode\":\"U+1F427\",\"translated_descriptions\":{\"ar\":\"بطريق\",\"bg\":\"Пингвин\",\"ca\":\"Pingüí\",\"cs\":\"Tučňák\",\"de\":\"Pinguin\",\"eo\":\"Pingveno\",\"es\":\"Pingüino\",\"et\":\"Pingviin\",\"fa\":\"پنگوئن\",\"fi\":\"Pingviini\",\"fr\":\"Manchot\",\"hr\":\"pingvin\",\"hu\":\"Pingvin\",\"id\":\"Penguin\",\"it\":\"Pinguino\",\"ja\":\"ペンギン\",\"nb_NO\":\"Pingvin\",\"nl\":\"Pinguïn\",\"pt\":\"Pinguim\",\"pt_BR\":\"Pinguim\",\"ru\":\"Пингвин\",\"si\":null,\"sk\":\"Tučniak\",\"sq\":\"Pinguin\",\"sr\":\"пингвин\",\"sv\":\"Pingvin\",\"szl\":null,\"tzm\":null,\"uk\":\"Пінгвін\",\"vi\":\"Chim cánh cụt\",\"zh_Hans\":\"企鹅\",\"zh_Hant\":\"企鵝\"}},{\"number\":11,\"emoji\":\"🐢\",\"description\":\"Turtle\",\"unicode\":\"U+1F422\",\"translated_descriptions\":{\"ar\":\"سُلحفاة\",\"bg\":\"Костенурка\",\"ca\":\"Tortuga\",\"cs\":\"Želva\",\"de\":\"Schildkröte\",\"eo\":\"Testudo\",\"es\":\"Tortuga\",\"et\":\"Kilpkonn\",\"fa\":\"لاک‌پشت\",\"fi\":\"Kilpikonna\",\"fr\":\"Tortue\",\"hr\":\"kornjača\",\"hu\":\"Teknős\",\"id\":\"Kura-Kura\",\"it\":\"Tartaruga\",\"ja\":\"亀\",\"nb_NO\":\"Skilpadde\",\"nl\":\"Schildpad\",\"pt\":\"Tartaruga\",\"pt_BR\":\"Tartaruga\",\"ru\":\"Черепаха\",\"si\":null,\"sk\":\"Korytnačka\",\"sq\":\"Breshkë\",\"sr\":\"корњача\",\"sv\":\"Sköldpadda\",\"szl\":null,\"tzm\":\"Ifker\",\"uk\":\"Черепаха\",\"vi\":\"Rùa\",\"zh_Hans\":\"乌龟\",\"zh_Hant\":\"烏龜\"}},{\"number\":12,\"emoji\":\"🐟\",\"description\":\"Fish\",\"unicode\":\"U+1F41F\",\"translated_descriptions\":{\"ar\":\"سَمَكة\",\"bg\":\"Риба\",\"ca\":\"Peix\",\"cs\":\"Ryba\",\"de\":\"Fisch\",\"eo\":\"Fiŝo\",\"es\":\"Pez\",\"et\":\"Kala\",\"fa\":\"ماهی\",\"fi\":\"Kala\",\"fr\":\"Poisson\",\"hr\":\"riba\",\"hu\":\"Hal\",\"id\":\"Ikan\",\"it\":\"Pesce\",\"ja\":\"魚\",\"nb_NO\":\"Fisk\",\"nl\":\"Vis\",\"pt\":\"Peixe\",\"pt_BR\":\"Peixe\",\"ru\":\"Рыба\",\"si\":null,\"sk\":\"Ryba\",\"sq\":\"Peshk\",\"sr\":\"риба\",\"sv\":\"Fisk\",\"szl\":null,\"tzm\":\"Aselm\",\"uk\":\"Риба\",\"vi\":\"Cá\",\"zh_Hans\":\"鱼\",\"zh_Hant\":\"魚\"}},{\"number\":13,\"emoji\":\"🐙\",\"description\":\"Octopus\",\"unicode\":\"U+1F419\",\"translated_descriptions\":{\"ar\":\"أُخطُبُوط\",\"bg\":\"Октопод\",\"ca\":\"Pop\",\"cs\":\"Chobotnice\",\"de\":\"Oktopus\",\"eo\":\"Polpo\",\"es\":\"Pulpo\",\"et\":\"Kaheksajalg\",\"fa\":\"اختاپوس\",\"fi\":\"Tursas\",\"fr\":\"Poulpe\",\"hr\":\"hobotnica\",\"hu\":\"Polip\",\"id\":\"Gurita\",\"it\":\"Polpo\",\"ja\":\"たこ\",\"nb_NO\":\"Blekksprut\",\"nl\":\"Octopus\",\"pt\":\"Polvo\",\"pt_BR\":\"Polvo\",\"ru\":\"Осьминог\",\"si\":null,\"sk\":\"Chobotnica\",\"sq\":\"Oktapod\",\"sr\":\"октопод\",\"sv\":\"Bläckfisk\",\"szl\":null,\"tzm\":null,\"uk\":\"Восьминіг\",\"vi\":\"Bạch tuộc\",\"zh_Hans\":\"章鱼\",\"zh_Hant\":\"章魚\"}},{\"number\":14,\"emoji\":\"🦋\",\"description\":\"Butterfly\",\"unicode\":\"U+1F98B\",\"translated_descriptions\":{\"ar\":\"فَرَاشَة\",\"bg\":\"Пеперуда\",\"ca\":\"Papallona\",\"cs\":\"Motýl\",\"de\":\"Schmetterling\",\"eo\":\"Papilio\",\"es\":\"Mariposa\",\"et\":\"Liblikas\",\"fa\":\"پروانه\",\"fi\":\"Perhonen\",\"fr\":\"Papillon\",\"hr\":\"leptir\",\"hu\":\"Pillangó\",\"id\":\"Kupu-Kupu\",\"it\":\"Farfalla\",\"ja\":\"ちょうちょ\",\"nb_NO\":\"Sommerfugl\",\"nl\":\"Vlinder\",\"pt\":\"Borboleta\",\"pt_BR\":\"Borboleta\",\"ru\":\"Бабочка\",\"si\":null,\"sk\":\"Motýľ\",\"sq\":\"Flutur\",\"sr\":\"лептир\",\"sv\":\"Fjäril\",\"szl\":null,\"tzm\":null,\"uk\":\"Метелик\",\"vi\":\"Bướm\",\"zh_Hans\":\"蝴蝶\",\"zh_Hant\":\"蝴蝶\"}},{\"number\":15,\"emoji\":\"🌷\",\"description\":\"Flower\",\"unicode\":\"U+1F337\",\"translated_descriptions\":{\"ar\":\"زَهرَة\",\"bg\":\"Цвете\",\"ca\":\"Flor\",\"cs\":\"Květina\",\"de\":\"Blume\",\"eo\":\"Floro\",\"es\":\"Flor\",\"et\":\"Lill\",\"fa\":\"گل\",\"fi\":\"Kukka\",\"fr\":\"Fleur\",\"hr\":\"svijet\",\"hu\":\"Virág\",\"id\":\"Bunga\",\"it\":\"Fiore\",\"ja\":\"花\",\"nb_NO\":\"Blomst\",\"nl\":\"Bloem\",\"pt\":\"Flor\",\"pt_BR\":\"Flor\",\"ru\":\"Цветок\",\"si\":null,\"sk\":\"Kvet\",\"sq\":\"Lule\",\"sr\":\"цвет\",\"sv\":\"Blomma\",\"szl\":null,\"tzm\":null,\"uk\":\"Квітка\",\"vi\":\"Hoa\",\"zh_Hans\":\"花\",\"zh_Hant\":\"花\"}},{\"number\":16,\"emoji\":\"🌳\",\"description\":\"Tree\",\"unicode\":\"U+1F333\",\"translated_descriptions\":{\"ar\":\"شَجَرَة\",\"bg\":\"Дърво\",\"ca\":\"Arbre\",\"cs\":\"Strom\",\"de\":\"Baum\",\"eo\":\"Arbo\",\"es\":\"Árbol\",\"et\":\"Puu\",\"fa\":\"درخت\",\"fi\":\"Puu\",\"fr\":\"Arbre\",\"hr\":\"drvo\",\"hu\":\"Fa\",\"id\":\"Pohon\",\"it\":\"Albero\",\"ja\":\"木\",\"nb_NO\":\"Tre\",\"nl\":\"Boom\",\"pt\":\"Árvore\",\"pt_BR\":\"Árvore\",\"ru\":\"Дерево\",\"si\":null,\"sk\":\"Strom\",\"sq\":\"Pemë\",\"sr\":\"дрво\",\"sv\":\"Träd\",\"szl\":null,\"tzm\":\"Aseklu\",\"uk\":\"Дерево\",\"vi\":\"Cây\",\"zh_Hans\":\"树\",\"zh_Hant\":\"樹\"}},{\"number\":17,\"emoji\":\"🌵\",\"description\":\"Cactus\",\"unicode\":\"U+1F335\",\"translated_descriptions\":{\"ar\":\"صبار\",\"bg\":\"Кактус\",\"ca\":\"Cactus\",\"cs\":\"Kaktus\",\"de\":\"Kaktus\",\"eo\":\"Kakto\",\"es\":\"Cactus\",\"et\":\"Kaktus\",\"fa\":\"کاکتوس\",\"fi\":\"Kaktus\",\"fr\":\"Cactus\",\"hr\":\"kaktus\",\"hu\":\"Kaktusz\",\"id\":\"Kaktus\",\"it\":\"Cactus\",\"ja\":\"サボテン\",\"nb_NO\":\"Kaktus\",\"nl\":\"Cactus\",\"pt\":\"Cato\",\"pt_BR\":\"Cacto\",\"ru\":\"Кактус\",\"si\":null,\"sk\":\"Kaktus\",\"sq\":\"Kaktus\",\"sr\":\"кактус\",\"sv\":\"Kaktus\",\"szl\":null,\"tzm\":null,\"uk\":\"Кактус\",\"vi\":\"Xương rồng\",\"zh_Hans\":\"仙人掌\",\"zh_Hant\":\"仙人掌\"}},{\"number\":18,\"emoji\":\"🍄\",\"description\":\"Mushroom\",\"unicode\":\"U+1F344\",\"translated_descriptions\":{\"ar\":\"فُطر\",\"bg\":\"Гъба\",\"ca\":\"Bolet\",\"cs\":\"Houba\",\"de\":\"Pilz\",\"eo\":\"Fungo\",\"es\":\"Seta\",\"et\":\"Seen\",\"fa\":\"قارچ\",\"fi\":\"Sieni\",\"fr\":\"Champignon\",\"hr\":\"gljiva\",\"hu\":\"Gomba\",\"id\":\"Jamur\",\"it\":\"Fungo\",\"ja\":\"きのこ\",\"nb_NO\":\"Sopp\",\"nl\":\"Paddenstoel\",\"pt\":\"Cogumelo\",\"pt_BR\":\"Cogumelo\",\"ru\":\"Гриб\",\"si\":null,\"sk\":\"Huba\",\"sq\":\"Kërpudhë\",\"sr\":\"печурка\",\"sv\":\"Svamp\",\"szl\":null,\"tzm\":\"Agursel\",\"uk\":\"Гриб\",\"vi\":\"Nấm\",\"zh_Hans\":\"蘑菇\",\"zh_Hant\":\"蘑菇\"}},{\"number\":19,\"emoji\":\"🌏\",\"description\":\"Globe\",\"unicode\":\"U+1F30F\",\"translated_descriptions\":{\"ar\":\"كُرَةٌ أرضِيَّة\",\"bg\":\"Глобус\",\"ca\":\"Globus terraqüi\",\"cs\":\"Zeměkoule\",\"de\":\"Globus\",\"eo\":\"Globo\",\"es\":\"Globo\",\"et\":\"Maakera\",\"fa\":\"زمین\",\"fi\":\"Maapallo\",\"fr\":\"Globe\",\"hr\":\"Globus\",\"hu\":\"Földgömb\",\"id\":\"Bola Dunia\",\"it\":\"Globo\",\"ja\":\"地球\",\"nb_NO\":\"Globus\",\"nl\":\"Wereldbol\",\"pt\":\"Globo\",\"pt_BR\":\"Globo\",\"ru\":\"Глобус\",\"si\":null,\"sk\":\"Zemeguľa\",\"sq\":\"Rruzull\",\"sr\":\"глобус\",\"sv\":\"Jordklot\",\"szl\":null,\"tzm\":null,\"uk\":\"Глобус\",\"vi\":\"Địa cầu\",\"zh_Hans\":\"地球\",\"zh_Hant\":\"地球\"}},{\"number\":20,\"emoji\":\"🌙\",\"description\":\"Moon\",\"unicode\":\"U+1F319\",\"translated_descriptions\":{\"ar\":\"قَمَر\",\"bg\":\"Луна\",\"ca\":\"Lluna\",\"cs\":\"Měsíc\",\"de\":\"Mond\",\"eo\":\"Luno\",\"es\":\"Luna\",\"et\":\"Kuu\",\"fa\":\"ماه\",\"fi\":\"Kuu\",\"fr\":\"Lune\",\"hr\":\"mjesec\",\"hu\":\"Hold\",\"id\":\"Bulan\",\"it\":\"Luna\",\"ja\":\"月\",\"nb_NO\":\"Måne\",\"nl\":\"Maan\",\"pt\":\"Lua\",\"pt_BR\":\"Lua\",\"ru\":\"Луна\",\"si\":null,\"sk\":\"Mesiac\",\"sq\":\"Hënë\",\"sr\":\"месец\",\"sv\":\"Måne\",\"szl\":null,\"tzm\":\"Ayyur\",\"uk\":\"Місяць\",\"vi\":\"Mặt trăng\",\"zh_Hans\":\"月亮\",\"zh_Hant\":\"月亮\"}},{\"number\":21,\"emoji\":\"☁️\",\"description\":\"Cloud\",\"unicode\":\"U+2601U+FE0F\",\"translated_descriptions\":{\"ar\":\"سَحابَة\",\"bg\":\"Облак\",\"ca\":\"Núvol\",\"cs\":\"Mrak\",\"de\":\"Wolke\",\"eo\":\"Nubo\",\"es\":\"Nube\",\"et\":\"Pilv\",\"fa\":\"ابر\",\"fi\":\"Pilvi\",\"fr\":\"Nuage\",\"hr\":\"oblak\",\"hu\":\"Felhő\",\"id\":\"Awan\",\"it\":\"Nuvola\",\"ja\":\"雲\",\"nb_NO\":\"Sky\",\"nl\":\"Wolk\",\"pt\":\"Nuvem\",\"pt_BR\":\"Nuvem\",\"ru\":\"Облако\",\"si\":null,\"sk\":\"Oblak\",\"sq\":\"Re\",\"sr\":\"облак\",\"sv\":\"Moln\",\"szl\":null,\"tzm\":null,\"uk\":\"Хмара\",\"vi\":\"Mây\",\"zh_Hans\":\"云\",\"zh_Hant\":\"雲朵\"}},{\"number\":22,\"emoji\":\"🔥\",\"description\":\"Fire\",\"unicode\":\"U+1F525\",\"translated_descriptions\":{\"ar\":\"نار\",\"bg\":\"Огън\",\"ca\":\"Foc\",\"cs\":\"Oheň\",\"de\":\"Feuer\",\"eo\":\"Fajro\",\"es\":\"Fuego\",\"et\":\"Tuli\",\"fa\":\"آتش\",\"fi\":\"Tuli\",\"fr\":\"Feu\",\"hr\":\"vatra\",\"hu\":\"Tűz\",\"id\":\"Api\",\"it\":\"Fuoco\",\"ja\":\"炎\",\"nb_NO\":\"Flamme\",\"nl\":\"Vuur\",\"pt\":\"Fogo\",\"pt_BR\":\"Fogo\",\"ru\":\"Огонь\",\"si\":null,\"sk\":\"Oheň\",\"sq\":\"Zjarr\",\"sr\":\"ватра\",\"sv\":\"Eld\",\"szl\":null,\"tzm\":\"Timessi\",\"uk\":\"Вогонь\",\"vi\":\"Lửa\",\"zh_Hans\":\"火\",\"zh_Hant\":\"火\"}},{\"number\":23,\"emoji\":\"🍌\",\"description\":\"Banana\",\"unicode\":\"U+1F34C\",\"translated_descriptions\":{\"ar\":\"مَوزَة\",\"bg\":\"Банан\",\"ca\":\"Plàtan\",\"cs\":\"Banán\",\"de\":\"Banane\",\"eo\":\"Banano\",\"es\":\"Plátano\",\"et\":\"Banaan\",\"fa\":\"موز\",\"fi\":\"Banaani\",\"fr\":\"Banane\",\"hr\":\"banana\",\"hu\":\"Banán\",\"id\":\"Pisang\",\"it\":\"Banana\",\"ja\":\"バナナ\",\"nb_NO\":\"Banan\",\"nl\":\"Banaan\",\"pt\":\"Banana\",\"pt_BR\":\"Banana\",\"ru\":\"Банан\",\"si\":null,\"sk\":\"Banán\",\"sq\":\"Banane\",\"sr\":\"банана\",\"sv\":\"Banan\",\"szl\":null,\"tzm\":\"Tabanant\",\"uk\":\"Банан\",\"vi\":\"Chuối\",\"zh_Hans\":\"香蕉\",\"zh_Hant\":\"香蕉\"}},{\"number\":24,\"emoji\":\"🍎\",\"description\":\"Apple\",\"unicode\":\"U+1F34E\",\"translated_descriptions\":{\"ar\":\"تُفَّاحَة\",\"bg\":\"Ябълка\",\"ca\":\"Poma\",\"cs\":\"Jablko\",\"de\":\"Apfel\",\"eo\":\"Pomo\",\"es\":\"Manzana\",\"et\":\"Õun\",\"fa\":\"سیب\",\"fi\":\"Omena\",\"fr\":\"Pomme\",\"hr\":\"jabuka\",\"hu\":\"Alma\",\"id\":\"Apel\",\"it\":\"Mela\",\"ja\":\"リンゴ\",\"nb_NO\":\"Eple\",\"nl\":\"Appel\",\"pt\":\"Maçã\",\"pt_BR\":\"Maçã\",\"ru\":\"Яблоко\",\"si\":null,\"sk\":\"Jablko\",\"sq\":\"Mollë\",\"sr\":\"јабука\",\"sv\":\"Äpple\",\"szl\":null,\"tzm\":\"Tadeffuyt\",\"uk\":\"Яблуко\",\"vi\":\"Táo\",\"zh_Hans\":\"苹果\",\"zh_Hant\":\"蘋果\"}},{\"number\":25,\"emoji\":\"🍓\",\"description\":\"Strawberry\",\"unicode\":\"U+1F353\",\"translated_descriptions\":{\"ar\":\"فَراوِلَة\",\"bg\":\"Ягода\",\"ca\":\"Maduixa\",\"cs\":\"Jahoda\",\"de\":\"Erdbeere\",\"eo\":\"Frago\",\"es\":\"Fresa\",\"et\":\"Maasikas\",\"fa\":\"توت فرنگی\",\"fi\":\"Mansikka\",\"fr\":\"Fraise\",\"hr\":\"jagoda\",\"hu\":\"Eper\",\"id\":\"Stroberi\",\"it\":\"Fragola\",\"ja\":\"いちご\",\"nb_NO\":\"Jordbær\",\"nl\":\"Aardbei\",\"pt\":\"Morango\",\"pt_BR\":\"Morango\",\"ru\":\"Клубника\",\"si\":null,\"sk\":\"Jahoda\",\"sq\":\"Luleshtrydhe\",\"sr\":\"јагода\",\"sv\":\"Jordgubbe\",\"szl\":null,\"tzm\":null,\"uk\":\"Полуниця\",\"vi\":\"Dâu tây\",\"zh_Hans\":\"草莓\",\"zh_Hant\":\"草莓\"}},{\"number\":26,\"emoji\":\"🌽\",\"description\":\"Corn\",\"unicode\":\"U+1F33D\",\"translated_descriptions\":{\"ar\":\"ذُرَة\",\"bg\":\"Царевица\",\"ca\":\"Blat de moro\",\"cs\":\"Kukuřice\",\"de\":\"Mais\",\"eo\":\"Maizo\",\"es\":\"Maíz\",\"et\":\"Mais\",\"fa\":\"ذرت\",\"fi\":\"Maissi\",\"fr\":\"Maïs\",\"hr\":\"kukuruza\",\"hu\":\"Kukorica\",\"id\":\"Jagung\",\"it\":\"Mais\",\"ja\":\"とうもろこし\",\"nb_NO\":\"Mais\",\"nl\":\"Maïs\",\"pt\":\"Milho\",\"pt_BR\":\"Milho\",\"ru\":\"Кукуруза\",\"si\":null,\"sk\":\"Kukurica\",\"sq\":\"Misër\",\"sr\":\"кукуруз\",\"sv\":\"Majs\",\"szl\":null,\"tzm\":null,\"uk\":\"Кукурудза\",\"vi\":\"Bắp\",\"zh_Hans\":\"玉米\",\"zh_Hant\":\"玉米\"}},{\"number\":27,\"emoji\":\"🍕\",\"description\":\"Pizza\",\"unicode\":\"U+1F355\",\"translated_descriptions\":{\"ar\":\"بِيتزا\",\"bg\":\"Пица\",\"ca\":\"Pizza\",\"cs\":\"Pizza\",\"de\":\"Pizza\",\"eo\":\"Pico\",\"es\":\"Pizza\",\"et\":\"Pitsa\",\"fa\":\"پیتزا\",\"fi\":\"Pizza\",\"fr\":\"Pizza\",\"hr\":\"pizza\",\"hu\":\"Pizza\",\"id\":\"Pizza\",\"it\":\"Pizza\",\"ja\":\"ピザ\",\"nb_NO\":\"Pizza\",\"nl\":\"Pizza\",\"pt\":\"Piza\",\"pt_BR\":\"Pizza\",\"ru\":\"Пицца\",\"si\":null,\"sk\":\"Pizza\",\"sq\":\"Picë\",\"sr\":\"пица\",\"sv\":\"Pizza\",\"szl\":null,\"tzm\":null,\"uk\":\"Піца\",\"vi\":\"Pizza\",\"zh_Hans\":\"披萨\",\"zh_Hant\":\"披薩\"}},{\"number\":28,\"emoji\":\"🎂\",\"description\":\"Cake\",\"unicode\":\"U+1F382\",\"translated_descriptions\":{\"ar\":\"كَعكَة\",\"bg\":\"Торта\",\"ca\":\"Pastís\",\"cs\":\"Dort\",\"de\":\"Kuchen\",\"eo\":\"Torto\",\"es\":\"Tarta\",\"et\":\"Kook\",\"fa\":\"کیک\",\"fi\":\"Kakku\",\"fr\":\"Gâteau\",\"hr\":\"torta\",\"hu\":\"Süti\",\"id\":\"Kue\",\"it\":\"Torta\",\"ja\":\"ケーキ\",\"nb_NO\":\"Kake\",\"nl\":\"Taart\",\"pt\":\"Bolo\",\"pt_BR\":\"Bolo\",\"ru\":\"Торт\",\"si\":null,\"sk\":\"Torta\",\"sq\":\"Tortë\",\"sr\":\"торта\",\"sv\":\"Tårta\",\"szl\":null,\"tzm\":null,\"uk\":\"Пиріг\",\"vi\":\"Bánh\",\"zh_Hans\":\"蛋糕\",\"zh_Hant\":\"蛋糕\"}},{\"number\":29,\"emoji\":\"❤️\",\"description\":\"Heart\",\"unicode\":\"U+2764U+FE0F\",\"translated_descriptions\":{\"ar\":\"قَلب\",\"bg\":\"Сърце\",\"ca\":\"Cor\",\"cs\":\"Srdce\",\"de\":\"Herz\",\"eo\":\"Koro\",\"es\":\"Corazón\",\"et\":\"Süda\",\"fa\":\"قلب\",\"fi\":\"Sydän\",\"fr\":\"Cœur\",\"hr\":\"srca\",\"hu\":\"Szív\",\"id\":\"Hati\",\"it\":\"Cuore\",\"ja\":\"ハート\",\"nb_NO\":\"Hjerte\",\"nl\":\"Hart\",\"pt\":\"Coração\",\"pt_BR\":\"Coração\",\"ru\":\"Сердце\",\"si\":null,\"sk\":\"Srdce\",\"sq\":\"Zemër\",\"sr\":\"срце\",\"sv\":\"Hjärta\",\"szl\":null,\"tzm\":\"Ul\",\"uk\":\"Серце\",\"vi\":\"Tim\",\"zh_Hans\":\"心\",\"zh_Hant\":\"愛心\"}},{\"number\":30,\"emoji\":\"😀\",\"description\":\"Smiley\",\"unicode\":\"U+1F600\",\"translated_descriptions\":{\"ar\":\"اِبتِسَامَة\",\"bg\":\"Усмивка\",\"ca\":\"Somrient\",\"cs\":\"Smajlík\",\"de\":\"Lächeln\",\"eo\":\"Rideto\",\"es\":\"Emoticono\",\"et\":\"Smaili\",\"fa\":\"خنده\",\"fi\":\"Hymynaama\",\"fr\":\"Sourire\",\"hr\":\"smajlića\",\"hu\":\"Mosoly\",\"id\":\"Senyuman\",\"it\":\"Faccina sorridente\",\"ja\":\"スマイル\",\"nb_NO\":\"Smilefjes\",\"nl\":\"Smiley\",\"pt\":\"Sorriso\",\"pt_BR\":\"Sorriso\",\"ru\":\"Улыбка\",\"si\":null,\"sk\":\"Smajlík\",\"sq\":\"Emotikon\",\"sr\":\"смајли\",\"sv\":\"Smiley\",\"szl\":null,\"tzm\":null,\"uk\":\"Посмішка\",\"vi\":\"Mặt cười\",\"zh_Hans\":\"笑脸\",\"zh_Hant\":\"笑臉\"}},{\"number\":31,\"emoji\":\"🤖\",\"description\":\"Robot\",\"unicode\":\"U+1F916\",\"translated_descriptions\":{\"ar\":\"رُوبُوت\",\"bg\":\"Робот\",\"ca\":\"Robot\",\"cs\":\"Robot\",\"de\":\"Roboter\",\"eo\":\"Roboto\",\"es\":\"Robot\",\"et\":\"Robot\",\"fa\":\"ربات\",\"fi\":\"Robotti\",\"fr\":\"Robot\",\"hr\":\"robot\",\"hu\":\"Robot\",\"id\":\"Robot\",\"it\":\"Robot\",\"ja\":\"ロボット\",\"nb_NO\":\"Robot\",\"nl\":\"Robot\",\"pt\":\"Robô\",\"pt_BR\":\"Robô\",\"ru\":\"Робот\",\"si\":null,\"sk\":\"Robot\",\"sq\":\"Robot\",\"sr\":\"робот\",\"sv\":\"Robot\",\"szl\":null,\"tzm\":\"Aṛubu\",\"uk\":\"Робот\",\"vi\":\"Rô-bô\",\"zh_Hans\":\"机器人\",\"zh_Hant\":\"機器人\"}},{\"number\":32,\"emoji\":\"🎩\",\"description\":\"Hat\",\"unicode\":\"U+1F3A9\",\"translated_descriptions\":{\"ar\":\"قُبَّعَة\",\"bg\":\"Шапка\",\"ca\":\"Barret\",\"cs\":\"Klobouk\",\"de\":\"Hut\",\"eo\":\"Ĉapelo\",\"es\":\"Sombrero\",\"et\":\"Kübar\",\"fa\":\"کلاه\",\"fi\":\"Hattu\",\"fr\":\"Chapeau\",\"hr\":\"kapa\",\"hu\":\"Kalap\",\"id\":\"Topi\",\"it\":\"Cappello\",\"ja\":\"帽子\",\"nb_NO\":\"Hatt\",\"nl\":\"Hoed\",\"pt\":\"Chapéu\",\"pt_BR\":\"Chapéu\",\"ru\":\"Шляпа\",\"si\":null,\"sk\":\"Klobúk\",\"sq\":\"Kapë\",\"sr\":\"шешир\",\"sv\":\"Hatt\",\"szl\":null,\"tzm\":\"Taraza\",\"uk\":\"Капелюх\",\"vi\":\"Mũ\",\"zh_Hans\":\"帽子\",\"zh_Hant\":\"帽子\"}},{\"number\":33,\"emoji\":\"👓\",\"description\":\"Glasses\",\"unicode\":\"U+1F453\",\"translated_descriptions\":{\"ar\":\"نَظَّارَة\",\"bg\":\"Очила\",\"ca\":\"Ulleres\",\"cs\":\"Brýle\",\"de\":\"Brille\",\"eo\":\"Okulvitroj\",\"es\":\"Gafas\",\"et\":\"Prillid\",\"fa\":\"عینک\",\"fi\":\"Silmälasit\",\"fr\":\"Lunettes\",\"hr\":\"naočale\",\"hu\":\"Szemüveg\",\"id\":\"Kacamata\",\"it\":\"Occhiali\",\"ja\":\"めがね\",\"nb_NO\":\"Briller\",\"nl\":\"Bril\",\"pt\":\"Óculos\",\"pt_BR\":\"Óculos\",\"ru\":\"Очки\",\"si\":null,\"sk\":\"Okuliare\",\"sq\":\"Syze\",\"sr\":\"наочаре\",\"sv\":\"Glasögon\",\"szl\":null,\"tzm\":null,\"uk\":\"Окуляри\",\"vi\":\"Kính mắt\",\"zh_Hans\":\"眼镜\",\"zh_Hant\":\"眼鏡\"}},{\"number\":34,\"emoji\":\"🔧\",\"description\":\"Spanner\",\"unicode\":\"U+1F527\",\"translated_descriptions\":{\"ar\":\"مِفتَاحُ رَبط\",\"bg\":\"Гаечен ключ\",\"ca\":\"Clau anglesa\",\"cs\":\"Klíč\",\"de\":\"Schraubenschlüssel\",\"eo\":\"Ŝraŭbŝlosilo\",\"es\":\"Llave inglesa\",\"et\":\"Mutrivõti\",\"fa\":\"آچار\",\"fi\":\"Kiintoavain\",\"fr\":\"Clé à molette\",\"hr\":\"ključ\",\"hu\":\"Csavarkulcs\",\"id\":\"Kunci Bengkel\",\"it\":\"Chiave inglese\",\"ja\":\"スパナ\",\"nb_NO\":\"Fastnøkkel\",\"nl\":\"Moersleutel\",\"pt\":\"Chave inglesa\",\"pt_BR\":\"Chave inglesa\",\"ru\":\"Ключ\",\"si\":null,\"sk\":\"Vidlicový kľúč\",\"sq\":\"Çelës\",\"sr\":\"кључ\",\"sv\":\"Skruvnyckel\",\"szl\":null,\"tzm\":null,\"uk\":\"Гайковий ключ\",\"vi\":\"Cờ-lê\",\"zh_Hans\":\"扳手\",\"zh_Hant\":\"扳手\"}},{\"number\":35,\"emoji\":\"🎅\",\"description\":\"Santa\",\"unicode\":\"U+1F385\",\"translated_descriptions\":{\"ar\":\"سانتا\",\"bg\":\"Дядо Коледа\",\"ca\":\"Pare Noél\",\"cs\":\"Mikuláš\",\"de\":\"Weihnachtsmann\",\"eo\":\"Kristnaska viro\",\"es\":\"Papá Noel\",\"et\":\"Jõuluvana\",\"fa\":\"بابا نوئل\",\"fi\":\"Joulupukki\",\"fr\":\"Père Noël\",\"hr\":\"deda Mraz\",\"hu\":\"Télapó\",\"id\":\"Santa\",\"it\":\"Babbo Natale\",\"ja\":\"サンタ\",\"nb_NO\":\"Julenisse\",\"nl\":\"Kerstman\",\"pt\":\"Pai Natal\",\"pt_BR\":\"Papai-noel\",\"ru\":\"Санта\",\"si\":null,\"sk\":\"Mikuláš\",\"sq\":\"Babagjyshi i Vitit të Ri\",\"sr\":\"деда Мраз\",\"sv\":\"Tomte\",\"szl\":null,\"tzm\":null,\"uk\":\"Санта Клаус\",\"vi\":\"ông già Nô-en\",\"zh_Hans\":\"圣诞老人\",\"zh_Hant\":\"聖誕老人\"}},{\"number\":36,\"emoji\":\"👍\",\"description\":\"Thumbs Up\",\"unicode\":\"U+1F44D\",\"translated_descriptions\":{\"ar\":\"رَفعُ إِبهَام\",\"bg\":\"Палец нагоре\",\"ca\":\"Polzes amunt\",\"cs\":\"Palec nahoru\",\"de\":\"Daumen Hoch\",\"eo\":\"Dikfingro supren\",\"es\":\"Pulgar arriba\",\"et\":\"Pöidlad püsti\",\"fa\":\"لایک\",\"fi\":\"Peukalo ylös\",\"fr\":\"Pouce en l’air\",\"hr\":\"palac gore\",\"hu\":\"Hüvelykujj fel\",\"id\":\"Jempol\",\"it\":\"Pollice alzato\",\"ja\":\"いいね\",\"nb_NO\":\"Tommel Opp\",\"nl\":\"Duim omhoog\",\"pt\":\"Polegar para cima\",\"pt_BR\":\"Joinha\",\"ru\":\"Большой палец вверх\",\"si\":null,\"sk\":\"Palec nahor\",\"sq\":null,\"sr\":\"палчић горе\",\"sv\":\"Tummen upp\",\"szl\":null,\"tzm\":null,\"uk\":\"Великий палець вгору\",\"vi\":\"Thích\",\"zh_Hans\":\"赞\",\"zh_Hant\":\"讚\"}},{\"number\":37,\"emoji\":\"☂️\",\"description\":\"Umbrella\",\"unicode\":\"U+2602U+FE0F\",\"translated_descriptions\":{\"ar\":\"مِظَلَّة\",\"bg\":\"Чадър\",\"ca\":\"Paraigües\",\"cs\":\"Deštník\",\"de\":\"Regenschirm\",\"eo\":\"Ombrelo\",\"es\":\"Paraguas\",\"et\":\"Vihmavari\",\"fa\":\"چتر\",\"fi\":\"Sateenvarjo\",\"fr\":\"Parapluie\",\"hr\":\"kišobran\",\"hu\":\"Esernyő\",\"id\":\"Payung\",\"it\":\"Ombrello\",\"ja\":\"傘\",\"nb_NO\":\"Paraply\",\"nl\":\"Paraplu\",\"pt\":\"Guarda-chuva\",\"pt_BR\":\"Guarda-chuva\",\"ru\":\"Зонт\",\"si\":null,\"sk\":\"Dáždnik\",\"sq\":\"Ombrellë\",\"sr\":\"кишобран\",\"sv\":\"Paraply\",\"szl\":null,\"tzm\":null,\"uk\":\"Парасолька\",\"vi\":\"Cái ô\",\"zh_Hans\":\"伞\",\"zh_Hant\":\"雨傘\"}},{\"number\":38,\"emoji\":\"⌛\",\"description\":\"Hourglass\",\"unicode\":\"U+231B\",\"translated_descriptions\":{\"ar\":\"سَاعَةٌ رَملِيَّة\",\"bg\":\"Пясъчен часовник\",\"ca\":\"Rellotge de sorra\",\"cs\":\"Přesýpací hodiny\",\"de\":\"Sanduhr\",\"eo\":\"Sablohorloĝo\",\"es\":\"Reloj de arena\",\"et\":\"Liivakell\",\"fa\":\"ساعت شنی\",\"fi\":\"Tiimalasi\",\"fr\":\"Sablier\",\"hr\":\"pješčani sat\",\"hu\":\"Homokóra\",\"id\":\"Jam Pasir\",\"it\":\"Clessidra\",\"ja\":\"砂時計\",\"nb_NO\":\"Timeglass\",\"nl\":\"Zandloper\",\"pt\":\"Ampulheta\",\"pt_BR\":\"Ampulheta\",\"ru\":\"Песочные часы\",\"si\":null,\"sk\":\"Presýpacie hodiny\",\"sq\":\"Klepsidër\",\"sr\":\"пешчаник\",\"sv\":\"Timglas\",\"szl\":null,\"tzm\":null,\"uk\":\"Пісковий годинник\",\"vi\":\"Đồng hồ cát\",\"zh_Hans\":\"沙漏\",\"zh_Hant\":\"沙漏\"}},{\"number\":39,\"emoji\":\"⏰\",\"description\":\"Clock\",\"unicode\":\"U+23F0\",\"translated_descriptions\":{\"ar\":\"سَاعَة\",\"bg\":\"Часовник\",\"ca\":\"Rellotge\",\"cs\":\"Hodiny\",\"de\":\"Uhr\",\"eo\":\"Horloĝo\",\"es\":\"Reloj\",\"et\":\"Kell\",\"fa\":\"ساعت\",\"fi\":\"Pöytäkello\",\"fr\":\"Réveil\",\"hr\":\"sat\",\"hu\":\"Óra\",\"id\":\"Jam\",\"it\":\"Orologio\",\"ja\":\"時計\",\"nb_NO\":\"Klokke\",\"nl\":\"Wekker\",\"pt\":\"Relógio\",\"pt_BR\":\"Relógio\",\"ru\":\"Часы\",\"si\":null,\"sk\":\"Budík\",\"sq\":\"Sahat\",\"sr\":\"сат\",\"sv\":\"Klocka\",\"szl\":null,\"tzm\":null,\"uk\":\"Годинник\",\"vi\":\"Đồng hồ\",\"zh_Hans\":\"时钟\",\"zh_Hant\":\"時鐘\"}},{\"number\":40,\"emoji\":\"🎁\",\"description\":\"Gift\",\"unicode\":\"U+1F381\",\"translated_descriptions\":{\"ar\":\"هَدِيَّة\",\"bg\":\"Подарък\",\"ca\":\"Regal\",\"cs\":\"Dárek\",\"de\":\"Geschenk\",\"eo\":\"Donaco\",\"es\":\"Regalo\",\"et\":\"Kingitus\",\"fa\":\"هدیه\",\"fi\":\"Lahja\",\"fr\":\"Cadeau\",\"hr\":\"poklon\",\"hu\":\"Ajándék\",\"id\":\"Kado\",\"it\":\"Regalo\",\"ja\":\"ギフト\",\"nb_NO\":\"Gave\",\"nl\":\"Geschenk\",\"pt\":\"Presente\",\"pt_BR\":\"Presente\",\"ru\":\"Подарок\",\"si\":null,\"sk\":\"Darček\",\"sq\":\"Dhuratë\",\"sr\":\"поклон\",\"sv\":\"Present\",\"szl\":null,\"tzm\":null,\"uk\":\"Подарунок\",\"vi\":\"Quà tặng\",\"zh_Hans\":\"礼物\",\"zh_Hant\":\"禮物\"}},{\"number\":41,\"emoji\":\"💡\",\"description\":\"Light Bulb\",\"unicode\":\"U+1F4A1\",\"translated_descriptions\":{\"ar\":\"مِصبَاح\",\"bg\":\"Лампа\",\"ca\":\"Bombeta\",\"cs\":\"Žárovka\",\"de\":\"Glühbirne\",\"eo\":\"Lampo\",\"es\":\"Bombilla\",\"et\":\"Lambipirn\",\"fa\":\"لامپ\",\"fi\":\"Hehkulamppu\",\"fr\":\"Ampoule\",\"hr\":\"žarulja\",\"hu\":\"Égő\",\"id\":\"Bohlam Lampu\",\"it\":\"Lampadina\",\"ja\":\"電球\",\"nb_NO\":\"Lyspære\",\"nl\":\"Gloeilamp\",\"pt\":\"Lâmpada\",\"pt_BR\":\"Lâmpada\",\"ru\":\"Лампочка\",\"si\":null,\"sk\":\"Žiarovka\",\"sq\":\"Llambë\",\"sr\":\"сијалица\",\"sv\":\"Lampa\",\"szl\":null,\"tzm\":null,\"uk\":\"Лампочка\",\"vi\":\"Bóng đèn tròn\",\"zh_Hans\":\"灯泡\",\"zh_Hant\":\"燈泡\"}},{\"number\":42,\"emoji\":\"📕\",\"description\":\"Book\",\"unicode\":\"U+1F4D5\",\"translated_descriptions\":{\"ar\":\"كِتَاب\",\"bg\":\"Книга\",\"ca\":\"Llibre\",\"cs\":\"Kniha\",\"de\":\"Buch\",\"eo\":\"Libro\",\"es\":\"Libro\",\"et\":\"Raamat\",\"fa\":\"کتاب\",\"fi\":\"Kirja\",\"fr\":\"Livre\",\"hr\":\"knjiga\",\"hu\":\"Könyv\",\"id\":\"Buku\",\"it\":\"Libro\",\"ja\":\"本\",\"nb_NO\":\"Bok\",\"nl\":\"Boek\",\"pt\":\"Livro\",\"pt_BR\":\"Livro\",\"ru\":\"Книга\",\"si\":null,\"sk\":\"Kniha\",\"sq\":\"Libër\",\"sr\":\"књига\",\"sv\":\"Bok\",\"szl\":null,\"tzm\":\"Adlis\",\"uk\":\"Книга\",\"vi\":\"Sách\",\"zh_Hans\":\"书\",\"zh_Hant\":\"書\"}},{\"number\":43,\"emoji\":\"✏️\",\"description\":\"Pencil\",\"unicode\":\"U+270FU+FE0F\",\"translated_descriptions\":{\"ar\":\"قَلَمُ رَصاص\",\"bg\":\"Молив\",\"ca\":\"Llapis\",\"cs\":\"Tužka\",\"de\":\"Bleistift\",\"eo\":\"Krajono\",\"es\":\"Lápiz\",\"et\":\"Pliiats\",\"fa\":\"مداد\",\"fi\":\"Lyijykynä\",\"fr\":\"Crayon\",\"hr\":\"olovka\",\"hu\":\"Ceruza\",\"id\":\"Pensil\",\"it\":\"Matita\",\"ja\":\"鉛筆\",\"nb_NO\":\"Blyant\",\"nl\":\"Potlood\",\"pt\":\"Lápis\",\"pt_BR\":\"Lápis\",\"ru\":\"Карандаш\",\"si\":null,\"sk\":\"Ceruzka\",\"sq\":\"Laps\",\"sr\":\"оловка\",\"sv\":\"Penna\",\"szl\":null,\"tzm\":null,\"uk\":\"Олівець\",\"vi\":\"Viết chì\",\"zh_Hans\":\"铅笔\",\"zh_Hant\":\"鉛筆\"}},{\"number\":44,\"emoji\":\"📎\",\"description\":\"Paperclip\",\"unicode\":\"U+1F4CE\",\"translated_descriptions\":{\"ar\":\"مِشبَكُ وَرَق\",\"bg\":\"Кламер\",\"ca\":\"Clip\",\"cs\":\"Sponka\",\"de\":\"Büroklammer\",\"eo\":\"Paperkuntenilo\",\"es\":\"Clip\",\"et\":\"Kirjaklamber\",\"fa\":\"گیره کاغذ\",\"fi\":\"Paperiliitin\",\"fr\":\"Trombone\",\"hr\":\"spajalica\",\"hu\":\"Gémkapocs\",\"id\":\"Klip Kertas\",\"it\":\"Graffetta\",\"ja\":\"クリップ\",\"nb_NO\":\"BInders\",\"nl\":\"Papierklemmetje\",\"pt\":\"Clipe\",\"pt_BR\":\"Clipe de papel\",\"ru\":\"Скрепка\",\"si\":null,\"sk\":\"Kancelárska sponka\",\"sq\":\"Kapëse\",\"sr\":\"спајалица\",\"sv\":\"Gem\",\"szl\":null,\"tzm\":null,\"uk\":\"Спиначка\",\"vi\":\"Kẹp giấy\",\"zh_Hans\":\"回形针\",\"zh_Hant\":\"迴紋針\"}},{\"number\":45,\"emoji\":\"✂️\",\"description\":\"Scissors\",\"unicode\":\"U+2702U+FE0F\",\"translated_descriptions\":{\"ar\":\"مِقَصّ\",\"bg\":\"Ножици\",\"ca\":\"Tisores\",\"cs\":\"Nůžky\",\"de\":\"Schere\",\"eo\":\"Tondilo\",\"es\":\"Tijeras\",\"et\":\"Käärid\",\"fa\":\"قیچی\",\"fi\":\"Sakset\",\"fr\":\"Ciseaux\",\"hr\":\"škare\",\"hu\":\"Olló\",\"id\":\"Gunting\",\"it\":\"Forbici\",\"ja\":\"はさみ\",\"nb_NO\":\"Saks\",\"nl\":\"Schaar\",\"pt\":\"Tesoura\",\"pt_BR\":\"Tesoura\",\"ru\":\"Ножницы\",\"si\":null,\"sk\":\"Nožnice\",\"sq\":\"Gërshërë\",\"sr\":\"маказе\",\"sv\":\"Sax\",\"szl\":null,\"tzm\":null,\"uk\":\"Ножиці\",\"vi\":\"Cái kéo\",\"zh_Hans\":\"剪刀\",\"zh_Hant\":\"剪刀\"}},{\"number\":46,\"emoji\":\"🔒\",\"description\":\"Lock\",\"unicode\":\"U+1F512\",\"translated_descriptions\":{\"ar\":\"قُفل\",\"bg\":\"Катинар\",\"ca\":\"Cadenat\",\"cs\":\"Zámek\",\"de\":\"Schloss\",\"eo\":\"Seruro\",\"es\":\"Candado\",\"et\":\"Lukk\",\"fa\":\"قفل\",\"fi\":\"Lukko\",\"fr\":\"Cadenas\",\"hr\":\"zaključati\",\"hu\":\"Lakat\",\"id\":\"Gembok\",\"it\":\"Lucchetto\",\"ja\":\"錠前\",\"nb_NO\":\"Lås\",\"nl\":\"Slot\",\"pt\":\"Cadeado\",\"pt_BR\":\"Cadeado\",\"ru\":\"Замок\",\"si\":null,\"sk\":\"Zámka\",\"sq\":\"Dry\",\"sr\":\"катанац\",\"sv\":\"Lås\",\"szl\":null,\"tzm\":null,\"uk\":\"Замок\",\"vi\":\"Ổ khóa\",\"zh_Hans\":\"锁\",\"zh_Hant\":\"鎖頭\"}},{\"number\":47,\"emoji\":\"🔑\",\"description\":\"Key\",\"unicode\":\"U+1F511\",\"translated_descriptions\":{\"ar\":\"مِفتَاح\",\"bg\":\"Ключ\",\"ca\":\"Clau\",\"cs\":\"Klíč ke dveřím\",\"de\":\"Schlüssel\",\"eo\":\"Ŝlosilo\",\"es\":\"Llave\",\"et\":\"Võti\",\"fa\":\"کلید\",\"fi\":\"Avain\",\"fr\":\"Clé\",\"hr\":\"ključ\",\"hu\":\"Kulcs\",\"id\":\"Kunci\",\"it\":\"Chiave\",\"ja\":\"鍵\",\"nb_NO\":\"Nøkkel\",\"nl\":\"Sleutel\",\"pt\":\"Chave\",\"pt_BR\":\"Chave\",\"ru\":\"Ключ\",\"si\":null,\"sk\":\"Kľúč\",\"sq\":\"Çelës\",\"sr\":\"кључ\",\"sv\":\"Nyckel\",\"szl\":null,\"tzm\":\"Tasarut\",\"uk\":\"Ключ\",\"vi\":\"Chìa khóa\",\"zh_Hans\":\"钥匙\",\"zh_Hant\":\"鑰匙\"}},{\"number\":48,\"emoji\":\"🔨\",\"description\":\"Hammer\",\"unicode\":\"U+1F528\",\"translated_descriptions\":{\"ar\":\"مِطرَقَة\",\"bg\":\"Чук\",\"ca\":\"Martell\",\"cs\":\"Kladivo\",\"de\":\"Hammer\",\"eo\":\"Martelo\",\"es\":\"Martillo\",\"et\":\"Haamer\",\"fa\":\"چکش\",\"fi\":\"Vasara\",\"fr\":\"Marteau\",\"hr\":\"čekić\",\"hu\":\"Kalapács\",\"id\":\"Palu\",\"it\":\"Martello\",\"ja\":\"金槌\",\"nb_NO\":\"Hammer\",\"nl\":\"Hamer\",\"pt\":\"Martelo\",\"pt_BR\":\"Martelo\",\"ru\":\"Молоток\",\"si\":null,\"sk\":\"Kladivo\",\"sq\":\"Çekiç\",\"sr\":\"чекић\",\"sv\":\"Hammare\",\"szl\":null,\"tzm\":null,\"uk\":\"Молоток\",\"vi\":\"Búa\",\"zh_Hans\":\"锤子\",\"zh_Hant\":\"鎚子\"}},{\"number\":49,\"emoji\":\"☎️\",\"description\":\"Telephone\",\"unicode\":\"U+260EU+FE0F\",\"translated_descriptions\":{\"ar\":\"تِلِفُون\",\"bg\":\"Телефон\",\"ca\":\"Telèfon\",\"cs\":\"Telefon\",\"de\":\"Telefon\",\"eo\":\"Telefono\",\"es\":\"Teléfono\",\"et\":\"Telefon\",\"fa\":\"تلفن\",\"fi\":\"Puhelin\",\"fr\":\"Téléphone\",\"hr\":\"telefon\",\"hu\":\"Telefon\",\"id\":\"Telepon\",\"it\":\"Telefono\",\"ja\":\"電話機\",\"nb_NO\":\"Telefon\",\"nl\":\"Telefoon\",\"pt\":\"Telefone\",\"pt_BR\":\"Telefone\",\"ru\":\"Телефон\",\"si\":null,\"sk\":\"Telefón\",\"sq\":\"Telefon\",\"sr\":\"телефон\",\"sv\":\"Telefon\",\"szl\":null,\"tzm\":\"Atilifun\",\"uk\":\"Телефон\",\"vi\":\"Điện thoại\",\"zh_Hans\":\"电话\",\"zh_Hant\":\"電話\"}},{\"number\":50,\"emoji\":\"🏁\",\"description\":\"Flag\",\"unicode\":\"U+1F3C1\",\"translated_descriptions\":{\"ar\":\"عَلَم\",\"bg\":\"Флаг\",\"ca\":\"Bandera\",\"cs\":\"Vlajka\",\"de\":\"Flagge\",\"eo\":\"Flago\",\"es\":\"Bandera\",\"et\":\"Lipp\",\"fa\":\"پرچم\",\"fi\":\"Lippu\",\"fr\":\"Drapeau\",\"hr\":\"zastava\",\"hu\":\"Zászló\",\"id\":\"Bendera\",\"it\":\"Bandiera\",\"ja\":\"旗\",\"nb_NO\":\"Flagg\",\"nl\":\"Vlag\",\"pt\":\"Bandeira\",\"pt_BR\":\"Bandeira\",\"ru\":\"Флаг\",\"si\":null,\"sk\":\"Zástava\",\"sq\":\"Flamur\",\"sr\":\"застава\",\"sv\":\"Flagga\",\"szl\":null,\"tzm\":\"Acenyal\",\"uk\":\"Прапор\",\"vi\":\"Lá cờ\",\"zh_Hans\":\"旗帜\",\"zh_Hant\":\"旗幟\"}},{\"number\":51,\"emoji\":\"🚂\",\"description\":\"Train\",\"unicode\":\"U+1F682\",\"translated_descriptions\":{\"ar\":\"قِطَار\",\"bg\":\"Влак\",\"ca\":\"Tren\",\"cs\":\"Vlak\",\"de\":\"Zug\",\"eo\":\"Vagonaro\",\"es\":\"Tren\",\"et\":\"Rong\",\"fa\":\"قطار\",\"fi\":\"Juna\",\"fr\":\"Train\",\"hr\":\"vlak\",\"hu\":\"Vonat\",\"id\":\"Kereta Api\",\"it\":\"Treno\",\"ja\":\"電車\",\"nb_NO\":\"Tog\",\"nl\":\"Trein\",\"pt\":\"Comboio\",\"pt_BR\":\"Trem\",\"ru\":\"Поезд\",\"si\":null,\"sk\":\"Vlak\",\"sq\":\"Tren\",\"sr\":\"воз\",\"sv\":\"Tåg\",\"szl\":null,\"tzm\":null,\"uk\":\"Потяг\",\"vi\":\"Xe lửa\",\"zh_Hans\":\"火车\",\"zh_Hant\":\"火車\"}},{\"number\":52,\"emoji\":\"🚲\",\"description\":\"Bicycle\",\"unicode\":\"U+1F6B2\",\"translated_descriptions\":{\"ar\":\"دَرّاجَة\",\"bg\":\"Колело\",\"ca\":\"Bicicleta\",\"cs\":\"Kolo\",\"de\":\"Fahrrad\",\"eo\":\"Biciklo\",\"es\":\"Bicicleta\",\"et\":\"Jalgratas\",\"fa\":\"دوچرخه\",\"fi\":\"Polkupyörä\",\"fr\":\"Vélo\",\"hr\":\"bicikl\",\"hu\":\"Kerékpár\",\"id\":\"Sepeda\",\"it\":\"Bicicletta\",\"ja\":\"自転車\",\"nb_NO\":\"Sykkel\",\"nl\":\"Fiets\",\"pt\":\"Bicicleta\",\"pt_BR\":\"Bicicleta\",\"ru\":\"Велосипед\",\"si\":null,\"sk\":\"Bicykel\",\"sq\":\"Biçikletë\",\"sr\":\"бицикл\",\"sv\":\"Cykel\",\"szl\":null,\"tzm\":null,\"uk\":\"Велосипед\",\"vi\":\"Xe đạp\",\"zh_Hans\":\"自行车\",\"zh_Hant\":\"腳踏車\"}},{\"number\":53,\"emoji\":\"✈️\",\"description\":\"Aeroplane\",\"unicode\":\"U+2708U+FE0F\",\"translated_descriptions\":{\"ar\":\"طَائِرة\",\"bg\":\"Самолет\",\"ca\":\"Avió\",\"cs\":\"Letadlo\",\"de\":\"Flugzeug\",\"eo\":\"Aviadilo\",\"es\":\"Avión\",\"et\":\"Lennuk\",\"fa\":\"هواپیما\",\"fi\":\"Lentokone\",\"fr\":\"Avion\",\"hr\":\"avion\",\"hu\":\"Repülő\",\"id\":\"Pesawat\",\"it\":\"Aeroplano\",\"ja\":\"飛行機\",\"nb_NO\":\"Fly\",\"nl\":\"Vliegtuig\",\"pt\":\"Avião\",\"pt_BR\":\"Avião\",\"ru\":\"Самолет\",\"si\":null,\"sk\":\"Lietadlo\",\"sq\":\"Avion\",\"sr\":\"авион\",\"sv\":\"Flygplan\",\"szl\":null,\"tzm\":null,\"uk\":\"Літак\",\"vi\":\"Máy bay\",\"zh_Hans\":\"飞机\",\"zh_Hant\":\"飛機\"}},{\"number\":54,\"emoji\":\"🚀\",\"description\":\"Rocket\",\"unicode\":\"U+1F680\",\"translated_descriptions\":{\"ar\":\"صَارُوخ\",\"bg\":\"Ракета\",\"ca\":\"Coet\",\"cs\":\"Raketa\",\"de\":\"Rakete\",\"eo\":\"Raketo\",\"es\":\"Cohete\",\"et\":\"Rakett\",\"fa\":\"موشک\",\"fi\":\"Raketti\",\"fr\":\"Fusée\",\"hr\":\"raketa\",\"hu\":\"Rakáta\",\"id\":\"Roket\",\"it\":\"Razzo\",\"ja\":\"ロケット\",\"nb_NO\":\"Rakett\",\"nl\":\"Raket\",\"pt\":\"Foguetão\",\"pt_BR\":\"Foguete\",\"ru\":\"Ракета\",\"si\":null,\"sk\":\"Raketa\",\"sq\":\"Raketë\",\"sr\":\"ракета\",\"sv\":\"Raket\",\"szl\":null,\"tzm\":null,\"uk\":\"Ракета\",\"vi\":\"Tên lửa\",\"zh_Hans\":\"火箭\",\"zh_Hant\":\"火箭\"}},{\"number\":55,\"emoji\":\"🏆\",\"description\":\"Trophy\",\"unicode\":\"U+1F3C6\",\"translated_descriptions\":{\"ar\":\"كَأسُ النَّصر\",\"bg\":\"Трофей\",\"ca\":\"Trofeu\",\"cs\":\"Pohár\",\"de\":\"Pokal\",\"eo\":\"Trofeo\",\"es\":\"Trofeo\",\"et\":\"Auhind\",\"fa\":\"جام\",\"fi\":\"Palkinto\",\"fr\":\"Trophée\",\"hr\":\"trofej\",\"hu\":\"Trófea\",\"id\":\"Piala\",\"it\":\"Trofeo\",\"ja\":\"トロフィー\",\"nb_NO\":\"Pokal\",\"nl\":\"Trofee\",\"pt\":\"Troféu\",\"pt_BR\":\"Troféu\",\"ru\":\"Кубок\",\"si\":null,\"sk\":\"Trofej\",\"sq\":\"Trofe\",\"sr\":\"пехар\",\"sv\":\"Trofé\",\"szl\":null,\"tzm\":null,\"uk\":\"Приз\",\"vi\":\"Cúp\",\"zh_Hans\":\"奖杯\",\"zh_Hant\":\"獎盃\"}},{\"number\":56,\"emoji\":\"⚽\",\"description\":\"Ball\",\"unicode\":\"U+26BD\",\"translated_descriptions\":{\"ar\":\"كُرَة\",\"bg\":\"Топка\",\"ca\":\"Pilota\",\"cs\":\"Míč\",\"de\":\"Ball\",\"eo\":\"Pilko\",\"es\":\"Bola\",\"et\":\"Pall\",\"fa\":\"توپ\",\"fi\":\"Pallo\",\"fr\":\"Ballon\",\"hr\":\"lopta\",\"hu\":\"Labda\",\"id\":\"Bola\",\"it\":\"Palla\",\"ja\":\"ボール\",\"nb_NO\":\"Ball\",\"nl\":\"Bal\",\"pt\":\"Bola\",\"pt_BR\":\"Bola\",\"ru\":\"Мяч\",\"si\":null,\"sk\":\"Lopta\",\"sq\":\"Top\",\"sr\":\"лопта\",\"sv\":\"Boll\",\"szl\":null,\"tzm\":\"Tcama\",\"uk\":\"М'яч\",\"vi\":\"Banh\",\"zh_Hans\":\"球\",\"zh_Hant\":\"足球\"}},{\"number\":57,\"emoji\":\"🎸\",\"description\":\"Guitar\",\"unicode\":\"U+1F3B8\",\"translated_descriptions\":{\"ar\":\"غيتار\",\"bg\":\"Китара\",\"ca\":\"Guitarra\",\"cs\":\"Kytara\",\"de\":\"Gitarre\",\"eo\":\"Gitaro\",\"es\":\"Guitarra\",\"et\":\"Kitarr\",\"fa\":\"گیتار\",\"fi\":\"Kitara\",\"fr\":\"Guitare\",\"hr\":\"gitara\",\"hu\":\"Gitár\",\"id\":\"Gitar\",\"it\":\"Chitarra\",\"ja\":\"ギター\",\"nb_NO\":\"Gitar\",\"nl\":\"Gitaar\",\"pt\":\"Guitarra\",\"pt_BR\":\"Guitarra\",\"ru\":\"Гитара\",\"si\":null,\"sk\":\"Gitara\",\"sq\":\"Kitarë\",\"sr\":\"гитара\",\"sv\":\"Gitarr\",\"szl\":null,\"tzm\":\"Agiṭaṛ\",\"uk\":\"Гітара\",\"vi\":\"Ghi-ta\",\"zh_Hans\":\"吉他\",\"zh_Hant\":\"吉他\"}},{\"number\":58,\"emoji\":\"🎺\",\"description\":\"Trumpet\",\"unicode\":\"U+1F3BA\",\"translated_descriptions\":{\"ar\":\"بُوق\",\"bg\":\"Тромпет\",\"ca\":\"Trompeta\",\"cs\":\"Trumpeta\",\"de\":\"Trompete\",\"eo\":\"Trumpeto\",\"es\":\"Trompeta\",\"et\":\"Trompet\",\"fa\":\"شیپور\",\"fi\":\"Trumpetti\",\"fr\":\"Trompette\",\"hr\":\"truba\",\"hu\":\"Trombita\",\"id\":\"Terompet\",\"it\":\"Trombetta\",\"ja\":\"トランペット\",\"nb_NO\":\"Trompet\",\"nl\":\"Trompet\",\"pt\":\"Trompete\",\"pt_BR\":\"Trombeta\",\"ru\":\"Труба\",\"si\":null,\"sk\":\"Trúbka\",\"sq\":\"Trombë\",\"sr\":\"труба\",\"sv\":\"Trumpet\",\"szl\":null,\"tzm\":null,\"uk\":\"Труба\",\"vi\":\"Kèn\",\"zh_Hans\":\"喇叭\",\"zh_Hant\":\"喇叭\"}},{\"number\":59,\"emoji\":\"🔔\",\"description\":\"Bell\",\"unicode\":\"U+1F514\",\"translated_descriptions\":{\"ar\":\"جَرَس\",\"bg\":\"Звънец\",\"ca\":\"Campana\",\"cs\":\"Zvonek\",\"de\":\"Glocke\",\"eo\":\"Sonorilo\",\"es\":\"Campana\",\"et\":\"Kelluke\",\"fa\":\"زنگ\",\"fi\":\"Soittokello\",\"fr\":\"Cloche\",\"hr\":\"zvono\",\"hu\":\"Harang\",\"id\":\"Lonceng\",\"it\":\"Campana\",\"ja\":\"ベル\",\"nb_NO\":\"Bjelle\",\"nl\":\"Bel\",\"pt\":\"Sino\",\"pt_BR\":\"Sino\",\"ru\":\"Колокол\",\"si\":null,\"sk\":\"Zvonec\",\"sq\":\"Kambanë\",\"sr\":\"звоно\",\"sv\":\"Bjällra\",\"szl\":null,\"tzm\":null,\"uk\":\"Дзвін\",\"vi\":\"Chuông\",\"zh_Hans\":\"铃铛\",\"zh_Hant\":\"鈴鐺\"}},{\"number\":60,\"emoji\":\"⚓\",\"description\":\"Anchor\",\"unicode\":\"U+2693\",\"translated_descriptions\":{\"ar\":\"مِرسَاة\",\"bg\":\"Котва\",\"ca\":\"Àncora\",\"cs\":\"Kotva\",\"de\":\"Anker\",\"eo\":\"Ankro\",\"es\":\"Ancla\",\"et\":\"Ankur\",\"fa\":\"لنگر\",\"fi\":\"Ankkuri\",\"fr\":\"Ancre\",\"hr\":\"sidro\",\"hu\":\"Horgony\",\"id\":\"Jangkar\",\"it\":\"Ancora\",\"ja\":\"いかり\",\"nb_NO\":\"Anker\",\"nl\":\"Anker\",\"pt\":\"Âncora\",\"pt_BR\":\"Âncora\",\"ru\":\"Якорь\",\"si\":null,\"sk\":\"Kotva\",\"sq\":\"Spirancë\",\"sr\":\"сидро\",\"sv\":\"Ankare\",\"szl\":null,\"tzm\":null,\"uk\":\"Якір\",\"vi\":\"Mỏ neo\",\"zh_Hans\":\"锚\",\"zh_Hant\":\"船錨\"}},{\"number\":61,\"emoji\":\"🎧\",\"description\":\"Headphones\",\"unicode\":\"U+1F3A7\",\"translated_descriptions\":{\"ar\":\"سَمّاعَة رَأس\",\"bg\":\"Слушалки\",\"ca\":\"Auriculars\",\"cs\":\"Sluchátka\",\"de\":\"Kopfhörer\",\"eo\":\"Kapaŭdilo\",\"es\":\"Cascos\",\"et\":\"Kõrvaklapid\",\"fa\":\"هدفون\",\"fi\":\"Kuulokkeet\",\"fr\":\"Casque audio\",\"hr\":\"slušalice\",\"hu\":\"Fejhallgató\",\"id\":\"Headphone\",\"it\":\"Cuffie\",\"ja\":\"ヘッドホン\",\"nb_NO\":\"Hodetelefoner\",\"nl\":\"Koptelefoon\",\"pt\":\"Fones\",\"pt_BR\":\"Fones de ouvido\",\"ru\":\"Наушники\",\"si\":null,\"sk\":\"Slúchadlá\",\"sq\":\"Kufje\",\"sr\":\"слушалице\",\"sv\":\"Hörlurar\",\"szl\":null,\"tzm\":null,\"uk\":\"Навушники\",\"vi\":\"Tai nghe\",\"zh_Hans\":\"耳机\",\"zh_Hant\":\"耳機\"}},{\"number\":62,\"emoji\":\"📁\",\"description\":\"Folder\",\"unicode\":\"U+1F4C1\",\"translated_descriptions\":{\"ar\":\"مُجَلَّد\",\"bg\":\"Папка\",\"ca\":\"Carpeta\",\"cs\":\"Složka\",\"de\":\"Ordner\",\"eo\":\"Dosierujo\",\"es\":\"Carpeta\",\"et\":\"Kaust\",\"fa\":\"پوشه\",\"fi\":\"Kansio\",\"fr\":\"Dossier\",\"hr\":\"mapu\",\"hu\":\"Mappa\",\"id\":\"Map\",\"it\":\"Cartella\",\"ja\":\"フォルダー\",\"nb_NO\":\"Mappe\",\"nl\":\"Map\",\"pt\":\"Pasta\",\"pt_BR\":\"Pasta\",\"ru\":\"Папка\",\"si\":null,\"sk\":\"Fascikel\",\"sq\":\"Dosje\",\"sr\":\"фасцикла\",\"sv\":\"Mapp\",\"szl\":null,\"tzm\":\"Asdaw\",\"uk\":\"Тека\",\"vi\":\"Thư mục\",\"zh_Hans\":\"文件夹\",\"zh_Hant\":\"資料夾\"}},{\"number\":63,\"emoji\":\"📌\",\"description\":\"Pin\",\"unicode\":\"U+1F4CC\",\"translated_descriptions\":{\"ar\":\"دَبُّوس\",\"bg\":\"Кабърче\",\"ca\":\"Xinxeta\",\"cs\":\"Špendlík\",\"de\":\"Stecknadel\",\"eo\":\"Pinglo\",\"es\":\"Alfiler\",\"et\":\"Nööpnõel\",\"fa\":\"سنجاق\",\"fi\":\"Nuppineula\",\"fr\":\"Punaise\",\"hr\":\"pribadača\",\"hu\":\"Rajszeg\",\"id\":\"Pin\",\"it\":\"Puntina\",\"ja\":\"ピン\",\"nb_NO\":\"Tegnestift\",\"nl\":\"Duimspijker\",\"pt\":\"Pionés\",\"pt_BR\":\"Alfinete\",\"ru\":\"Булавка\",\"si\":null,\"sk\":\"Špendlík\",\"sq\":\"Karficë\",\"sr\":\"чиода\",\"sv\":\"Häftstift\",\"szl\":null,\"tzm\":null,\"uk\":\"Кнопка\",\"vi\":\"Ghim\",\"zh_Hans\":\"图钉\",\"zh_Hant\":\"圖釘\"}}]")).map(({ emoji: e, description: t, translated_descriptions: n }) => [e, [t, Object.keys(n).reduce((e, t) => {
	for (let r of O0(t)) e[r] = n[t];
	return e;
}, {})]]));
function Y4(e, t) {
	let n = J4.get(e);
	if (!n) throw Error(`Emoji mapping not found for emoji ${e}`);
	let [r, i] = n;
	for (let e of O0(t)) if (i[e]) return i[e];
	return r;
}
var X4 = {
	container: "_container_1lqqy_8",
	segment: "_segment_1lqqy_15",
	emoji: "_emoji_1lqqy_23",
	label: "_label_1lqqy_29"
};
// src/crypto/SasEmoji/SasEmoji.tsx
function Z4({ emoji: e, className: t }) {
	let { language: n } = z(), r = e.map((e, t) => /* @__PURE__ */ T("div", {
		className: X4.segment,
		children: [/* @__PURE__ */ w("div", {
			className: X4.emoji,
			"aria-hidden": !0,
			children: e
		}), /* @__PURE__ */ w("div", {
			className: X4.label,
			children: Y4(e, n)
		})]
	}, t));
	return /* @__PURE__ */ w("div", {
		className: (0, R.default)(X4.container, t),
		children: r
	});
}
var Q4 = {
	container: "_container_ocwi7_8",
	body: "_body_ocwi7_15",
	buttons: "_buttons_ocwi7_21"
};
// src/crypto/LegacyCryptoUnsupportedView/LegacyCryptoUnsupportedView.tsx
function $4({ vm: e }) {
	let { translate: t } = z(), { brand: n, version: r } = V(e);
	return /* @__PURE__ */ w("div", {
		className: Q4.container,
		children: /* @__PURE__ */ T(B, {
			className: Q4.body,
			direction: "column",
			align: "center",
			gap: "var(--cpd-space-2x)",
			children: [
				/* @__PURE__ */ w(A, {
					as: "h1",
					weight: "semibold",
					size: "md",
					children: t("error|legacy_crypto_unsupported|title")
				}),
				/* @__PURE__ */ w(N, {
					size: "lg",
					children: t("error|legacy_crypto_unsupported|description", { brand: n })
				}),
				/* @__PURE__ */ w(N, {
					size: "lg",
					children: t("error|legacy_crypto_unsupported|actions", { version: r }, { b: (e) => /* @__PURE__ */ w("strong", { children: e }) })
				}),
				e.onSendLogsClick ? /* @__PURE__ */ T("div", {
					className: Q4.buttons,
					children: [/* @__PURE__ */ w(k, {
						kind: "destructive",
						Icon: Q2,
						onClick: e.onSignOutClick,
						children: t("action|remove_this_device")
					}), /* @__PURE__ */ w(k, {
						kind: "primary",
						Icon: J2,
						onClick: e.onSendLogsClick,
						children: t("bug_reporting|send_logs")
					})]
				}) : /* @__PURE__ */ w(k, {
					kind: "destructive",
					Icon: Q2,
					onClick: e.onSignOutClick,
					children: t("action|remove_this_device")
				})
			]
		})
	});
}
var e3 = {
	error: "_error_nprn3_8",
	buttons: "_buttons_nprn3_14"
};
// src/crypto/DeleteKeyStorageView/DeleteKeyStorageView.tsx
function t3({ vm: e }) {
	let { translate: t } = z(), { busy: n, failed: r } = V(e);
	return /* @__PURE__ */ T(B, {
		direction: "column",
		gap: "var(--cpd-space-6x)",
		children: [
			/* @__PURE__ */ w(N, { children: t("encryption|delete_key_storage|description") }),
			r && /* @__PURE__ */ w(N, {
				className: e3.error,
				role: "alert",
				children: t("encryption|delete_key_storage|error")
			}),
			/* @__PURE__ */ T(B, {
				className: e3.buttons,
				align: "center",
				justify: "end",
				gap: "var(--cpd-space-4x)",
				children: [/* @__PURE__ */ w(k, {
					kind: "secondary",
					size: "md",
					disabled: n,
					onClick: e.cancel,
					children: t("action|cancel")
				}), /* @__PURE__ */ w(k, {
					kind: "primary",
					size: "md",
					destructive: !0,
					disabled: n,
					Icon: n ? he : vy,
					onClick: e.confirm,
					children: t("action|delete")
				})]
			})
		]
	});
}
var n3 = {
	description: "_description_o8pdg_8",
	invitee: "_invitee_o8pdg_13",
	inviteeDetails: "_inviteeDetails_o8pdg_21",
	inviteeName: "_inviteeName_o8pdg_25",
	inviteeUserId: "_inviteeUserId_o8pdg_26",
	warning: "_warning_o8pdg_43",
	buttons: "_buttons_o8pdg_47"
};
// src/integrations/IntegrationManagerInviteView/IntegrationManagerInviteView.tsx
function r3({ vm: e }) {
	let { translate: t } = z(), { userId: n, displayName: r, avatarUrl: i, roomName: a, sharesHistory: o, encrypted: s, loading: c } = V(e), l = r || n;
	return /* @__PURE__ */ T(B, {
		direction: "column",
		align: "stretch",
		gap: "var(--cpd-space-6x)",
		children: [
			/* @__PURE__ */ w(N, {
				size: "lg",
				className: n3.description,
				children: t("integration_manager|invite_description", {
					userId: n,
					roomName: a
				}, { b: (e) => /* @__PURE__ */ w("strong", { children: e }) })
			}),
			/* @__PURE__ */ w(B, {
				align: "center",
				justify: c ? "center" : "start",
				gap: "var(--cpd-space-4x)",
				className: n3.invitee,
				children: c ? /* @__PURE__ */ w(he, {
					role: "progressbar",
					"aria-label": t("common|loading")
				}) : /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w(D, {
					id: n,
					name: l,
					src: i,
					size: "44px"
				}), /* @__PURE__ */ T(B, {
					direction: "column",
					className: n3.inviteeDetails,
					children: [/* @__PURE__ */ w(N, {
						weight: "semibold",
						className: n3.inviteeName,
						children: l
					}), /* @__PURE__ */ w(N, {
						size: "sm",
						className: n3.inviteeUserId,
						children: n
					})]
				})] })
			}),
			o && /* @__PURE__ */ w(E, {
				type: "critical",
				className: n3.warning,
				title: t(s ? "integration_manager|invite_history_warning_encrypted" : "integration_manager|invite_history_warning_unencrypted", { userId: n }),
				children: t("integration_manager|invite_history_warning_description")
			}),
			/* @__PURE__ */ T(B, {
				wrap: "wrap",
				gap: "var(--cpd-space-4x)",
				className: n3.buttons,
				children: [/* @__PURE__ */ w(k, {
					kind: "secondary",
					size: "lg",
					onClick: e.cancel,
					autoFocus: !0,
					children: t("action|cancel")
				}), /* @__PURE__ */ w(k, {
					kind: "primary",
					size: "lg",
					onClick: e.invite,
					children: t(o ? "integration_manager|invite_and_share_history" : "action|invite")
				})]
			})
		]
	});
}
var i3 = {
	form: "_form_ukjgj_8",
	intro: "_intro_ukjgj_12",
	footer: "_footer_ukjgj_17",
	fieldName: "_fieldName_ukjgj_22"
};
// src/widgets/WidgetCapabilitiesPromptView/WidgetCapabilitiesPromptView.tsx
function a3({ vm: e }) {
	let { translate: t } = z(), { capabilities: n, rememberSelection: r, intro: i, rememberLabel: a } = V(e), o = p();
	return /* @__PURE__ */ T(Se, {
		className: i3.form,
		onSubmit: (t) => {
			t.preventDefault(), e.approve();
		},
		children: [
			/* @__PURE__ */ w(N, {
				size: "sm",
				className: i3.intro,
				children: i ?? t("widget|capabilities_dialog|content_starting_text")
			}),
			/* @__PURE__ */ w(B, {
				direction: "column",
				gap: "var(--cpd-space-4x)",
				children: n.map(({ id: t, label: n, description: r, approved: i }, a) => {
					let s = `${o}-capability-${a}`, c = `${s}-description`;
					return /* @__PURE__ */ T(me, {
						name: s,
						className: i3.fieldName,
						control: /* @__PURE__ */ w(ne, {
							id: s,
							checked: i,
							onChange: () => e.toggleCapability(t),
							"aria-describedby": r ? c : void 0
						}),
						children: [/* @__PURE__ */ w(ge, {
							htmlFor: s,
							children: n
						}), r && /* @__PURE__ */ w(fe, {
							id: c,
							children: r
						})]
					}, t);
				})
			}),
			/* @__PURE__ */ T(B, {
				className: i3.footer,
				align: "center",
				justify: "space-between",
				gap: "var(--cpd-space-4x)",
				children: [/* @__PURE__ */ w(we, {
					name: "remember-selection",
					className: i3.fieldName,
					checked: r,
					onChange: (t) => e.setRememberSelection(t.target.checked),
					label: a ?? t("widget|capabilities_dialog|remember_selection")
				}), /* @__PURE__ */ T(B, {
					gap: "var(--cpd-space-4x)",
					children: [/* @__PURE__ */ w(k, {
						type: "button",
						kind: "secondary",
						size: "md",
						onClick: e.declineAll,
						children: t("widget|capabilities_dialog|decline_all_permission")
					}), /* @__PURE__ */ w(k, {
						type: "submit",
						kind: "primary",
						size: "md",
						children: t("action|approve")
					})]
				})]
			})
		]
	});
}
var o3 = {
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
}, s3 = {
	statusPill: "_statusPill_1uwxs_8",
	menuStatusEmoji: "_menuStatusEmoji_1uwxs_21",
	menuStatusText: "_menuStatusText_1uwxs_25"
}, c3 = ({ status: e, clearStatus: t, ref: n, ...r }) => /* @__PURE__ */ T("div", {
	ref: n,
	...r,
	className: s3.statusPill,
	children: [
		/* @__PURE__ */ w(N, {
			as: "span",
			className: s3.menuStatusEmoji,
			children: e.emoji
		}),
		/* @__PURE__ */ w(N, {
			as: "span",
			className: s3.menuStatusText,
			children: e.text
		}),
		/* @__PURE__ */ w(j, {
			onClick: t,
			"aria-label": H("menus|user_menu|clear_status"),
			tooltip: H("menus|user_menu|clear_status"),
			size: "28px",
			children: /* @__PURE__ */ w(fy, {})
		})
	]
}), l3 = 30, u3 = 256, d3 = new Intl.Segmenter(), f3 = new TextEncoder();
function p3(e) {
	let t = 0, n = 0, r = 0;
	for (let { segment: i, index: a } of d3.segment(e)) {
		let o = n + f3.encode(i).length;
		if (t === l3 || o > u3) return e.slice(0, r);
		t++, n = o, r = a + i.length;
	}
	return e;
}
var m3 = {
	customStatus: "_customStatus_cn6so_8",
	emojiButton: "_emojiButton_cn6so_18",
	selected: "_selected_cn6so_36",
	textField: "_textField_cn6so_42",
	action: "_action_cn6so_47",
	pickerMenu: "_pickerMenu_cn6so_53"
}, h3 = "😄";
function g3({ onSave: e, onCancel: t, recentEmojis: n, onRecordRecentEmoji: r }) {
	let [i, a] = b(h3), [o, s] = b(""), [c, l] = b(!1), d = o.trim(), f = u((e) => (a(e), l(!1), !0), []), p = u(() => {
		d ? e({
			emoji: i,
			text: d
		}) : t();
	}, [
		d,
		i,
		e,
		t
	]), m = u((e) => {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), p());
	}, [p]), h = u((t) => {
		t.preventDefault(), d && e({
			emoji: i,
			text: d
		});
	}, [
		d,
		i,
		e
	]);
	return /* @__PURE__ */ T(Se, {
		className: m3.customStatus,
		onSubmit: h,
		children: [
			/* @__PURE__ */ w(ve, {
				open: c,
				onOpenChange: l,
				title: H("status|set_status|choose_emoji"),
				showTitle: !1,
				align: "start",
				className: m3.pickerMenu,
				trigger: /* @__PURE__ */ w("button", {
					type: "button",
					className: (0, R.default)(m3.emojiButton, { [m3.selected]: c }),
					"aria-label": H("status|set_status|choose_emoji"),
					children: i
				}),
				children: /* @__PURE__ */ w(L4, {
					onChoose: f,
					recentEmojis: n,
					onRecordRecent: r,
					onFinished: () => l(!1),
					showQuickReactions: !1
				})
			}),
			/* @__PURE__ */ w(se, {
				name: "custom-status",
				className: m3.textField,
				children: /* @__PURE__ */ w(De, {
					value: o,
					onChange: (e) => s(p3(e.currentTarget.value)),
					placeholder: H("status|set_status|custom_status_placeholder"),
					"aria-label": H("status|set_status|set_status_prompt"),
					"aria-required": "true",
					autoFocus: !0
				})
			}),
			/* @__PURE__ */ w(_e, {
				kind: "primary",
				size: "md",
				role: "button",
				tabIndex: 0,
				className: m3.action,
				onClick: p,
				onKeyDown: m,
				children: H(d ? "action|save" : "action|cancel")
			})
		]
	});
}
var _3 = {
	setStatusContainer: "_setStatusContainer_15yw5_8",
	setStatusTrigger: "_setStatusTrigger_15yw5_13",
	disabledTrigger: "_disabledTrigger_15yw5_26",
	menuItem: "_menuItem_15yw5_30",
	dropdownEmoji: "_dropdownEmoji_15yw5_38"
}, v3 = {
	in_a_meeting: {
		emoji: "💬",
		textKey: q0("status|set_status|in_a_meeting")
	},
	focus_time: {
		emoji: "💡",
		textKey: q0("status|set_status|focus_time")
	},
	on_the_road: {
		emoji: "🚙",
		textKey: q0("status|set_status|on_the_road")
	},
	be_right_back: {
		emoji: "☕️",
		textKey: q0("status|set_status|be_right_back")
	},
	away: {
		emoji: "🌴",
		textKey: q0("status|set_status|away")
	},
	custom: {
		emoji: "✍️",
		textKey: q0("status|set_status|custom")
	}
}, y3 = Object.keys(v3);
function b3({ value: e }) {
	return /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w("span", {
		className: _3.dropdownEmoji,
		children: v3[e].emoji
	}), /* @__PURE__ */ w("span", { children: H(v3[e].textKey) })] });
}
function x3({ vm: e, initialCustomMode: t = !1 }) {
	let { userStatus: n, recentEmojis: r, disabled: i } = V(e), [a, o] = b(t), s = u((e) => e === null ? null : /* @__PURE__ */ w(b3, { value: e }), []);
	return n ? /* @__PURE__ */ w(c3, {
		status: n,
		clearStatus: e.clearStatus
	}) : a ? /* @__PURE__ */ w(g3, {
		onSave: (t) => {
			o(!1), e.setStatus(t);
		},
		onCancel: () => o(!1),
		recentEmojis: r,
		onRecordRecentEmoji: e.recordRecentEmoji
	}) : /* @__PURE__ */ w(ae, {
		values: y3,
		label: null,
		trigger: (e) => /* @__PURE__ */ w("div", {
			className: _3.setStatusContainer,
			children: /* @__PURE__ */ T(_e, {
				className: (0, R.default)(_3.setStatusTrigger, { [_3.disabledTrigger]: i }),
				"aria-label": H("status|set_status|set_status_prompt"),
				"aria-disabled": i,
				...e,
				children: [/* @__PURE__ */ w(I2, {}), /* @__PURE__ */ w(N, {
					as: "span",
					type: "body",
					size: "md",
					weight: "medium",
					children: H("status|set_status|set_status_prompt")
				})]
			})
		}),
		onValueChange: (t) => {
			if (t === "custom") {
				e.onSetCustomStatusClick ? e.onSetCustomStatusClick() : o(!0);
				return;
			}
			let n = v3[t];
			n && e.setStatus({
				emoji: n.emoji,
				text: H(n.textKey)
			});
		},
		renderItem: s,
		disabled: i
	});
}
// src/menus/UserMenu/UserMenu.tsx
function S3({ vm: e, className: t }) {
	let { userId: n, displayName: r, avatarUrl: i, expanded: a, open: o, actions: s, showAvatar: c, userStatus: l, setStatusViewModel: u, showUserStatus: d = !0 } = V(e), { translate: f } = z(), p = /* @__PURE__ */ w("button", {
		className: o3.triggerButton,
		"aria-label": f("menus|user_menu|title"),
		type: "button",
		children: /* @__PURE__ */ T("div", {
			className: o3.avatarWrapper,
			children: [/* @__PURE__ */ w(D, {
				id: n,
				name: r,
				type: "round",
				size: "36px",
				src: i,
				className: l ? o3.avatarWithStatus : void 0
			}), l && /* @__PURE__ */ w(N, {
				as: "div",
				className: o3.iconStatusEmoji,
				children: l.emoji
			})]
		})
	});
	return /* @__PURE__ */ T("div", {
		className: (0, R.default)(o3.wrapper, t),
		children: [/* @__PURE__ */ T(ve, {
			open: o,
			showTitle: !1,
			title: f("menus|user_menu|title"),
			trigger: p,
			onOpenChange: e.setOpen,
			align: "start",
			side: "right",
			className: o3.container,
			children: [
				/* @__PURE__ */ T("section", {
					className: (0, R.default)(o3.profile, o3.profilePrimary),
					children: [
						c && /* @__PURE__ */ w(D, {
							id: n,
							name: r,
							type: "round",
							size: "64px",
							src: i
						}),
						/* @__PURE__ */ w(N, {
							className: (0, R.default)(o3.displayname, o3.constrainedText),
							type: "body",
							size: "lg",
							weight: "semibold",
							as: "span",
							children: r
						}),
						d && /* @__PURE__ */ w(x3, { vm: u })
					]
				}),
				/* @__PURE__ */ T("section", {
					className: (0, R.default)(o3.profile, o3.profileSecondary),
					children: [
						/* @__PURE__ */ w(N, {
							"data-testid": "userId",
							size: "md",
							as: "span",
							type: "body",
							className: (0, R.default)(o3.userId, o3.constrainedText),
							children: n
						}),
						s.createAccount && /* @__PURE__ */ w(k, {
							className: o3.createAccount,
							size: "md",
							as: "button",
							kind: "primary",
							onClick: e.createAccount,
							children: f("menus|user_menu|create_an_account")
						}),
						s.signIn && /* @__PURE__ */ T(N, {
							as: "span",
							weight: "medium",
							children: [f("menus|user_menu|got_an_account"), /* @__PURE__ */ w(_e, {
								as: "button",
								onClick: e.signIn,
								children: f("menus|user_menu|sign_in")
							})]
						})
					]
				}),
				/* @__PURE__ */ w(Ce, {}),
				/* @__PURE__ */ T("section", {
					className: o3.actions,
					children: [
						s.openHomePage && /* @__PURE__ */ w(M, {
							Icon: Xy,
							label: f("user_menu|open_home"),
							onSelect: e.openHomePage
						}),
						s.linkNewDevice && /* @__PURE__ */ w(M, {
							Icon: by,
							label: f("user_menu|link_new_device"),
							onSelect: e.linkNewDevice
						}),
						s.openSecurity && /* @__PURE__ */ w(M, {
							Icon: u2,
							label: f("user_menu|open_security"),
							onSelect: e.openSecurity
						}),
						s.openFeedback && /* @__PURE__ */ w(M, {
							Icon: Xv,
							label: f("user_menu|open_feedback"),
							onSelect: e.openFeedback
						}),
						s.openSettings && /* @__PURE__ */ w(M, {
							Icon: X2,
							label: f("user_menu|open_settings"),
							onSelect: e.openSettings
						})
					]
				})
			]
		}), a && /* @__PURE__ */ w(N, {
			type: "heading",
			size: "sm",
			as: "span",
			weight: "semibold",
			className: o3.displayName,
			children: r
		})]
	});
}
var C3 = {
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
function w3({ vm: e, className: t }) {
	let { translate: n } = z(), { shouldRender: r, isVisible: i, isNotification: a, isHighlight: o, isKnocked: s, badgeType: c, symbol: l, isClickable: u, ariaLabel: d, tabIndex: f, showUnsentTooltip: p } = V(e);
	if (!r) return /* @__PURE__ */ w(C, {});
	let m = (0, R.default)(t, C3.notificationBadge, {
		[C3.visible]: i,
		[C3.notification]: a,
		[C3.highlight]: o,
		[C3.dot]: c === "dot",
		[C3.badge2Char]: c === "badge_2char",
		[C3.badge3Char]: c === "badge_3char",
		"cpd-theme-light": c !== "dot"
	}), h = o ? "highlight" : a ? "notification" : void 0, g = s ? /* @__PURE__ */ w(Wv, { "aria-label": n("room|knock_sent") }) : /* @__PURE__ */ w("span", {
		className: C3.count,
		children: l
	}), _ = u ? /* @__PURE__ */ w("button", {
		type: "button",
		"data-testid": "notification-badge",
		"data-badge-type": c,
		"data-notification-level": h,
		className: m,
		"aria-label": d,
		tabIndex: f,
		onClick: e.onClick,
		children: g
	}) : /* @__PURE__ */ w("div", {
		"data-testid": "notification-badge",
		"data-badge-type": c,
		"data-notification-level": h,
		className: m,
		children: g
	});
	return p ? /* @__PURE__ */ w(P, {
		label: n("notifications|message_didnt_send"),
		placement: "right",
		children: _
	}) : _;
}
var T3 = {
	readMarker: "_readMarker_1t1ld_8",
	labelledMarker: "_labelledMarker_1t1ld_16",
	labelledLine: "_labelledLine_1t1ld_23",
	label: "_label_1t1ld_16",
	line: "_line_1t1ld_36"
};
// src/room/timeline/ReadMarker/ReadMarker.tsx
function E3({ eventId: e, kind: t, showLine: n = !0, label: r, as: i = "li", onCurrentMarkerRef: a, onGhostLineRef: o, onGhostTransitionEnd: s, className: c }) {
	let l = t === "current" && n && r !== void 0, u = null;
	return t === "ghost" ? u = /* @__PURE__ */ w("hr", {
		className: T3.line,
		ref: o,
		onTransitionEnd: s,
		"data-eventid": e
	}) : l ? u = /* @__PURE__ */ w("div", {
		className: T3.labelledLine,
		role: "separator",
		"aria-label": r,
		children: /* @__PURE__ */ w("span", {
			className: T3.label,
			children: r
		})
	}) : n && (u = /* @__PURE__ */ w("hr", { className: T3.line })), /* @__PURE__ */ w(i, {
		className: (0, R.default)(c, T3.readMarker, { [T3.labelledMarker]: l }),
		ref: t === "current" ? a : void 0,
		"data-scroll-tokens": t === "current" ? e : void 0,
		children: u
	});
}
// src/room/timeline/EventPresentation/EventPresentationContext.ts
var D3 = {
	layout: "group",
	density: "default"
}, O3 = i(D3);
O3.displayName = "EventPresentationContext";
var k3 = O3.Provider;
function A3() {
	return d(O3);
}
function j3() {
	let { layout: e, density: t } = A3();
	return {
		"data-event-layout": e,
		"data-event-density": t
	};
}
// src/core/utils/applyReplacerOnString.ts
function M3(e, t) {
	return t ? (Array.isArray(e) ? e : [e]).map((e, n) => typeof e == "string" && t(new Le(e), 0) || e) : e;
}
// src/room/timeline/event-tile/body/EventContentBodyView/EventContentBodyView.tsx
var N3 = c(function({ vm: e, as: t, ref: n }) {
	let { body: r, formattedBody: i, replacer: a, className: o, dir: s, parseFormattedBody: c } = V(e), l = i ? (c ?? ((e, t) => Ie(e, t ? { replace: t } : void 0)))(i, a) : M3(r, a);
	return w(t === "span" ? "span" : "div", {
		ref: n,
		className: o,
		dir: s,
		children: l
	});
}), P3 = {
	content: "_content_1wtpw_8",
	icon: "_icon_1wtpw_17"
};
// src/room/timeline/event-tile/body/HiddenBodyView/HiddenBodyView.tsx
function F3({ vm: e, className: t, ref: n }) {
	let { reason: r } = V(e), i = z().translate, a = r ? i("timeline|pending_moderation_reason", { reason: r }) : i("timeline|pending_moderation");
	return /* @__PURE__ */ T("span", {
		className: (0, R.default)(P3.content, t),
		ref: n,
		children: [/* @__PURE__ */ w(g4, {
			className: P3.icon,
			"aria-hidden": "true"
		}), /* @__PURE__ */ w(N, {
			as: "span",
			children: a
		})]
	});
}
var I3 = {
	button: "_button_1ync4_8",
	content: "_content_1ync4_27",
	icon: "_icon_1ync4_34"
};
// src/room/timeline/event-tile/body/HiddenMediaPlaceholder/HiddenMediaPlaceholder.tsx
function L3({ className: e, onClick: t, children: n }) {
	return /* @__PURE__ */ w("button", {
		type: "button",
		onClick: t,
		className: (0, R.default)(I3.button, e),
		children: /* @__PURE__ */ T("span", {
			className: I3.content,
			children: [/* @__PURE__ */ w(v4, {
				className: I3.icon,
				"aria-hidden": "true"
			}), /* @__PURE__ */ w("span", { children: n })]
		})
	});
}
var R3 = {
	content: "_content_1xhpr_8",
	icon: "_icon_1xhpr_17"
};
// src/room/timeline/event-tile/body/RedactedBodyView/RedactedBodyView.tsx
function z3({ vm: e, className: t, ref: n }) {
	let { text: r, tooltip: i } = V(e), a = /* @__PURE__ */ T("span", {
		className: (0, R.default)(R3.content, t),
		ref: n,
		children: [/* @__PURE__ */ w(vy, {
			className: R3.icon,
			"aria-hidden": "true"
		}), /* @__PURE__ */ w("span", { children: r })]
	});
	return i ? /* @__PURE__ */ w(P, {
		description: i,
		children: a
	}) : a;
}
var B3 = {
	content: "_content_1dw8a_8",
	invalid: "_invalid_1dw8a_99"
}, V3 = { mediaBody: "_mediaBody_9mib0_8" };
// src/room/timeline/event-tile/body/MediaBody/MediaBody.tsx
function H3({ as: e, className: t, children: n, ...r }) {
	return /* @__PURE__ */ w(e || "div", {
		className: (0, R.default)("mx_MediaBody", V3.mediaBody, t),
		...r,
		children: n
	});
}
// src/room/timeline/event-tile/body/MFileBodyView/FileBodyView.tsx
var U3 = /* @__PURE__ */ function(e) {
	return e.EXPORT = "EXPORT", e.DECRYPTION_PENDING = "DECRYPTION_PENDING", e.ENCRYPTED = "ENCRYPTED", e.UNENCRYPTED = "UNENCRYPTED", e.INVALID = "INVALID", e;
}({}), W3 = /* @__PURE__ */ function(e) {
	return e.ATTACHMENT = "ATTACHMENT", e.AUDIO = "AUDIO", e.DOWNLOAD = "DOWNLOAD", e.VIDEO = "VIDEO", e;
}({});
function G3(e) {
	return e === "AUDIO" ? w4 : e === "DOWNLOAD" ? Ey : e === "VIDEO" ? f4 : Kv;
}
function K3({ vm: e, refIFrame: t, refLink: n, className: r }) {
	let { translate: i } = z(), { state: a, showInfo: o, infoLabel: s, infoTooltip: c, infoIcon: l, infoHref: u, showDownload: d, downloadLabel: f, downloadTitle: p, downloadHref: m, showOpen: h, openLabel: g, showInlineDownload: _ } = V(e), v = s ?? i("common|attachment"), y = c ?? v, b = G3(l), x = f ?? i("action|download"), S = /* @__PURE__ */ w(k, {
		as: "button",
		size: "md",
		kind: "secondary",
		"aria-label": v,
		Icon: b,
		onClick: e.onInfoClick,
		children: /* @__PURE__ */ w("span", { children: v })
	}), E = _ || h && g ? /* @__PURE__ */ T("div", {
		"data-type": "actions",
		children: [_ && /* @__PURE__ */ w(j, {
			size: "28px",
			kind: "secondary",
			"aria-label": x,
			tooltip: x,
			onClick: e.onInfoClick,
			children: /* @__PURE__ */ w(Ey, {})
		}), h && g && /* @__PURE__ */ w(j, {
			size: "28px",
			kind: "secondary",
			"aria-label": g,
			tooltip: g,
			onClick: e.onOpenClick,
			children: /* @__PURE__ */ w(By, {})
		})]
	}) : null, D = o ? E ? /* @__PURE__ */ T(H3, {
		"data-type": "info",
		children: [/* @__PURE__ */ w(P, {
			description: y,
			placement: "right",
			children: S
		}), E]
	}) : /* @__PURE__ */ w(P, {
		description: y,
		placement: "right",
		children: /* @__PURE__ */ w(H3, {
			"data-type": "info",
			children: S
		})
	}) : null, ee = (0, R.default)(B3.content, r), O = p ?? x;
	switch (a) {
		case "EXPORT": return /* @__PURE__ */ w("span", {
			className: ee,
			children: /* @__PURE__ */ w("a", {
				href: u,
				children: D
			})
		});
		case "DECRYPTION_PENDING": return /* @__PURE__ */ T("span", {
			className: ee,
			children: [D, d && /* @__PURE__ */ w("div", {
				"data-type": "download",
				children: /* @__PURE__ */ w(k, {
					size: "md",
					kind: "secondary",
					Icon: Ey,
					onClick: e.onDownloadClick,
					children: x
				})
			})]
		});
		case "ENCRYPTED": return /* @__PURE__ */ T("span", {
			className: ee,
			children: [D, d && /* @__PURE__ */ T("div", {
				"data-type": "download",
				children: [/* @__PURE__ */ w("div", {
					"aria-hidden": !0,
					style: { display: "none" },
					children: /* @__PURE__ */ w(k, {
						size: "md",
						kind: "secondary",
						Icon: Ey,
						as: "a",
						ref: n
					})
				}), /* @__PURE__ */ w("iframe", {
					"aria-hidden": !0,
					title: O,
					src: "usercontent/",
					onLoad: e.onDownloadIframeLoad,
					ref: t,
					sandbox: "allow-scripts allow-downloads"
				})]
			})]
		});
		case "UNENCRYPTED": return /* @__PURE__ */ T("span", {
			className: ee,
			children: [D, d && /* @__PURE__ */ w("div", {
				"data-type": "download",
				children: /* @__PURE__ */ w(k, {
					size: "md",
					kind: "secondary",
					Icon: Ey,
					as: "a",
					href: m,
					target: "_blank",
					rel: "noreferrer noopener",
					onClick: e.onDownloadLinkClick,
					children: x
				})
			})]
		});
		default: return /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w("span", {
			className: ee,
			children: D
		}), /* @__PURE__ */ w("span", {
			className: (0, R.default)(ee, B3.invalid),
			children: i("timeline|m.file|error_invalid")
		})] });
	}
}
// ../../node_modules/.pnpm/blurhash@2.0.5/node_modules/blurhash/dist/esm/index.js
var q3 = /* @__PURE__ */ "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~".split(""), J3 = (e) => {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = q3.indexOf(r);
		t = t * 83 + i;
	}
	return t;
}, Y3 = (e) => {
	let t = e / 255;
	return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}, X3 = (e) => {
	let t = Math.max(0, Math.min(1, e));
	return Math.trunc(t <= .0031308 ? t * 12.92 * 255 + .5 : (1.055 * t ** .4166666666666667 - .055) * 255 + .5);
}, Z3 = (e) => e < 0 ? -1 : 1, Q3 = (e, t) => Z3(e) * Math.abs(e) ** +t, $3 = class extends Error {
	constructor(e) {
		super(e), this.name = "ValidationError", this.message = e;
	}
}, e6 = (e) => {
	if (!e || e.length < 6) throw new $3("The blurhash string must be at least 6 characters");
	let t = J3(e[0]), n = Math.floor(t / 9) + 1, r = t % 9 + 1;
	if (e.length !== 4 + 2 * r * n) throw new $3(`blurhash length mismatch: length is ${e.length} but it should be ${4 + 2 * r * n}`);
}, t6 = (e) => {
	let t = e >> 16, n = e >> 8 & 255, r = e & 255;
	return [
		Y3(t),
		Y3(n),
		Y3(r)
	];
}, n6 = (e, t) => {
	let n = Math.floor(e / 361), r = Math.floor(e / 19) % 19, i = e % 19;
	return [
		Q3((n - 9) / 9, 2) * t,
		Q3((r - 9) / 9, 2) * t,
		Q3((i - 9) / 9, 2) * t
	];
}, r6 = (e, t, n, r) => {
	e6(e), r |= 1;
	let i = J3(e[0]), a = Math.floor(i / 9) + 1, o = i % 9 + 1, s = (J3(e[1]) + 1) / 166, c = Array(o * a);
	for (let t = 0; t < c.length; t++) if (t === 0) {
		let n = J3(e.substring(2, 6));
		c[t] = t6(n);
	} else {
		let n = J3(e.substring(4 + t * 2, 6 + t * 2));
		c[t] = n6(n, s * r);
	}
	let l = t * 4, u = new Uint8ClampedArray(l * n);
	for (let e = 0; e < n; e++) for (let r = 0; r < t; r++) {
		let i = 0, s = 0, d = 0;
		for (let l = 0; l < a; l++) for (let a = 0; a < o; a++) {
			let u = Math.cos(Math.PI * r * a / t) * Math.cos(Math.PI * e * l / n), f = c[a + l * o];
			i += f[0] * u, s += f[1] * u, d += f[2] * u;
		}
		let f = X3(i), p = X3(s), m = X3(d);
		u[4 * r + 0 + e * l] = f, u[4 * r + 1 + e * l] = p, u[4 * r + 2 + e * l] = m, u[4 * r + 3 + e * l] = 255;
	}
	return u;
}, i6 = Object.defineProperty, a6 = Object.defineProperties, o6 = Object.getOwnPropertyDescriptors, s6 = Object.getOwnPropertySymbols, c6 = Object.prototype.hasOwnProperty, l6 = Object.prototype.propertyIsEnumerable, u6 = (e, t, n) => t in e ? i6(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, d6 = (e, t) => {
	for (var n in t ||= {}) c6.call(t, n) && u6(e, n, t[n]);
	if (s6) for (var n of s6(t)) l6.call(t, n) && u6(e, n, t[n]);
	return e;
}, f6 = (e, t) => a6(e, o6(t)), p6 = (e, t) => {
	var n = {};
	for (var r in e) c6.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && s6) for (var r of s6(e)) t.indexOf(r) < 0 && l6.call(e, r) && (n[r] = e[r]);
	return n;
}, m6 = class extends e.PureComponent {
	constructor() {
		super(...arguments), this.canvas = null, this.handleRef = (e) => {
			this.canvas = e, this.draw();
		}, this.draw = () => {
			let { hash: e, height: t, punch: n, width: r } = this.props;
			if (this.canvas) {
				let i = r6(e, r, t, n), a = this.canvas.getContext("2d"), o = a.createImageData(r, t);
				o.data.set(i), a.putImageData(o, 0, 0);
			}
		};
	}
	componentDidUpdate() {
		this.draw();
	}
	render() {
		let t = this.props, { hash: n, height: r, width: i } = t, a = p6(t, [
			"hash",
			"height",
			"width"
		]);
		return e.createElement("canvas", f6(d6({}, a), {
			height: r,
			width: i,
			ref: this.handleRef
		}));
	}
};
m6.defaultProps = {
	height: 128,
	width: 128
};
var h6 = {
	position: "absolute",
	top: 0,
	bottom: 0,
	left: 0,
	right: 0,
	width: "100%",
	height: "100%"
}, g6 = class extends e.PureComponent {
	componentDidUpdate() {
		if (this.props.resolutionX <= 0) throw Error("resolutionX must be larger than zero");
		if (this.props.resolutionY <= 0) throw Error("resolutionY must be larger than zero");
	}
	render() {
		let t = this.props, { hash: n, height: r, width: i, punch: a, resolutionX: o, resolutionY: s, style: c } = t, l = p6(t, [
			"hash",
			"height",
			"width",
			"punch",
			"resolutionX",
			"resolutionY",
			"style"
		]);
		return e.createElement("div", f6(d6({}, l), { style: f6(d6({
			display: "inline-block",
			height: r,
			width: i
		}, c), { position: "relative" }) }), e.createElement(m6, {
			hash: n,
			height: s,
			width: o,
			punch: a,
			style: h6
		}));
	}
};
g6.defaultProps = {
	height: 128,
	width: 128,
	resolutionX: 32,
	resolutionY: 32
};
var _6 = {
	root: "_root_6eb3o_8",
	link: "_link_6eb3o_17",
	thumbnailContainer: "_thumbnailContainer_6eb3o_29",
	placeholder: "_placeholder_6eb3o_38",
	placeholderBlurhash: "_placeholderBlurhash_6eb3o_48",
	blurhash: "_blurhash_6eb3o_52",
	blurhashPulse: "_blurhashPulse_6eb3o_156",
	mediaContent: "_mediaContent_6eb3o_63",
	image: "_image_6eb3o_69",
	banner: "_banner_6eb3o_75",
	gifLabel: "_gifLabel_6eb3o_92",
	hiddenButton: "_hiddenButton_6eb3o_108",
	hiddenButtonContent: "_hiddenButtonContent_6eb3o_127",
	error: "_error_6eb3o_137",
	errorIcon: "_errorIcon_6eb3o_142"
}, v6 = /* @__PURE__ */ function(e) {
	return e.ERROR = "ERROR", e.HIDDEN = "HIDDEN", e.READY = "READY", e;
}({}), y6 = /* @__PURE__ */ function(e) {
	return e.NONE = "NONE", e.SPINNER = "SPINNER", e.BLURHASH = "BLURHASH", e;
}({});
function b6({ placeholder: e, blurhash: t, maxWidth: n, maxHeight: r, loadingLabel: i }) {
	switch (e) {
		case "BLURHASH": return t ? /* @__PURE__ */ w(g6, {
			className: _6.blurhash,
			hash: t,
			width: n ?? 320,
			height: r ?? 240
		}) : /* @__PURE__ */ w(he, {
			"aria-label": i,
			role: "progressbar"
		});
		case "SPINNER": return /* @__PURE__ */ w(he, {
			"aria-label": i,
			role: "progressbar"
		});
		default: return null;
	}
}
function x6({ vm: e, className: t, containerClassName: n, imageClassName: r, imageRef: i, children: a }) {
	let { translate: o } = z(), { state: s, alt: c, errorLabel: l, hiddenButtonLabel: u, src: d, thumbnailSrc: f, showAnimatedContentOnHover: p, placeholder: m = "NONE", blurhash: h, maxWidth: g, maxHeight: _, aspectRatio: v, isSvg: y, gifLabel: x, bannerLabel: S, tooltipLabel: C, linkUrl: E, linkTarget: D } = V(e), [ee, O] = b(!1), [k, te] = b(!1), ne = ee || k, re = (0, R.default)(t, _6.root), ie = (0, R.default)(n, _6.thumbnailContainer), ae = (0, R.default)(r, _6.image);
	if (s === "ERROR") {
		let e = _ === void 0 ? void 0 : { "--mx-image-reserved-height": `${_}px` };
		return /* @__PURE__ */ T("span", {
			className: (0, R.default)(re, _6.error),
			style: e,
			children: [/* @__PURE__ */ w(Qy, {
				className: _6.errorIcon,
				width: "16",
				height: "16"
			}), l]
		});
	}
	let oe = ne && p && d ? d : f ?? d, se = g === void 0 ? void 0 : `${g}px`, ce = g === void 0 ? void 0 : "100%", le = {
		width: se,
		maxWidth: ce,
		maxHeight: _,
		aspectRatio: v
	}, ue = y ? {
		width: se,
		maxWidth: ce,
		maxHeight: _
	} : void 0, de = b6({
		placeholder: m,
		blurhash: h,
		maxWidth: g,
		maxHeight: _,
		loadingLabel: o("common|loading")
	}), A = de !== null, fe = s === "HIDDEN" ? /* @__PURE__ */ w("div", {
		style: {
			width: g,
			height: _
		},
		children: /* @__PURE__ */ w("button", {
			type: "button",
			className: _6.hiddenButton,
			onClick: e.onHiddenButtonClick,
			children: /* @__PURE__ */ T("div", {
				className: _6.hiddenButtonContent,
				children: [/* @__PURE__ */ w(v4, {}), /* @__PURE__ */ w("span", { children: u })]
			})
		})
	}) : oe ? /* @__PURE__ */ w("img", {
		className: ae,
		src: oe,
		alt: c,
		ref: i,
		onError: e.onImageError,
		onLoad: e.onImageLoad,
		onMouseEnter: () => O(!0),
		onMouseLeave: () => O(!1)
	}) : null, j = s === "READY" && S && ne ? /* @__PURE__ */ w("span", {
		className: _6.banner,
		children: S
	}) : null, pe = s === "READY" && x && !ne ? /* @__PURE__ */ w("p", {
		className: _6.gifLabel,
		children: x
	}) : null, me = /* @__PURE__ */ T("div", {
		className: ie,
		style: le,
		children: [A && /* @__PURE__ */ w("div", {
			className: (0, R.default)(_6.placeholder, { [_6.placeholderBlurhash]: m === "BLURHASH" && !!h }),
			children: de
		}), /* @__PURE__ */ T("div", {
			className: _6.mediaContent,
			style: ue,
			children: [
				fe,
				pe,
				j
			]
		})]
	});
	return C && (me = /* @__PURE__ */ w(P, {
		description: C,
		placement: "right",
		isTriggerInteractive: !0,
		children: me
	})), s === "READY" && E && (me = /* @__PURE__ */ w("a", {
		href: E,
		target: D,
		rel: D === "_blank" ? "noreferrer noopener" : void 0,
		className: _6.link,
		onClick: e.onLinkClick,
		onFocus: () => te(!0),
		onBlur: () => te(!1),
		children: me
	})), /* @__PURE__ */ T("div", {
		className: re,
		children: [me, a]
	});
}
var S6 = {
	root: "_root_1rkau_8",
	measureImage: "_measureImage_1rkau_13",
	thumbnailContainer: "_thumbnailContainer_1rkau_17",
	placeholder: "_placeholder_1rkau_26",
	spinner: "_spinner_1rkau_35",
	blurhash: "_blurhash_1rkau_44",
	blurhashPulse: "_blurhashPulse_1rkau_98",
	mediaContent: "_mediaContent_1rkau_48",
	image: "_image_1rkau_53",
	banner: "_banner_1rkau_59",
	gifLabel: "_gifLabel_1rkau_76"
}, C6 = /* @__PURE__ */ function(e) {
	return e.NONE = "NONE", e.SPINNER = "SPINNER", e.BLURHASH = "BLURHASH", e;
}({});
function w6({ placeholder: e, blurhash: t, maxWidth: n, maxHeight: r, loadingLabel: i }) {
	switch (e) {
		case "BLURHASH": return t ? /* @__PURE__ */ w(g6, {
			className: S6.blurhash,
			hash: t,
			width: n ?? 58,
			height: r ?? 44
		}) : /* @__PURE__ */ w("div", {
			className: S6.spinner,
			children: /* @__PURE__ */ w(he, {
				size: 32,
				"aria-label": i,
				role: "progressbar"
			})
		});
		case "SPINNER": return /* @__PURE__ */ w("div", {
			className: S6.spinner,
			children: /* @__PURE__ */ w(he, {
				size: 32,
				"aria-label": i,
				role: "progressbar"
			})
		});
		default: return null;
	}
}
function T6({ className: e, imageRef: t, src: n, thumbnailSrc: r, alt: i, maxWidth: a, maxHeight: o, aspectRatio: s, isSvg: c, placeholder: l = "NONE", blurhash: u, showAnimatedContentOnHover: d, showImage: f = !0, gifLabel: p, bannerLabel: m, onImageLoad: h, onImageError: g }) {
	let { translate: _ } = z(), [v, y] = b(!1), x = v && d && n ? n : r ?? n;
	if (!x) return /* @__PURE__ */ w("div", { className: (0, R.default)(S6.root, e) });
	if (a === void 0 || o === void 0 || s === void 0) return f ? /* @__PURE__ */ w("div", {
		className: (0, R.default)(S6.root, e),
		children: /* @__PURE__ */ w("img", {
			className: S6.measureImage,
			src: x,
			ref: t,
			alt: i,
			onError: g,
			onLoad: h
		})
	}) : /* @__PURE__ */ w("div", { className: (0, R.default)(S6.root, e) });
	let S = {
		maxWidth: a,
		maxHeight: o,
		aspectRatio: s
	}, C = c ? {
		width: a,
		maxWidth: a,
		maxHeight: o
	} : {
		width: "100%",
		height: "100%",
		maxWidth: a,
		maxHeight: o
	}, E = w6({
		placeholder: l,
		blurhash: u,
		maxWidth: a,
		maxHeight: o,
		loadingLabel: _("common|loading")
	});
	return /* @__PURE__ */ w("div", {
		className: (0, R.default)(S6.root, e),
		children: /* @__PURE__ */ T("div", {
			className: S6.thumbnailContainer,
			style: S,
			children: [E && /* @__PURE__ */ w("div", {
				className: S6.placeholder,
				children: E
			}), /* @__PURE__ */ T("div", {
				className: S6.mediaContent,
				style: C,
				children: [
					f ? /* @__PURE__ */ w("img", {
						className: S6.image,
						src: x,
						ref: t,
						alt: i,
						onError: g,
						onLoad: h,
						onMouseEnter: () => y(!0),
						onMouseLeave: () => y(!1)
					}) : null,
					p && !v ? /* @__PURE__ */ w("p", {
						className: S6.gifLabel,
						children: p
					}) : null,
					m && v ? /* @__PURE__ */ w("span", {
						className: S6.banner,
						children: m
					}) : null
				]
			})]
		})
	});
}
var E6 = {
	content: "_content_1sgf8_8",
	allowButton: "_allowButton_1sgf8_13"
};
// src/room/timeline/event-tile/body/MjolnirBodyView/MjolnirBodyView.tsx
function D6({ vm: e, className: t, ref: n }) {
	V(e);
	let r = z().translate;
	return /* @__PURE__ */ w("div", {
		className: (0, R.default)(E6.content, t),
		ref: n,
		children: /* @__PURE__ */ w("i", { children: r("timeline|mjolnir|message_hidden", {}, { a: (t) => /* @__PURE__ */ w("button", {
			type: "button",
			className: E6.allowButton,
			onClick: (t) => {
				t.preventDefault(), t.stopPropagation(), e.onAllow();
			},
			children: t
		}) }) })
	});
}
var O6 = {
	root: "_root_acuv8_1",
	container: "_container_acuv8_5",
	video: "_video_acuv8_10",
	hiddenButton: "_hiddenButton_acuv8_17",
	hiddenButtonContent: "_hiddenButtonContent_acuv8_30",
	loadingContainer: "_loadingContainer_acuv8_40",
	error: "_error_acuv8_48"
}, k6 = {
	ERROR: "ERROR",
	HIDDEN: "HIDDEN",
	LOADING: "LOADING",
	READY: "READY"
};
function A6({ vm: e, className: t, containerClassName: n, videoRef: r, children: i }) {
	let { state: a, videoLabel: o, videoTitle: s, hiddenButtonLabel: c, errorLabel: l, maxWidth: u, maxHeight: d, aspectRatio: f, src: p, poster: m, preload: h, controls: g, muted: _, autoPlay: v } = V(e), y = (0, R.default)(t, O6.root), b = (0, R.default)(n, O6.container), x = {
		width: u === void 0 ? void 0 : `min(100%, ${u}px)`,
		maxWidth: u,
		maxHeight: d,
		aspectRatio: f
	};
	return a === k6.ERROR ? /* @__PURE__ */ T("span", {
		className: (0, R.default)(y, O6.error),
		children: [/* @__PURE__ */ w(Ky, {
			width: "16",
			height: "16"
		}), l]
	}) : a === k6.HIDDEN ? /* @__PURE__ */ w("span", {
		className: y,
		children: /* @__PURE__ */ w("div", {
			className: b,
			style: x,
			children: /* @__PURE__ */ w("button", {
				type: "button",
				onClick: e.onPreviewClick,
				className: O6.hiddenButton,
				children: /* @__PURE__ */ T("div", {
					className: O6.hiddenButtonContent,
					children: [/* @__PURE__ */ w(v4, {}), /* @__PURE__ */ w("span", { children: c })]
				})
			})
		})
	}) : a === k6.LOADING ? /* @__PURE__ */ w("span", {
		className: y,
		children: /* @__PURE__ */ w("div", {
			className: b,
			style: x,
			children: /* @__PURE__ */ w("div", {
				className: O6.loadingContainer,
				children: /* @__PURE__ */ w(he, {
					"aria-label": "Loading...",
					role: "progressbar"
				})
			})
		})
	}) : /* @__PURE__ */ T("span", {
		className: y,
		children: [/* @__PURE__ */ w("div", {
			className: b,
			style: x,
			"data-video-body-mask-target": "",
			children: /* @__PURE__ */ w("video", {
				className: O6.video,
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
var j6 = {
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
}, M6 = /* @__PURE__ */ function(e) {
	return e.TEXT = "TEXT", e.NOTICE = "NOTICE", e.EMOTE = "EMOTE", e.CAPTION = "CAPTION", e;
}({}), N6 = /* @__PURE__ */ function(e) {
	return e.NONE = "NONE", e.LINK = "LINK", e;
}({});
function P6(e, t) {
	return !t || !s(e) ? e : r(e, { ref: t });
}
function F6({ vm: e, body: n, bodyRef: r, urlPreviews: i, className: a }) {
	let o = j3(), { id: s, kind: c, bodyWrapper: l = "NONE", bodyLinkHref: u, showEditedMarker: d, editedMarkerText: f, editedMarkerAriaLabel: p, editedMarkerTooltip: m, editedMarkerCaption: h, showPendingModerationMarker: g, pendingModerationText: _, emoteSenderName: v } = V(e), y = (0, R.default)(a, j6.root, {
		[j6.text]: c === "TEXT",
		[j6.notice]: c === "NOTICE",
		[j6.emote]: c === "EMOTE",
		[j6.caption]: c === "CAPTION"
	}), b = P6(n, r), x = e.onEditedMarkerClick ? (t) => {
		t.preventDefault(), t.stopPropagation(), e.onEditedMarkerClick?.(t);
	} : void 0, S = [];
	if (d) {
		let e = /* @__PURE__ */ w("button", {
			type: "button",
			className: (0, R.default)(j6.annotation, j6.editedMarker),
			onClick: x,
			"aria-label": p,
			"data-textual-body-edited-marker": "",
			children: /* @__PURE__ */ w("span", { children: f })
		});
		S.push(m ? /* @__PURE__ */ w(P, {
			description: m,
			caption: h,
			isTriggerInteractive: !0,
			children: e
		}, "edited-marker") : t.cloneElement(e, { key: "edited-marker" }));
	}
	if (g && S.push(/* @__PURE__ */ w("span", {
		className: j6.annotation,
		"data-textual-body-pending-moderation": "",
		children: _
	}, "pending-moderation-marker")), l === "LINK" && u && (b = /* @__PURE__ */ w("a", {
		href: u,
		className: j6.bodyLink,
		children: b
	})), S.length > 0) {
		let e = (0, R.default)(j6.annotated, { [j6.annotatedInline]: c === "EMOTE" });
		b = T(c === "EMOTE" ? "span" : "div", {
			dir: "auto",
			className: e,
			"data-textual-body-annotation-wrapper": "",
			children: [b, S]
		});
	}
	return c === "EMOTE" ? /* @__PURE__ */ T("div", {
		id: s,
		className: y,
		onClick: e.onRootClick,
		dir: "auto",
		...o,
		children: [
			"*\xA0",
			/* @__PURE__ */ w("button", {
				type: "button",
				className: j6.emoteSender,
				onClick: e.onEmoteSenderClick,
				children: v
			}),
			"\xA0",
			b,
			i
		]
	}) : /* @__PURE__ */ T("div", {
		id: s,
		className: y,
		onClick: e.onRootClick,
		...o,
		children: [b, i]
	});
}
var I6 = { content: "_content_6gcu5_8" };
// src/room/timeline/event-tile/body/UnknownBodyView/UnknownBodyView.tsx
function L6({ text: e, className: t, ref: n }) {
	return /* @__PURE__ */ w("div", {
		className: (0, R.default)(I6.content, t),
		ref: n,
		children: e
	});
}
var R6 = {
	content: "_content_bkfxu_10",
	source: "_source_bkfxu_24",
	toggle: "_toggle_bkfxu_34",
	expanded: "_expanded_bkfxu_68"
};
// src/room/timeline/event-tile/body/ViewSourceEventView/ViewSourceEventView.tsx
function z6({ vm: e, className: t, expandedClassName: n, ref: r }) {
	let i = j3(), { expanded: a, preview: o, source: s } = V(e), c = (0, z().translate)("devtools|toggle_event"), l = (0, R.default)(R6.content, t, { [R6.expanded]: a }, a && n);
	return /* @__PURE__ */ T("span", {
		className: l,
		ref: r,
		...i,
		children: [a ? /* @__PURE__ */ w("pre", {
			className: R6.source,
			children: s
		}) : /* @__PURE__ */ w("code", {
			className: R6.source,
			children: o
		}), /* @__PURE__ */ w(P, {
			description: c,
			placement: "top",
			children: /* @__PURE__ */ w("button", {
				type: "button",
				"aria-label": c,
				className: R6.toggle,
				onClick: e.onToggle,
				children: w(a ? gy : By, {})
			})
		})]
	});
}
var B6 = {
	tileErrorView: "_tileErrorView_1nx8u_1",
	line: "_line_1nx8u_8",
	message: "_message_1nx8u_16",
	viewSourceButton: "_viewSourceButton_1nx8u_20"
};
// src/room/timeline/event-tile/EventTileView/TileErrorView/TileErrorView.tsx
function V6({ vm: e, className: t }) {
	let n = j3(), { message: r, eventType: i, bugReportCtaLabel: a, viewSourceCtaLabel: o } = V(e);
	return /* @__PURE__ */ w("li", {
		className: (0, R.default)(B6.tileErrorView, t),
		...n,
		children: /* @__PURE__ */ T("div", {
			className: B6.line,
			role: "status",
			children: [
				/* @__PURE__ */ T("span", {
					className: B6.message,
					children: [r, i && ` (${i})`]
				}),
				a && /* @__PURE__ */ w(k, {
					kind: "secondary",
					size: "md",
					onClick: e.onBugReportClick,
					children: a
				}),
				o && /* @__PURE__ */ w("button", {
					type: "button",
					className: B6.viewSourceButton,
					onClick: e.onViewSourceClick,
					children: o
				})
			]
		})
	});
}
var H6 = {
	pill: "_pill_v00ef_8",
	label: "_label_v00ef_14",
	icon: "_icon_v00ef_19"
};
// src/core/pill-input/Pill/Pill.tsx
function U6({ className: e, children: t, label: n, onClick: r, ...i }) {
	let a = p(), { translate: o } = z();
	return /* @__PURE__ */ T(B, {
		display: "inline-flex",
		gap: "var(--cpd-space-1x)",
		align: "center",
		className: (0, R.default)(H6.pill, e),
		...i,
		children: [
			t,
			/* @__PURE__ */ w("span", {
				id: a,
				className: H6.label,
				children: n
			}),
			r && /* @__PURE__ */ w(j, {
				type: "button",
				"aria-describedby": a,
				size: "16px",
				onClick: r,
				"aria-label": o("action|delete"),
				className: (0, R.default)(H6.icon, "mx_Dialog_nonDialogButton"),
				children: /* @__PURE__ */ w(fy, {})
			})
		]
	});
}
// ../../node_modules/.pnpm/react-merge-refs@3.0.2_react@19.3.1/node_modules/react-merge-refs/dist/index.js
function W6(e) {
	return (t) => {
		for (let n of e) K6(n, t);
	};
}
function G6(e) {
	return (t) => {
		let n = [];
		for (let r of e) {
			let e = K6(r, t), i = typeof e == "function";
			n.push(i ? e : () => K6(r, null));
		}
		return () => {
			for (let e of n) e();
		};
	};
}
function K6(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
var q6 = parseInt(S.split(".")[0], 10) >= 19 ? G6 : W6;
function J6(e) {
	return _(() => q6(e), e);
}
var Y6 = {
	pillInput: "_pillInput_fb9j9_8",
	input: "_input_fb9j9_24",
	largerInput: "_largerInput_fb9j9_36"
};
// src/core/pill-input/PillInput/PillInput.tsx
function X6({ className: e, children: t, onRemoveChildren: r, inputProps: i, ...a }) {
	let o = y(null), s = d0(i, ["onKeyDown", "ref"]), c = J6([o, i?.ref]), l = n.toArray(t).length > 0;
	return /* @__PURE__ */ T(B, {
		...a,
		gap: "var(--cpd-space-2x)",
		direction: "column",
		className: (0, R.default)(Y6.pillInput, e),
		onClick: (e) => {
			e.preventDefault(), e.stopPropagation(), o.current?.focus();
		},
		children: [l && /* @__PURE__ */ w(B, {
			gap: "var(--cpd-space-2x)",
			wrap: "wrap",
			align: "center",
			children: t
		}), /* @__PURE__ */ w("input", {
			ref: c,
			autoComplete: "off",
			className: Y6.input,
			onKeyDown: (e) => {
				let t = e.currentTarget.value.trim();
				e.key === "Backspace" && !t ? (e.preventDefault(), r?.(e)) : i?.onKeyDown?.(e);
			},
			...s
		})]
	});
}
var Z6 = {
	container: "_container_mcq5y_8",
	secondaryAction: "_secondaryAction_mcq5y_16",
	primaryAction: "_primaryAction_mcq5y_20",
	title: "_title_mcq5y_24",
	description: "_description_mcq5y_28"
}, Q6 = {
	ConnectionLost: "ConnectionLost",
	NeedsConsent: "NeedsConsent",
	ResourceLimited: "ResourceLimited",
	UnsentMessages: "UnsentMessages",
	LocalRoomFailed: "LocalRoomFailed"
};
function $6({ vm: e }) {
	let { translate: t } = z(), n = V(e), r = p(), i = u((t) => {
		t.preventDefault(), e.onDeleteAllClick?.();
	}, [e]), a = u((t) => {
		t.preventDefault(), e.onResendAllClick?.();
	}, [e]), o = u((t) => {
		t.preventDefault(), e.onRetryRoomCreationClick?.();
	}, [e]), s = u(() => {
		e.onTermsAndConditionsClicked?.();
	}, [e]);
	if (n.state === null) return null;
	switch (n.state) {
		case Q6.ConnectionLost: return /* @__PURE__ */ w(B4, {
			type: "info",
			role: "status",
			"aria-labelledby": r,
			children: /* @__PURE__ */ T("div", {
				className: Z6.container,
				children: [/* @__PURE__ */ w(N, {
					className: Z6.title,
					id: r,
					weight: "medium",
					children: H("tchap|server_connectivity_lost_title", void 0, { a: (e) => /* @__PURE__ */ w("a", {
						target: "_blank",
						rel: "noreferrer noopener",
						href: "https://status.tchap.numerique.gouv.fr",
						children: e
					}) })
				}), /* @__PURE__ */ w(N, {
					className: Z6.description,
					children: t("room|status_bar|server_connectivity_lost_description")
				})]
			})
		});
		case Q6.NeedsConsent: return /* @__PURE__ */ w(B4, {
			type: "info",
			role: "status",
			"aria-labelledby": r,
			actions: /* @__PURE__ */ w(k, {
				onClick: s,
				className: Z6.primaryAction,
				kind: "primary",
				size: "md",
				as: "a",
				href: n.consentUri,
				target: "_blank",
				rel: "noreferrer noopener",
				children: t("terms|tac_button")
			}),
			children: /* @__PURE__ */ w("div", {
				className: Z6.container,
				children: /* @__PURE__ */ w(N, {
					className: Z6.title,
					id: r,
					weight: "medium",
					children: t("room|status_bar|requires_consent_agreement_title")
				})
			})
		});
		case Q6.ResourceLimited: return /* @__PURE__ */ w(B4, {
			type: "info",
			role: "status",
			"aria-labelledby": r,
			actions: n.adminContactHref && /* @__PURE__ */ w(k, {
				kind: "secondary",
				size: "md",
				as: "a",
				href: n.adminContactHref,
				target: "_blank",
				rel: "noreferrer noopener",
				children: t("room|status_bar|contact_account_provider")
			}),
			children: /* @__PURE__ */ T("div", {
				className: Z6.container,
				children: [/* @__PURE__ */ w(N, {
					className: Z6.title,
					id: r,
					weight: "medium",
					children: {
						monthly_active_user: t("room|status_bar|monthly_user_limit_reached_title"),
						hs_disabled: t("room|status_bar|homeserver_blocked_title")
					}[n.resourceLimit] || t("room|status_bar|exceeded_resource_limit_title")
				}), /* @__PURE__ */ w(N, {
					className: Z6.description,
					children: t("room|status_bar|exceeded_resource_limit_description")
				})]
			})
		});
		case Q6.LocalRoomFailed: return /* @__PURE__ */ w(B4, {
			role: "status",
			type: "info",
			"aria-labelledby": r,
			actions: /* @__PURE__ */ w(k, {
				size: "md",
				kind: "primary",
				className: Z6.primaryAction,
				Icon: B2,
				onClick: o,
				children: t("action|retry")
			}),
			children: /* @__PURE__ */ w(N, {
				className: Z6.title,
				id: r,
				weight: "medium",
				children: t("room|status_bar|failed_to_create_room_title")
			})
		});
		case Q6.UnsentMessages: return /* @__PURE__ */ w(B4, {
			role: "status",
			type: "info",
			actions: n.isResending ? /* @__PURE__ */ w(he, {}) : /* @__PURE__ */ T(C, { children: [e.onDeleteAllClick && /* @__PURE__ */ w(k, {
				size: "md",
				kind: "secondary",
				Icon: vy,
				className: Z6.secondaryAction,
				onClick: i,
				children: t("room|status_bar|delete_all")
			}), e.onResendAllClick && /* @__PURE__ */ w(k, {
				size: "md",
				kind: "primary",
				Icon: B2,
				onClick: a,
				className: Z6.primaryAction,
				children: t("room|status_bar|retry_all")
			})] }),
			"aria-labelledby": r,
			children: /* @__PURE__ */ T("div", {
				className: Z6.container,
				children: [/* @__PURE__ */ w(N, {
					className: Z6.title,
					id: r,
					weight: "medium",
					children: H("tchap|server_connectivity_lost_title", void 0, { a: (e) => /* @__PURE__ */ w("a", {
						target: "_blank",
						rel: "noreferrer noopener",
						href: "https://status.tchap.numerique.gouv.fr",
						children: e
					}) })
				}), /* @__PURE__ */ w(N, {
					className: Z6.description,
					children: t("room|status_bar|select_messages_to_retry")
				})]
			})
		});
		default: return null;
	}
}
var eb = {
	container: "_container_2bui5_8",
	header: "_header_2bui5_22",
	avatar: "_avatar_2bui5_30",
	name: "_name_2bui5_34",
	roundedCornerContainer: "_roundedCornerContainer_2bui5_40"
}, tb = ({ vm: e, RoomAvatar: t }) => {
	let n = V(e), { translate: r } = z();
	return /* @__PURE__ */ T("div", {
		"data-testid": "widget-pip-container",
		className: eb.container,
		onMouseDown: e.onStartMoving,
		children: [/* @__PURE__ */ T("div", {
			className: eb.header,
			children: [
				/* @__PURE__ */ w(j, {
					size: "28px",
					"data-testid": "base-card-back-button",
					onClick: (t) => e.onBackClick(t),
					tooltip: r("action|back"),
					kind: "secondary",
					children: /* @__PURE__ */ w(oy, {})
				}),
				/* @__PURE__ */ w(t, {
					className: eb.avatar,
					size: "20px"
				}),
				/* @__PURE__ */ w("span", {
					className: eb.name,
					children: n.roomName
				})
			]
		}), /* @__PURE__ */ w("div", {
			className: eb.roundedCornerContainer,
			children: /* @__PURE__ */ w(e.persistentAppComponent, {
				persistentWidgetId: n.widgetId,
				persistentRoomId: n.roomId
			})
		})]
	});
}, nb = ({ vm: e, overlay: t }) => {
	let { hidden: n, classNames: r, persistKey: i, zIndex: a, pointerEvents: o } = V(e);
	return n ? null : /* @__PURE__ */ w("div", {
		className: r?.root,
		children: /* @__PURE__ */ w("div", {
			className: r?.persistedWrapper,
			children: /* @__PURE__ */ T(e.PersistedElement, {
				persistKey: i,
				zIndex: a,
				children: [/* @__PURE__ */ w("div", {
					className: r?.body,
					style: o ? { pointerEvents: o } : void 0,
					children: /* @__PURE__ */ w(e.ElementCall, {})
				}), t]
			})
		})
	});
}, rb = {
	mock: "_mock_oem66_8",
	sectionTitle: "_sectionTitle_oem66_23",
	secondary: "_secondary_oem66_27",
	error: "_error_oem66_31",
	members: "_members_oem66_35",
	buttons: "_buttons_oem66_41",
	log: "_log_oem66_45",
	config: "_config_oem66_46"
}, ib = ({ vm: e }) => {
	let { unknownRoom: t, roomId: n, intent: r, joined: i, theme: a, themeLabel: o, languageLabel: s, participants: c, audioEnabled: l, videoEnabled: u, alwaysOnScreen: d, canClose: f, supportsReactions: p, allowJoinUnmutedViaIntent: m, log: h, configJson: g, initializedWith: _ } = V(e), v = H("voip|element_call_mock|title");
	return t ? /* @__PURE__ */ w("section", {
		className: rb.mock,
		"aria-label": v,
		children: /* @__PURE__ */ w(N, {
			as: "span",
			size: "sm",
			className: rb.error,
			children: H("voip|element_call_mock|unknown_room", { roomId: n })
		})
	}) : /* @__PURE__ */ T("section", {
		className: rb.mock,
		"data-theme": a,
		"aria-label": v,
		children: [
			/* @__PURE__ */ w(ue, { children: v }),
			/* @__PURE__ */ w(N, {
				as: "span",
				size: "sm",
				className: rb.secondary,
				children: H("voip|element_call_mock|status", {
					roomId: n,
					intent: r,
					state: H(i ? "voip|element_call_mock|in_call" : "voip|element_call_mock|in_lobby"),
					theme: o,
					language: s
				})
			}),
			/* @__PURE__ */ T("section", { children: [/* @__PURE__ */ w(de, {
				className: rb.sectionTitle,
				children: H("voip|element_call_mock|participants")
			}), c.length === 0 ? /* @__PURE__ */ w(N, {
				as: "span",
				size: "sm",
				className: rb.secondary,
				children: H("voip|element_call_mock|no_participants")
			}) : /* @__PURE__ */ w("ul", {
				className: rb.members,
				children: c.map((e) => /* @__PURE__ */ w(N, {
					as: "li",
					children: e.label
				}, e.id))
			})] }),
			/* @__PURE__ */ T("section", { children: [
				/* @__PURE__ */ w(de, {
					className: rb.sectionTitle,
					children: "HostBridge"
				}),
				/* @__PURE__ */ T(B, {
					className: rb.buttons,
					wrap: "wrap",
					gap: "var(--cpd-space-2x)",
					children: [
						/* @__PURE__ */ w(k, {
							size: "md",
							kind: "primary",
							onClick: () => void e.toggleJoined(),
							children: i ? "notifyHungUp" : "notifyJoined"
						}),
						/* @__PURE__ */ T(k, {
							size: "md",
							kind: "secondary",
							onClick: () => void e.toggleAlwaysOnScreen(),
							children: [
								"setAlwaysOnScreen(",
								String(!d),
								")"
							]
						}),
						/* @__PURE__ */ w(k, {
							size: "md",
							kind: "secondary",
							onClick: () => void e.toggleAudio(),
							children: H(l ? "voip|element_call_mock|mute_audio" : "voip|element_call_mock|unmute_audio")
						}),
						/* @__PURE__ */ w(k, {
							size: "md",
							kind: "secondary",
							onClick: () => void e.toggleVideo(),
							children: H(u ? "voip|element_call_mock|mute_video" : "voip|element_call_mock|unmute_video")
						}),
						f && /* @__PURE__ */ w(k, {
							size: "md",
							kind: "tertiary",
							onClick: () => void e.close(),
							children: H("action|close")
						})
					]
				}),
				/* @__PURE__ */ w(N, {
					as: "span",
					size: "sm",
					className: rb.secondary,
					children: H("voip|element_call_mock|host_bridge_facts", {
						supportsReactions: String(p),
						allowJoinUnmutedViaIntent: String(m),
						close: H(f ? "action|yes" : "action|no")
					})
				}),
				/* @__PURE__ */ w("ol", {
					className: rb.log,
					"aria-label": H("voip|element_call_mock|log_label"),
					tabIndex: 0,
					children: h.map((e) => /* @__PURE__ */ w("li", { children: e.text }, e.id))
				})
			] }),
			/* @__PURE__ */ T("section", { children: [
				/* @__PURE__ */ w(de, {
					className: rb.sectionTitle,
					children: H("voip|element_call_mock|configuration")
				}),
				/* @__PURE__ */ w("pre", {
					className: rb.config,
					"aria-label": H("voip|element_call_mock|config_label"),
					tabIndex: 0,
					children: g
				}),
				/* @__PURE__ */ w(N, {
					as: "span",
					size: "sm",
					className: rb.secondary,
					children: H("voip|element_call_mock|initialized_with", { value: _ })
				})
			] })
		]
	});
};
// src/room/HistoryVisibilityBadge/HistoryVisibilityBadge.tsx
function ab({ historyVisibility: e }) {
	let t = {
		color: "var(--cpd-color-icon-info-primary)",
		width: "1rem",
		height: "1rem"
	};
	switch (e) {
		case "invited":
		case "joined": return /* @__PURE__ */ T(O, {
			kind: "default",
			children: [/* @__PURE__ */ w(g4, { ...t }), H("room|history_visibility_badge|private")]
		});
		case "shared": return /* @__PURE__ */ T(O, {
			kind: "default",
			children: [/* @__PURE__ */ w(Jy, { ...t }), H("room|history_visibility_badge|shared")]
		});
		case "world_readable": return /* @__PURE__ */ T(O, {
			kind: "default",
			children: [/* @__PURE__ */ w(c4, { ...t }), H("room|history_visibility_badge|world_readable")]
		});
		default: return null;
	}
}
var ob = {
	navigation: "_navigation_umj81_8",
	gutter: "_gutter_umj81_20"
};
// src/room/LightboxNavigationView/LightboxNavigationView.tsx
function sb({ vm: e, children: t, className: n }) {
	let { translate: r } = z(), { canGoToPrevious: i, canGoToNext: a, isNavigating: o } = V(e), s = y(null), c = y(null), l = y(null), u = y({
		canGoToPrevious: i,
		canGoToNext: a
	});
	f(() => {
		let e = u.current.canGoToPrevious && !i, t = u.current.canGoToNext && !a;
		u.current = {
			canGoToPrevious: i,
			canGoToNext: a
		}, (e || t) && (document.activeElement && document.activeElement !== document.body || ((t ? c.current : l.current) ?? s.current)?.focus());
	}, [i, a]);
	let d = i || a;
	return /* @__PURE__ */ T("div", {
		ref: s,
		className: (0, R.default)(ob.navigation, n),
		tabIndex: -1,
		children: [
			d && /* @__PURE__ */ w("div", {
				className: (0, R.default)(ob.gutter, "cpd-theme-dark"),
				children: i && /* @__PURE__ */ w(P, {
					label: r("action|previous"),
					children: /* @__PURE__ */ w(k, {
						ref: c,
						iconOnly: !0,
						kind: "secondary",
						size: "lg",
						Icon: oy,
						"aria-label": r("action|previous"),
						onClick: e.goToPrevious,
						disabled: o
					})
				})
			}),
			t,
			d && /* @__PURE__ */ w("div", {
				className: (0, R.default)(ob.gutter, "cpd-theme-dark"),
				children: a && /* @__PURE__ */ w(P, {
					label: r("action|next"),
					children: /* @__PURE__ */ w(k, {
						ref: l,
						iconOnly: !0,
						kind: "secondary",
						size: "lg",
						Icon: cy,
						"aria-label": r("action|next"),
						onClick: e.goToNext,
						disabled: o
					})
				})
			})
		]
	});
}
var cb = {
	viewer: "_viewer_c0xbv_8",
	toolbar: "_toolbar_c0xbv_19",
	body: "_body_c0xbv_31",
	message: "_message_c0xbv_37",
	error: "_error_c0xbv_50"
};
// src/room/right-panel/DocumentViewerView/DocumentViewerView.tsx
function lb({ status: e, toolbar: t, children: n, className: r }) {
	let { translate: i } = z();
	return /* @__PURE__ */ T("div", {
		className: (0, R.default)(cb.viewer, r),
		"data-testid": "document-viewer",
		children: [t ? /* @__PURE__ */ w("div", {
			className: cb.toolbar,
			children: t
		}) : null, /* @__PURE__ */ T("div", {
			className: cb.body,
			children: [
				n,
				e === "loading" ? /* @__PURE__ */ w("div", {
					className: cb.message,
					role: "status",
					"aria-live": "polite",
					children: i("document_viewer|loading")
				}) : null,
				e === "error" ? /* @__PURE__ */ w("div", {
					className: (0, R.default)(cb.message, cb.error),
					role: "alert",
					children: i("document_viewer|error_load")
				}) : null
			]
		})]
	});
}
var ub = {
	pageForm: "_pageForm_1qm7v_10",
	zoomControls: "_zoomControls_1qm7v_11",
	pageInput: "_pageInput_1qm7v_30",
	pageSeparator: "_pageSeparator_1qm7v_46",
	pageTotal: "_pageTotal_1qm7v_47",
	zoomLevel: "_zoomLevel_1qm7v_52",
	surface: "_surface_1qm7v_61"
};
// src/room/right-panel/PdfViewerView/PdfViewerView.tsx
function db(e, t) {
	return new Intl.NumberFormat(t, {
		style: "percent",
		maximumFractionDigits: 0
	}).format(e / 100);
}
function fb({ status: e, currentPage: t, pageCount: n, pageInput: r, children: i, onPageInputChange: a, onPageInputFocus: o, onPageInputBlur: s, onPageInputCancel: c, onPageSubmit: l, onZoomIn: u, onZoomOut: d, zoomPercent: f, className: p }) {
	let { translate: m, language: h } = z(), g = n > 0 ? /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w("form", {
		onSubmit: (e) => {
			e.preventDefault(), l();
		},
		children: /* @__PURE__ */ T("fieldset", {
			className: ub.pageForm,
			"aria-label": m("pdf_viewer|page_label", {
				page: t,
				total: n
			}),
			children: [
				/* @__PURE__ */ w("input", {
					"aria-label": m("pdf_viewer|page_number"),
					className: ub.pageInput,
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
				/* @__PURE__ */ w("span", {
					"aria-hidden": "true",
					className: ub.pageSeparator,
					children: "|"
				}),
				/* @__PURE__ */ w("span", {
					className: ub.pageTotal,
					"data-testid": "pdf-page-total",
					children: n
				})
			]
		})
	}), /* @__PURE__ */ T("fieldset", {
		className: ub.zoomControls,
		"aria-label": m("pdf_viewer|zoom"),
		children: [
			/* @__PURE__ */ w(j, {
				size: "28px",
				"aria-label": m("pdf_viewer|zoom_out"),
				tooltip: m("pdf_viewer|zoom_out"),
				"data-testid": "pdf-zoom-out",
				onClick: d,
				children: /* @__PURE__ */ w(v2, {})
			}),
			f === void 0 ? null : /* @__PURE__ */ w("span", {
				className: ub.zoomLevel,
				"data-testid": "pdf-zoom-level",
				children: db(f, h)
			}),
			/* @__PURE__ */ w(j, {
				size: "28px",
				"aria-label": m("pdf_viewer|zoom_in"),
				tooltip: m("pdf_viewer|zoom_in"),
				"data-testid": "pdf-zoom-in",
				onClick: u,
				children: /* @__PURE__ */ w(A2, {})
			})
		]
	})] }) : void 0;
	return /* @__PURE__ */ w(lb, {
		status: e,
		toolbar: g,
		className: p,
		children: /* @__PURE__ */ w("div", {
			className: ub.surface,
			"data-testid": "pdf-surface",
			children: i
		})
	});
}
var pb = { content: "_content_1jts5_10" };
// src/room/right-panel/MarkdownViewerView/MarkdownViewerView.tsx
function mb({ status: e, html: t, onContentClick: n, className: r }) {
	return /* @__PURE__ */ w(lb, {
		status: e,
		className: r,
		children: e === "ready" ? /* @__PURE__ */ w("div", {
			className: pb.content,
			"data-testid": "markdown-content",
			dir: "auto",
			onClickCapture: n,
			dangerouslySetInnerHTML: { __html: t }
		}) : null
	});
}
// src/room/right-panel/WidgetContextMenuView/WidgetContextMenuView.tsx
var hb = ({ vm: e }) => {
	let { translate: n } = z(), { showStreamAudioStreamButton: r, showEditButton: i, showSnapshotButton: a, showDeleteButton: o, showRevokeButton: s, showMoveButtons: c, isMenuOpened: l, userWidget: u, trigger: d } = V(e), f;
	r && (f = /* @__PURE__ */ w(M, {
		onSelect: e.onStreamAudioClick,
		label: n("widget|context_menu|start_audio_stream")
	}));
	let p;
	i && (p = /* @__PURE__ */ w(M, {
		onSelect: e.onEditClick,
		label: n("action|edit")
	}));
	let m;
	a && (m = /* @__PURE__ */ w(M, {
		onSelect: e.onSnapshotClick,
		label: n("widget|context_menu|screenshot")
	}));
	let h;
	o && (h = /* @__PURE__ */ w(M, {
		onSelect: e.onDeleteClick,
		label: n(u ? "action|remove" : "widget|context_menu|remove")
	}));
	let g;
	s && (g = /* @__PURE__ */ w(M, {
		onSelect: e.onRevokeClick,
		label: n("widget|context_menu|revoke")
	}));
	let [_, v] = c, y;
	_ && (y = /* @__PURE__ */ w(M, {
		onSelect: () => e.onMoveButton(-1),
		label: n("widget|context_menu|move_left")
	}));
	let b;
	v && (b = /* @__PURE__ */ w(M, {
		onSelect: () => e.onMoveButton(1),
		label: n("widget|context_menu|move_right")
	}));
	let x = () => l ? /* @__PURE__ */ T(C, { children: [
		f,
		p,
		g,
		h,
		m,
		y,
		b
	] }) : null, S = t.isValidElement(d) ? d : /* @__PURE__ */ w(j, {
		size: "24px",
		"aria-label": "context menu trigger button",
		inert: !0,
		tabIndex: -1,
		children: /* @__PURE__ */ w(w2, {})
	});
	return /* @__PURE__ */ w(ve, {
		title: "Widget context menu",
		open: l,
		showTitle: !1,
		side: "right",
		align: "start",
		trigger: S,
		onOpenChange: e.onFinished,
		children: x()
	});
}, gb = { content: "_content_u6fft_8" }, _b = { timelineSeparator: "_timelineSeparator_yq5ye_8" }, vb = ({ label: e, className: t, children: n, role: r = "separator" }) => /* @__PURE__ */ T(B, {
	className: (0, R.default)(t, _b.timelineSeparator),
	role: r,
	"aria-label": r === "separator" ? e : void 0,
	align: "center",
	children: [
		/* @__PURE__ */ w("hr", { role: "none" }),
		n,
		/* @__PURE__ */ w("hr", { role: "none" })
	]
}), yb = 15e3, bb = 75e3, xb = 45, Sb = 75, Cb = 23, wb = 26;
function Tb(e, t) {
	let n = Date.now() - e, r = Math.abs(Math.ceil(n / 6e4)), i = Math.ceil(r / 60), a = Math.ceil(i / 24), o = t?.translate ?? H;
	return n >= 0 ? n <= yb ? o("time|few_seconds_ago") : n <= bb ? o("time|about_minute_ago") : r <= xb ? o("time|n_minutes_ago", { num: r }) : r <= Sb ? o("time|about_hour_ago") : i <= Cb ? o("time|n_hours_ago", { num: i }) : i <= wb ? o("time|about_day_ago") : o("time|n_days_ago", { num: a }) : (n = Math.abs(n), n <= yb ? o("time|in_few_seconds") : n <= bb ? o("time|in_about_minute") : r <= xb ? o("time|in_n_minutes", { num: r }) : r <= Sb ? o("time|in_about_hour") : i <= Cb ? o("time|in_n_hours", { num: i }) : i <= wb ? o("time|in_about_day") : o("time|in_n_days", { num: a }));
}
function Eb(e) {
	return new Intl.RelativeTimeFormat(e?.language, {
		style: "long",
		numeric: "auto"
	});
}
var Db = {
	picker_menu_item: "_picker_menu_item_1kc2b_8",
	picker_form: "_picker_form_1kc2b_12",
	picker_input: "_picker_input_1kc2b_22",
	picker_input_date: "_picker_input_date_1kc2b_28"
}, Ob = ({ vm: e, inputRef: t, onSubmitted: n, onDismissed: r }) => {
	let i = V(e), [a] = b(() => /* @__PURE__ */ new Date()), o = mf(i.jumpFromDate ? new Date(i.jumpFromDate) : a), { translate: s } = z(), c = p(), [l, u] = b(o), d = y(null), f = t ?? d, m = y(null), h = (e) => {
		e.key === "Tab" && (e.shiftKey ? r?.() : (e.preventDefault(), m.current?.focus()));
	}, g = (e) => {
		u(e.currentTarget.value);
	}, _ = () => {
		e.onDatePicked?.(l), n?.();
	};
	return /* @__PURE__ */ w(M, {
		as: "div",
		"data-testid": "jump-to-date-picker",
		label: s("room|jump_to_date"),
		onSelect: (e) => {
			e.preventDefault();
		},
		hideChevron: !0,
		className: Db.picker_menu_item,
		children: /* @__PURE__ */ T(Se, {
			className: Db.picker_form,
			onSubmit: (e) => {
				e.preventDefault(), _();
			},
			children: [/* @__PURE__ */ w(se, {
				name: "jump-to-date-field",
				className: Db.picker_input,
				children: /* @__PURE__ */ w(De, {
					ref: f,
					id: c,
					type: "date",
					"aria-label": s("room|jump_to_date_prompt"),
					onInput: g,
					onKeyDown: h,
					value: l,
					max: mf(a),
					className: Db.picker_input_date
				})
			}), /* @__PURE__ */ w(Ee, {
				ref: m,
				className: Db.picker_button,
				type: "submit",
				kind: "primary",
				size: "md",
				onKeyDown: (e) => {
					e.key === "Tab" && (e.shiftKey ? (e.preventDefault(), f.current?.focus()) : r?.()), (e.key == "Enter" || e.key == " " || e.key == "Spacebar") && (e.preventDefault(), _());
				},
				children: s("action|go")
			})]
		})
	});
}, kb = {
	picker_menu: "_picker_menu_1p13c_8",
	picker_menu_item: "_picker_menu_item_1p13c_22",
	picker_separator: "_picker_separator_1p13c_26"
}, Ab = ({ vm: e, open: t, trigger: n, onOpenChange: r }) => {
	let i = z(), { translate: a } = z(), o = y(null);
	return /* @__PURE__ */ T(ve, {
		open: t,
		onOpenChange: (e) => {
			r?.(e);
		},
		title: a("room|jump_to_date"),
		showTitle: !1,
		trigger: n,
		align: "start",
		className: kb.picker_menu,
		children: [
			/* @__PURE__ */ w(M, {
				label: gg(Eb(i).format(-1, "week")),
				onSelect: () => e.onLastWeekPicked?.(),
				"data-testid": "jump-to-date-last-week",
				hideChevron: !0,
				className: kb.picker_menu_item
			}),
			/* @__PURE__ */ w(M, {
				label: gg(Eb(i).format(-1, "month")),
				onSelect: () => e.onLastMonthPicked?.(),
				"data-testid": "jump-to-date-last-month",
				hideChevron: !0,
				className: kb.picker_menu_item
			}),
			/* @__PURE__ */ w(M, {
				label: a("room|jump_to_date_beginning"),
				onSelect: () => e.onBeginningPicked?.(),
				"data-testid": "jump-to-date-beginning",
				hideChevron: !0,
				className: kb.picker_menu_item,
				onKeyDown: (e) => {
					e.key === "ArrowDown" && (e.preventDefault(), o.current?.focus());
				}
			}),
			/* @__PURE__ */ w(Ce, {
				decorative: !0,
				className: kb.picker_separator
			}),
			/* @__PURE__ */ w(Ob, {
				vm: e,
				inputRef: o,
				onSubmitted: () => r?.(!1),
				onDismissed: () => r?.(!1)
			})
		]
	});
}, jb = o(function({ label: e, tooltipOpen: t, className: n, ...r }, i) {
	let { translate: a } = z();
	return /* @__PURE__ */ w(P, {
		description: a("room|jump_to_date"),
		placement: "right",
		open: t,
		children: /* @__PURE__ */ T(B, {
			ref: i,
			"data-testid": "jump-to-date-separator-button",
			className: n,
			"aria-live": "off",
			"aria-label": a("room|jump_to_date"),
			role: "button",
			tabIndex: 0,
			...r,
			children: [/* @__PURE__ */ w(A, {
				as: "h2",
				size: "lg",
				"aria-hidden": "true",
				children: e
			}), /* @__PURE__ */ w(iy, {})]
		})
	});
});
// src/room/timeline/DateSeparatorView/DateSeparatorView.tsx
function Mb({ vm: e, className: t }) {
	let { label: n, jumpToEnabled: r } = V(e), [i, a] = b(!1), [o, s] = b(!1), [c, l] = b(!1);
	return r ? /* @__PURE__ */ w(vb, {
		label: n,
		className: (0, R.default)(t),
		role: "none",
		children: /* @__PURE__ */ w(Ab, {
			vm: e,
			open: i,
			onOpenChange: (e) => {
				a(e), e && (s(!1), l(!1));
			},
			trigger: /* @__PURE__ */ w(jb, {
				label: n,
				tooltipOpen: !i && (o || c),
				className: gb.content,
				onMouseEnter: () => s(!0),
				onMouseLeave: () => s(!1),
				onFocus: (e) => l(e.currentTarget.matches(":focus-visible")),
				onBlur: () => l(!1)
			})
		})
	}) : /* @__PURE__ */ w(vb, {
		label: n,
		className: (0, R.default)(t),
		children: /* @__PURE__ */ w(B, {
			className: gb.content,
			children: /* @__PURE__ */ w(A, {
				as: "h2",
				size: "lg",
				"aria-hidden": "true",
				children: n
			})
		})
	});
}
// ../../node_modules/.pnpm/@tanstack+virtual-core@3.19.14_patch_hash=764c42cedcc501c8f5ee54723bbc3ca26a8a59d35f5b35a9ec6afdc3436149e7/node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
function Nb(e) {
	return typeof e == "object" ? e.key : e;
}
function Pb(e, t) {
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
// ../../node_modules/.pnpm/@tanstack+virtual-core@3.19.14_patch_hash=764c42cedcc501c8f5ee54723bbc3ca26a8a59d35f5b35a9ec6afdc3436149e7/node_modules/@tanstack/virtual-core/dist/esm/utils.js
function Fb(e, t, n) {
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
function Ib(e, t) {
	if (e === void 0) throw Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
	return e;
}
var Lb = (e, t) => Math.abs(e - t) < 1.01, Rb = (e, t, n) => {
	let r;
	return Object.assign(function(...i) {
		e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n);
	}, { cancel: () => {
		e.clearTimeout(r);
	} });
};
// ../../node_modules/.pnpm/@tanstack+virtual-core@3.19.14_patch_hash=764c42cedcc501c8f5ee54723bbc3ca26a8a59d35f5b35a9ec6afdc3436149e7/node_modules/@tanstack/virtual-core/dist/esm/scroll-classifier.js
function zb({ offset: e, isScrolling: t, elementMax: n, holdOffset: r, scrollOffset: i, pendingWrite: a, clampedMaxAtWrite: o, ownWriteAt: s }) {
	return t && a === null && e === i ? "spurious" : a !== null && Math.abs(e - a.target) < 1.5 ? "readBack" : a !== null && !a.smooth && n !== null && a.target > n + r + .5 && Math.abs(e - (n + r)) < 1.5 || a !== null && !a.smooth && a.lowMaxes?.some((t) => Math.abs(e - t) < 1.5) ? "clampedReadBack" : o !== null && Math.abs(e - o) < 1.5 ? "clampedEcho" : !t && s !== null && Math.abs(e - s) < 1.5 ? "restEcho" : "external";
}
var Bb = (e) => e === "smooth" || e === "smoothFinishing";
function Vb({ kind: e, offset: t, command: n, target: r }) {
	let i, a = () => i ??= r();
	return e !== "spurious" && e !== "readBack" && e !== "clampedReadBack" && n?.index != null && n.phase !== "queued" && !Bb(n.phase) && !Lb(t, n.lastTargetOffset) && !Lb(t, a()) && (e !== "restEcho" || a() === n.lastTargetOffset) && e !== "clampedEcho";
}
var Hb = 40;
function Ub(e) {
	let t = e[e.length - 1];
	if (t === void 0) return !1;
	let n = e.length - 2;
	for (; n >= 0 && t.t - e[n].t < Hb;) n--;
	if (n < 0) return !1;
	let r = e[n], i = n - 1;
	for (; i >= 0 && r.t - e[i].t < Hb;) i--;
	if (i < 0) return !1;
	let a = e[i], o = (t.offset - r.offset) / (t.t - r.t), s = (r.offset - a.offset) / (r.t - a.t);
	return o * s >= 0 && Math.abs(o) >= 2 * Math.abs(s) && Math.abs(o) - Math.abs(s) >= .8;
}
function Wb(e) {
	let t = e[e.length - 1];
	if (t === void 0) return !1;
	let n = e.length - 2;
	for (; n >= 0 && t.t - e[n].t < Hb;) n--;
	if (n < 0) return !1;
	let r = e[n];
	return Math.abs(t.offset - r.offset) / (t.t - r.t) >= .05;
}
// ../../node_modules/.pnpm/@tanstack+virtual-core@3.19.14_patch_hash=764c42cedcc501c8f5ee54723bbc3ca26a8a59d35f5b35a9ec6afdc3436149e7/node_modules/@tanstack/virtual-core/dist/esm/ios-gesture.js
var Gb, Kb = () => {
	if (Gb !== void 0) return Gb;
	if (typeof navigator > "u") return Gb = !1;
	if (/iP(hone|od|ad)/.test(navigator.userAgent)) return Gb = !0;
	let e = navigator.maxTouchPoints;
	return Gb = navigator.platform === "MacIntel" && e !== void 0 && e > 0;
}, qb, Jb = () => qb === void 0 ? qb = Kb() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("overflow-anchor: auto") : qb, Yb = () => !Kb() || Jb(), Xb, Zb = () => {
	if (Xb !== void 0) return Xb;
	if (typeof navigator > "u") return Xb = !1;
	let e = navigator.userAgent;
	return Xb = /AppleWebKit/.test(e) && !/Chrome|Chromium|Android|jsdom|HappyDOM/.test(e);
}, Qb = {
	capture: !0,
	passive: !0
}, $b = class {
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
			return e.addEventListener("touchstart", t, Qb), e.addEventListener("touchend", n, Qb), e.addEventListener("touchcancel", n, Qb), () => {
				e.removeEventListener("touchstart", t, Qb), e.removeEventListener("touchend", n, Qb), e.removeEventListener("touchcancel", n, Qb), this.end();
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
}, e8 = (e) => {
	let { clientWidth: t, clientHeight: n } = e;
	return {
		width: Math.round(t),
		height: Math.round(n)
	};
}, t8 = (e) => ({
	width: e.innerWidth,
	height: e.innerHeight
}), n8 = (e) => {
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
}, r8 = (e) => e, i8 = (e) => {
	let t = e.overscan * Math.max(e.lanes ?? 1, 1), n = Math.max(e.startIndex - t, 0), r = Math.min(e.endIndex + t, e.count - 1) - n + 1, i = Array(r);
	for (let e = 0; e < r; e++) i[e] = n + e;
	return i;
}, a8 = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = e.targetWindow;
	if (!r) return;
	let i = (e) => {
		t(e);
	};
	if (i(e8(n)), !r.ResizeObserver) return () => {};
	let a = n8(r), o = new r.ResizeObserver(() => {
		let t = () => {
			i(e8(n));
		};
		e.options.useAnimationFrameWithResizeObserver ? a.schedule(t) : t();
	});
	return o.observe(n, { box: "content-box" }), () => {
		o.unobserve(n), a.cancel();
	};
}, o8 = { passive: !0 }, s8 = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = () => {
		t(t8(n));
	};
	return r(), n.addEventListener("resize", r, o8), () => {
		n.removeEventListener("resize", r);
	};
}, c8 = typeof window > "u" || "onscrollend" in window, l8 = (e, t, n) => {
	let r = e.scrollElement;
	if (!r) return;
	let i = e.targetWindow;
	if (!i) return;
	let a = e.options.useScrollendEvent && c8, o = 0, s = a ? null : Rb(i, () => t(n(r), !1), e.options.isScrollingResetDelay), c = (e) => () => {
		o = n(r), s?.(), t(o, e);
	}, l = c(!0), u = c(!1);
	return r.addEventListener("scroll", l, o8), a && r.addEventListener("scrollend", u, o8), () => {
		r.removeEventListener("scroll", l), a && r.removeEventListener("scrollend", u), s?.cancel();
	};
}, u8 = (e, t) => l8(e, t, (t) => {
	let { horizontal: n, isRtl: r } = e.options;
	return n ? t.scrollLeft * (r && -1 || 1) : t.scrollTop;
}), d8 = (e, t, n) => {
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
}, f8 = (e, { adjustments: t = 0, behavior: n }, r) => {
	var i;
	let { scrollElement: a, options: o } = r, s = e + t, c = o.horizontal && o.isRtl && a !== null && "ownerDocument" in a;
	(i = a?.scrollTo) == null || i.call(a, {
		[o.horizontal ? "left" : "top"]: c ? -s : s,
		behavior: n
	});
}, p8 = (e, t) => e === "smooth" ? t ? "smoothLanded" : "smooth" : "instant", m8 = (e) => e?.phase === "smooth" || e?.phase === "smoothLanded";
function h8(e, t, n, r) {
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
var g8 = class {
	constructor(e) {
		this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache = /* @__PURE__ */ new Map(), this.itemSizeCacheVersion = 0, this.builtMeasurementOptions = null, this.builtItemSizeCacheVersion = -1, this.pendingResizes = [], this.laneAssignments = /* @__PURE__ */ new Map(), this.pendingMin = null, this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.initialMeasurementsCacheApplied = !1, this.pendingScrollAnchor = null, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this._holdOffset = 0, this._wheelTimer = null, this._edgeFlushFrame = null, this._reportedOverscroll = !1, this._trailing = 0, this._drawnListEnd = 1e400, this._iosGesture = new $b({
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
				e?.phase === "queued" && Wb(e.samples ?? []) && (this.scrollState = null), this._flushHoldIfReady(!0), this._writeAwaitingCommand(), this._retryClampedAdjustment();
			}
		}), this._lastElementOffset = null, this.pendingWrite = null, this._ownWriteAt = null, this._clampedAdjustment = null, this.elementsCache = /* @__PURE__ */ new Map(), this._resizeBatch = null, this.now = () => {
			var e;
			return ((e = this.targetWindow?.performance)?.now)?.call(e) ?? Date.now();
		}, this.observer = /* @__PURE__ */ (() => {
			let e = null, t = null, n = !1, r = !1, i = /* @__PURE__ */ new Set(), a = () => {
				if (e) return e;
				let r = this.targetWindow;
				if (!r || !r.ResizeObserver) return null;
				let i = t = n8(r);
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
				getItemKey: r8,
				rangeExtractor: i8,
				onChange: () => {},
				measureElement: d8,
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
				let e = n.count, o = t.count, s = this.getMeasurements(), c = this._singleLaneMeasurements?.items ?? s, l = (e) => Nb(c[e]), u = e > 0 ? l(0) : null, d = e > 0 ? l(e - 1) : null;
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
					f && o > 0 && this.isAtEnd(n.scrollEndThreshold) && (e === 0 || t.getItemKey(o - 1) !== d) && (o > e || h8(e, o, l, t.getItemKey)) && (i = f);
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
			} : (this._holdOffset += o, this._followAnchor(o)));
		}, this.notify = (e) => {
			var t, n;
			(n = (t = this.options).onChange) == null || n.call(t, this, e);
		}, this.maybeNotify = Fb(() => (this.calculateRange(), [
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
			this.unsubs.filter(Boolean).forEach((e) => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, (e = this._momentumStop) == null || e.restore(), this._momentumStop = null, this.isScrolling = !1, this.scrollDirection = null, this._holdOffset = 0, this.targetWindow && (this._wheelTimer !== null && this.targetWindow.clearTimeout(this._wheelTimer), this._edgeFlushFrame !== null && this.targetWindow.cancelAnimationFrame(this._edgeFlushFrame)), this._wheelTimer = null, this._edgeFlushFrame = null, this._reportedOverscroll = !1, this._trailing = 0, this._clampedAdjustment = null, this.pendingWrite = null, this._ownWriteAt = null, this.scrollElement = null, this.targetWindow = null;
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
				if (this.unsubs.push(this.options.observeElementRect(this, (e) => {
					this._setScrollRect(e, t), t = !1, this.maybeNotify();
				})), this.unsubs.push(this.options.observeElementOffset(this, (e, t) => {
					let n = t ? this._elementMaxScrollOffset() : null;
					this._readTrailing(n);
					let r = this._reportedOverscroll;
					this._reportedOverscroll = e < 0 || n !== null && e > n + 1;
					let i = e;
					this._lastElementOffset = i, e = this._toLayoutOffset(e);
					let a = this._classifyScrollEvent(e, t, n);
					if (a === "spurious") return;
					a === "readBack" ? e = this.pendingWrite.target : a === "clampedReadBack" && this.scrollState?.index != null && e < this.getMaxScrollOffset() - 1.5 ? this.scrollState.lastTargetOffset = e : Vb({
						kind: a,
						offset: e,
						command: this.scrollState,
						target: () => this.getScrollStateTarget(this.scrollState)
					}) && (this.scrollState = null), this.pendingWrite = null, a === "readBack" || a === "clampedReadBack" || a === "clampedEcho" ? this._ownWriteAt = e : a !== "restEcho" && (this._ownWriteAt = null), this._clampedAdjustment !== null && Math.abs(e - this._clampedAdjustment.maxAtWrite) >= 1.5 && (this._clampedAdjustment = null);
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
							}], (s !== null && this.scrollDirection !== s || Ub(c.samples)) && (this.scrollState = null);
						}
					}
					this._iosGesture.onScroll({
						isScrolling: t,
						ownReadBack: a === "readBack",
						moved: e !== o,
						external: a === "external" && this.scrollState?.phase !== "smooth" && this.scrollState?.phase !== "smoothFinishing"
					}) && this.scrollState?.phase === "queued" && (this.scrollState = null);
					let l = this._readDefaultRect();
					l !== null && this._setScrollRect(l, !1), this._flushHoldIfReady(!0), this._flushHoldAtTop(), this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
				})), "addEventListener" in this.scrollElement) {
					let e = this.scrollElement;
					if (this.unsubs.push(this._iosGesture.listen(e)), Zb()) {
						let t = () => {
							let e = this.targetWindow;
							e !== null && (this._wheelTimer !== null && e.clearTimeout(this._wheelTimer), this._wheelTimer = e.setTimeout(() => {
								this._wheelTimer = null, this._flushHoldIfReady(!0), this._retryClampedAdjustment();
							}, 150), this._flushHoldAtTop());
						};
						e.addEventListener("wheel", t, o8), this.unsubs.push(() => e.removeEventListener("wheel", t));
					}
				}
				this._scrollToOffset(this.getScrollOffset()), this._readTrailing(this._elementMaxScrollOffset()), this.maybeNotify();
			}
			this._noteClampMax();
			let t = this.pendingScrollAnchor;
			this.pendingScrollAnchor = null, t && this.scrollElement && this.options.enabled && (t.kind === "anchor" ? this._canWriteScroll() ? m8(this.scrollState) && !this._landedBeforeAnchor(this.scrollState, t.delta) || (this._followAnchor(t.delta), this._scrollToOffset(this.getScrollOffset())) : (this._holdOffset += t.delta, this._followAnchor(t.delta), this.notify(!1)) : this.scrollToEnd({ behavior: t.behavior })), this._flushHoldIfReady(!1), this._retryClampedAdjustment();
		}, this._classifyScrollEvent = (e, t, n) => zb({
			offset: e,
			isScrolling: t,
			elementMax: n,
			holdOffset: this._holdOffset,
			scrollOffset: this.scrollOffset,
			pendingWrite: this.pendingWrite,
			clampedMaxAtWrite: this._clampedAdjustment?.maxAtWrite ?? null,
			ownWriteAt: this._ownWriteAt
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
			e.lastTargetOffset = n, this._clampedAdjustment = null, e.phase = p8(t, e.index != null && Lb(n, this.getScrollOffset())), this._scrollToOffset(n, { behavior: t }), this.scheduleScrollReconcile();
		}, this._readElementOffset = () => {
			let e = this.scrollElement;
			if (e == null) return null;
			let { horizontal: t, isRtl: n } = this.options;
			return typeof e.scrollTop == "number" ? t ? e.scrollLeft * (n && -1 || 1) : e.scrollTop : typeof e.scrollY == "number" ? t ? e.scrollX : e.scrollY : null;
		}, this._canWriteScroll = () => !(Kb() && this._iosGesture.inMotion()) && !this._reportedOverscroll && this._wheelTimer === null, this._holdAtTop = () => {
			if (this._holdOffset === 0) return !1;
			let e = this._readElementOffset();
			return e !== null && Math.min(e, e + this._holdOffset) < this.options.scrollMargin + 1;
		}, this._flushHoldAtTop = () => {
			let e = this.targetWindow;
			e !== null && this._wheelTimer !== null && this._edgeFlushFrame === null && this._holdAtTop() && (this._edgeFlushFrame = e.requestAnimationFrame(() => {
				this._edgeFlushFrame = e.requestAnimationFrame(() => {
					this._edgeFlushFrame = null, this._wheelTimer !== null && this._holdAtTop() && (e.clearTimeout(this._wheelTimer), this._wheelTimer = null, this._flushHoldIfReady(!0), this._retryClampedAdjustment());
				});
			}));
		}, this._flushHoldIfReady = (e) => {
			if (this._holdOffset === 0 || !this.scrollElement || !this.options.enabled || !this._canWriteScroll() || this.scrollState?.phase === "smooth") return;
			this._holdOffset = 0, this.scrollOffset !== null && this.scrollOffset < 0 && (this.scrollOffset = 0), this.notify(e);
			let t = this.getCommandWrittenOffset() ?? this.getScrollOffset();
			this._clampedAdjustment = this._clampedBy(t), this._scrollToOffset(t);
		}, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset(this) : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getMeasurementOptions = Fb(() => [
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
		}), { key: !1 }), this.isIndexInRange = (e) => e >= 0 && e < this.options.count, this.getMeasurements = Fb(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], (e, t) => {
			let { count: n, paddingStart: r, scrollMargin: i, getItemKey: a, enabled: o, lanes: s, laneAssignmentMode: c, gap: l } = e;
			this.builtMeasurementOptions = e, this.builtItemSizeCacheVersion = t, this.pendingResizes = [];
			let u = this.itemSizeCache;
			if (!o) return this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.initialMeasurementsCacheApplied = !1, [];
			if (this.laneAssignments.size > n) for (let e of this.laneAssignments.keys()) e >= n && this.laneAssignments.delete(e);
			this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMin = null), !this.initialMeasurementsCacheApplied && this.measurementsCache.length === 0 && !this.lanesSettling && (this.initialMeasurementsCacheApplied = !0, this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((e) => {
				this.itemSizeCache.set(e.key, e.size);
			}));
			let d = this.lanesSettling ? 0 : this.pendingMin ?? 0;
			if (this.pendingMin = null, this.lanesSettling && this.measurementsCache.length === n && (this.lanesSettling = !1), s === 1) {
				let e = n * 2, t = this._singleLaneMeasurements?.flat;
				if (!t || t.length < e) {
					let n = new Float64Array(e);
					t && d > 0 && n.set(t.subarray(0, d * 2)), t = n;
				}
				let o = d === 0 ? Array(n) : this._singleLaneMeasurements.items.slice(), s;
				if (d === 0) s = r + i;
				else {
					let e = d - 1;
					s = t[e * 2] + t[e * 2 + 1] + l;
				}
				for (let e = d; e < n; e++) {
					let n = a(e);
					o[e] = n;
					let r = u.get(n), i = typeof r == "number" ? r : this.options.estimateSize(e);
					t[e * 2] = s, t[e * 2 + 1] = i, s += i + l;
				}
				this._singleLaneMeasurements = {
					flat: t,
					items: o
				};
				let c = Pb(o, t);
				return this.measurementsCache = c, c;
			}
			let f = this.measurementsCache.slice(0, d), p = Array(s).fill(void 0), m = new Float64Array(s), h = 0;
			for (let e = 0; e < d; e++) {
				let t = f[e];
				t && (p[t.lane] === void 0 && h++, p[t.lane] = e, m[t.lane] = t.end);
			}
			for (let e = d; e < n; e++) {
				let t = a(e), n = this.laneAssignments.get(e), o, d, g = c === "estimate" || u.has(t);
				if (n !== void 0 && this.options.lanes > 1) {
					o = n;
					let e = p[o], t = e === void 0 ? void 0 : f[e];
					d = t ? t.end + l : r + i;
				} else if (h === s) {
					let t = 0, n = m[0], r = p[0];
					for (let e = 1; e < s; e++) {
						let i = m[e];
						(i < n || i === n && p[e] < r) && (t = e, n = i, r = p[e]);
					}
					o = t, d = n + l, g && this.laneAssignments.set(e, o);
				} else o = e % this.options.lanes, d = r + i, g && this.laneAssignments.set(e, o);
				let _ = u.get(t), v = typeof _ == "number" ? _ : this.options.estimateSize(e), y = d + v;
				f[e] = {
					index: e,
					start: d,
					size: v,
					end: y,
					key: t,
					lane: o
				}, p[o] === void 0 && h++, p[o] = e, m[o] = y;
			}
			return this.measurementsCache = f, f;
		}, {
			key: process.env.NODE_ENV !== "production" && "getMeasurements",
			debug: () => this.options.debug
		}), this.calculateRange = Fb(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes,
			this._getLayoutTotalSize() + this.options.scrollMargin,
			this._trailing
		], (e, t, n, r, i, a) => {
			if (e.length === 0 || t === 0) return this.range = null, null;
			let o = Math.max(i + a - t, 0);
			return this.range = y8(e, t, Math.min(n, o), r, r === 1 && this._singleLaneMeasurements !== null ? this._singleLaneMeasurements.flat : null), this.range;
		}, {
			key: process.env.NODE_ENV !== "production" && "calculateRange",
			debug: () => this.options.debug
		}), this.getVirtualIndexes = Fb(() => {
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
			if (!m8(this.scrollState)) return !0;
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
		}, this.canShiftFromPendingResizes = () => this.options.lanes === 1 && this._singleLaneMeasurements !== null && this.shouldAdjustScrollPositionOnItemSizeChange === void 0 && !this.lanesChangedFlag && !this.lanesSettling && this.getMeasurementOptions() === this.builtMeasurementOptions && this.itemSizeCacheVersion === this.builtItemSizeCacheVersion + this.pendingResizes.length, this.resizeItem = (e, t) => {
			var n;
			if (!this.isIndexInRange(e)) return;
			this.getMeasurementOptions() !== this.builtMeasurementOptions && this.getMeasurements();
			let r = 0;
			if (this._resizeBatch?.sync) {
				if (this.canShiftFromPendingResizes()) for (let t of this.pendingResizes) t.index < e && (r += t.delta);
				else this.getMeasurements();
			}
			let i, a, o, s = this._singleLaneMeasurements?.flat;
			if (this.options.lanes === 1 && s != null) o = this.options.getItemKey(e), a = s[e * 2] + r, i = s[e * 2 + 1];
			else {
				let t = this.measurementsCache[e];
				if (!t) return;
				o = t.key, a = t.start, i = t.size;
			}
			let c = this.itemSizeCache.get(o) ?? i, l = t - c;
			if (l !== 0) {
				let r = this.isPinnedToEnd(), s = r ? this._getLayoutTotalSize() : 0, u = this.getScrollOffset(), d = this.itemSizeCache.has(o) ? a + c <= u && this.scrollDirection !== "backward" : a < u, f = !m8(this.scrollState) && (this.shouldAdjustScrollPositionOnItemSizeChange === void 0 ? d : this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e] ?? {
					index: e,
					key: o,
					start: a,
					size: i,
					end: a + i,
					lane: 0
				}, l, this));
				(this.pendingMin === null || e < this.pendingMin) && (this.pendingMin = e), this.itemSizeCache.set(o, t), this.itemSizeCacheVersion++, this.pendingResizes.push({
					index: e,
					delta: l
				});
				let p = !1;
				if (this._awaitingCommandReadBack() || (r ? p = this.applyScrollAdjustment(this._getLayoutTotalSize() - s) : f && (p = this.applyScrollAdjustment(l))), this._resizeBatch) {
					this._resizeBatch.notify = !0, (n = this._resizeBatch).sync || (n.sync = p);
					return;
				}
				this.notify(p), this._noteClampMax(), this._flushHoldIfReady(!0), this._retryClampedAdjustment();
			} else if (this.options.lanes > 1 && !this.options.useCachedMeasurements && !this.laneAssignments.has(e)) {
				let t = this.getMeasurements()[e];
				t && this.laneAssignments.set(e, t.lane);
			}
		}, this.getVirtualItems = Fb(() => [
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
			return Ib(t[_8(0, t.length - 1, r ? (e) => n[e * 2] : (e) => Ib(t[e]).start, e)]);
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
		}, this._readTrailing = (e) => {
			if (e === null) return;
			let t = e + this.getSize() - this._drawnListEnd;
			this._trailing = t > 0 ? t : 0;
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
			return e == null ? null : t === a8 ? e8(e) : t === s8 ? t8(e) : null;
		}, this._setScrollRect = (e, t) => {
			let n = this.scrollRect;
			if (n !== null && n.width === e.width && n.height === e.height) return;
			let r = !t && n !== null ? this.getSize() : null, i = r !== null && this.scrollDirection !== "backward" && this.isPinnedToEnd();
			if (this.scrollRect = e, i && r > this.getSize() && !this._awaitingCommandReadBack()) {
				let e = r - this.getSize();
				this.applyScrollAdjustment(this._clampedAdjustment === null ? Math.min(e, this.getDistanceFromEnd()) : e);
			}
		}, this.isPinnedToEnd = () => this.options.anchorTo === "end" && !m8(this.scrollState) && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold, this.getVirtualDistanceFromEnd = () => Math.max(this._getLayoutTotalSize() + this.options.scrollMargin - this.getSize() - this.getScrollOffset(), 0), this.getDistanceFromEnd = () => Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0), this.isAtEnd = (e = this.options.scrollEndThreshold) => this.getDistanceFromEnd() <= e, this.getOffsetForAlignment = (e, t, n = 0) => {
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
		}, this.getTotalSize = () => {
			let e = Math.max(this._getLayoutTotalSize() - this._holdOffset, 0);
			return this._drawnListEnd = e + this.options.scrollMargin, e;
		}, this._getLayoutTotalSize = () => {
			let e = this.getMeasurements(), t;
			if (e.length === 0) t = this.options.scrollMargin + this.options.paddingStart;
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
			return !(Kb() && this._iosGesture.dragging()) && e !== null && !Lb(e, this.getScrollOffset());
		}, this._followOffsetTarget = (e) => {
			this.scrollState !== null && this.scrollState.index == null && (this.scrollState.lastTargetOffset += e);
		}, this._landedBeforeAnchor = (e, t) => e.phase !== "queued" && (e.stableFrames > 0 || Lb(this.getScrollOffset() - t, e.lastTargetOffset)), this._followAnchor = (e) => {
			this._followOffsetTarget(e);
			let t = this.scrollState;
			t?.index != null && !t.toEnd && this._landedBeforeAnchor(t, e) && (this.scrollState = null);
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
		if (!n && Lb(e, this.getScrollOffset())) {
			if (this.scrollState.phase === "smooth" ? this.scrollState.phase = "smoothLanded" : this.scrollState.phase === "smoothFinishing" && (this.scrollState.phase = "instant"), this.scrollState.stableFrames++, this.scrollState.stableFrames >= t) {
				this.getScrollOffset() !== e && this._scrollToOffset(e, { behavior: "auto" }), this.scrollState = null;
				return;
			}
		} else if (this.scrollState.stableFrames = 0, n) {
			let t = this.getSize() || 600, n = Math.abs(e - this.getScrollOffset()), r = m8(this.scrollState) && n > t;
			this.scrollState.lastTargetOffset = e, r ? this.scrollState.phase = "smooth" : this.scrollState.phase === "smooth" ? this.scrollState.phase = "smoothFinishing" : this.scrollState.phase === "smoothLanded" && (this.scrollState.phase = "instant"), this._scrollToOffset(e, { behavior: r ? "smooth" : "auto" });
		}
		this.scheduleScrollReconcile();
	}
	_startScroll(e, t, n, r) {
		this._wheelTimer !== null && this.targetWindow && (this.targetWindow.clearTimeout(this._wheelTimer), this._wheelTimer = null, this.scrollState = null, this._flushHoldIfReady(!0)), this.pendingScrollAnchor = null, this._clampedAdjustment = null;
		let i = this._iosGesture.tail();
		if (r === "absolute" && i !== null) {
			if (i === "fling" && Yb()) {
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
			phase: p8(n, e.index != null && Lb(t, this.getScrollOffset()))
		}, this._scrollToOffset(t, { behavior: n }), this.scheduleScrollReconcile();
	}
}, _8 = (e, t, n, r) => {
	for (; e <= t;) {
		let i = (e + t) / 2 | 0, a = n(i);
		if (a < r) e = i + 1;
		else if (a > r) t = i - 1;
		else return i;
	}
	return e > 0 ? e - 1 : 0;
};
function v8(e, t, n) {
	let r = 0;
	for (; r <= t;) {
		let i = (r + t) / 2 | 0, a = e[i * 2];
		if (a < n) r = i + 1;
		else if (a > n) t = i - 1;
		else return i;
	}
	return r > 0 ? r - 1 : 0;
}
function y8(e, t, n, r, i) {
	let a = e.length - 1;
	if (e.length <= r) return {
		startIndex: 0,
		endIndex: a
	};
	if (r === 1 && i !== null) {
		let e = v8(i, a, n), r = e, o = n + t;
		for (; r < a && i[r * 2] + i[r * 2 + 1] < o;) r++;
		return {
			startIndex: e,
			endIndex: r
		};
	}
	let o = _8(0, a, (t) => e[t].start, n), s = o;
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
// ../../node_modules/.pnpm/@tanstack+react-virtual@3.14.29_react-dom@19.3.1_react@19.3.1/node_modules/@tanstack/react-virtual/dist/esm/index.js
var b8 = typeof document < "u" ? e.useLayoutEffect : e.useEffect;
function x8({ useFlushSync: t = !0, directDomUpdates: n = !1, directDomUpdatesMode: r = "transform", ...i }) {
	let [, a] = e.useReducer((e) => e + 1, 0), o = e.useRef(a).current, s = e.useRef({
		enabled: n,
		mode: r,
		container: null,
		lastSize: null,
		lastPositions: /* @__PURE__ */ new WeakMap(),
		prevRange: null
	});
	s.current.enabled = n, s.current.mode = r;
	let c = e.useRef(!1), l = (e) => {
		let t = s.current;
		if (!t.enabled || !t.container) return;
		let n = e.getTotalSize();
		if (n !== t.lastSize) {
			t.lastSize = n;
			let r = e.options.horizontal ? "width" : "height";
			t.container.style[r] = `${n}px`;
		}
	}, u = (e, t, n) => {
		let r = s.current, i = !!e.options.horizontal, a = t.start - e.options.scrollMargin;
		r.lastPositions.get(n) !== a && (r.lastPositions.set(n, a), r.mode === "transform" ? n.style.transform = i ? `translate3d(${a}px, 0, 0)` : `translate3d(0, ${a}px, 0)` : n.style[i ? "left" : "top"] = `${a}px`);
	}, d = (e) => {
		let t = s.current;
		if (t.enabled && t.container) {
			l(e);
			for (let t of e.getVirtualItems()) {
				let n = e.elementsCache.get(t.key);
				n && u(e, t, n);
			}
		}
	}, f = {
		...i,
		onChange: (e, n) => {
			var r;
			let a = s.current, l = !0;
			if (a.enabled) {
				d(e);
				let t = e.range, n = a.prevRange;
				l = !n || n.isScrolling !== e.isScrolling || n.startIndex !== t?.startIndex || n.endIndex !== t?.endIndex, l && (a.prevRange = t ? {
					startIndex: t.startIndex,
					endIndex: t.endIndex,
					isScrolling: e.isScrolling
				} : null);
			}
			l && (t && n && !c.current ? Re(o) : o()), (r = i.onChange) == null || r.call(i, e, n);
		}
	}, [p] = e.useState(() => {
		let e = new g8(f), t = e.measureElement;
		return e.measureElement = (n) => {
			c.current = !0;
			try {
				t(n);
			} finally {
				c.current = !1;
			}
			let r = s.current;
			if (n !== null && r.enabled && r.container) {
				let t = e.measurementsCache[e.indexFromElement(n)];
				t && u(e, t, n);
			}
		}, Object.assign(e, { containerRef: (t) => {
			let n = s.current;
			n.container = t, n.lastSize = null, t !== null && d(e);
		} });
	});
	return p.setOptions(f), b8(() => p._didMount(), []), b8(() => (l(p), p._willUpdate())), b8(() => {
		d(p);
	}), p;
}
function S8(e) {
	return x8({
		observeElementRect: a8,
		observeElementOffset: u8,
		scrollToFn: f8,
		...e
	});
}
// src/room/timeline/TimelineView/types.ts
var C8 = "backward-loading", w8 = "forward-loading", T8 = {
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
function E8({ snapshot: e, vm: t, scrollNow: n }) {
	let { translate: r } = z(), i = e.canJumpToReadMarker, a = !e.atLiveEnd || !e.isAtBottom, o = u(() => t.onJumpToReadMarker(n), [t, n]), s = u(() => t.onJumpToLive(n), [t, n]);
	return /* @__PURE__ */ T("div", {
		className: T8.overlay,
		children: [
			i === "above" && /* @__PURE__ */ T("div", {
				className: T8.topUnreadBar,
				children: [/* @__PURE__ */ w(P, {
					description: r("room|jump_read_marker"),
					placement: "left",
					children: /* @__PURE__ */ w("button", {
						className: T8.topUnreadBarScrollUp,
						"aria-label": r("room|jump_read_marker"),
						onClick: o,
						type: "button",
						children: /* @__PURE__ */ w(uy, {})
					})
				}), /* @__PURE__ */ w(P, {
					description: r("notifications|mark_all_read"),
					placement: "left",
					children: /* @__PURE__ */ w("button", {
						className: T8.topUnreadBarMarkAsRead,
						"aria-label": r("notifications|mark_all_read"),
						onClick: () => t.onMarkAllAsRead(),
						type: "button",
						children: /* @__PURE__ */ w(fy, {})
					})
				})]
			}),
			i === "below" && /* @__PURE__ */ T("div", {
				className: T8.belowUnreadBar,
				children: [/* @__PURE__ */ w(P, {
					description: r("room|jump_read_marker"),
					placement: "left",
					children: /* @__PURE__ */ w("button", {
						className: T8.belowUnreadBarScrollDown,
						"aria-label": r("room|jump_read_marker"),
						onClick: o,
						type: "button",
						children: /* @__PURE__ */ w(iy, {})
					})
				}), /* @__PURE__ */ w(P, {
					description: r("notifications|mark_all_read"),
					placement: "left",
					children: /* @__PURE__ */ w("button", {
						className: T8.belowUnreadBarMarkAsRead,
						"aria-label": r("notifications|mark_all_read"),
						onClick: () => t.onMarkAllAsRead(),
						type: "button",
						children: /* @__PURE__ */ w(fy, {})
					})
				})]
			}),
			a && /* @__PURE__ */ T("div", {
				className: (0, R.default)(T8.jumpToBottom, { [T8.highlight]: e.hasHighlights }),
				children: [/* @__PURE__ */ w(P, {
					description: r("room|jump_to_bottom_button"),
					placement: "left",
					children: /* @__PURE__ */ w("button", {
						className: T8.jumpToBottomScrollDown,
						"aria-label": r("room|jump_to_bottom_button"),
						onClick: s,
						type: "button",
						children: /* @__PURE__ */ w(iy, {})
					})
				}), e.numUnreadMessages > 0 && /* @__PURE__ */ w("div", {
					className: T8.jumpToBottomBadge,
					children: e.numUnreadMessages
				})]
			})
		]
	});
}
var D8 = {
	root: "_root_19rvh_8",
	scroller: "_scroller_19rvh_14",
	hidden: "_hidden_19rvh_26",
	list: "_list_19rvh_30",
	tile: "_tile_19rvh_42",
	cover: "_cover_19rvh_59"
}, O8 = 48, k8 = 16, A8 = 4, j8 = (e) => e?.kind === "event", M8 = (e) => e instanceof HTMLElement && (e.isContentEditable || e.closest("input, textarea, select") !== null), N8 = 1e3;
function P8({ vm: e, renderItem: t, ref: n }) {
	let r = V(e), i = y(r);
	i.current = r;
	let a = r.items, o = y(a);
	o.current = a;
	let s = y(null), [c, l] = b(!1), d = y(!1), p = u((e) => a[e]?.key ?? String(e), [a]), h = u((e) => e.key !== "backward-loading" && e.key !== "forward-loading", []), _ = y("init"), v = y(null), x = y(null), S = y(""), C = y(""), E = u((t) => {
		if (_.current !== "live" || i.current.pendingAnchor !== null) return;
		let n = o.current.length, r = t.range;
		r && (v.current?.start !== r.startIndex || v.current?.end !== r.endIndex) && (v.current = {
			start: r.startIndex,
			end: r.endIndex
		}, e.onVisibleRangeChanged(r.startIndex, r.endIndex));
		let a = t.scrollOffset ?? 0, s = t.scrollRect?.height ?? 0, c = t.getTotalSize(), l = s > 0 && a + s >= c - A8;
		l !== x.current && (x.current = l, e.onAtBottomStateChange(l));
		let u = t.getVirtualItems(), d = u.length ? u[0].index : -1, f = u.length ? u[u.length - 1].index : -1;
		if (d === 0) {
			let t = `${n}:${r ? r.startIndex : 0}`;
			S.current !== t && (S.current = t, e.onStartReached());
		} else S.current = "";
		if (n > 0 && f === n - 1) {
			let t = `${n}:${r ? r.endIndex : 0}`;
			C.current !== t && (C.current = t, e.onEndReached());
		} else C.current = "";
	}, [e]), D = S8({
		count: a.length,
		getScrollElement: () => s.current,
		estimateSize: () => O8,
		getItemKey: p,
		overscan: k8,
		anchorTo: "end",
		isValidAnchorItem: h,
		scrollEndThreshold: A8,
		followOnAppend: r.atLiveEnd && r.pendingAnchor === null,
		directDomUpdates: !0,
		onChange: E
	});
	D.shouldAdjustScrollPositionOnItemSizeChange = (e, t, n) => {
		let r = n.scrollOffset ?? 0;
		return n.itemSizeCache.has(e.key) ? e.end <= r : e.start < r;
	};
	let ee = u((e, t) => {
		let n = e ? o.current.findIndex((t) => t.key === e) : -1;
		if (n < 0) return null;
		let r = D.getOffsetForIndex(n, t);
		return r ? r[0] : null;
	}, [D]), O = y(void 0);
	f(() => () => {
		O.current !== void 0 && cancelAnimationFrame(O.current);
	}, []), g(() => {
		if (_.current !== "init" || a.length === 0) return;
		_.current = "placing";
		let t = i.current.pendingAnchor, n = o.current, r = t ? n.findIndex((e) => e.key === t.targetKey) : -1;
		r < 0 && (r = n.length - 1);
		let s = t?.align ?? "end";
		r >= 0 && D.scrollToIndex(r, {
			align: s,
			behavior: "auto"
		});
		let c, u = (t) => {
			c ??= t;
			let n = D.getOffsetForIndex(r, s), i = D.scrollOffset ?? 0;
			n !== void 0 && Math.abs(n[0] - i) <= 1.5 || t - c >= N8 ? (_.current = "live", d.current || (d.current = !0, l(!0)), e.onAnchorReached()) : O.current = requestAnimationFrame(u);
		};
		O.current = requestAnimationFrame(u);
	}, [
		a.length,
		D,
		e
	]);
	let k = y(null), te = y(null);
	g(() => {
		if (_.current !== "live") return;
		let t = i.current.pendingAnchor;
		if (!t) k.current = null, te.current = null;
		else if (k.current !== t.targetKey) {
			let n = ee(t.targetKey, t.align);
			n !== null && (D.scrollToOffset(n), k.current = t.targetKey, te.current = t.align, e.onAnchorReached());
		}
	});
	let ne = u((e) => {
		let t = ee(e.targetKey, e.align);
		t !== null && D.scrollToOffset(t);
	}, [ee, D]), re = u(() => {
		let e = s.current;
		if (!e) return null;
		let t = D.getVirtualItemForOffset(e.scrollTop), n = D.getVirtualItemForOffset(e.scrollTop + e.clientHeight - 1);
		return t && n ? {
			startIndex: t.index,
			endIndex: n.index
		} : null;
	}, [D]), [ie, ae] = b(null), oe = y(null), se = u((e) => {
		oe.current = e, ae(e);
	}, []), ce = y(null), le = u(() => {
		let e = s.current;
		return !!e && e.contains(document.activeElement);
	}, []), ue = u((e) => {
		let t = s.current?.querySelectorAll("li[data-key]") ?? [];
		for (let n of t) if (n.dataset.key === e) return n;
		return null;
	}, []), de = u((e) => {
		let t = ue(e);
		t ? (ce.current = null, t.focus({ preventScroll: !0 })) : ce.current = e;
	}, [ue]);
	g(() => {
		let e = ce.current;
		if (e === null) return;
		let t = document.activeElement;
		t && t !== document.body && !le() ? ce.current = null : de(e);
	});
	let A = u((e, t) => {
		let n = o.current;
		for (let r = e; r >= 0 && r < n.length; r += t) if (j8(n[r])) return r;
		for (let r = e - t; r >= 0 && r < n.length; r -= t) if (j8(n[r])) return r;
		return null;
	}, []), fe = u((e, t) => {
		let n = o.current[e];
		if (!n) return;
		let r = le();
		se(n.key);
		let i = D.getOffsetForIndex(e, t);
		i && D.scrollToOffset(i[0]), r && de(n.key);
	}, [
		D,
		le,
		de,
		se
	]), j = u((e, t) => {
		let n = o.current, r = re();
		if (!r || n.length === 0) return null;
		let i = e instanceof Element ? e.closest("li[data-key]")?.dataset.key : void 0, a = i === void 0 ? -1 : n.findIndex((e) => e.key === i);
		if (a >= 0) return a;
		let s = oe.current ? n.findIndex((e) => e.key === oe.current) : -1;
		return s >= r.startIndex && s <= r.endIndex ? s : t === "start" ? r.startIndex : r.endIndex;
	}, [re]), pe = u((e, t) => {
		let n = j(t, e === 1 ? "start" : "end");
		if (n === null) return;
		let r = t instanceof Element && t.closest("li[data-key]") !== null, i = o.current[n]?.key === oe.current, a = A(r || i ? n + e : n, e);
		a !== null && fe(a, "auto");
	}, [
		j,
		A,
		fe
	]), me = u((e, t = null) => {
		let n = re(), r = j(t, "start");
		if (!n || r === null) return;
		let i = Math.max(1, n.endIndex - n.startIndex), a = Math.max(0, Math.min(r + e * i, o.current.length - 1)), s = A(a, e);
		s !== null && fe(s, "start");
	}, [
		re,
		j,
		A,
		fe
	]), ge = u((e, t) => {
		let n = o.current, r = n.findIndex((t) => t.key === e), i = r < 0 ? null : A(r, t);
		if (i === null) return;
		let a = n[i].key;
		se(a), de(a);
	}, [
		A,
		de,
		se
	]), _e = y(null), ve = u((t) => {
		let n = t === "start" ? 1 : -1;
		_e.current = {
			align: t,
			direction: n
		};
		let r = (e) => {
			_e.current = null, ne(e), ge(e.targetKey, n);
		};
		t === "start" ? e.onJumpToStart(r) : e.onJumpToLive(r);
	}, [
		e,
		ne,
		ge
	]);
	g(() => {
		let e = _e.current, t = k.current;
		if (e === null || t === null || te.current !== e.align) return;
		_e.current = null;
		let n = document.activeElement;
		(!n || n === document.body || le()) && ge(t, e.direction);
	});
	let M = u((e) => {
		if (!(e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) && !M8(e.target)) {
			switch (e.key) {
				case "ArrowUp":
					pe(-1, e.target);
					break;
				case "ArrowDown":
					pe(1, e.target);
					break;
				case "PageUp":
					me(-1, e.target);
					break;
				case "PageDown":
					me(1, e.target);
					break;
				case "Home":
					ve("start");
					break;
				case "End":
					ve("end");
					break;
				default: return;
			}
			e.preventDefault(), e.stopPropagation();
		}
	}, [
		pe,
		me,
		ve
	]), ye = u((e) => {
		let t = s.current;
		if (!t || e.target !== t || !t.matches(":focus-visible")) return;
		let n = j(null, "end");
		if (n === null) return;
		let r = A(n, -1);
		r !== null && fe(r, "auto");
	}, [
		j,
		A,
		fe
	]), be = u((e) => {
		let t = e.currentTarget.dataset.key;
		t !== void 0 && t !== oe.current && se(t);
	}, [se]);
	m(n, () => ({
		scrollByPage: (e) => me(e),
		scrollNow: ne
	}), [me, ne]);
	let xe = D.getVirtualItems();
	return /* @__PURE__ */ T("div", {
		className: D8.root,
		children: [
			/* @__PURE__ */ w("div", {
				ref: s,
				"data-testid": "timeline-scroller",
				tabIndex: 0,
				className: (0, R.default)(D8.scroller, { [D8.hidden]: !c }),
				onKeyDown: M,
				onFocus: ye,
				children: /* @__PURE__ */ w("ol", {
					ref: D.containerRef,
					className: (0, R.default)("mx_TimelineView_list", D8.list),
					role: "list",
					children: xe.map((e) => {
						let n = a[e.index];
						if (!n) return null;
						let r = j8(n);
						return /* @__PURE__ */ w("li", {
							className: (0, R.default)("mx_TimelineView_tile", D8.tile),
							"data-index": e.index,
							"data-key": n.key,
							ref: D.measureElement,
							tabIndex: r ? n.key === ie ? 0 : -1 : void 0,
							onFocus: r ? be : void 0,
							children: t(n)
						}, e.key);
					})
				})
			}),
			!c && /* @__PURE__ */ w("div", {
				className: D8.cover,
				children: /* @__PURE__ */ w(he, { size: 32 })
			}),
			c && /* @__PURE__ */ w(E8, {
				snapshot: r,
				vm: e,
				scrollNow: ne
			})
		]
	});
}
var F8 = {
	toolbar: "_toolbar_1ksun_8",
	toolbar_item: "_toolbar_item_1ksun_14"
};
// src/room/timeline/event-tile/actions/ActionBarView/ActionBarButton.tsx
function I8({ presentation: e, buttonRef: t, label: n, onActivate: r, icon: i, disabled: a, ariaPressed: o, ariaExpanded: s, tooltipDescription: c, tooltipCaption: l }) {
	let u = e === "icon", [d, f, p] = Tv(), m = y(null), h = J6([
		t,
		m,
		a ? null : p
	]), _ = a || !f ? -1 : 0;
	return g(() => {
		m.current && (m.current.tabIndex = _);
	}, [_]), /* @__PURE__ */ w(P, {
		description: c ?? n,
		caption: l,
		placement: "top",
		children: /* @__PURE__ */ w(k, {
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
			className: F8.toolbar_item,
			Icon: u ? i : void 0,
			children: u ? void 0 : n
		})
	});
}
// src/room/timeline/event-tile/actions/ActionBarView/ActionBarView.tsx
var L8 = /* @__PURE__ */ function(e) {
	return e.Cancel = "cancel", e.CopyLink = "copyLink", e.Download = "download", e.Edit = "edit", e.Expand = "expand", e.Hide = "hide", e.Options = "options", e.Pin = "pin", e.React = "react", e.Remove = "remove", e.Reply = "reply", e.ReplyInThread = "replyInThread", e.Resend = "resend", e.ViewInRoom = "viewInRoom", e.ViewSource = "viewSource", e;
}({});
function R8({ vm: e, className: t }) {
	let { translate: n } = z(), { actions: r, presentation: i = "icon", isThreadReplyAllowed: a, isDownloadEncrypted: o, isDownloadLoading: s, isPinned: c, isQuoteExpanded: l, downloadScanState: d } = V(e), f = y({}), p = _(() => Object.fromEntries(Object.values(L8).map((e) => [e, (t) => {
		f.current[e] = t;
	}])), []), m = {};
	m.edit = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.edit,
		label: n("action|edit"),
		onActivate: e.onEditClick,
		icon: Ay
	}, "edit");
	let h = n(c ? "action|unpin" : "action|pin");
	m.pin = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.pin,
		label: h,
		onActivate: e.onPinClick,
		icon: c ? i4 : O2,
		ariaPressed: c
	}, "pin"), m.cancel = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.cancel,
		label: n("action|delete"),
		onActivate: e.onCancelClick,
		icon: vy
	}, "cancel"), m.copyLink = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.copyLink,
		label: n("timeline|mab|copy_link_thread"),
		onActivate: e.onCopyLinkClick,
		icon: o2
	}, "copyLink"), m.reply = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.reply,
		label: n("action|reply"),
		onActivate: e.onReplyClick,
		icon: R2
	}, "reply"), m.react = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.react,
		label: n("action|react"),
		onActivate: e.onReactionsClick,
		icon: P2
	}, "react");
	let g = n("action|download");
	s && (g = n(o ? "timeline|download_action_decrypting" : "timeline|download_action_downloading")), m.download = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.download,
		label: g,
		onActivate: e.onDownloadClick,
		icon: s || d === "scanning" ? he : d === "unsafe" ? Jv : Ey,
		disabled: s || d === "unsafe"
	}, "download"), m.hide = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.hide,
		label: n("action|hide"),
		onActivate: e.onHideClick,
		icon: g4
	}, "hide");
	let v = n(a ? "action|reply_in_thread" : "threads|error_start_thread_existing_relation");
	m.replyInThread = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.replyInThread,
		label: n("action|reply_in_thread"),
		tooltipDescription: v,
		onActivate: e.onReplyInThreadClick,
		icon: n4,
		disabled: !a
	}, "replyInThread"), m.resend = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.resend,
		label: n("action|retry"),
		onActivate: e.onResendClick,
		icon: B2
	}, "resend");
	let b = n(l ? "timeline|mab|collapse_reply_chain" : "timeline|mab|expand_reply_chain");
	m.expand = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.expand,
		label: b,
		tooltipCaption: `${n("keyboard|shift")} + ${n("action|click")}`,
		onActivate: e.onToggleThreadExpanded,
		icon: l ? gy : By,
		ariaExpanded: l
	}, "expand"), m.options = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.options,
		label: n("common|options"),
		onActivate: e.onOptionsClick,
		icon: w2
	}, "options"), m.remove = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.remove,
		label: n("action|remove"),
		onActivate: e.onRemoveClick,
		icon: vy
	}, "remove"), m.viewInRoom = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.viewInRoom,
		label: n("timeline|mab|view_in_room"),
		onActivate: e.onViewInRoomClick,
		icon: v4
	}, "viewInRoom"), m.viewSource = /* @__PURE__ */ w(I8, {
		presentation: i,
		buttonRef: p.viewSource,
		label: n("action|view_source"),
		onActivate: e.onViewSourceClick,
		icon: n2
	}, "viewSource");
	let x = u((e) => {
		switch (e) {
			case "download": return s;
			case "replyInThread": return !a;
			default: return !1;
		}
	}, [s, a]), S = _(() => r.map((e) => ({
		action: e,
		disabled: x(e)
	})), [r, x]), C = S.map(({ action: e, disabled: t }) => `${e}:${t ? "1" : "0"}`).join("|");
	return S.length === 0 ? null : /* @__PURE__ */ w(wv, {
		handleLeftRight: !0,
		handleHomeEnd: !0,
		handleLoop: !0,
		children: ({ onKeyDownHandler: e }) => /* @__PURE__ */ w(B, {
			display: "inline-flex",
			direction: "row",
			role: "toolbar",
			"aria-label": n("timeline|mab|label"),
			"aria-live": "off",
			onKeyDown: e,
			className: (0, R.default)(t, F8.toolbar),
			children: S.map((e) => m[e.action])
		})
	}, C);
}
var z8 = {
	disambiguatedProfile: "_disambiguatedProfile_15b8h_8",
	disambiguatedProfile_displayName: "_disambiguatedProfile_displayName_15b8h_18",
	disambiguatedProfile_mxid: "_disambiguatedProfile_mxid_15b8h_26",
	userStatus: "_userStatus_15b8h_32",
	decoration: "_decoration_15b8h_36"
};
// src/room/timeline/event-tile/EventTileView/DisambiguatedProfile/DisambiguatedProfileView.tsx
function B8({ vm: e, className: t, children: n }) {
	let r = j3(), { displayName: i, colorClass: a, displayIdentifier: o, title: s, emphasizeDisplayName: c, userStatus: l } = V(e), u = l && l.emoji, d = (0, R.default)(a, {
		[z8.disambiguatedProfile_displayName]: c,
		mx_DisambiguatedProfile_displayName: c
	}), f = e.onClick ? (t) => {
		(t.key === "Enter" || t.key === " ") && (t.preventDefault(), e.onClick?.(t));
	} : void 0;
	return /* @__PURE__ */ T("div", {
		className: (0, R.default)(t, z8.disambiguatedProfile),
		title: s,
		onClick: e.onClick,
		onKeyDown: f,
		role: e.onClick ? "button" : void 0,
		tabIndex: e.onClick ? 0 : void 0,
		...r,
		children: [
			/* @__PURE__ */ w("span", {
				className: d,
				dir: "auto",
				children: i
			}),
			n && /* @__PURE__ */ w("span", {
				className: z8.decoration,
				children: n
			}),
			l && /* @__PURE__ */ w(P, {
				description: l.text,
				maxWidth: "30ch",
				maxLines: 1,
				children: /* @__PURE__ */ w(N, {
					as: "span",
					size: "md",
					className: (0, R.default)("mx_DisambiguatedProfile_userStatus", z8.userStatus),
					children: u
				})
			}),
			o && /* @__PURE__ */ w("span", {
				className: (0, R.default)("mx_DisambiguatedProfile_mxid", z8.disambiguatedProfile_mxid),
				children: o
			})
		]
	});
}
var V8 = {
	e2ePadlock: "_e2ePadlock_1hynz_8",
	normal: "_normal_1hynz_21",
	decryptionFailure: "_decryptionFailure_1hynz_22",
	warning: "_warning_1hynz_26"
}, H8 = /* @__PURE__ */ function(e) {
	return e.Normal = "normal", e.Warning = "warning", e.DecryptionFailure = "decryption_failure", e;
}({}), U8 = {
	normal: /* @__PURE__ */ w(e2, {}),
	warning: /* @__PURE__ */ w(Py, {}),
	decryption_failure: /* @__PURE__ */ w(Py, {})
}, W8 = {
	normal: V8.normal,
	warning: V8.warning,
	decryption_failure: V8.decryptionFailure
};
function G8({ icon: e, title: t, className: n }) {
	return /* @__PURE__ */ w(P, {
		label: t,
		isTriggerInteractive: !0,
		children: /* @__PURE__ */ w("div", {
			"data-testid": "e2e-padlock",
			className: (0, R.default)(V8.e2ePadlock, W8[e], n),
			role: "img",
			tabIndex: 0,
			"aria-label": H("timeline|e2e_state"),
			children: U8[e]
		})
	});
}
// src/room/timeline/event-tile/EventTileView/E2eMessageSharedIcon/E2eMessageSharedIconView.tsx
function K8({ vm: e, className: t }) {
	let { displayName: n, userId: r } = V(e), i = H("timeline|message_shared_by", {
		displayName: n,
		userId: r
	});
	return /* @__PURE__ */ w(G8, {
		className: t,
		icon: H8.Normal,
		title: i
	});
}
var q8 = { content: "_content_ufv8a_8" }, J8 = {
	container: "_container_1mzk4_8",
	title: "_title_1mzk4_34",
	subtitle: "_subtitle_1mzk4_35"
};
// src/room/timeline/event-tile/EventTileView/EventTileBubble/EventTileBubble.tsx
function Y8({ icon: e, title: t, subtitle: n, className: r, children: i, ref: a }) {
	return /* @__PURE__ */ T("div", {
		className: (0, R.default)(J8.container, r),
		ref: a,
		children: [
			e,
			/* @__PURE__ */ w("div", {
				className: J8.title,
				children: t
			}),
			n && /* @__PURE__ */ w("div", {
				className: J8.subtitle,
				children: n
			}),
			i
		]
	});
}
// src/room/timeline/event-tile/EventTileView/EncryptionEventView/EncryptionEventView.tsx
var X8 = /* @__PURE__ */ function(e) {
	return e.CHANGED = "CHANGED", e.DISABLE_ATTEMPT = "DISABLE_ATTEMPT", e.ENABLED = "ENABLED", e.ENABLED_DM = "ENABLED_DM", e.ENABLED_LOCAL = "ENABLED_LOCAL", e.UNSUPPORTED = "UNSUPPORTED", e;
}({});
function Z8({ vm: e, ref: t, className: n }) {
	let { translate: r } = z(), { state: i, userName: a, timestamp: o } = V(e), s = /* @__PURE__ */ w(c2, { "data-state": "supported" }), c = r("common|encryption_enabled"), l = "";
	switch (i) {
		case "CHANGED":
			l = r("timeline|m.room.encryption|parameters_changed");
			break;
		case "DISABLE_ATTEMPT":
			l = r("timeline|m.room.encryption|disable_attempt");
			break;
		case "ENABLED":
			l = r("timeline|m.room.encryption|enabled");
			break;
		case "ENABLED_DM":
			l = r("timeline|m.room.encryption|enabled_dm", { displayName: a });
			break;
		case "ENABLED_LOCAL":
			l = r("timeline|m.room.encryption|enabled_local");
			break;
		default: s = /* @__PURE__ */ w(Py, { "data-state": "unsupported" }), c = r("timeline|m.room.encryption|disabled"), l = r("timeline|m.room.encryption|unsupported");
	}
	return /* @__PURE__ */ w(Y8, {
		icon: s,
		className: (0, R.default)(n, q8.content),
		title: c,
		subtitle: l,
		ref: t,
		children: o
	});
}
var Q8 = { eventPreview: "_eventPreview_w0s50_8" };
// src/room/timeline/event-tile/EventTileView/EventPreviewView/EventPreviewView.tsx
function $8({ vm: e, className: t, ...n }) {
	let { isVisible: r, previewContent: i, previewTooltip: a } = V(e);
	if (!r || !i) return /* @__PURE__ */ w(C, {});
	let o = /* @__PURE__ */ w("span", {
		...n,
		className: (0, R.default)("mx_EventPreview", Q8.eventPreview, t),
		children: i
	});
	return a ? /* @__PURE__ */ w(P, {
		description: a,
		children: o
	}) : o;
}
var W = {
	root: "_root_1ab7o_9",
	line: "_line_1ab7o_79",
	senderDetails: "_senderDetails_1ab7o_85",
	details: "_details_1ab7o_91",
	slotActionBar: "_slotActionBar_1ab7o_102",
	slotAvatar: "_slotAvatar_1ab7o_103",
	slotBody: "_slotBody_1ab7o_104",
	slotContextMenu: "_slotContextMenu_1ab7o_105",
	slotFooter: "_slotFooter_1ab7o_106",
	slotNotificationBadge: "_slotNotificationBadge_1ab7o_107",
	slotNotificationRoomLabel: "_slotNotificationRoomLabel_1ab7o_108",
	slotPadlock: "_slotPadlock_1ab7o_109",
	slotReceipt: "_slotReceipt_1ab7o_110",
	slotReplyChain: "_slotReplyChain_1ab7o_111",
	slotSender: "_slotSender_1ab7o_112",
	slotThreadInfo: "_slotThreadInfo_1ab7o_113",
	slotTimestamp: "_slotTimestamp_1ab7o_114",
	stateContinuation: "_stateContinuation_1ab7o_174",
	stateEditing: "_stateEditing_1ab7o_178",
	stateInfo: "_stateInfo_1ab7o_182",
	stateContextual: "_stateContextual_1ab7o_188",
	statePreviewClamped: "_statePreviewClamped_1ab7o_192",
	layoutGroup: "_layoutGroup_1ab7o_202",
	shapeCard: "_shapeCard_1ab7o_222",
	lineMedia: "_lineMedia_1ab7o_222",
	stateHasReply: "_stateHasReply_1ab7o_287",
	stateHighlighted: "_stateHighlighted_1ab7o_312",
	stateSelected: "_stateSelected_1ab7o_316",
	stateActionBarFocused: "_stateActionBarFocused_1ab7o_318",
	hasReceiptSlot: "_hasReceiptSlot_1ab7o_328",
	stateBubbleContainer: "_stateBubbleContainer_1ab7o_380",
	densityCompact: "_densityCompact_1ab7o_407",
	stateEmote: "_stateEmote_1ab7o_445",
	layoutIrc: "_layoutIrc_1ab7o_484",
	layoutBubble: "_layoutBubble_1ab7o_718",
	lineImage: "_lineImage_1ab7o_779",
	lineSticker: "_lineSticker_1ab7o_788",
	stateLeftAlignedBubble: "_stateLeftAlignedBubble_1ab7o_796",
	stateOwnEvent: "_stateOwnEvent_1ab7o_920",
	stateLastInSection: "_stateLastInSection_1ab7o_1018",
	stateNoBubble: "_stateNoBubble_1ab7o_1037",
	lineEmote: "_lineEmote_1ab7o_1042",
	stateNoSender: "_stateNoSender_1ab7o_1059",
	stateAlignedBetweenBubbles: "_stateAlignedBetweenBubbles_1ab7o_1105",
	shapeThread: "_shapeThread_1ab7o_1202",
	stateEncryptionFailure: "_stateEncryptionFailure_1ab7o_1209",
	shapeThreadsList: "_shapeThreadsList_1ab7o_1530",
	shapeNotification: "_shapeNotification_1ab7o_1531",
	shapeSearch: "_shapeSearch_1ab7o_1656",
	shapeFile: "_shapeFile_1ab7o_1853",
	senderDetailsLink: "_senderDetailsLink_1ab7o_1866"
};
// src/room/timeline/event-tile/EventTileView/EventTileView.tsx
function ex({ root: e, line: n, slots: r, classNames: i, refs: a, onMouseEnter: o, onMouseLeave: s, onFocus: c, onBlur: l, onClick: u, onContextMenu: d, onPermalinkClick: f, onPermalinkContextMenu: p }) {
	let m = e.as ?? "li", { layout: h, density: g } = A3(), _ = (e) => e != null && typeof e != "boolean", v = (e, n = r[e]) => {
		if (!_(n)) return null;
		if (e === "contextMenu") return /* @__PURE__ */ w(t.Fragment, { children: n }, e);
		let { style: a, className: o } = {
			avatar: {
				style: W.slotAvatar,
				className: "slotAvatar"
			},
			sender: {
				style: W.slotSender,
				className: "slotSender"
			},
			body: {
				style: W.slotBody,
				className: "slotBody"
			},
			timestamp: {
				style: W.slotTimestamp,
				className: "slotTimestamp"
			},
			padlock: {
				style: W.slotPadlock,
				className: "slotPadlock"
			},
			replyChain: {
				style: W.slotReplyChain,
				className: "slotReplyChain"
			},
			actionBar: {
				style: W.slotActionBar,
				className: "slotActionBar"
			},
			footer: {
				style: W.slotFooter,
				className: "slotFooter"
			},
			threadInfo: {
				style: W.slotThreadInfo,
				className: "slotThreadInfo"
			},
			receipt: {
				style: W.slotReceipt,
				className: "slotReceipt"
			},
			roomAvatar: {
				style: W.slotAvatar,
				className: "slotAvatar"
			},
			notificationRoomLabel: {
				style: W.slotNotificationRoomLabel,
				className: "slotNotificationRoomLabel"
			},
			notificationBadge: {
				style: W.slotNotificationBadge,
				className: "slotNotificationBadge"
			},
			contextMenu: {
				style: W.slotContextMenu,
				className: "slotContextMenu"
			}
		}[e];
		return /* @__PURE__ */ w("div", {
			"data-testid": `event-tile-slot-${e}`,
			className: (0, R.default)(a, i?.[o]),
			children: n
		}, e);
	}, y = (...e) => e.map((e) => v(e)), b = _(r.receipt), x = (0, R.default)(W.line, i?.line, {
		[W.lineMedia]: n?.media,
		[W.lineSticker]: n?.sticker,
		[W.lineEmote]: n?.emote,
		[W.lineImage]: n?.image
	}), S = (t, n, r) => /* @__PURE__ */ w(m, {
		ref: a?.root,
		className: (0, R.default)(W.root, i?.root, {
			[W.stateOwnEvent]: e.state.isOwnEvent,
			[W.hasReceiptSlot]: b,
			[W.stateInfo]: e.state?.info,
			[W.stateBubbleContainer]: e.state?.bubbleContainer,
			[W.stateLeftAlignedBubble]: e.state?.leftAlignedBubble,
			[W.stateAlignedBetweenBubbles]: e.state?.alignedBetweenBubbles,
			[W.stateNoBubble]: e.state?.noBubble,
			[W.stateNoSender]: e.state?.noSender,
			[W.stateEncryptionFailure]: e.state?.encryptionFailure,
			[W.stateEmote]: e.state?.emote,
			[W.stateHasReply]: e.state?.hasReply,
			[W.stateHighlighted]: e.state?.highlighted,
			[W.stateSelected]: e.state?.selected,
			[W.stateEditing]: e.state?.editing,
			[W.stateContinuation]: e.state?.continuation,
			[W.stateLastInSection]: e.state?.lastInSection,
			[W.stateContextual]: e.state?.contextual,
			[W.stateActionBarFocused]: e.state?.actionBarFocused,
			[W.statePreviewClamped]: e.state?.previewClamped,
			[W.densityCompact]: g === "compact",
			[W.layoutGroup]: h === "group",
			[W.layoutBubble]: h === "bubble",
			[W.layoutIrc]: h === "irc",
			[W.shapeThread]: e.shape === "Thread",
			[W.shapeThreadsList]: e.shape === "ThreadsList",
			[W.shapeCard]: e.shape === "Card",
			[W.shapeSearch]: e.shape === "Search",
			[W.shapeFile]: e.shape === "File",
			[W.shapeNotification]: e.shape === "Notification"
		}),
		"aria-live": e.ariaLive,
		"aria-atomic": !0,
		"data-scroll-tokens": e.scrollToken,
		"data-event-id": e.eventId,
		"data-testid": "event-tile",
		tabIndex: r,
		onMouseEnter: o,
		onMouseLeave: s,
		onFocus: c,
		onBlur: l,
		onClick: n,
		children: t
	});
	return e.shape === "Thread" ? S(/* @__PURE__ */ T(C, { children: [
		/* @__PURE__ */ w("div", {
			className: (0, R.default)(W.senderDetails, i?.senderDetails),
			children: y("avatar", "sender")
		}),
		/* @__PURE__ */ w("div", {
			id: e.id,
			"data-testid": "event-tile-line",
			className: x,
			onContextMenu: d,
			children: y("contextMenu", "replyChain", "body", "actionBar", "timestamp", "receipt")
		}),
		v("footer")
	] }), void 0) : e.shape === "Notification" ? S(/* @__PURE__ */ T(C, { children: [
		/* @__PURE__ */ w("div", {
			className: (0, R.default)(W.details, i?.details),
			children: y("sender", "notificationRoomLabel", "timestamp", "notificationBadge")
		}),
		r.roomAvatar ? v("roomAvatar") : v("avatar"),
		/* @__PURE__ */ w("div", {
			id: e.id,
			"data-testid": "event-tile-line",
			className: x,
			children: y("body", "threadInfo")
		}),
		v("receipt")
	] }), u, -1) : e.shape === "ThreadsList" ? S(/* @__PURE__ */ T(C, { children: [
		/* @__PURE__ */ w("div", {
			className: (0, R.default)(W.details, i?.details),
			children: y("sender", "notificationRoomLabel", "timestamp", "notificationBadge")
		}),
		v("avatar"),
		/* @__PURE__ */ w("div", {
			id: e.id,
			"data-testid": "event-tile-line",
			className: x,
			children: y("body", "threadInfo")
		}),
		v("actionBar"),
		v("receipt")
	] }), u, -1) : e.shape === "File" ? S(/* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w("a", {
		className: (0, R.default)(W.senderDetailsLink, i?.senderDetailsLink),
		href: e.permalink ?? "#",
		onClick: f,
		children: /* @__PURE__ */ w("div", {
			className: (0, R.default)(W.senderDetails, i?.senderDetails),
			onContextMenu: p,
			children: y("avatar", "sender", "timestamp")
		})
	}), /* @__PURE__ */ w("div", {
		id: e.id,
		"data-testid": "event-tile-line",
		className: x,
		onContextMenu: d,
		children: y("contextMenu", "body")
	})] }), void 0) : S(h === "irc" ? /* @__PURE__ */ T(C, { children: [
		y("timestamp", "padlock", "avatar", "sender"),
		/* @__PURE__ */ w("div", {
			id: e.id,
			"data-testid": "event-tile-line",
			className: x,
			onContextMenu: d,
			children: y("contextMenu", "replyChain", "body", "actionBar", "footer", "threadInfo")
		}),
		v("receipt")
	] }) : /* @__PURE__ */ T(C, { children: [
		y("sender", "avatar"),
		/* @__PURE__ */ w("div", {
			id: e.id,
			"data-testid": "event-tile-line",
			className: x,
			onContextMenu: d,
			children: y("contextMenu", "timestamp", "padlock", "replyChain", "body", "actionBar")
		}),
		y("footer", "threadInfo", "receipt")
	] }), void 0, -1);
}
var tx = {
	container: "_container_1opqj_8",
	title: "_title_1opqj_20",
	time: "_time_1opqj_25",
	icon: "_icon_1opqj_30"
};
// src/room/timeline/event-tile/call/tombstone/room/RoomTombstoneCallTileView.tsx
function nx({ vm: e, className: t }) {
	let { translate: n } = z(), { timestamp: r } = V(e), i = (0, R.default)(t, tx.container);
	return /* @__PURE__ */ T(B, {
		className: i,
		align: "center",
		gap: "var(--cpd-space-2x)",
		children: [
			/* @__PURE__ */ w(u4, {
				className: tx.icon,
				width: 20,
				height: 20
			}),
			/* @__PURE__ */ w("div", {
				className: tx.title,
				children: n("timeline|call_tile|tombstone|room|title")
			}),
			/* @__PURE__ */ w("div", {
				className: tx.time,
				children: r
			})
		]
	});
}
// src/room/timeline/event-tile/call/common.ts
var rx = /* @__PURE__ */ function(e) {
	return e.Voice = "voice", e.Video = "video", e;
}({}), ix = /* @__PURE__ */ function(e) {
	return e.Incoming = "Incoming", e.Outgoing = "Outgoing", e;
}({});
// src/room/timeline/event-tile/call/tombstone/dm/DmTombstoneCallTileView.tsx
function ax(e, t) {
	let n = t ? u4 : f4, r = t ? b4 : S4;
	switch (e) {
		case rx.Video: return /* @__PURE__ */ w(n, {
			className: tx.icon,
			width: 20,
			height: 20
		});
		case rx.Voice: return /* @__PURE__ */ w(r, {
			className: tx.icon,
			width: 20,
			height: 20
		});
	}
}
function ox({ vm: e, className: t }) {
	let n = V(e), { type: r, timestamp: i, isCallDeclined: a } = n, o = (0, R.default)(t, tx.container);
	return /* @__PURE__ */ T(B, {
		className: o,
		align: "center",
		gap: "var(--cpd-space-2x)",
		children: [
			ax(r, a),
			/* @__PURE__ */ w("div", {
				className: tx.title,
				children: w(a ? cx : sx, { snapshot: n })
			}),
			/* @__PURE__ */ w("div", {
				className: tx.time,
				children: i
			})
		]
	});
}
function sx(e) {
	let { type: t } = e.snapshot, { translate: n } = z();
	return t === rx.Voice ? n("timeline|call_tile|voice_call_title") : n("timeline|call_tile|video_call_title");
}
function cx(e) {
	let { callDirection: t } = e.snapshot, { translate: n } = z();
	return t === ix.Incoming ? n("timeline|call_tile|declined|call_declined_by_us") : n("timeline|call_tile|declined|call_declined");
}
var lx = { container: "_container_122d2_8" };
// src/room/timeline/event-tile/call/ongoing/components/TileContainer/TileContainer.tsx
function ux({ children: e }) {
	return /* @__PURE__ */ w(B, {
		direction: "row",
		align: "center",
		className: lx.container,
		children: e
	});
}
var dx = {
	container: "_container_ghpy6_8",
	icon: "_icon_ghpy6_15"
}, fx = ({ callType: e, classNames: t, height: n, width: r, ...i }) => {
	switch (e) {
		case rx.Video: return /* @__PURE__ */ w(f4, {
			className: t,
			width: r,
			height: n,
			...i
		});
		case rx.Voice: return /* @__PURE__ */ w(S4, {
			className: t,
			width: r,
			height: n,
			...i
		});
	}
};
// src/room/timeline/event-tile/call/ongoing/components/CallIcon/CallIcon.tsx
function px(e) {
	return /* @__PURE__ */ w(B, {
		align: "center",
		justify: "center",
		className: dx.container,
		children: /* @__PURE__ */ w(fx, {
			classNames: dx.icon,
			callType: e.callType,
			height: 20,
			width: 20
		})
	});
}
var mx = {
	title: "_title_11tya_8",
	content: "_content_11tya_19",
	avatar: "_avatar_11tya_26",
	facepile: "_facepile_11tya_30"
}, hx = {
	subContainer: "_subContainer_lhkzi_8",
	startedTextContainer: "_startedTextContainer_lhkzi_16"
};
// src/room/timeline/event-tile/call/ongoing/components/JoinButton/JoinButton.tsx
function gx(e) {
	return function(t) {
		return /* @__PURE__ */ w(fx, {
			callType: e,
			...t,
			height: 20,
			width: 20
		});
	};
}
function _x({ join: e, callType: t, ...n }) {
	let { translate: r } = z();
	return /* @__PURE__ */ w(k, {
		onClick: e,
		Icon: gx(t),
		size: "md",
		...n,
		children: r("timeline|call_tile|ongoing|common|join_button")
	});
}
var vx = { container: "_container_8kh56_8" };
// src/room/timeline/event-tile/call/ongoing/components/Duration/DurationView.tsx
function yx(e) {
	let { duration: t } = V(e.vm), n = (0, R.default)(vx.container, e.classNames);
	return /* @__PURE__ */ T("div", {
		className: n,
		children: [
			"(",
			/* @__PURE__ */ w(hf, {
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
function bx(e) {
	let t = V(e.vm), { isJoinable: n, isJoined: r, isCallIgnored: i, callHasOtherParticipants: a, durationViewModel: o } = t, { translate: s } = z();
	return /* @__PURE__ */ w(ux, { children: /* @__PURE__ */ T(B, {
		align: "center",
		gap: "var(--cpd-space-3x)",
		className: mx.content,
		children: [
			/* @__PURE__ */ w(px, { callType: rx.Video }),
			/* @__PURE__ */ T(B, {
				direction: "column",
				className: mx.content,
				children: [/* @__PURE__ */ w("div", {
					className: mx.title,
					children: s("timeline|call_tile|ongoing|room|title")
				}), w(a || i ? xx : Sx, { snapshot: t })]
			}),
			/* @__PURE__ */ T(B, {
				align: "center",
				gap: "var(--cpd-space-3x)",
				wrap: "wrap-reverse",
				children: [o && /* @__PURE__ */ w(yx, {
					classNames: "duration",
					vm: o
				}), !r && /* @__PURE__ */ w(_x, {
					callType: rx.Video,
					disabled: !n,
					join: (t) => {
						e.vm.join(t);
					}
				})]
			})
		]
	}) });
}
function xx({ snapshot: e }) {
	let { facePileViewModel: t, totalParticipants: n } = e, { translate: r } = z();
	return /* @__PURE__ */ T(B, {
		className: hx.subContainer,
		gap: "6px",
		align: "center",
		children: [/* @__PURE__ */ w(R4, {
			classNames: mx.facepile,
			vm: t
		}), r("timeline|call_tile|ongoing|room|join_count", { count: n })]
	});
}
function Sx({ snapshot: e }) {
	let { memberAvatarViewModel: t, startedByDisplayName: n } = e, { translate: r } = z();
	return /* @__PURE__ */ T(B, {
		className: hx.subContainer,
		gap: "6px",
		align: "center",
		children: [/* @__PURE__ */ w(E0, {
			classNames: mx.avatar,
			vm: t
		}), /* @__PURE__ */ w("div", {
			className: hx.startedTextContainer,
			children: r("timeline|call_tile|ongoing|common|call_started_by", { startedByDisplayName: n })
		})]
	});
}
// src/room/timeline/event-tile/call/ongoing/dm/DmOngoingCallTileView.tsx
function Cx(e) {
	let t = V(e.vm), { callType: n, callDirection: r, isJoinable: i, isJoined: a, durationViewModel: o } = t, s;
	return s = t.callHasOtherParticipants ? /* @__PURE__ */ w(Ex, { snapshot: t }) : r === ix.Incoming ? /* @__PURE__ */ w(wx, { snapshot: t }) : /* @__PURE__ */ w(Tx, { snapshot: t }), /* @__PURE__ */ w(ux, { children: /* @__PURE__ */ T(B, {
		align: "center",
		gap: "var(--cpd-space-3x)",
		className: mx.content,
		children: [
			/* @__PURE__ */ w(px, { callType: n }),
			/* @__PURE__ */ w(B, {
				gap: "6px",
				align: "center",
				className: mx.content,
				children: s
			}),
			/* @__PURE__ */ T(B, {
				align: "center",
				gap: "var(--cpd-space-3x)",
				wrap: "wrap-reverse",
				children: [o && /* @__PURE__ */ w(yx, {
					classNames: "duration",
					vm: o
				}), !a && /* @__PURE__ */ w(_x, {
					disabled: !i,
					callType: n,
					join: (t) => e.vm.join(t)
				})]
			})
		]
	}) });
}
function wx({ snapshot: e }) {
	let { translate: t } = z();
	return /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w(E0, {
		classNames: mx.avatar,
		vm: e.memberAvatarViewModel
	}), /* @__PURE__ */ w("div", {
		className: mx.title,
		children: t("timeline|call_tile|ongoing|common|call_started_by", { startedByDisplayName: e.startedByDisplayName })
	})] });
}
function Tx({ snapshot: e }) {
	let { translate: t } = z();
	return /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w(E0, {
		classNames: mx.avatar,
		vm: e.memberAvatarViewModel
	}), /* @__PURE__ */ w("div", {
		className: mx.title,
		children: t("timeline|call_tile|ongoing|dm|call_started")
	})] });
}
function Ex({ snapshot: e }) {
	let { translate: t } = z();
	return /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w(R4, {
		classNames: mx.facepile,
		vm: e.facePileViewModel
	}), /* @__PURE__ */ w("div", {
		className: mx.title,
		children: t("timeline|call_tile|ongoing|dm|title")
	})] });
}
// src/room/timeline/event-tile/call/RootCallTileView.tsx
function Dx({ vm: e }) {
	let { tileType: t, tileViewModel: n } = V(e);
	switch (t) {
		case "ongoing-call-room": return /* @__PURE__ */ w(bx, { vm: n });
		case "ongoing-call-dm": return /* @__PURE__ */ w(Cx, { vm: n });
		case "tombstone-call-room": return /* @__PURE__ */ w(nx, { vm: n });
		case "tombstone-call-dm": return /* @__PURE__ */ w(ox, { vm: n });
	}
}
// src/room/timeline/event-tile/EventTileView/MJitsiWidgetEventView/MJitsiWidgetEventView.tsx
function Ox({ vm: e, className: t, ref: n }) {
	let { isVisible: r, title: i, subtitle: a, timestamp: o } = V(e);
	return r ? /* @__PURE__ */ w(Y8, {
		icon: /* @__PURE__ */ w(f4, { color: "var(--cpd-color-icon-primary)" }),
		className: t,
		title: i,
		subtitle: a || void 0,
		ref: n,
		children: o
	}) : null;
}
var kx = { content: "_content_1o649_8" };
// src/room/timeline/event-tile/EventTileView/MKeyVerificationRequestView/MKeyVerificationRequestView.tsx
function Ax({ vm: e, className: t, ref: n }) {
	let { title: r, subtitle: i, timestamp: a } = V(e);
	return /* @__PURE__ */ w(Y8, {
		icon: /* @__PURE__ */ w(c2, {}),
		className: (0, R.default)(kx.content, t),
		title: r,
		subtitle: i,
		ref: n,
		children: a
	});
}
var jx = { pinnedMessageBadge: "_pinnedMessageBadge_10mi2_8" };
// src/room/timeline/event-tile/EventTileView/PinnedMessageBadge/PinnedMessageBadge.tsx
function Mx({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ T("div", {
		...n,
		className: (0, R.default)(jx.pinnedMessageBadge, e),
		children: [/* @__PURE__ */ w(E2, {
			width: "16px",
			height: "16px"
		}), t ?? H("room|pinned_message_badge")]
	});
}
var Nx = {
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
function Px({ vm: e }) {
	let { href: t, sender: n, inline: r, info: i, body: a } = V(e);
	return /* @__PURE__ */ w(k3, {
		value: D3,
		children: /* @__PURE__ */ w("div", {
			className: (0, R.default)(Nx.root, {
				[Nx.inline]: r,
				[Nx.info]: i
			}),
			"data-testid": "reply-tile",
			children: /* @__PURE__ */ T("a", {
				className: Nx.link,
				href: t,
				onClick: e.onClick,
				children: [n ? /* @__PURE__ */ T("div", {
					className: Nx.sender,
					"data-testid": "reply-tile-sender",
					children: [n.avatarViewModel ? /* @__PURE__ */ w(E0, {
						vm: n.avatarViewModel,
						classNames: Nx.avatar
					}) : null, n.profileViewModel ? /* @__PURE__ */ w(B8, {
						vm: n.profileViewModel,
						className: Nx.senderProfile
					}) : null]
				}) : null, /* @__PURE__ */ w("div", {
					className: Nx.body,
					"data-testid": "reply-tile-body",
					children: a
				})]
			})
		})
	});
}
var Fx = {
	textualEvent: "_textualEvent_1iwcb_8",
	avatarButton: "_avatarButton_1iwcb_21"
};
// src/room/timeline/event-tile/EventTileView/RoomAvatarEventView/RoomAvatarEventView.tsx
function Ix({ vm: e, renderAvatar: t, className: n, ref: r }) {
	let i = V(e), a = z().translate, o = j3(), s = (0, R.default)(Fx.textualEvent, n);
	return i.isRemoved ? /* @__PURE__ */ w("div", {
		className: s,
		ref: r,
		...o,
		children: a("timeline|m.room.avatar|removed", { senderDisplayName: i.senderDisplayName })
	}) : /* @__PURE__ */ w("span", {
		className: s,
		ref: r,
		...o,
		children: a("timeline|m.room.avatar|changed_img", { senderDisplayName: i.senderDisplayName }, { img: () => /* @__PURE__ */ w("button", {
			type: "button",
			className: Fx.avatarButton,
			onClick: e.onAvatarClick,
			"aria-label": i.lightboxLabel,
			children: t(i)
		}) })
	});
}
var Lx = { textualEvent: "_textualEvent_1rbqb_8" };
// src/room/timeline/event-tile/EventTileView/TextualEventView/TextualEventView.tsx
function Rx({ vm: e, className: t }) {
	let n = j3(), r = V(e);
	return /* @__PURE__ */ w("div", {
		className: (0, R.default)(Lx.textualEvent, t),
		...n,
		children: r.content
	});
}
var zx = {
	audioPlayer: "_audioPlayer_etpvh_8",
	mediaInfo: "_mediaInfo_etpvh_12",
	mediaName: "_mediaName_etpvh_17",
	byline: "_byline_etpvh_26",
	clock: "_clock_etpvh_30",
	error: "_error_etpvh_34"
};
// src/core/utils/FormattingUtils.ts
function Bx(e, t = 2) {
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
function Vx({ vm: e }) {
	let { translate: t } = z(), { playbackState: n, mediaName: r = t("timeline|m.audio|unnamed_audio"), sizeBytes: i, durationSeconds: a, playedSeconds: o, percentComplete: s, error: c } = V(e), l = i ? `(${Bx(i)})` : null, u = n === "decoding";
	return /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ T(H3, {
		className: zx.audioPlayer,
		tabIndex: 0,
		onKeyDown: e.onKeyDown,
		"aria-label": t("timeline|m.audio|audio_player"),
		role: "region",
		children: [/* @__PURE__ */ T(B, {
			gap: "var(--cpd-space-2x)",
			align: "center",
			children: [/* @__PURE__ */ w(Cf, {
				tabIndex: -1,
				disabled: u,
				playing: n === "playing",
				togglePlay: e.togglePlay
			}), /* @__PURE__ */ T(B, {
				direction: "column",
				className: zx.mediaInfo,
				children: [/* @__PURE__ */ w("span", {
					className: zx.mediaName,
					"data-testid": "audio-player-name",
					children: r
				}), /* @__PURE__ */ T(B, {
					className: zx.byline,
					gap: "var(--cpd-space-1-5x)",
					children: [/* @__PURE__ */ w(hf, { seconds: a }), l]
				})]
			})]
		}), /* @__PURE__ */ T(B, {
			align: "center",
			gap: "var(--cpd-space-1x)",
			"data-testid": "audio-player-seek",
			children: [/* @__PURE__ */ w(h0, {
				tabIndex: -1,
				disabled: u,
				value: s,
				onChange: e.onSeekbarChange
			}), /* @__PURE__ */ w(hf, {
				className: zx.clock,
				seconds: o,
				role: "timer"
			})]
		})]
	}), c && /* @__PURE__ */ w("span", {
		className: zx.error,
		children: t("timeline|m.audio|error_downloading_audio")
	})] });
}
var Hx = {
	content: "_content_1uqu1_8",
	error: "_error_1uqu1_14",
	icon: "_icon_1uqu1_23"
}, Ux = /* @__PURE__ */ function(e) {
	return e.MEGOLM_KEY_WITHHELD_FOR_UNVERIFIED_DEVICE = "MEGOLM_KEY_WITHHELD_FOR_UNVERIFIED_DEVICE", e.HISTORICAL_MESSAGE_NO_KEY_BACKUP = "HISTORICAL_MESSAGE_NO_KEY_BACKUP", e.HISTORICAL_MESSAGE_BACKUP_UNCONFIGURED = "HISTORICAL_MESSAGE_BACKUP_UNCONFIGURED", e.HISTORICAL_MESSAGE_USER_NOT_JOINED = "HISTORICAL_MESSAGE_USER_NOT_JOINED", e.SENDER_IDENTITY_PREVIOUSLY_VERIFIED = "SENDER_IDENTITY_PREVIOUSLY_VERIFIED", e.UNSIGNED_SENDER_DEVICE = "UNSIGNED_SENDER_DEVICE", e.UNABLE_TO_DECRYPT = "UNABLE_TO_DECRYPT", e;
}({});
function Wx(e, t, n) {
	let r = e.translate;
	switch (t) {
		case "MEGOLM_KEY_WITHHELD_FOR_UNVERIFIED_DEVICE": return r("timeline|decryption_failure|blocked");
		case "HISTORICAL_MESSAGE_NO_KEY_BACKUP": return r("timeline|decryption_failure|historical_event_no_key_backup");
		case "HISTORICAL_MESSAGE_BACKUP_UNCONFIGURED":
			if (n === !1) return r("timeline|decryption_failure|historical_event_unverified_device");
			break;
		case "HISTORICAL_MESSAGE_USER_NOT_JOINED": return r("timeline|decryption_failure|historical_event_user_not_joined");
		case "SENDER_IDENTITY_PREVIOUSLY_VERIFIED": return /* @__PURE__ */ T("span", { children: [/* @__PURE__ */ w(Jv, {
			className: Hx.icon,
			width: "16px",
			height: "16px"
		}), r("timeline|decryption_failure|sender_identity_previously_verified")] });
		case "UNSIGNED_SENDER_DEVICE": return /* @__PURE__ */ T("span", { children: [/* @__PURE__ */ w(Jv, {
			className: Hx.icon,
			width: "16px",
			height: "16px"
		}), r("timeline|decryption_failure|sender_unsigned_device")] });
	}
	return r("timeline|decryption_failure|unable_to_decrypt");
}
function Gx(e) {
	switch (e) {
		case "SENDER_IDENTITY_PREVIOUSLY_VERIFIED":
		case "UNSIGNED_SENDER_DEVICE": return Hx.error;
	}
	return null;
}
function Kx({ vm: e, ref: t, className: n }) {
	let r = z(), { decryptionFailureReason: i, isLocalDeviceVerified: a } = V(e), o = (0, R.default)(Hx.content, Gx(i), n);
	return /* @__PURE__ */ w("div", {
		className: o,
		ref: t,
		children: Wx(r, i, a)
	});
}
var qx = {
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
function Jx({ vm: e }) {
	let { isVisible: t, avatar: n, showDisplayName: r, senderName: i, previewContent: a, previewTooltip: o } = V(e);
	if (!t || !a) return /* @__PURE__ */ w(C, {});
	let s = /* @__PURE__ */ w("span", {
		className: qx.content,
		children: a
	}), c = n?.className ? `${qx.avatar} ${n.className}` : qx.avatar;
	return /* @__PURE__ */ T(C, { children: [
		n && /* @__PURE__ */ w(D, {
			id: n.id,
			name: n.name,
			src: n.src,
			title: n.title,
			"aria-label": n.label,
			type: "round",
			size: "24px",
			className: c
		}),
		r && i && /* @__PURE__ */ w("div", {
			className: qx.sender,
			children: i
		}),
		o ? /* @__PURE__ */ w(P, {
			description: o,
			children: s
		}) : s
	] });
}
function Yx({ vm: e, className: t, type: n = "button", ...r }) {
	let { isVisible: i, replyCountLabel: a, openThreadLabel: o, notificationIndicator: s, narrow: c, previewVm: l } = V(e);
	if (!i) return /* @__PURE__ */ w(C, {});
	let u = [
		qx.threadSummary,
		t,
		c ? qx.narrow : void 0
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ T("button", {
		...r,
		type: n,
		className: u,
		onClick: e.onClick,
		"aria-label": o,
		children: [
			/* @__PURE__ */ w(pe, {
				size: "24px",
				indicator: s,
				className: qx.threadIcon,
				children: /* @__PURE__ */ w(e4, {})
			}),
			/* @__PURE__ */ w("span", {
				className: qx.repliesAmount,
				children: a
			}),
			/* @__PURE__ */ w(Jx, { vm: l }),
			/* @__PURE__ */ w("div", {
				className: qx.chevron,
				children: /* @__PURE__ */ w(cy, {})
			})
		]
	});
}
var Xx = {
	reactionsRow: "_reactionsRow_9xpzm_8",
	showAllButton: "_showAllButton_9xpzm_16",
	addReactionButton: "_addReactionButton_9xpzm_29",
	addReactionButtonVisible: "_addReactionButtonVisible_9xpzm_53",
	addReactionButtonActive: "_addReactionButtonActive_9xpzm_57",
	addReactionButtonDisabled: "_addReactionButtonDisabled_9xpzm_61"
};
// src/room/timeline/event-tile/reactions/ReactionsRow/ReactionsRowView.tsx
function Zx({ vm: e, className: t, children: n }) {
	let { ariaLabel: r, isVisible: i, showAllButtonVisible: a, showAllButtonLabel: o, showAddReactionButton: s, addReactionButtonLabel: c, addReactionButtonVisible: l, addReactionButtonActive: u, addReactionButtonDisabled: d } = V(e);
	if (!i) return /* @__PURE__ */ w(C, {});
	let f = (0, R.default)(Xx.addReactionButton, {
		[Xx.addReactionButtonVisible]: l,
		[Xx.addReactionButtonActive]: u,
		[Xx.addReactionButtonDisabled]: d
	}), p = e.onAddReactionContextMenu ? (t) => {
		t.preventDefault(), e.onAddReactionContextMenu?.(t);
	} : void 0, m = /* @__PURE__ */ w("button", {
		type: "button",
		className: f,
		"aria-label": c,
		disabled: d,
		onClick: e.onAddReactionClick,
		onContextMenu: p,
		children: /* @__PURE__ */ w(P2, {})
	});
	return /* @__PURE__ */ T("div", {
		className: (0, R.default)(t, Xx.reactionsRow),
		role: "toolbar",
		"aria-label": r,
		children: [
			n,
			a && /* @__PURE__ */ w("button", {
				type: "button",
				className: Xx.showAllButton,
				onClick: e.onShowAllClick,
				children: o
			}),
			s && /* @__PURE__ */ w(P, {
				description: c,
				placement: "right",
				children: m
			})
		]
	});
}
// src/room/timeline/event-tile/reactions/ReactionsRowButtonTooltip/ReactionsRowButtonTooltipView.tsx
function Qx({ vm: e, children: t }) {
	let { formattedSenders: n, caption: r, tooltipOpen: i } = V(e);
	return n ? /* @__PURE__ */ w(P, {
		description: n,
		caption: r,
		placement: "right",
		open: i,
		children: t
	}) : /* @__PURE__ */ w(C, { children: t });
}
var $x = {
	reactionsRowButton: "_reactionsRowButton_5v4c1_8",
	reactionsRowButtonSelected: "_reactionsRowButtonSelected_5v4c1_21",
	reactionsRowButtonDisabled: "_reactionsRowButtonDisabled_5v4c1_26",
	reactionsRowButtonContent: "_reactionsRowButtonContent_5v4c1_30",
	reactionsRowButtonCount: "_reactionsRowButtonCount_5v4c1_38"
};
// src/room/timeline/event-tile/reactions/ReactionsRowButton/ReactionsRowButtonView.tsx
function e5({ vm: e }) {
	let t = V(e), { content: n, count: r, className: i, isSelected: a, isDisabled: o, imageSrc: s, imageAlt: c, tooltipVm: l } = t, u = t["aria-label"] ?? t.ariaLabel, d = o ? !0 : void 0, f = (0, R.default)(i, $x.reactionsRowButton, {
		[$x.reactionsRowButtonSelected]: a,
		[$x.reactionsRowButtonDisabled]: o
	}), p = s ? /* @__PURE__ */ w("img", {
		className: $x.reactionsRowButtonContent,
		alt: c ?? "",
		src: s,
		width: "16",
		height: "16"
	}) : /* @__PURE__ */ w("span", {
		className: $x.reactionsRowButtonContent,
		"aria-hidden": "true",
		children: n ?? ""
	});
	return /* @__PURE__ */ w(Qx, {
		vm: l,
		children: /* @__PURE__ */ T("button", {
			type: "button",
			className: f,
			tabIndex: 0,
			"aria-label": u,
			"aria-disabled": d,
			onClick: o ? void 0 : e.onClick,
			onMouseEnter: () => e.setHoveredOrFocused(!0),
			onMouseLeave: () => e.setHoveredOrFocused(!1),
			onFocus: () => e.setHoveredOrFocused(!0),
			onBlur: () => e.setHoveredOrFocused(!1),
			children: [p, /* @__PURE__ */ w("span", {
				className: $x.reactionsRowButtonCount,
				"aria-hidden": "true",
				children: r
			})]
		})
	});
}
var t5 = { content: "_content_1jaux_8" };
// src/room/timeline/event-tile/timestamp/MessageTimestampView/MessageTimestampView.tsx
function n5({ vm: e, className: t }) {
	let { translate: n } = z(), { ts: r, tsSentAt: i, tsReceivedAt: a, inhibitTooltip: o, href: s } = V(e), c = (t) => {
		e.onClick && (t.key === "Enter" || t.key === " ") && (t.preventDefault(), e.onClick?.(t));
	}, l = i, u;
	a && a?.length > 0 && (l = n("timeline|message_timestamp_sent_at", { dateTime: l }), u = n("timeline|message_timestamp_received_at", { dateTime: a }));
	let d;
	return d = s ? /* @__PURE__ */ w("a", {
		href: s,
		onClick: e.onClick,
		onKeyDown: c,
		onContextMenu: e.onContextMenu,
		className: (0, R.default)(t, t5.content),
		"aria-live": "off",
		children: r
	}) : /* @__PURE__ */ w("span", {
		onClick: e.onClick,
		onKeyDown: c,
		onContextMenu: e.onContextMenu,
		className: (0, R.default)(t, t5.content),
		role: e.onClick ? "link" : void 0,
		"aria-live": "off",
		tabIndex: e.onClick || !o ? 0 : void 0,
		children: r
	}), o ? d : /* @__PURE__ */ w(P, {
		description: l,
		caption: u,
		children: d
	});
}
var r5 = {
	container: "_container_b6h8l_1",
	toggleButton: "_toggleButton_b6h8l_17"
}, i5 = {
	tile: "_tile_1vd22_1",
	below: "_below_1vd22_9"
}, a5 = {
	header: "_header_1al1k_1",
	body: "_body_1al1k_2",
	leftGroup: "_leftGroup_1al1k_11",
	textContent: "_textContent_1al1k_27",
	icon: "_icon_1al1k_32",
	buttonGroup: "_buttonGroup_1al1k_63",
	button: "_button_1al1k_63",
	image: "_image_1al1k_85",
	video: "_video_1al1k_86",
	audio: "_audio_1al1k_87",
	bannerVideo: "_bannerVideo_1al1k_102",
	bannerImage: "_bannerImage_1al1k_103",
	tallBannerVideo: "_tallBannerVideo_1al1k_108",
	tallBannerImage: "_tallBannerImage_1al1k_109",
	fullVideo: "_fullVideo_1al1k_114",
	fullImage: "_fullImage_1al1k_115"
}, o5 = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5mögensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", s5 = "ελ1υ2бг1ел3дети4ею2католик6ом3мкд2он1сква6онлайн5рг3рус2ф2сайт3рб3укр3қаз3հայ3ישראל5קום3ابوظبي5رامكو5لاردن4بحرين5جزائر5سعودية6عليان5مغرب5مارات5یران5بارت2زار4يتك3ھارت5تونس4سودان3رية5شبكة4عراق2ب2مان4فلسطين6قطر3كاثوليك6وم3مصر2ليسيا5وريتانيا7قع4همراه5پاکستان7ڀارت4कॉम3नेट3भारत0म्3ोत5संगठन5বাংলা5ভারত2ৰত4ਭਾਰਤ4ભારત4ଭାରତ4இந்தியா6லங்கை6சிங்கப்பூர்11భారత్5ಭಾರತ4ഭാരതം5ලංකා4คอม3ไทย3ລາວ3გე2みんな3アマゾン4クラウド4グーグル4コム2ストア3セール3ファッション6ポイント4世界2中信1国1國1文网3亚马逊3企业2佛山2信息2健康2八卦2公司1益2台湾1灣2商城1店1标2嘉里0大酒店5在线2大拿2天主教3娱乐2家電2广东2微博2慈善2我爱你3手机2招聘2政务1府2新加坡2闻2时尚2書籍2机构2淡马锡3游戏2澳門2点看2移动2组织机构4网址1店1站1络2联通2谷歌2购物2通販2集团2電訊盈科4飞利浦3食品2餐厅2香格里拉3港2닷넷1컴2삼성2한국2", c5 = "numeric", l5 = "ascii", u5 = "alpha", d5 = "asciinumeric", f5 = "alphanumeric", p5 = "domain", m5 = "emoji", h5 = "scheme", g5 = "slashscheme", _5 = "whitespace";
function v5(e, t) {
	return e in t || (t[e] = []), t[e];
}
function y5(e, t, n) {
	t[c5] && (t[d5] = !0, t[f5] = !0), t[l5] && (t[d5] = !0, t[u5] = !0), t[d5] && (t[f5] = !0), t[u5] && (t[f5] = !0), t[f5] && (t[p5] = !0), t[m5] && (t[p5] = !0);
	for (let r in t) {
		let t = v5(r, n);
		t.indexOf(e) < 0 && t.push(e);
	}
}
function b5(e, t) {
	let n = {};
	for (let r in t) t[r].indexOf(e) >= 0 && (n[r] = !0);
	return n;
}
function x5(e = null) {
	this.j = {}, this.jr = [], this.jd = null, this.t = e;
}
x5.groups = {}, x5.prototype = {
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
		r ||= x5.groups;
		let i;
		return t && t.j ? i = t : (i = new x5(t), n && r && y5(t, n, r)), this.jr.push([e, i]), i;
	},
	ts(e, t, n, r) {
		let i = this, a = e.length;
		if (!a) return i;
		for (let t = 0; t < a - 1; t++) i = i.tt(e[t]);
		return i.tt(e[a - 1], t, n, r);
	},
	tt(e, t, n, r) {
		r ||= x5.groups;
		let i = this;
		if (t && t.j) return i.j[e] = t, t;
		let a = t, o, s = i.go(e);
		return s ? (o = new x5(), Object.assign(o.j, s.j), o.jr.push.apply(o.jr, s.jr), o.jd = s.jd, o.t = s.t) : o = new x5(), a && (r && (o.t && typeof o.t == "string" ? y5(a, Object.assign(b5(o.t, r), n), r) : n && y5(a, n, r)), o.t = a), i.j[e] = o, o;
	}
};
var G = (e, t, n, r, i) => e.ta(t, n, r, i), S5 = (e, t, n, r, i) => e.tr(t, n, r, i), C5 = (e, t, n, r, i) => e.ts(t, n, r, i), K = (e, t, n, r, i) => e.tt(t, n, r, i), w5 = "WORD", T5 = "UWORD", E5 = "ASCIINUMERICAL", D5 = "ALPHANUMERICAL", O5 = "LOCALHOST", k5 = "TLD", A5 = "UTLD", j5 = "SCHEME", M5 = "SLASH_SCHEME", N5 = "NUM", P5 = "WS", F5 = "NL", I5 = "OPENBRACE", L5 = "CLOSEBRACE", R5 = "OPENBRACKET", z5 = "CLOSEBRACKET", B5 = "OPENPAREN", V5 = "CLOSEPAREN", H5 = "OPENANGLEBRACKET", U5 = "CLOSEANGLEBRACKET", W5 = "FULLWIDTHLEFTPAREN", G5 = "FULLWIDTHRIGHTPAREN", K5 = "LEFTCORNERBRACKET", q5 = "RIGHTCORNERBRACKET", J5 = "LEFTWHITECORNERBRACKET", Y5 = "RIGHTWHITECORNERBRACKET", X5 = "FULLWIDTHLESSTHAN", Z5 = "FULLWIDTHGREATERTHAN", Q5 = "AMPERSAND", $5 = "APOSTROPHE", e7 = "ASTERISK", t7 = "AT", n7 = "BACKSLASH", r7 = "BACKTICK", i7 = "CARET", a7 = "COLON", o7 = "COMMA", s7 = "DOLLAR", c7 = "DOT", l7 = "EQUALS", u7 = "EXCLAMATION", d7 = "HYPHEN", f7 = "PERCENT", p7 = "PIPE", m7 = "PLUS", h7 = "POUND", g7 = "QUERY", _7 = "QUOTE", v7 = "FULLWIDTHMIDDLEDOT", y7 = "SEMI", b7 = "SLASH", x7 = "TILDE", S7 = "UNDERSCORE", C7 = "EMOJI", w7 = "SYM", T7 = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	ALPHANUMERICAL: D5,
	AMPERSAND: Q5,
	APOSTROPHE: $5,
	ASCIINUMERICAL: E5,
	ASTERISK: e7,
	AT: t7,
	BACKSLASH: n7,
	BACKTICK: r7,
	CARET: i7,
	CLOSEANGLEBRACKET: U5,
	CLOSEBRACE: L5,
	CLOSEBRACKET: z5,
	CLOSEPAREN: V5,
	COLON: a7,
	COMMA: o7,
	DOLLAR: s7,
	DOT: c7,
	EMOJI: C7,
	EQUALS: l7,
	EXCLAMATION: u7,
	FULLWIDTHGREATERTHAN: Z5,
	FULLWIDTHLEFTPAREN: W5,
	FULLWIDTHLESSTHAN: X5,
	FULLWIDTHMIDDLEDOT: v7,
	FULLWIDTHRIGHTPAREN: G5,
	HYPHEN: d7,
	LEFTCORNERBRACKET: K5,
	LEFTWHITECORNERBRACKET: J5,
	LOCALHOST: O5,
	NL: F5,
	NUM: N5,
	OPENANGLEBRACKET: H5,
	OPENBRACE: I5,
	OPENBRACKET: R5,
	OPENPAREN: B5,
	PERCENT: f7,
	PIPE: p7,
	PLUS: m7,
	POUND: h7,
	QUERY: g7,
	QUOTE: _7,
	RIGHTCORNERBRACKET: q5,
	RIGHTWHITECORNERBRACKET: Y5,
	SCHEME: j5,
	SEMI: y7,
	SLASH: b7,
	SLASH_SCHEME: M5,
	SYM: w7,
	TILDE: x7,
	TLD: k5,
	UNDERSCORE: S7,
	UTLD: A5,
	UWORD: T5,
	WORD: w5,
	WS: P5
}), E7 = /[a-z]/, D7 = /[a-z]/i, O7 = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;
try {
	D7 = /* @__PURE__ */ RegExp("\\p{L}", "u"), O7 = /* @__PURE__ */ RegExp("\\p{Emoji}", "u");
} catch {}
var k7 = /\d/, A7 = /\s/, j7 = "\r", M7 = "\n", N7 = "️", P7 = "‍", F7 = "￼", I7 = null, L7 = null;
function R7(e = []) {
	let t = {};
	x5.groups = t;
	let n = new x5();
	I7 ??= H7(o5), L7 ??= H7(s5), K(n, "'", $5), K(n, "{", I5), K(n, "}", L5), K(n, "[", R5), K(n, "]", z5), K(n, "(", B5), K(n, ")", V5), K(n, "<", H5), K(n, ">", U5), K(n, "（", W5), K(n, "）", G5), K(n, "「", K5), K(n, "」", q5), K(n, "『", J5), K(n, "』", Y5), K(n, "＜", X5), K(n, "＞", Z5), K(n, "&", Q5), K(n, "*", e7), K(n, "@", t7), K(n, "`", r7), K(n, "^", i7), K(n, ":", a7), K(n, ",", o7), K(n, "$", s7), K(n, ".", c7), K(n, "=", l7), K(n, "!", u7), K(n, "-", d7), K(n, "%", f7), K(n, "|", p7), K(n, "+", m7), K(n, "#", h7), K(n, "?", g7), K(n, "\"", _7), K(n, "/", b7), K(n, ";", y7), K(n, "~", x7), K(n, "_", S7), K(n, "\\", n7), K(n, "・", v7);
	let r = S5(n, k7, N5, { [c5]: !0 });
	S5(r, k7, r);
	let i = S5(r, E7, E5, { [d5]: !0 }), a = S5(r, D7, D5, { [f5]: !0 }), o = S5(n, E7, w5, { [l5]: !0 });
	S5(o, k7, i), S5(o, E7, o), S5(i, k7, i), S5(i, E7, i);
	let s = S5(n, D7, T5, { [u5]: !0 });
	S5(s, E7), S5(s, k7, a), S5(s, D7, s), S5(a, k7, a), S5(a, E7), S5(a, D7, a);
	let c = K(n, M7, F5, { [_5]: !0 }), l = K(n, j7, P5, { [_5]: !0 }), u = S5(n, A7, P5, { [_5]: !0 });
	K(n, F7, u), K(l, M7, c), K(l, F7, u), S5(l, A7, u), K(u, j7), K(u, M7), S5(u, A7, u), K(u, F7, u);
	let d = S5(n, O7, C7, { [m5]: !0 });
	K(d, "#"), S5(d, O7, d), K(d, N7, d);
	let f = K(d, P7);
	K(f, "#"), S5(f, O7, d);
	let p = [[E7, o], [k7, i]], m = [
		[E7, null],
		[D7, s],
		[k7, a]
	];
	for (let e = 0; e < I7.length; e++) V7(n, I7[e], k5, w5, p);
	for (let e = 0; e < L7.length; e++) V7(n, L7[e], A5, T5, m);
	y5(k5, {
		tld: !0,
		ascii: !0
	}, t), y5(A5, {
		utld: !0,
		alpha: !0
	}, t), V7(n, "file", j5, w5, p), V7(n, "mailto", j5, w5, p), V7(n, "http", M5, w5, p), V7(n, "https", M5, w5, p), V7(n, "ftp", M5, w5, p), V7(n, "ftps", M5, w5, p), y5(j5, {
		scheme: !0,
		ascii: !0
	}, t), y5(M5, {
		slashscheme: !0,
		ascii: !0
	}, t), e = e.sort((e, t) => e[0] > t[0] ? 1 : -1);
	for (let t = 0; t < e.length; t++) {
		let r = e[t][0], i = e[t][1] ? { [h5]: !0 } : { [g5]: !0 };
		r.indexOf("-") >= 0 ? i[p5] = !0 : E7.test(r) ? k7.test(r) ? i[d5] = !0 : i[l5] = !0 : i[c5] = !0, C5(n, r, r, i);
	}
	return C5(n, "localhost", O5, { ascii: !0 }), n.jd = new x5(w7), {
		start: n,
		tokens: Object.assign({ groups: t }, T7)
	};
}
function z7(e, t) {
	let n = B7(t.replace(/[A-Z]/g, (e) => e.toLowerCase())), r = n.length, i = [], a = 0, o = 0;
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
function B7(e) {
	let t = [], n = e.length, r = 0;
	for (; r < n;) {
		let i = e.charCodeAt(r), a, o = i < 55296 || i > 56319 || r + 1 === n || (a = e.charCodeAt(r + 1)) < 56320 || a > 57343 ? e[r] : e.slice(r, r + 2);
		t.push(o), r += o.length;
	}
	return t;
}
function V7(e, t, n, r, i) {
	let a, o = t.length;
	for (let n = 0; n < o - 1; n++) {
		let o = t[n];
		e.j[o] ? a = e.j[o] : (a = new x5(r), a.jr = i.slice(), e.j[o] = a), e = a;
	}
	return a = new x5(n), a.jr = i.slice(), e.j[t[o - 1]] = a, a;
}
function H7(e) {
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
var U7 = {
	defaultProtocol: "http",
	events: null,
	format: G7,
	formatHref: G7,
	nl2br: !1,
	tagName: "a",
	target: null,
	rel: null,
	validate: !0,
	truncate: 1e400,
	className: null,
	attributes: null,
	ignoreTags: [],
	ignoreClasses: [],
	render: null
};
function W7(e, t = null) {
	let n = Object.assign({}, U7);
	e && (n = Object.assign(n, e instanceof W7 ? e.o : e));
	let r = n.ignoreTags, i = [];
	for (let e = 0; e < r.length; e++) i.push(r[e].toUpperCase());
	this.o = n, t && (this.defaultRender = t), this.ignoreTags = i, this.ignoreClasses = n.ignoreClasses.slice();
}
W7.prototype = {
	o: U7,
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
		return i && (typeof i == "object" ? (i = n.t in i ? i[n.t] : U7[e], typeof i == "function" && r && (i = i(t, n))) : typeof i == "function" && r && (i = i(t, n.t, n)), i);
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
function G7(e) {
	return e;
}
function K7(e, t) {
	this.t = "token", this.v = e, this.tk = t;
}
K7.prototype = {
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
	toObject(e = U7.defaultProtocol) {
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
function q7(e, t) {
	class n extends K7 {
		constructor(t, n) {
			super(t, n), this.t = e;
		}
	}
	for (let e in t) n.prototype[e] = t[e];
	return n.t = e, n;
}
var J7 = q7("email", {
	isLink: !0,
	toHref() {
		return "mailto:" + this.toString();
	}
}), Y7 = q7("text"), X7 = q7("nl"), Z7 = q7("url", {
	isLink: !0,
	toHref(e = U7.defaultProtocol) {
		return this.hasProtocol() ? this.v : `${e}://${this.v}`;
	},
	hasProtocol() {
		let e = this.tk;
		return e.length >= 2 && e[0].t !== O5 && e[1].t === a7;
	}
}), Q7 = (e) => new x5(e);
function $7({ groups: e }) {
	let t = e.domain.concat([
		Q5,
		e7,
		t7,
		n7,
		r7,
		i7,
		s7,
		l7,
		d7,
		N5,
		f7,
		p7,
		m7,
		h7,
		b7,
		w7,
		x7,
		S7
	]), n = [
		$5,
		a7,
		o7,
		c7,
		u7,
		f7,
		g7,
		_7,
		y7,
		H5,
		U5,
		I5,
		L5,
		z5,
		R5,
		B5,
		V5,
		W5,
		G5,
		K5,
		q5,
		J5,
		Y5,
		X5,
		Z5
	], r = [
		Q5,
		$5,
		e7,
		n7,
		r7,
		i7,
		s7,
		l7,
		d7,
		I5,
		L5,
		f7,
		p7,
		m7,
		h7,
		g7,
		b7,
		w7,
		x7,
		S7
	], i = Q7(), a = K(i, x7);
	G(a, r, a), G(a, e.domain, a);
	let o = Q7(), s = Q7(), c = Q7();
	G(i, e.domain, o), G(i, e.scheme, s), G(i, e.slashscheme, c), G(o, r, a), G(o, e.domain, o);
	let l = K(o, t7);
	K(a, t7, l), K(s, t7, l), K(c, t7, l);
	let u = K(a, c7);
	G(u, r, a), G(u, e.domain, a);
	let d = Q7();
	G(l, e.domain, d), G(d, e.domain, d);
	let f = K(d, c7);
	G(f, e.domain, d);
	let p = Q7(J7);
	G(f, e.tld, p), G(f, e.utld, p), K(l, O5, p);
	let m = K(d, d7);
	K(m, d7, m), G(m, e.domain, d), G(p, e.domain, d), K(p, c7, f), K(p, d7, m);
	let h = K(o, d7), g = K(o, c7);
	K(h, d7, h), G(h, e.domain, o), G(g, r, a), G(g, e.domain, o);
	let _ = Q7(Z7);
	G(g, e.tld, _), G(g, e.utld, _), G(_, e.domain, o), G(_, r, a), K(_, c7, g), K(_, d7, h), K(_, t7, l);
	let v = K(_, a7), y = Q7(Z7);
	G(v, e.numeric, y);
	let b = Q7(Z7), x = Q7();
	G(b, t, b), G(b, n, x), G(x, t, b), G(x, n, x), K(_, b7, b), K(y, b7, b), K(_, g7, x), K(_, h7, b), K(y, g7, x), K(y, h7, b);
	let S = K(s, a7), C = K(K(K(c, a7), b7), b7);
	G(s, e.domain, o), K(s, c7, g), K(s, d7, h), G(c, e.domain, o), K(c, c7, g), K(c, d7, h), G(S, e.domain, b), K(S, b7, b), K(S, g7, b), G(C, e.domain, b), G(C, t, b), K(C, b7, b);
	let w = [
		[I5, L5],
		[R5, z5],
		[B5, V5],
		[H5, U5],
		[W5, G5],
		[K5, q5],
		[J5, Y5],
		[X5, Z5]
	];
	for (let e = 0; e < w.length; e++) {
		let [r, i] = w[e], a = K(b, r);
		K(x, r, a);
		let o = Q7(Z7);
		G(a, t, o);
		let s = Q7();
		G(a, n, s), K(a, i, b), G(o, t, o), G(o, n, s), G(s, t, o), G(s, n, s), K(o, i, b), K(s, i, b);
	}
	return K(i, O5, _), K(i, F5, X7), {
		start: i,
		tokens: T7
	};
}
function e9(e, t, n) {
	let r = n.length, i = 0, a = [], o = [], s = [];
	for (; i < r;) {
		let c = e, l = null, u = null, d = 0, f = null, p = -1, m = [];
		for (; i < r && !(l = c.go(n[i].t));) o.push(n[i++]);
		for (; i < r && (u = l || c.go(n[i].t));) if (l = null, c = u, i++, d++, c.accepts()) p = 0, f = c, m = [];
		else if (p >= 0 && p++, m.push(c), s[i] && s[i].has(c)) break;
		for (let e = 0, t = i - m.length + 1; e < m.length; e++, t++) (s[t] || (s[t] = /* @__PURE__ */ new Set())).add(m[e]);
		if (p < 0) i -= d, i < r && (o.push(n[i]), i++);
		else {
			o.length > 0 && (a.push(t9(Y7, t, o)), o = []), i -= p, d -= p;
			let e = f.t, r = n.slice(i - d, i);
			a.push(t9(e, t, r));
		}
	}
	return o.length > 0 && a.push(t9(Y7, t, o)), a;
}
function t9(e, t, n) {
	let r = n[0].s, i = n[n.length - 1].e;
	return new e(t.slice(r, i), n);
}
var n9 = typeof console < "u" && console && console.warn || (() => {}), r9 = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", i9 = {
	scanner: null,
	parser: null,
	tokenQueue: [],
	pluginQueue: [],
	customSchemes: [],
	initialized: !1
};
function a9(e, t) {
	if (typeof t != "function") throw Error(`linkifyjs: Invalid plugin ${t} (expects function)`);
	for (let n = 0; n < i9.pluginQueue.length; n++) if (e === i9.pluginQueue[n][0]) {
		n9(`linkifyjs: plugin "${e}" already registered - will be overwritten`), i9.pluginQueue[n] = [e, t];
		return;
	}
	i9.pluginQueue.push([e, t]), i9.initialized && n9(`linkifyjs: already initialized - will not register plugin "${e}" ${r9}`);
}
function o9(e, t = !1) {
	if (i9.initialized && n9(`linkifyjs: already initialized - will not register custom scheme "${e}" ${r9}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(e)) throw Error("linkifyjs: incorrect scheme format.\n1. Must only contain digits, lowercase ASCII letters or \"-\"\n2. Cannot start or end with \"-\"\n3. \"-\" cannot repeat");
	i9.customSchemes.push([e, t]);
}
function s9() {
	i9.scanner = R7(i9.customSchemes);
	for (let e = 0; e < i9.tokenQueue.length; e++) i9.tokenQueue[e][1]({ scanner: i9.scanner });
	i9.parser = $7(i9.scanner.tokens);
	for (let e = 0; e < i9.pluginQueue.length; e++) i9.pluginQueue[e][1]({
		scanner: i9.scanner,
		parser: i9.parser
	});
	return i9.initialized = !0, i9;
}
function c9(e) {
	return i9.initialized || s9(), e9(i9.parser.start, e, z7(i9.scanner.start, e));
}
c9.scan = z7;
function l9(e, t = null, n = null) {
	if (t && typeof t == "object") {
		if (n) throw Error(`linkifyjs: Invalid link type ${t}; must be a string`);
		n = t, t = null;
	}
	let r = new W7(n), i = c9(e), a = [];
	for (let e = 0; e < i.length; e++) {
		let n = i[e];
		n.isLink && (!t || n.t === t) && r.check(n) && a.push(n.toFormattedObject(r));
	}
	return a;
}
function u9(e, t = null) {
	let n = c9(e);
	return n.length === 1 && n[0].isLink && (!t || n[0].t === t);
}
// ../../node_modules/.pnpm/linkify-react@4.4.0_linkifyjs@4.4.0_react@19.3.1/node_modules/linkify-react/dist/linkify-react.mjs
function d9(t, n, r) {
	let i = c9(t), a = [];
	for (let t = 0; t < i.length; t++) {
		let o = i[t];
		if (o.t === "nl" && n.get("nl2br")) {
			let t = `__linkify-el-${r.elementId++}`;
			a.push(e.createElement("br", { key: t }));
		} else if (!o.isLink || !n.check(o)) a.push(o.toString());
		else {
			let t = n.render(o);
			if (!("key" in t.props)) {
				let n = `__linkify-el-${r.elementId++}`, i = Object.assign({ key: n }, t.props);
				t = e.cloneElement(t, i);
			}
			a.push(t);
		}
	}
	return a;
}
function f9(t, n, r) {
	if (e.Children.count(t.props.children) === 0) return t;
	let i = [];
	e.Children.forEach(t.props.children, (t) => {
		typeof t == "string" ? i.push.apply(i, d9(t, n, r)) : e.isValidElement(t) ? typeof t.type == "string" && (n.ignoreTags.indexOf(t.type.toUpperCase()) >= 0 || n.isIgnoredClass(t.props.className)) ? i.push(t) : i.push(f9(t, n, r)) : i.push(t);
	});
	let a = `__linkify-el-${r.elementId++}`, o = Object.assign({ key: a }, t.props);
	return e.cloneElement(t, o, i);
}
var p9 = (t) => {
	let n = 0, r = ({ tagName: t, attributes: r, content: i }) => (r.key = `__linkify-lnk-${n++}`, r.class && (r.className = r.class, delete r.class), e.createElement(t, r, i)), i = { key: "__linkify-wrapper" };
	for (let e in t) e !== "options" && e !== "as" && e !== "tagName" && e !== "children" && (i[e] = t[e]);
	let a = new W7(t.options, r), o = t.as || t.tagName || e.Fragment || "span", s = t.children;
	return f9(e.createElement(o, i, s), a, { elementId: 0 });
}, m9 = { container: "_container_15awj_8" };
// ../../node_modules/.pnpm/linkify-string@4.4.0_linkifyjs@4.4.0/node_modules/linkify-string/dist/linkify-string.mjs
function h9(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function g9(e) {
	return e.replace(/"/g, "&quot;");
}
function _9(e) {
	let t = [];
	for (let n in e) {
		let r = e[n] + "";
		t.push(`${n}="${g9(r)}"`);
	}
	return t.join(" ");
}
function v9({ tagName: e, attributes: t, content: n }) {
	return `<${e} ${_9(t)}>${h9(n)}</${e}>`;
}
function y9(e, t = {}) {
	t = new W7(t, v9);
	let n = c9(e), r = [];
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		i.t === "nl" && t.get("nl2br") ? r.push("<br>\n") : !i.isLink || !t.check(i) ? r.push(h9(i.toString())) : r.push(t.render(i));
	}
	return r.join("");
}
String.prototype.linkify || Object.defineProperty(String.prototype, "linkify", {
	writable: !1,
	value: function(e) {
		return y9(this, e);
	}
});
// ../../node_modules/.pnpm/linkify-html@4.4.0_patch_hash=1761c1eabe25d9fae83f74f27a20b3d24515840a4a8747bb04828df46bcfdea2_linkifyjs@4.4.0/node_modules/linkify-html/dist/linkify-html.mjs
var b9 = {
	amp: "&",
	gt: ">",
	lt: "<",
	nbsp: "\xA0",
	quot: "\""
}, x9 = /^#[xX]([A-Fa-f0-9]+)$/, S9 = /^#([0-9]+)$/, C9 = /^([A-Za-z0-9]+)$/, w9 = function() {
	function e(e) {
		this.named = e;
	}
	return e.prototype.parse = function(e) {
		if (e) {
			var t = e.match(x9);
			if (t) return String.fromCharCode(parseInt(t[1], 16));
			if (t = e.match(S9), t) return String.fromCharCode(parseInt(t[1], 10));
			if (t = e.match(C9), t) return this.named[t[1]] || "&" + t[1] + ";";
		}
	}, e;
}(), T9 = /[\t\n\f ]/, E9 = /[A-Za-z]/, D9 = /\r\n?/g;
function O9(e) {
	return T9.test(e);
}
function k9(e) {
	return E9.test(e);
}
function A9(e) {
	return e.replace(D9, "\n");
}
var j9 = function() {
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
				e === "!" ? this.transitionTo("markupDeclarationOpen") : e === "/" ? this.transitionTo("endTagOpen") : (e === "@" || e === ":" || k9(e)) && (this.transitionTo("tagName"), this.tagNameBuffer = "", this.delegate.beginStartTag(), this.appendToTagName(e));
			},
			markupDeclarationOpen: function() {
				var e = this.consume();
				e === "-" && this.peek() === "-" ? (this.consume(), this.transitionTo("commentStart"), this.delegate.beginComment()) : e.toUpperCase() + this.input.substring(this.index, this.index + 6).toUpperCase() === "DOCTYPE" && (this.consume(), this.consume(), this.consume(), this.consume(), this.consume(), this.consume(), this.transitionTo("doctype"), this.delegate.beginDoctype && this.delegate.beginDoctype());
			},
			doctype: function() {
				O9(this.consume()) && this.transitionTo("beforeDoctypeName");
			},
			beforeDoctypeName: function() {
				var e = this.consume();
				O9(e) || (this.transitionTo("doctypeName"), this.delegate.appendToDoctypeName && this.delegate.appendToDoctypeName(e.toLowerCase()));
			},
			doctypeName: function() {
				var e = this.consume();
				O9(e) ? this.transitionTo("afterDoctypeName") : e === ">" ? (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData")) : this.delegate.appendToDoctypeName && this.delegate.appendToDoctypeName(e.toLowerCase());
			},
			afterDoctypeName: function() {
				var e = this.consume();
				if (!O9(e)) {
					if (e === ">") this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData");
					else {
						var t = e.toUpperCase() + this.input.substring(this.index, this.index + 5).toUpperCase(), n = t.toUpperCase() === "PUBLIC", r = t.toUpperCase() === "SYSTEM";
						(n || r) && (this.consume(), this.consume(), this.consume(), this.consume(), this.consume(), this.consume()), n ? this.transitionTo("afterDoctypePublicKeyword") : r && this.transitionTo("afterDoctypeSystemKeyword");
					}
				}
			},
			afterDoctypePublicKeyword: function() {
				var e = this.peek();
				if (O9(e)) this.transitionTo("beforeDoctypePublicIdentifier"), this.consume();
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
				O9(e) ? this.transitionTo("betweenDoctypePublicAndSystemIdentifiers") : e === ">" ? (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData")) : e === "\"" ? this.transitionTo("doctypeSystemIdentifierDoubleQuoted") : e === "'" && this.transitionTo("doctypeSystemIdentifierSingleQuoted");
			},
			betweenDoctypePublicAndSystemIdentifiers: function() {
				var e = this.consume();
				O9(e) || (e === ">" ? (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData")) : e === "\"" ? this.transitionTo("doctypeSystemIdentifierDoubleQuoted") : e === "'" && this.transitionTo("doctypeSystemIdentifierSingleQuoted"));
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
				O9(e) || e === ">" && (this.delegate.endDoctype && this.delegate.endDoctype(), this.transitionTo("beforeData"));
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
				O9(e) ? this.transitionTo("beforeAttributeName") : e === "/" ? this.transitionTo("selfClosingStartTag") : e === ">" ? (this.delegate.finishTag(), this.transitionTo("beforeData")) : this.appendToTagName(e);
			},
			endTagName: function() {
				var e = this.consume();
				O9(e) ? (this.transitionTo("beforeAttributeName"), this.tagNameBuffer = "") : e === "/" ? (this.transitionTo("selfClosingStartTag"), this.tagNameBuffer = "") : e === ">" ? (this.delegate.finishTag(), this.transitionTo("beforeData"), this.tagNameBuffer = "") : this.appendToTagName(e);
			},
			beforeAttributeName: function() {
				var e = this.peek();
				O9(e) ? this.consume() : e === "/" ? (this.transitionTo("selfClosingStartTag"), this.consume()) : e === ">" ? (this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : e === "=" ? (this.delegate.reportSyntaxError("attribute name cannot start with equals sign"), this.transitionTo("attributeName"), this.delegate.beginAttribute(), this.consume(), this.delegate.appendToAttributeName(e)) : (this.transitionTo("attributeName"), this.delegate.beginAttribute());
			},
			attributeName: function() {
				var e = this.peek();
				O9(e) ? (this.transitionTo("afterAttributeName"), this.consume()) : e === "/" ? (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.consume(), this.transitionTo("selfClosingStartTag")) : e === "=" ? (this.transitionTo("beforeAttributeValue"), this.consume()) : e === ">" ? (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : e === "\"" || e === "'" || e === "<" ? (this.delegate.reportSyntaxError(e + " is not a valid character within attribute names"), this.consume(), this.delegate.appendToAttributeName(e)) : (this.consume(), this.delegate.appendToAttributeName(e));
			},
			afterAttributeName: function() {
				var e = this.peek();
				O9(e) ? this.consume() : e === "/" ? (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.consume(), this.transitionTo("selfClosingStartTag")) : e === "=" ? (this.consume(), this.transitionTo("beforeAttributeValue")) : e === ">" ? (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.transitionTo("attributeName"), this.delegate.beginAttribute(), this.consume(), this.delegate.appendToAttributeName(e));
			},
			beforeAttributeValue: function() {
				var e = this.peek();
				O9(e) ? this.consume() : e === "\"" ? (this.transitionTo("attributeValueDoubleQuoted"), this.delegate.beginAttributeValue(!0), this.consume()) : e === "'" ? (this.transitionTo("attributeValueSingleQuoted"), this.delegate.beginAttributeValue(!0), this.consume()) : e === ">" ? (this.delegate.beginAttributeValue(!1), this.delegate.finishAttributeValue(), this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : (this.transitionTo("attributeValueUnquoted"), this.delegate.beginAttributeValue(!1), this.consume(), this.delegate.appendToAttributeValue(e));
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
				O9(e) ? (this.delegate.finishAttributeValue(), this.consume(), this.transitionTo("beforeAttributeName")) : e === "/" ? (this.delegate.finishAttributeValue(), this.consume(), this.transitionTo("selfClosingStartTag")) : e === "&" ? (this.consume(), this.delegate.appendToAttributeValue(this.consumeCharRef() || "&")) : e === ">" ? (this.delegate.finishAttributeValue(), this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : (this.consume(), this.delegate.appendToAttributeValue(e));
			},
			afterAttributeValueQuoted: function() {
				var e = this.peek();
				O9(e) ? (this.consume(), this.transitionTo("beforeAttributeName")) : e === "/" ? (this.consume(), this.transitionTo("selfClosingStartTag")) : e === ">" ? (this.consume(), this.delegate.finishTag(), this.transitionTo("beforeData")) : this.transitionTo("beforeAttributeName");
			},
			selfClosingStartTag: function() {
				this.peek() === ">" ? (this.consume(), this.delegate.markTagAsSelfClosing(), this.delegate.finishTag(), this.transitionTo("beforeData")) : this.transitionTo("beforeAttributeName");
			},
			endTagOpen: function() {
				var e = this.consume();
				(e === "@" || e === ":" || k9(e)) && (this.transitionTo("endTagName"), this.tagNameBuffer = "", this.delegate.beginEndTag(), this.appendToTagName(e));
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
		for (this.input += A9(e); this.index < this.input.length;) {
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
}(), M9 = function() {
	function e(e, t) {
		t === void 0 && (t = {}), this.options = t, this.token = null, this.startLine = 1, this.startColumn = 0, this.tokens = [], this.tokenizer = new j9(this, e, t.mode), this._currentAttribute = void 0;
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
function N9(e, t) {
	return new M9(new w9(b9), t).tokenize(e);
}
var P9 = "LinkifyResult", F9 = "StartTag", I9 = "EndTag", L9 = "Chars", R9 = "Comment", z9 = "Doctype";
function B9(e, t = {}) {
	let n = N9(e), r = [], i = [], a = new W7(t, U9);
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		if (t.type === F9) {
			r.push(t);
			let i = t.tagName.toUpperCase();
			if (!(i === "A" || a.ignoreTags.indexOf(i) >= 0 || a.isIgnoredClass(J9(t.attributes, "class"))) || t.selfClosing) continue;
			let o = r.length;
			H9(i, n, ++e, r), e += r.length - o - 1;
		} else if (t.type !== L9) r.push(t);
		else {
			let e = V9(t.chars, a);
			r.push.apply(r, e);
		}
	}
	for (let e = 0; e < r.length; e++) {
		let t = r[e];
		switch (t.type) {
			case P9:
				i.push(t.rendered);
				break;
			case F9: {
				let e = "<" + t.tagName;
				t.attributes.length > 0 && (e += " " + q9(t.attributes).join(" ")), t.selfClosing && (e += " /"), e += ">", i.push(e);
				break;
			}
			case I9:
				i.push(`</${t.tagName}>`);
				break;
			case L9:
				i.push(W9(t.chars));
				break;
			case R9:
				i.push(`<!--${W9(t.chars)}-->`);
				break;
			case z9: {
				let e = `<!DOCTYPE ${t.name}`;
				t.publicIdentifier && (e += ` PUBLIC "${t.publicIdentifier}"`), t.systemIdentifier && (e += ` "${t.systemIdentifier}"`), e += ">", i.push(e);
				break;
			}
		}
	}
	return i.join("");
}
function V9(e, t) {
	let n = c9(e), r = [];
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		i.t === "nl" && t.get("nl2br") ? r.push({
			type: F9,
			tagName: "br",
			attributes: [],
			selfClosing: !0
		}) : !i.isLink || !t.check(i) ? r.push({
			type: L9,
			chars: i.toString()
		}) : r.push({
			type: P9,
			rendered: t.render(i)
		});
	}
	return r;
}
function H9(e, t, n, r) {
	let i = 1;
	for (; n < t.length && i > 0;) {
		let a = t[n];
		a.type === F9 && a.tagName.toUpperCase() === e ? i++ : a.type === I9 && a.tagName.toUpperCase() === e && i--, r.push(a), n++;
	}
	return r;
}
function U9({ tagName: e, attributes: t, content: n }) {
	return `<${e} ${K9(t)}>${W9(n)}</${e}>`;
}
function W9(e) {
	return e.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function G9(e) {
	return e.replace(/"/g, "&quot;");
}
function K9(e) {
	let t = [];
	for (let n in e) {
		let r = e[n] + "";
		t.push(`${n}="${G9(r)}"`);
	}
	return t.join(" ");
}
function q9(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n][0], i = e[n][1] + "";
		t.push(`${r}="${G9(i)}"`);
	}
	return t;
}
function J9(e, t) {
	for (let n = 0; n < e.length; n++) if (e[n][0].toLowerCase() === t) return e[n][1];
	return null;
}
// src/core/utils/linkify.ts
var Y9 = [
	"file",
	"mailto",
	"http",
	"https",
	"ftp",
	"ftps"
], X9 = [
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
], Z9 = [...Y9, ...X9], Q9 = /* @__PURE__ */ function(e) {
	return e.URL = "url", e.UserId = "userid", e.RoomAlias = "roomalias", e;
}({});
function $9({ scanner: e, parser: t, token: n, name: r }) {
	let { DOT: i, NUM: a, COLON: o, SYM: s, SLASH: c, EQUALS: l, HYPHEN: u, UNDERSCORE: d } = e.tokens, { domain: f } = e.tokens.groups, p = [
		i,
		s,
		c,
		l,
		d,
		u
	], m = [u], h = new x5(q7(r, { isLink: !0 })), g = new x5(q7(r, { isLink: !0 })), _ = t.start.tt(n), v = new x5();
	_.ta(f, v), _.ta(p, v), v.ta(f, v), v.ta(p, v);
	let y = v.tt(o);
	y.ta(f, h), y.ta(m, h), h.ta(f, h), h.ta(m, h), h.tt(i, y), h.tt(o).tt(a, g);
}
function eS({ urlListener: e, roomAliasListener: t, userIdListener: n, urlTargetTransformer: r, hrefTransformer: i, onLinkClick: a }) {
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
			let n = { [`data-${rS}`]: "true" }, r = o(e, t);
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
function tS(e) {
	return l9(e);
}
function nS(e) {
	return u9(e);
}
var rS = "linkified", iS = !1;
function aS() {
	iS ||= (a9("roomalias", ({ scanner: e, parser: t }) => {
		$9({
			scanner: e,
			parser: t,
			token: e.tokens.POUND,
			name: "roomalias"
		});
	}), a9("userid", ({ scanner: e, parser: t }) => {
		$9({
			scanner: e,
			parser: t,
			token: e.tokens.AT,
			name: "userid"
		});
	}), o9("mxc", !1), Z9.forEach((e) => {
		Y9.includes(e) || o9(e, X9.includes(e));
	}), !0);
}
aS();
// src/core/utils/LinkedText/LinkedTextContext.ts
var oS = i(null);
oS.displayName = "LinkedTextContext";
function sS() {
	let e = d(oS);
	if (!e) throw Error("useLinkedTextContextOpts must be used within an LinkedTextContext.Provider");
	return e;
}
// src/core/utils/LinkedText/LinkedText.tsx
function cS({ children: e, className: t, onLinkClick: n, ...r }) {
	let i = eS({
		...sS(),
		onLinkClick: n
	});
	return /* @__PURE__ */ w(p9, {
		className: (0, R.default)(m9.container, t),
		as: N,
		options: {
			...i,
			render: _e
		},
		...r,
		children: e
	});
}
// src/room/timeline/event-tile/MediaPreviewGroupView/MediaPreviewComponents/MediaPreviewComponents.tsx
function lS({ children: e }) {
	return /* @__PURE__ */ w("div", {
		className: a5.header,
		children: e
	});
}
function uS({ children: e }) {
	return /* @__PURE__ */ w(cS, {
		type: "body",
		size: "md",
		className: a5.body,
		children: e
	});
}
function dS({ header: e, headerUrl: t, body: n }) {
	return /* @__PURE__ */ T("div", {
		className: a5.textContent,
		children: [/* @__PURE__ */ w(lS, { children: t ? /* @__PURE__ */ w("a", {
			href: t,
			target: "_blank",
			children: e
		}) : e }), /* @__PURE__ */ w(uS, { children: n })]
	});
}
function fS({ icon: e, onClick: n, color: r }) {
	let { translate: i } = z();
	return e = t.cloneElement(e, { style: { color: r } }), n ? /* @__PURE__ */ w("div", {
		className: (0, R.default)(a5.icon, a5.iconClickable),
		children: /* @__PURE__ */ w("button", {
			onClick: n,
			type: "button",
			"aria-label": i("timeline|url_preview|view_file"),
			children: e
		})
	}) : /* @__PURE__ */ w("div", {
		className: a5.icon,
		children: e
	});
}
function pS({ buttons: e }) {
	return /* @__PURE__ */ w("div", {
		className: a5.buttonGroup,
		children: e.map(({ icon: e, onClick: t, label: n }) => /* @__PURE__ */ w("button", {
			"aria-label": n,
			type: "button",
			className: a5.button,
			onClick: t,
			children: e
		}, n))
	});
}
function mS({ children: e }) {
	return /* @__PURE__ */ w("div", {
		className: a5.leftGroup,
		children: e
	});
}
function hS(e) {
	return new Promise((t) => {
		let n = new window.Image();
		n.onload = () => t(n.naturalWidth > 0 && n.naturalHeight > 0), n.onerror = (n) => {
			console.error(`Failed to display image ${e}`, n), t(!1);
		}, n.src = e;
	});
}
function gS(e) {
	return new Promise((t) => {
		let n = document.createElement("video");
		n.preload = "metadata", n.onloadedmetadata = () => t(n.videoWidth > 0 && n.videoHeight > 0), n.onerror = (n) => {
			console.error(`Failed to display video ${e}`, n), t(!1);
		}, n.src = e;
	});
}
function _S(e) {
	return new Promise((t) => {
		let n = document.createElement("audio");
		n.preload = "metadata", n.onloadedmetadata = () => t(!0), n.onerror = (n) => {
			console.error(`Failed to display audio ${e}`, n), t(!1);
		}, n.src = e;
	});
}
function vS(e, t) {
	let [n, r] = b({
		valid: !0,
		src: t
	});
	return f(() => {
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
function yS(e) {
	switch (e) {
		case "full": return a5.fullImage;
		case "banner": return a5.bannerImage;
		case "tallbanner": return a5.tallBannerImage;
	}
}
function bS(e) {
	switch (e) {
		case "full": return a5.fullVideo;
		case "banner": return a5.bannerVideo;
		case "tallbanner": return a5.tallBannerVideo;
	}
}
function xS({ image: e, imageAlt: t, imageOnClick: n, imageSize: r }) {
	let { translate: i } = z(), a = [a5.image, yS(r)], { valid: o, src: s } = vS(hS, e);
	if (!o || s !== e) return null;
	let c = /* @__PURE__ */ w("img", {
		src: e,
		alt: t
	});
	return /* @__PURE__ */ w("div", {
		className: (0, R.default)(a),
		children: n ? /* @__PURE__ */ w("button", {
			onClick: n,
			type: "button",
			"aria-label": i("timeline|url_preview|view_image"),
			children: c
		}) : c
	});
}
function SS({ video: e, videoOnClick: t, videoSize: n }) {
	let { translate: r } = z(), i = [a5.video, bS(n)], { valid: a, src: o } = vS(gS, e);
	if (!a || o !== e) return null;
	let s = /* @__PURE__ */ w("video", {
		src: e,
		controls: !0,
		preload: "metadata",
		children: /* @__PURE__ */ w("track", { kind: "captions" })
	});
	return /* @__PURE__ */ w("div", {
		className: (0, R.default)(i),
		children: t ? /* @__PURE__ */ w("button", {
			onClick: t,
			type: "button",
			"aria-label": r("timeline|url_preview|view_video"),
			children: s
		}) : s
	});
}
function CS({ audio: e, audioOnClick: t }) {
	let { translate: n } = z(), { valid: r, src: i } = vS(_S, e);
	if (!r || i !== e) return null;
	let a = /* @__PURE__ */ w("audio", {
		src: e,
		controls: !0,
		children: /* @__PURE__ */ w("track", { kind: "captions" })
	});
	return /* @__PURE__ */ w("div", {
		className: a5.audio,
		children: t ? /* @__PURE__ */ w("button", {
			onClick: t,
			type: "button",
			"aria-label": n("timeline|url_preview|view_audio"),
			children: a
		}) : a
	});
}
// src/room/timeline/event-tile/MediaPreviewGroupView/MediaPreviewTile/MediaPreviewTile.tsx
function wS(e) {
	return /* @__PURE__ */ T("div", {
		className: (0, R.default)(i5.tile, e.children ? i5.tileWithAbove : i5.tileWithoutAbove),
		children: [e.children, /* @__PURE__ */ T("div", {
			className: i5.below,
			children: [/* @__PURE__ */ T(mS, { children: [/* @__PURE__ */ w(fS, { ...e }), /* @__PURE__ */ w(dS, { ...e })] }), e.buttons && e.buttons.length !== 0 && /* @__PURE__ */ w(pS, { buttons: e.buttons })]
		})]
	});
}
function TS(e) {
	return /* @__PURE__ */ w(wS, {
		...e,
		children: /* @__PURE__ */ w(xS, { ...e })
	});
}
function ES(e) {
	return /* @__PURE__ */ w(wS, {
		...e,
		children: /* @__PURE__ */ w(SS, { ...e })
	});
}
function DS(e) {
	return /* @__PURE__ */ w(wS, {
		...e,
		children: /* @__PURE__ */ w(CS, { ...e })
	});
}
function OS(e) {
	return /* @__PURE__ */ w(wS, { ...e });
}
// src/room/timeline/event-tile/MediaPreviewGroupView/MediaPreviewGroupView.tsx
function kS({ collapsed: e, hiddenCount: t, onToggle: n }) {
	let { translate: r } = z();
	return /* @__PURE__ */ w(k, {
		className: r5.toggleButton,
		kind: "tertiary",
		size: "md",
		onClick: n,
		children: e ? r("timeline|url_preview|show_n_more", { count: t }) : r("action|collapse")
	});
}
function AS({ vm: e, className: t }) {
	let { entries: n, collapse: r } = V(e);
	return n.length === 0 ? null : /* @__PURE__ */ T("div", {
		className: (0, R.default)(t, r5.container),
		children: [n.map((e) => {
			switch (e.type) {
				case "text": return /* @__PURE__ */ w(OS, { ...e }, e.id);
				case "image": return /* @__PURE__ */ w(TS, { ...e }, e.id);
				case "video": return /* @__PURE__ */ w(ES, { ...e }, e.id);
				case "audio": return /* @__PURE__ */ w(DS, { ...e }, e.id);
			}
		}), r && /* @__PURE__ */ w(kS, { ...r })]
	});
}
// src/room/timeline/event-tile/MediaPreviewGroupView/icons.tsx
function jS(e) {
	return {
		icon: /* @__PURE__ */ w(wy, {}),
		color: "var(--cpd-color-text-decorative-4)"
	};
}
function MS() {
	return {
		icon: /* @__PURE__ */ w(o2, {}),
		color: "var(--cpd-color-text-decorative-4)"
	};
}
var NS = {
	richItem: "_richItem_1c0uo_8",
	avatar: "_avatar_1c0uo_36",
	title: "_title_1c0uo_41",
	description: "_description_1c0uo_47",
	timestamp: "_timestamp_1c0uo_51",
	checkmark: "_checkmark_1c0uo_69"
}, PS = c(function({ avatar: e, title: t, description: n, timestamp: r, selected: i, ...a }) {
	let o = z();
	return /* @__PURE__ */ T("li", {
		className: NS.richItem,
		role: "option",
		tabIndex: -1,
		"aria-selected": i,
		"aria-label": t,
		...a,
		children: [
			i ? /* @__PURE__ */ w(FS, {}) : /* @__PURE__ */ w(B, {
				className: NS.avatar,
				children: e
			}),
			/* @__PURE__ */ w("span", {
				className: NS.title,
				children: t
			}),
			/* @__PURE__ */ w("span", {
				className: NS.description,
				children: n
			}),
			r && /* @__PURE__ */ w("span", {
				role: "timer",
				className: NS.timestamp,
				children: o.humanizeTime(r)
			})
		]
	});
});
function FS() {
	return /* @__PURE__ */ w(B, {
		align: "center",
		justify: "center",
		"aria-hidden": "true",
		className: NS.checkmark,
		children: /* @__PURE__ */ w(ny, {
			width: "24px",
			height: "24px",
			color: "var(--cpd-color-icon-on-solid-primary)"
		})
	});
}
var IS = {
	richList: "_richList_1h3wz_8",
	title: "_title_1h3wz_12",
	content: "_content_1h3wz_18",
	empty: "_empty_1h3wz_26"
};
// src/core/hooks/useListKeyboardNavigation.ts
function LS() {
	let e = y(null), t = u((t) => {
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
		onKeyDown: u((t) => {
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
function RS({ children: e, title: t, className: n, titleAttributes: r, isEmpty: i = !1, ...a }) {
	let o = p(), { listRef: s, onKeyDown: c, onFocus: l } = LS();
	return /* @__PURE__ */ T(B, {
		className: (0, R.default)(IS.richList, n),
		direction: "column",
		...a,
		children: [/* @__PURE__ */ w("span", {
			id: o,
			className: IS.title,
			...r,
			children: t
		}), i ? /* @__PURE__ */ w("span", {
			className: IS.empty,
			children: e
		}) : /* @__PURE__ */ w("ul", {
			ref: s,
			role: "listbox",
			className: IS.content,
			"aria-labelledby": o,
			tabIndex: 0,
			onKeyDown: c,
			onFocus: l,
			children: e
		})]
	});
}
var zS = { title: "_title_s91uo_8" };
// src/room-list/RoomListHeaderView/menu/OptionMenuView.tsx
function BS({ vm: e }) {
	let { translate: t } = z(), [n, r] = b(!1), { activeSortOption: i, isMessagePreviewEnabled: a } = V(e);
	return /* @__PURE__ */ T(ve, {
		open: n,
		onOpenChange: r,
		title: t("room_list|room_options"),
		showTitle: !1,
		align: "start",
		trigger: /* @__PURE__ */ w(j, {
			tooltip: t("room_list|room_options"),
			"aria-label": t("room_list|room_options"),
			size: "28px",
			style: { padding: "4px" },
			children: /* @__PURE__ */ w(w2, {})
		}),
		children: [
			/* @__PURE__ */ w(ye, {
				title: t("room_list|sort"),
				className: zS.title
			}),
			/* @__PURE__ */ w(be, {
				label: t("room_list|sort_type|activity"),
				checked: i === "recent",
				onSelect: () => e.sort("recent")
			}),
			/* @__PURE__ */ w(be, {
				label: t("room_list|sort_type|unread_first"),
				checked: i === "unread-first",
				onSelect: () => e.sort("unread-first")
			}),
			/* @__PURE__ */ w(be, {
				label: t("room_list|sort_type|atoz"),
				checked: i === "alphabetical",
				onSelect: () => e.sort("alphabetical")
			}),
			/* @__PURE__ */ w(ye, { title: t("room_list|appearance") }),
			/* @__PURE__ */ w(re, {
				label: t("room_list|show_message_previews"),
				onSelect: e.toggleMessagePreview,
				checked: a
			})
		]
	});
}
var VS = { button: "_button_1veqf_8" };
// src/room-list/RoomListHeaderView/menu/SpaceMenuView.tsx
function HS({ vm: e }) {
	let { translate: t } = z(), { canInviteInSpace: n, canAccessSpaceSettings: r, title: i } = V(e), [a, o] = b(!1);
	return /* @__PURE__ */ T(ve, {
		open: a,
		onOpenChange: o,
		title: i,
		align: "start",
		trigger: /* @__PURE__ */ w(j, {
			className: VS.button,
			"aria-label": t("room_list|open_space_menu"),
			size: "24px",
			style: { padding: "2px" },
			children: /* @__PURE__ */ w(iy, {})
		}),
		children: [
			/* @__PURE__ */ w(M, {
				Icon: Xy,
				label: t("room_list|space_menu|home"),
				onSelect: e.openSpaceHome,
				hideChevron: !0
			}),
			n && /* @__PURE__ */ w(M, {
				Icon: o4,
				label: t("action|invite"),
				onSelect: e.inviteInSpace,
				hideChevron: !0
			}),
			/* @__PURE__ */ w(M, {
				Icon: M2,
				label: t("common|preferences"),
				onSelect: e.openSpacePreferences,
				hideChevron: !0
			}),
			r && /* @__PURE__ */ w(M, {
				Icon: X2,
				label: t("room_list|space_menu|space_settings"),
				onSelect: e.openSpaceSettings,
				hideChevron: !0
			})
		]
	});
}
// src/room-list/RoomListHeaderView/menu/ComposeMenuView.tsx
function US({ vm: e }) {
	let { translate: t } = z(), [n, r] = b(!1), { canStartChat: i, canCreateRoom: a, canCreateVideoRoom: o, displaySectionReleaseAnnouncement: s, areSectionsEnabled: c } = V(e), l = /* @__PURE__ */ w(j, {
		size: "28px",
		style: { padding: "4px" },
		tooltip: t("action|new_conversation"),
		children: /* @__PURE__ */ w(A2, {
			color: "var(--cpd-color-icon-secondary)",
			"aria-hidden": !0
		})
	});
	return s ? /* @__PURE__ */ w(xe, {
		open: s,
		onClick: e.closeSectionReleaseAnnouncement,
		header: t("release_announcement|room_list_section_title"),
		description: t("release_announcement|room_list_section_description"),
		closeLabel: t("release_announcement|room_list_section_close"),
		children: l
	}) : /* @__PURE__ */ T(ve, {
		open: n,
		onOpenChange: r,
		showTitle: !1,
		title: t("action|open_menu"),
		align: "start",
		trigger: l,
		children: [
			i && /* @__PURE__ */ w(M, {
				Icon: Qv,
				label: t("action|start_chat"),
				onSelect: e.createChatRoom,
				hideChevron: !0
			}),
			a && /* @__PURE__ */ w(M, {
				Icon: H2,
				label: t("action|new_room"),
				onSelect: e.createRoom,
				hideChevron: !0
			}),
			o && /* @__PURE__ */ w(M, {
				Icon: m4,
				label: t("action|new_video_room"),
				onSelect: e.createVideoRoom,
				hideChevron: !0
			}),
			c && /* @__PURE__ */ w(M, {
				Icon: K2,
				label: t("action|new_section"),
				onSelect: e.createSection,
				hideChevron: !0
			})
		]
	});
}
var WS = {
	header: "_header_1b9rm_8",
	container: "_container_1b9rm_13",
	title: "_title_1b9rm_19"
};
// src/room-list/RoomListHeaderView/RoomListHeaderView.tsx
function GS({ vm: e }) {
	let { translate: t } = z(), { title: n, displaySpaceMenu: r, collapseSections: i, areSectionsEnabled: a, canStartChat: o, canCreateRoom: s, canCreateVideoRoom: c } = V(e), l = !a && !s && !c && o, u = o || s || c || a;
	return /* @__PURE__ */ w(B, {
		as: "header",
		className: WS.header,
		"aria-label": t("room|context_menu|title"),
		align: "end",
		"data-testid": "room-list-header",
		children: /* @__PURE__ */ T(B, {
			className: WS.container,
			justify: "space-between",
			align: "center",
			gap: "var(--cpd-space-3x)",
			children: [/* @__PURE__ */ T(B, {
				className: WS.title,
				align: "center",
				gap: "var(--cpd-space-1x)",
				children: [/* @__PURE__ */ w(le, {
					size: "sm",
					title: n,
					children: n
				}), r && /* @__PURE__ */ w(HS, { vm: e })]
			}), /* @__PURE__ */ T(B, {
				align: "center",
				gap: "var(--cpd-space-2x)",
				children: [
					/* @__PURE__ */ w(BS, { vm: e }),
					a && i && /* @__PURE__ */ w(j, {
						size: "28px",
						style: { padding: "4px" },
						onClick: () => e.collapseOrExpandSections(),
						tooltip: t(i === "collapse" ? "room_list|collapse_all_sections" : "room_list|expand_all_sections"),
						children: w(i === "collapse" ? my : Ry, {
							color: "var(--cpd-color-icon-secondary)",
							"aria-hidden": !0
						})
					}),
					u && (l ? /* @__PURE__ */ w(j, {
						size: "28px",
						style: { padding: "4px" },
						onClick: (t) => e.createChatRoom(t.nativeEvent),
						tooltip: t("action|start_chat"),
						children: /* @__PURE__ */ w(Qv, {
							color: "var(--cpd-color-icon-secondary)",
							"aria-hidden": !0
						})
					}) : /* @__PURE__ */ w(US, { vm: e }))
				]
			})]
		})
	});
}
var KS = {
	view: "_view_zk0ja_8",
	search: "_search_zk0ja_16",
	search_container: "_search_container_zk0ja_28",
	search_text: "_search_text_zk0ja_40"
};
// src/room-list/RoomListSearchView/RoomListSearchView.tsx
function qS({ vm: e }) {
	let { translate: t } = z(), { displayExploreButton: n, displayDialButton: r, searchShortcut: i } = V(e);
	return /* @__PURE__ */ T(B, {
		"data-testid": "room-list-search",
		className: KS.view,
		role: "search",
		gap: "var(--cpd-space-2x)",
		align: "center",
		children: [
			/* @__PURE__ */ w(k, {
				id: "room-list-search-button",
				className: KS.search,
				kind: "secondary",
				size: "md",
				Icon: W2,
				onClick: e.onSearchClick,
				children: /* @__PURE__ */ T(B, {
					className: KS.search_container,
					as: "span",
					justify: "space-between",
					children: [/* @__PURE__ */ w("span", {
						className: KS.search_text,
						children: t("action|search")
					}), /* @__PURE__ */ w("kbd", { children: i })]
				})
			}),
			r && /* @__PURE__ */ w(k, {
				kind: "secondary",
				size: "md",
				Icon: Sy,
				iconOnly: !0,
				"aria-label": t("left_panel|open_dial_pad"),
				onClick: e.onDialPadClick
			}),
			n && /* @__PURE__ */ w(k, {
				kind: "secondary",
				size: "md",
				Icon: Hy,
				iconOnly: !0,
				"aria-label": t("action|explore_rooms"),
				onClick: e.onExploreClick
			})
		]
	});
}
var JS = { container: "_container_17t7g_8" };
// src/room-list/SectionCreationView/SectionFormView.tsx
function YS({ vm: e, className: t }) {
	let { translate: n } = z(), { value: r, step: i } = V(e);
	return /* @__PURE__ */ T(B, {
		gap: "var(--cpd-space-6x)",
		direction: "column",
		align: "stretch",
		className: t,
		children: [i === "creation" && /* @__PURE__ */ w(N, {
			as: "span",
			weight: "medium",
			children: n("room_list|section_creation|description")
		}), /* @__PURE__ */ w(ce.Root, {
			className: JS.form,
			onSubmit: (t) => {
				t.preventDefault(), e.createOrEditSection();
			},
			children: /* @__PURE__ */ T(ce.Field, {
				name: "sectionName",
				children: [/* @__PURE__ */ T(ce.Label, { children: [" ", n("room_list|section_creation|label")] }), /* @__PURE__ */ w(ce.TextControl, {
					value: r,
					onChange: (t) => e.setSection(t.target.value),
					required: !0
				})]
			})
		})]
	});
}
var XS = {
	list: "_list_1pgfw_8",
	emptyList: "_emptyList_1pgfw_15"
};
// src/core/RoomPickerView/RoomPickerView.tsx
function ZS({ vm: e, className: n }) {
	let { rooms: r, selectedRooms: i, placeholder: a, listTitle: o, emptyListText: s } = V(e), c = r.length === 0, l = t.useRef(null);
	return /* @__PURE__ */ T(B, {
		gap: "var(--cpd-space-4x)",
		direction: "column",
		align: "stretch",
		className: n,
		children: [/* @__PURE__ */ w(X6, {
			onRemoveChildren: e.unSelectLastRoom,
			inputProps: {
				ref: l,
				placeholder: a,
				onChange: (t) => e.search(t.currentTarget.value)
			},
			children: i.map((t) => /* @__PURE__ */ w(U6, {
				label: t.name,
				onClick: () => e.toggleRoom(t.id),
				children: e.renderRoomAvatar(t, "20px")
			}, t.id))
		}), c ? /* @__PURE__ */ w(N, {
			as: "div",
			size: "lg",
			className: (0, R.default)(XS.list, XS.emptyList),
			children: s
		}) : /* @__PURE__ */ w(RS, {
			title: o,
			className: XS.list,
			children: r.map((t) => /* @__PURE__ */ w(PS, {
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
function QS({ vm: e }) {
	let { step: t } = V(e);
	return /* @__PURE__ */ T(C, { children: [(t === "creation" || t === "editing") && /* @__PURE__ */ w(YS, {
		vm: e,
		className: JS.container
	}), t === "add_rooms" && /* @__PURE__ */ w(ZS, {
		vm: e,
		className: JS.container
	})] });
}
// src/room-list/RoomListPrimaryFilters/useCollapseFilters.ts
function $S(e, t) {
	let n = y(null), [r, i] = b(!1), [a, o] = b(-1);
	return f(() => {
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
function eC(e, t, n) {
	let [r, i] = b(e);
	return f(() => {
		!((t ? e.indexOf(t) : -1) >= n) || n === -1 ? i(e) : i(e.slice().sort((e, n) => e === t && n !== t ? -1 : +(e !== t && n === t)));
	}, [
		e,
		t,
		n
	]), r;
}
var tC = {
	roomListPrimaryFilters: "_roomListPrimaryFilters_kikqh_8",
	list: "_list_kikqh_17",
	iconButton: "_iconButton_kikqh_27"
}, nC = (e) => {
	switch (e) {
		case "unread": return H("room_list|filters|unread");
		case "people": return H("room_list|filters|people");
		case "rooms": return H("room_list|filters|rooms");
		case "favourite": return H("room_list|filters|favourite");
		case "mentions": return H("room_list|filters|mentions");
		case "invites": return H("room_list|filters|invites");
		case "low_priority": return H("room_list|filters|low_priority");
	}
}, rC = c(function({ filterIds: e, activeFilterId: t, onToggleFilter: n }) {
	let r = p(), [i, a] = b(!1), { ref: o, isWrapping: s, wrappingIndex: c } = $S(i, "wrapping"), l = eC(e, t, c);
	return /* @__PURE__ */ T(B, {
		className: tC.roomListPrimaryFilters,
		"data-testid": "primary-filters",
		gap: "var(--cpd-space-3x)",
		direction: "row-reverse",
		justify: "space-between",
		children: [s && /* @__PURE__ */ w(j, {
			kind: "secondary",
			"aria-expanded": i,
			"aria-controls": r,
			className: tC.iconButton,
			"aria-label": H(i ? "room_list|collapse_filters" : "room_list|expand_filters"),
			size: "28px",
			onClick: () => a((e) => !e),
			children: /* @__PURE__ */ w(iy, {})
		}), /* @__PURE__ */ w(B, {
			id: r,
			as: "div",
			role: "listbox",
			"aria-label": H("room_list|primary_filters"),
			align: "center",
			gap: "var(--cpd-space-2x)",
			wrap: "wrap",
			className: tC.list,
			ref: o,
			children: l.map((e, r) => /* @__PURE__ */ w(te, {
				role: "option",
				tabIndex: 0,
				"aria-selected": e === t,
				selected: e === t,
				onClick: () => n(e),
				children: nC(e)
			}, `${e}-${r}`))
		})]
	});
}), iC = { skeleton: "_skeleton_1h0mx_8" }, aC = () => /* @__PURE__ */ w("div", { className: iC.skeleton }), oC = {
	genericPlaceholder: "_genericPlaceholder_1sxid_8",
	title: "_title_1sxid_16",
	description: "_description_1sxid_21",
	defaultPlaceholder: "_defaultPlaceholder_1sxid_27"
}, sC = ({ vm: e }) => {
	let t = V(e);
	if (!t.activeFilterId) return /* @__PURE__ */ w(lC, {
		title: H("room_list|empty|no_chats"),
		description: cC(t.canStartChat, t.canCreateRoom),
		children: /* @__PURE__ */ T(B, {
			className: oC.defaultPlaceholder,
			align: "center",
			justify: "center",
			direction: "column",
			gap: "var(--cpd-space-4x)",
			children: [t.canStartChat && /* @__PURE__ */ w(k, {
				size: "md",
				kind: "secondary",
				Icon: Qv,
				onClick: e.createChatRoom,
				children: H("action|start_chat")
			}), t.canCreateRoom && /* @__PURE__ */ w(k, {
				size: "md",
				kind: "secondary",
				Icon: H2,
				onClick: e.createRoom,
				children: H("action|new_room")
			})]
		})
	});
	switch (t.activeFilterId) {
		case "people": return /* @__PURE__ */ w(lC, {
			title: H("room_list|empty|no_people"),
			description: H("room_list|empty|no_people_description")
		});
		case "rooms": return /* @__PURE__ */ w(lC, {
			title: H("room_list|empty|no_rooms"),
			description: H("room_list|empty|no_rooms_description")
		});
		case "unread": return /* @__PURE__ */ w(uC, {
			title: H("room_list|empty|no_unread"),
			action: H("room_list|empty|show_chats"),
			onAction: () => e.onToggleFilter(t.activeFilterId)
		});
		case "invites": return /* @__PURE__ */ w(uC, {
			title: H("room_list|empty|no_invites"),
			action: H("room_list|empty|show_activity"),
			onAction: () => e.onToggleFilter(t.activeFilterId)
		});
		case "mentions": return /* @__PURE__ */ w(uC, {
			title: H("room_list|empty|no_mentions"),
			action: H("room_list|empty|show_activity"),
			onAction: () => e.onToggleFilter(t.activeFilterId)
		});
		default: return /* @__PURE__ */ w(lC, {
			title: H("room_list|empty|no_chats"),
			description: H("room_list|empty|no_chats_description")
		});
	}
};
function cC(e, t) {
	if (e && t) return H("room_list|empty|no_chats_description");
	if (e) return H("room_list|empty|no_chats_description_no_room_rights");
	if (t) return H("room_list|empty|no_chats_description_no_dm");
}
function lC({ title: e, description: t, children: n }) {
	return /* @__PURE__ */ T(B, {
		"data-testid": "empty-room-list",
		className: oC.genericPlaceholder,
		direction: "column",
		align: "stretch",
		justify: "center",
		gap: "var(--cpd-space-2x)",
		children: [
			/* @__PURE__ */ w("span", {
				className: oC.title,
				children: e
			}),
			t && /* @__PURE__ */ w("span", {
				className: oC.description,
				children: t
			}),
			n
		]
	});
}
function uC({ title: e, action: t, onAction: n }) {
	return /* @__PURE__ */ w(lC, {
		title: e,
		children: n && /* @__PURE__ */ w(k, {
			kind: "tertiary",
			onClick: n,
			children: t
		})
	});
}
// ../../node_modules/.pnpm/@preact+signals-core@1.14.4/node_modules/@preact/signals-core/dist/signals-core.module.js
var dC = Symbol.for("preact-signals");
function fC() {
	if (_C > 1) _C--;
	else {
		var e, t = !1;
		for ((function() {
			var e = xC;
			for (xC = void 0; e !== void 0;) {
				var t = e.S;
				if (t.v === e.v) for (var n = t.t; n !== void 0; n = n.x) n.i === e.i && (n.i = t.i);
				e = e.o;
			}
		})(); gC !== void 0;) {
			var n = gC;
			for (gC = void 0, vC++; n !== void 0;) {
				var r = n.u;
				if (n.u = void 0, n.f &= -3, !(8 & n.f) && EC(n)) try {
					n.c();
				} catch (n) {
					t ||= (e = n, !0);
				}
				n = r;
			}
		}
		if (vC = 0, _C--, t) throw e;
	}
}
function pC(e) {
	if (_C > 0) return e();
	bC = ++yC, _C++;
	try {
		return e();
	} finally {
		fC();
	}
}
var mC, hC = void 0;
function q(e) {
	var t = hC, n = mC;
	hC = void 0, mC = void 0;
	try {
		return e();
	} finally {
		hC = t, mC = n;
	}
}
var gC = void 0, _C = 0, vC = 0, yC = 0, bC = 0, xC = void 0, SC = 0;
function CC(e) {
	if (hC !== void 0) {
		var t = e.n;
		if (t === void 0 || t.t !== hC) return t = {
			i: 0,
			S: e,
			p: hC.s,
			n: void 0,
			t: hC,
			e: void 0,
			x: void 0,
			r: t
		}, hC.s !== void 0 && (hC.s.n = t), hC.s = t, e.n = t, 32 & hC.f && e.S(t), t;
		if (t.i === -1) return t.i = 0, t.n !== void 0 && (t.n.p = t.p, t.p !== void 0 && (t.p.n = t.n), t.p = hC.s, t.n = void 0, hC.s.n = t, hC.s = t), t;
	}
}
function wC(e, t) {
	this.v = e, this.i = 0, this.n = void 0, this.t = void 0, this.l = 0, this.W = t?.watched, this.Z = t?.unwatched, this.name = t?.name;
}
wC.prototype.brand = dC, wC.prototype.h = function() {
	return !0;
}, wC.prototype.S = function(e) {
	var t = this, n = this.t;
	n !== e && e.e === void 0 && (e.x = n, this.t = e, n === void 0 ? q(function() {
		var e;
		(e = t.W) == null || e.call(t);
	}) : n.e = e);
}, wC.prototype.U = function(e) {
	var t = this;
	if (this.t !== void 0) {
		var n = e.e, r = e.x;
		n !== void 0 && (n.x = r, e.e = void 0), r !== void 0 && (r.e = n, e.x = void 0), e === this.t && (this.t = r, r === void 0 && q(function() {
			var e;
			(e = t.Z) == null || e.call(t);
		}));
	}
}, wC.prototype.subscribe = function(e) {
	var t = this;
	return FC(function() {
		var n = t.value;
		q(function() {
			return e(n);
		});
	}, { name: "sub" });
}, wC.prototype.valueOf = function() {
	return this.value;
}, wC.prototype.toString = function() {
	return this.value + "";
}, wC.prototype.toJSON = function() {
	return this.value;
}, wC.prototype.peek = function() {
	var e = this;
	return q(function() {
		return e.value;
	});
}, Object.defineProperty(wC.prototype, "value", {
	get: function() {
		var e = CC(this);
		return e !== void 0 && (e.i = this.i), this.v;
	},
	set: function(e) {
		if (e !== this.v) {
			if (vC > 100) throw Error("Cycle detected");
			(function(e) {
				_C !== 0 && vC === 0 && e.l !== bC && (e.l = bC, xC = {
					S: e,
					v: e.v,
					i: e.i,
					o: xC
				});
			})(this), this.v = e, this.i++, SC++, _C++;
			try {
				for (var t = this.t; t !== void 0; t = t.x) t.t.N();
			} finally {
				fC();
			}
		}
	}
});
function TC(e, t) {
	return new wC(e, t);
}
function EC(e) {
	for (var t = e.s; t !== void 0; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
	return !1;
}
function DC(e) {
	for (var t = e.s; t !== void 0; t = t.n) {
		var n = t.S.n;
		if (n !== void 0 && (t.r = n), t.S.n = t, t.i = -1, t.n === void 0) {
			e.s = t;
			break;
		}
	}
}
function OC(e) {
	for (var t = e.s, n = void 0; t !== void 0;) {
		var r = t.p;
		t.i === -1 ? (t.S.U(t), r !== void 0 && (r.n = t.n), t.n !== void 0 && (t.n.p = r)) : n = t, t.S.n = t.r, t.r !== void 0 && (t.r = void 0), t = r;
	}
	e.s = n;
}
function kC(e, t) {
	wC.call(this, void 0, t), this.x = e, this.s = void 0, this.g = SC - 1, this.f = 4;
}
kC.prototype = new wC(), kC.prototype.h = function() {
	if (this.f &= -3, 1 & this.f) return !1;
	if ((36 & this.f) == 32 || (this.f &= -5, this.g === SC)) return !0;
	if (this.g = SC, this.f |= 1, this.i > 0 && !EC(this)) return this.f &= -2, !0;
	var e = hC;
	try {
		DC(this), hC = this;
		var t = this.x();
		(16 & this.f || this.v !== t || this.i === 0) && (this.v = t, this.f &= -17, this.i++);
	} catch (e) {
		this.v = e, this.f |= 16, this.i++;
	}
	return hC = e, OC(this), this.f &= -2, !0;
}, kC.prototype.S = function(e) {
	if (this.t === void 0) {
		this.f |= 36;
		for (var t = this.s; t !== void 0; t = t.n) t.S.S(t);
	}
	wC.prototype.S.call(this, e);
}, kC.prototype.U = function(e) {
	if (this.t !== void 0 && (wC.prototype.U.call(this, e), this.t === void 0)) {
		this.f &= -33;
		for (var t = this.s; t !== void 0; t = t.n) t.S.U(t);
	}
}, kC.prototype.N = function() {
	if (!(2 & this.f)) {
		this.f |= 6;
		for (var e = this.t; e !== void 0; e = e.x) e.t.N();
	}
}, Object.defineProperty(kC.prototype, "value", { get: function() {
	if (1 & this.f) throw Error("Cycle detected");
	var e = CC(this);
	if (this.h(), e !== void 0 && (e.i = this.i), 16 & this.f) throw this.v;
	return this.v;
} });
function AC(e, t) {
	return new kC(e, t);
}
function jC(e) {
	var t = e.m;
	if (e.m = void 0, typeof t == "function") {
		_C++;
		var n = hC;
		hC = void 0;
		try {
			t();
		} catch (t) {
			throw e.f &= -2, e.f |= 8, MC(e), t;
		} finally {
			hC = n, fC();
		}
	}
}
function MC(e) {
	for (var t = e.s; t !== void 0; t = t.n) t.S.U(t);
	e.x = void 0, e.s = void 0, jC(e);
}
function NC(e) {
	if (hC !== this) throw Error("Out-of-order effect");
	OC(this), hC = e, this.f &= -2, 8 & this.f && MC(this), fC();
}
function PC(e, t) {
	this.x = e, this.m = void 0, this.s = void 0, this.u = void 0, this.f = 32, this.name = t?.name, mC && mC.push(this);
}
PC.prototype.c = function() {
	var e = this.S();
	try {
		if (8 & this.f || this.x === void 0) return;
		var t = this.x();
		typeof t == "function" && (this.m = t);
	} finally {
		e();
	}
}, PC.prototype.S = function() {
	if (1 & this.f) throw Error("Cycle detected");
	this.f |= 1, this.f &= -9, jC(this), DC(this), _C++;
	var e = hC;
	return hC = this, NC.bind(this, e);
}, PC.prototype.N = function() {
	2 & this.f || (this.f |= 2, this.u = gC, gC = this);
}, PC.prototype.d = function() {
	this.f |= 8, 1 & this.f || MC(this);
}, PC.prototype.dispose = function() {
	this.d();
};
function FC(e, t) {
	var n = new PC(e, t);
	try {
		n.c();
	} catch (e) {
		throw n.d(), e;
	}
	var r = n.d.bind(n);
	return r[Symbol.dispose] = r, r;
}
// ../../node_modules/.pnpm/@dnd-kit+state@0.5.3/node_modules/@dnd-kit/state/dist/index.mjs
var IC = Object.create, LC = Object.defineProperty, RC = Object.defineProperties, zC = Object.getOwnPropertyDescriptor, BC = Object.getOwnPropertyDescriptors, VC = Object.getOwnPropertySymbols, HC = Object.prototype.hasOwnProperty, UC = Object.prototype.propertyIsEnumerable, WC = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), GC = (e) => {
	throw TypeError(e);
}, KC = (e, t, n) => t in e ? LC(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, qC = (e, t) => {
	for (var n in t ||= {}) HC.call(t, n) && KC(e, n, t[n]);
	if (VC) for (var n of VC(t)) UC.call(t, n) && KC(e, n, t[n]);
	return e;
}, JC = (e, t) => RC(e, BC(t)), YC = (e, t) => LC(e, "name", {
	value: t,
	configurable: !0
}), XC = (e) => [
	,
	,
	,
	IC(e?.[WC("metadata")] ?? null)
], ZC = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], QC = (e) => e !== void 0 && typeof e != "function" ? GC("Function expected") : e, $C = (e, t, n, r, i) => ({
	kind: ZC[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? GC("Already initialized") : i.push(QC(e || null))
}), ew = (e, t) => KC(t, WC("metadata"), e[3]), tw = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, nw = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = ZC[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && zC(d < 4 ? i : {
		get [n]() {
			return aw(this, a);
		},
		set [n](e) {
			return sw(this, a, e);
		}
	}, n));
	d ? p && d < 4 && YC(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : YC(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = $C(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => iw(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? aw : cw)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => sw(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? QC(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? GC("Object expected") : (QC(o = s.get) && (v.get = o), QC(o = s.set) && (v.set = o), QC(o = s.init) && g.unshift(o));
	return d || ew(e, i), v && LC(i, n, v), p ? d ^ 4 ? a : v : i;
}, rw = (e, t, n) => t.has(e) || GC("Cannot " + n), iw = (e, t) => Object(t) === t ? e.has(t) : GC("Cannot use the \"in\" operator on this value"), aw = (e, t, n) => (rw(e, t, "read from private field"), n ? n.call(e) : t.get(e)), ow = (e, t, n) => t.has(e) ? GC("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), sw = (e, t, n, r) => (rw(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), cw = (e, t, n) => (rw(e, t, "access private method"), n);
function lw(e, t) {
	if (t) {
		let n;
		return AC(() => {
			let r = e();
			return r && n && t(n, r) ? n : (n = r, r);
		});
	}
	return AC(e);
}
function uw(e, t) {
	if (Object.is(e, t)) return !0;
	if (e === null || t === null) return !1;
	if (typeof e == "function" && typeof t == "function") return e === t;
	if (e instanceof Set && t instanceof Set) {
		if (e.size !== t.size) return !1;
		for (let n of e) if (!t.has(n)) return !1;
		return !0;
	}
	if (Array.isArray(e)) return !Array.isArray(t) || e.length !== t.length ? !1 : !e.some((e, n) => !uw(e, t[n]));
	if (typeof e == "object" && typeof t == "object") {
		let n = Object.keys(e), r = Object.keys(t);
		return n.length === r.length && !n.some((n) => !uw(e[n], t[n]));
	}
	return !1;
}
function J({ get: e }, t) {
	return {
		init(e) {
			return TC(e);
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
function dw(e, t) {
	let n = /* @__PURE__ */ new WeakMap();
	return function() {
		let t = n.get(this);
		return t || (t = lw(e.bind(this)), n.set(this, t)), t.value;
	};
}
function fw(e = !0) {
	return function(t, n) {
		n.addInitializer(function() {
			let t = n.kind === "field" || n.static ? this : Object.getPrototypeOf(this), r = Object.getOwnPropertyDescriptor(t, n.name);
			r && Object.defineProperty(t, n.name, JC(qC({}, r), { enumerable: e }));
		});
	};
}
function pw(...e) {
	let t = e.map((e) => FC(e));
	return () => t.forEach((e) => e());
}
var mw, hw, gw, _w, vw, yw = [J], bw, xw, Sw, Cw, ww, Tw, Ew, Dw, Ow, kw, Aw, jw, Mw, Nw;
vw = [J], _w = [J], gw = [fw()], hw = [fw()], mw = [fw()];
var Pw = class {
	constructor(e, t = Object.is) {
		this.defaultValue = e, this.equals = t, tw(bw, 5, this), ow(this, Tw), ow(this, xw, tw(bw, 8, this)), tw(bw, 11, this), ow(this, Ew, tw(bw, 12, this)), tw(bw, 15, this), ow(this, Aw, tw(bw, 16, this)), tw(bw, 19, this), this.reset = this.reset.bind(this), this.reset();
	}
	get current() {
		return aw(this, Tw, Mw);
	}
	get initial() {
		return aw(this, Tw, Cw);
	}
	get previous() {
		return aw(this, Tw, Ow);
	}
	set current(e) {
		let t = q(() => aw(this, Tw, Mw));
		e && t && this.equals(t, e) || pC(() => {
			aw(this, Tw, Cw) || sw(this, Tw, e, ww), sw(this, Tw, t, kw), sw(this, Tw, e, Nw);
		});
	}
	reset(e = this.defaultValue) {
		pC(() => {
			sw(this, Tw, void 0, kw), sw(this, Tw, e, ww), sw(this, Tw, e, Nw);
		});
	}
};
bw = XC(null), xw = /* @__PURE__ */ new WeakMap(), Tw = /* @__PURE__ */ new WeakSet(), Ew = /* @__PURE__ */ new WeakMap(), Aw = /* @__PURE__ */ new WeakMap(), Sw = nw(bw, 20, "#initial", yw, Tw, xw), Cw = Sw.get, ww = Sw.set, Dw = nw(bw, 20, "#previous", vw, Tw, Ew), Ow = Dw.get, kw = Dw.set, jw = nw(bw, 20, "#current", _w, Tw, Aw), Mw = jw.get, Nw = jw.set, nw(bw, 2, "current", gw, Pw), nw(bw, 2, "initial", hw, Pw), nw(bw, 2, "previous", mw, Pw), ew(bw, Pw);
function Fw(e) {
	return q(() => {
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
var Iw = Object.create, Lw = Object.defineProperty, Rw = Object.getOwnPropertyDescriptor, zw = Object.getOwnPropertySymbols, Bw = Object.prototype.hasOwnProperty, Vw = Object.prototype.propertyIsEnumerable, Hw = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), Uw = (e) => {
	throw TypeError(e);
}, Ww = Math.pow, Gw = (e, t, n) => t in e ? Lw(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Kw = (e, t) => {
	for (var n in t ||= {}) Bw.call(t, n) && Gw(e, n, t[n]);
	if (zw) for (var n of zw(t)) Vw.call(t, n) && Gw(e, n, t[n]);
	return e;
}, qw = (e, t) => Lw(e, "name", {
	value: t,
	configurable: !0
}), Jw = (e) => [
	,
	,
	,
	Iw(e?.[Hw("metadata")] ?? null)
], Yw = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], Xw = (e) => e !== void 0 && typeof e != "function" ? Uw("Function expected") : e, Zw = (e, t, n, r, i) => ({
	kind: Yw[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? Uw("Already initialized") : i.push(Xw(e || null))
}), Qw = (e, t) => Gw(t, Hw("metadata"), e[3]), $w = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, eT = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = Yw[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && Rw(d < 4 ? i : {
		get [n]() {
			return rT(this, a);
		},
		set [n](e) {
			return aT(this, a, e);
		}
	}, n));
	d ? p && d < 4 && qw(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : qw(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = Zw(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => nT(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? rT : oT)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => aT(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? Xw(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? Uw("Object expected") : (Xw(o = s.get) && (v.get = o), Xw(o = s.set) && (v.set = o), Xw(o = s.init) && g.unshift(o));
	return d || Qw(e, i), v && Lw(i, n, v), p ? d ^ 4 ? a : v : i;
}, tT = (e, t, n) => t.has(e) || Uw("Cannot " + n), nT = (e, t) => Object(t) === t ? e.has(t) : Uw("Cannot use the \"in\" operator on this value"), rT = (e, t, n) => (tT(e, t, "read from private field"), n ? n.call(e) : t.get(e)), iT = (e, t, n) => t.has(e) ? Uw("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), aT = (e, t, n, r) => (tT(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), oT = (e, t, n) => (tT(e, t, "access private method"), n), sT = class e {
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
}, cT = class e {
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
		return c.scale = Kw({}, s), c;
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
		return new sT((e + n) / 2, (t + r) / 2);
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
		return t instanceof e ? lT(this, t) : 0;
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
		return sT.delta({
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
function lT(e, t) {
	let n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), i = Math.min(t.left + t.width, e.left + e.width), a = Math.min(t.top + t.height, e.top + e.height), o = i - r, s = a - n;
	return r < i && n < a ? o * s : 0;
}
var uT, dT, fT, pT, mT, hT = class extends (fT = Pw, dT = [dw], uT = [dw], fT) {
	constructor(e) {
		let t = sT.from(e);
		super(t, (e, t) => sT.equals(e, t)), $w(mT, 5, this), iT(this, pT, 0), this.velocity = {
			x: 0,
			y: 0
		};
	}
	get delta() {
		return sT.delta(this.current, this.initial);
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
		let { current: t } = this, n = sT.from(e), r = {
			x: n.x - t.x,
			y: n.y - t.y
		}, i = Date.now(), a = i - rT(this, pT), o = (e) => Math.round(e / a * 100);
		pC(() => {
			aT(this, pT, i), this.velocity = {
				x: o(r.x),
				y: o(r.y)
			}, super.current = n;
		});
	}
	reset(e = this.defaultValue) {
		super.reset(sT.from(e)), this.velocity = {
			x: 0,
			y: 0
		};
	}
};
mT = Jw(fT), pT = /* @__PURE__ */ new WeakMap(), eT(mT, 2, "delta", dT, hT), eT(mT, 2, "direction", uT, hT), Qw(mT, hT);
function gT({ x: e, y: t }, n) {
	let r = Math.abs(e), i = Math.abs(t);
	return typeof n == "number" ? Math.sqrt(Ww(r, 2) + Ww(i, 2)) > n : "x" in n && "y" in n ? r > n.x && i > n.y : "x" in n ? r > n.x : "y" in n && i > n.y;
}
var _T = /* @__PURE__ */ ((e) => (e.Horizontal = "x", e.Vertical = "y", e))(_T || {}), vT = Object.values(_T), yT = Object.create, bT = Object.defineProperty, xT = Object.defineProperties, ST = Object.getOwnPropertyDescriptor, CT = Object.getOwnPropertyDescriptors, wT = Object.getOwnPropertySymbols, TT = Object.prototype.hasOwnProperty, ET = Object.prototype.propertyIsEnumerable, DT = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), OT = (e) => {
	throw TypeError(e);
}, kT = (e, t, n) => t in e ? bT(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, AT = (e, t) => {
	for (var n in t ||= {}) TT.call(t, n) && kT(e, n, t[n]);
	if (wT) for (var n of wT(t)) ET.call(t, n) && kT(e, n, t[n]);
	return e;
}, jT = (e, t) => xT(e, CT(t)), MT = (e, t) => bT(e, "name", {
	value: t,
	configurable: !0
}), NT = (e, t) => {
	var n = {};
	for (var r in e) TT.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && wT) for (var r of wT(e)) t.indexOf(r) < 0 && ET.call(e, r) && (n[r] = e[r]);
	return n;
}, PT = (e) => [
	,
	,
	,
	yT(e?.[DT("metadata")] ?? null)
], FT = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], IT = (e) => e !== void 0 && typeof e != "function" ? OT("Function expected") : e, LT = (e, t, n, r, i) => ({
	kind: FT[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? OT("Already initialized") : i.push(IT(e || null))
}), RT = (e, t) => kT(t, DT("metadata"), e[3]), Y = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, X = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = FT[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && ST(d < 4 ? i : {
		get [n]() {
			return VT(this, a);
		},
		set [n](e) {
			return HT(this, a, e);
		}
	}, n));
	d ? p && d < 4 && MT(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : MT(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = LT(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => BT(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? VT : UT)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => HT(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? IT(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? OT("Object expected") : (IT(o = s.get) && (v.get = o), IT(o = s.set) && (v.set = o), IT(o = s.init) && g.unshift(o));
	return d || RT(e, i), v && bT(i, n, v), p ? d ^ 4 ? a : v : i;
}, zT = (e, t, n) => t.has(e) || OT("Cannot " + n), BT = (e, t) => Object(t) === t ? e.has(t) : OT("Cannot use the \"in\" operator on this value"), VT = (e, t, n) => (zT(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Z = (e, t, n) => t.has(e) ? OT("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), HT = (e, t, n, r) => (zT(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), UT = (e, t, n) => (zT(e, t, "access private method"), n);
function WT(e, t) {
	return {
		plugin: e,
		options: t
	};
}
function GT(e) {
	return (t) => WT(e, t);
}
function KT(e) {
	return typeof e == "function" ? {
		plugin: e,
		options: void 0
	} : e;
}
var qT = [J], JT, YT, XT, ZT = class {
	constructor(e, t) {
		this.manager = e, this.options = t, Z(this, YT, Y(JT, 8, this, !1)), Y(JT, 11, this), Z(this, XT, /* @__PURE__ */ new Set());
	}
	enable() {
		this.disabled = !1;
	}
	disable() {
		this.disabled = !0;
	}
	isDisabled() {
		return q(() => this.disabled);
	}
	configure(e) {
		this.options = e;
	}
	registerEffect(e) {
		let t = FC(e.bind(this));
		return VT(this, XT).add(t), t;
	}
	destroy() {
		VT(this, XT).forEach((e) => e());
	}
	static configure(e) {
		return WT(this, e);
	}
};
JT = PT(null), YT = /* @__PURE__ */ new WeakMap(), XT = /* @__PURE__ */ new WeakMap(), X(JT, 4, "disabled", qT, ZT, YT), RT(JT, ZT);
var QT = class extends ZT {}, $T, eE = class {
	constructor(e) {
		this.manager = e, this.instances = /* @__PURE__ */ new Map(), Z(this, $T, []);
	}
	get values() {
		return Array.from(this.instances.values());
	}
	set values(e) {
		let t = e.map(KT).reduce((e, t) => {
			let n = e.find(({ plugin: e }) => e === t.plugin);
			return n ? (n.options = t.options, e) : [...e, t];
		}, []), n = t.map(({ plugin: e }) => e);
		for (let e of VT(this, $T)) if (!n.includes(e)) {
			if (e.prototype instanceof QT) continue;
			this.unregister(e);
		}
		for (let { plugin: e, options: n } of t) this.register(e, n);
		HT(this, $T, n);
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
$T = /* @__PURE__ */ new WeakMap();
function tE(e, t) {
	return e.priority === t.priority ? e.type === t.type ? t.value - e.value : t.type - e.type : t.priority - e.priority;
}
var nE = [], rE, iE, aE = class extends ZT {
	constructor(e) {
		super(e), Z(this, rE), Z(this, iE), this.computeCollisions = this.computeCollisions.bind(this), HT(this, iE, TC(nE)), this.destroy = pw(() => {
			let e = this.computeCollisions(), t = q(() => this.manager.dragOperation.position.current);
			if (e !== nE) {
				let e = VT(this, rE);
				if (HT(this, rE, t), e && t.x == e.x && t.y == e.y) return;
			} else HT(this, rE, void 0);
			VT(this, iE).value = e;
		}, () => {
			let { dragOperation: e } = this.manager;
			e.status.initialized && this.forceUpdate();
		});
	}
	forceUpdate(e = !0) {
		q(() => {
			e ? VT(this, iE).value = this.computeCollisions() : HT(this, rE, void 0);
		});
	}
	computeCollisions(e, t) {
		let { registry: n, dragOperation: r } = this.manager, { source: i, shape: a, status: o } = r;
		if (!o.initialized || !a) return nE;
		let s = [], c = [];
		for (let a of e ?? n.droppables) {
			if (a.disabled || i && !a.accepts(i)) continue;
			let e = t ?? a.collisionDetector;
			if (!e) continue;
			c.push(a), a.shape;
			let n = q(() => e({
				droppable: a,
				dragOperation: r
			}));
			n && (a.collisionPriority != null && (n.priority = a.collisionPriority), s.push(n));
		}
		return c.length === 0 ? nE : (s.sort(tE), s);
	}
	get collisions() {
		return VT(this, iE).value;
	}
};
rE = /* @__PURE__ */ new WeakMap(), iE = /* @__PURE__ */ new WeakMap();
var oE, sE, cE = [J], lE, uE, dE, fE, pE, mE, hE;
sE = [J], oE = [J];
var gE = class e {
	constructor(e, t) {
		Z(this, fE, Y(dE, 8, this)), Y(dE, 11, this), Z(this, pE), Z(this, mE, Y(dE, 12, this)), Y(dE, 15, this), Z(this, hE, Y(dE, 16, this)), Y(dE, 19, this);
		let { effects: n, id: r, data: i = {}, disabled: a = !1, register: o = !0 } = e, s = r;
		HT(this, pE, TC(r)), this.manager = t, this.data = i, this.disabled = a, this.effects = () => [() => {
			let { id: e, manager: t } = this;
			if (e !== s) return s = e, t?.registry.register(this), () => t?.registry.unregister(this);
		}, ...n?.() ?? []], this.register = this.register.bind(this), this.unregister = this.unregister.bind(this), this.destroy = this.destroy.bind(this), t && o && queueMicrotask(this.register);
	}
	get id() {
		let t = VT(this, pE).value;
		return e.pendingIdChanges?.get(this) ?? t;
	}
	set id(t) {
		t !== (e.pendingIdChanges?.get(this) ?? VT(this, pE).peek()) && (e.pendingIdChanges || (e.pendingIdChanges = /* @__PURE__ */ new Map(), queueMicrotask(() => {
			var t;
			return UT(t = e, lE, uE).call(t);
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
dE = PT(null), lE = /* @__PURE__ */ new WeakSet(), uE = function() {
	let e = gE.pendingIdChanges;
	gE.pendingIdChanges = null, e && pC(() => {
		for (let [t, n] of e) VT(t, pE).value = n;
	});
}, fE = /* @__PURE__ */ new WeakMap(), pE = /* @__PURE__ */ new WeakMap(), mE = /* @__PURE__ */ new WeakMap(), hE = /* @__PURE__ */ new WeakMap(), X(dE, 4, "manager", cE, gE, fE), X(dE, 4, "data", sE, gE, mE), X(dE, 4, "disabled", oE, gE, hE), Z(gE, lE), RT(dE, gE), gE.pendingIdChanges = null;
var _E = gE, vE = class {
	constructor() {
		this.map = TC(/* @__PURE__ */ new Map()), this.cleanupFunctions = /* @__PURE__ */ new WeakMap(), this.register = (e, t) => {
			let n = this.map.peek(), r = n.get(e), i = () => this.unregister(e, t);
			if (r === t) return i;
			r && r.id === e && (this.cleanupFunctions.get(r)?.(), this.cleanupFunctions.delete(r));
			let a = new Map(n);
			for (let [r, i] of n) if (i === t && r !== e) {
				a.delete(r);
				break;
			}
			a.set(e, t), this.map.value = a;
			let o = pw(...t.effects());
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
}, yE, bE, xE, SE, CE, wE, TE, EE, DE, OE, kE, AE = class extends (TE = _E, wE = [J], CE = [J], SE = [J], xE = [dw], bE = [dw], yE = [dw], TE) {
	constructor(e, t) {
		var n = e, { modifiers: r, type: i, sensors: a, plugins: o, effects: s } = n, c = NT(n, [
			"modifiers",
			"type",
			"sensors",
			"plugins",
			"effects"
		]);
		super(jT(AT({}, c), { effects: () => [...s?.() ?? [], () => {
			let { manager: e, plugins: t } = this;
			if (e && t) for (let n of t) {
				let { plugin: t } = KT(n);
				e.registry.plugins.register(t);
			}
		}] }), t), Y(EE, 5, this), Z(this, DE, Y(EE, 8, this)), Y(EE, 11, this), Z(this, OE, Y(EE, 12, this)), Y(EE, 15, this), Z(this, kE, Y(EE, 16, this, this.isDragSource ? "dragging" : "idle")), Y(EE, 19, this), this.type = i, this.sensors = a, this.modifiers = r, this.alignment = c.alignment, this.plugins = o;
	}
	pluginConfig(e) {
		if (this.plugins) for (let t of this.plugins) {
			let n = KT(t);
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
EE = PT(TE), DE = /* @__PURE__ */ new WeakMap(), OE = /* @__PURE__ */ new WeakMap(), kE = /* @__PURE__ */ new WeakMap(), X(EE, 4, "type", wE, AE, DE), X(EE, 4, "modifiers", CE, AE, OE), X(EE, 4, "status", SE, AE, kE), X(EE, 2, "isDropping", xE, AE), X(EE, 2, "isDragging", bE, AE), X(EE, 2, "isDragSource", yE, AE), RT(EE, AE);
var jE, ME, NE, PE, FE, IE, LE, RE, zE, BE, VE, HE, UE, WE = class extends (LE = _E, IE = [J], FE = [J], PE = [J], NE = [J], ME = [J], jE = [dw], LE) {
	constructor(e, t) {
		var n = e, { accept: r, collisionDetector: i, collisionPriority: a, type: o } = n, s = NT(n, [
			"accept",
			"collisionDetector",
			"collisionPriority",
			"type"
		]);
		super(s, t), Y(RE, 5, this), Z(this, zE, Y(RE, 8, this)), Y(RE, 11, this), Z(this, BE, Y(RE, 12, this)), Y(RE, 15, this), Z(this, VE, Y(RE, 16, this)), Y(RE, 19, this), Z(this, HE, Y(RE, 20, this)), Y(RE, 23, this), Z(this, UE, Y(RE, 24, this)), Y(RE, 27, this), this.accept = r, this.collisionDetector = i, this.collisionPriority = a, this.type = o;
	}
	accepts(e) {
		let { accept: t } = this;
		return t ? typeof t == "function" ? t(e) : e.type ? Array.isArray(t) ? t.includes(e.type) : e.type === t : !1 : !0;
	}
	get isDropTarget() {
		return this.manager?.dragOperation.target?.id === this.id;
	}
};
RE = PT(LE), zE = /* @__PURE__ */ new WeakMap(), BE = /* @__PURE__ */ new WeakMap(), VE = /* @__PURE__ */ new WeakMap(), HE = /* @__PURE__ */ new WeakMap(), UE = /* @__PURE__ */ new WeakMap(), X(RE, 4, "accept", IE, WE, zE), X(RE, 4, "type", FE, WE, BE), X(RE, 4, "collisionDetector", PE, WE, VE), X(RE, 4, "collisionPriority", NE, WE, HE), X(RE, 4, "shape", ME, WE, UE), X(RE, 2, "isDropTarget", jE, WE), RT(RE, WE);
var GE = class {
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
}, KE = class extends GE {
	constructor(e) {
		super(), this.manager = e;
	}
	dispatch(e, t) {
		let n = [t, this.manager];
		super.dispatch(e, ...n);
	}
};
function qE(e, t = !0) {
	let n = !1;
	return jT(AT({}, e), {
		cancelable: t,
		get defaultPrevented() {
			return n;
		},
		preventDefault() {
			t && (n = !0);
		}
	});
}
var JE = class extends QT {
	constructor(e) {
		super(e);
		let t = (e, t) => e.map(({ id: e }) => e).join("") === t.map(({ id: e }) => e).join(""), n = [];
		this.destroy = pw(() => {
			let { dragOperation: t, collisionObserver: r } = e;
			t.status.initializing && (n = [], r.enable());
		}, () => {
			let { collisionObserver: r, monitor: i } = e, { collisions: a } = r;
			if (r.isDisabled() || _E.pendingIdChanges) return;
			let o = qE({ collisions: a });
			if (i.dispatch("collision", o), o.defaultPrevented || t(a, n)) return;
			n = a;
			let [s] = a;
			q(() => {
				s?.id !== e.dragOperation.target?.id && (r.disable(), e.actions.setDropTarget(s?.id).then(() => {
					r.enable();
				}));
			});
		});
	}
}, YE = /* @__PURE__ */ ((e) => (e[e.Lowest = 0] = "Lowest", e[e.Low = 1] = "Low", e[e.Normal = 2] = "Normal", e[e.High = 3] = "High", e[e.Highest = 4] = "Highest", e))(YE || {}), XE = /* @__PURE__ */ ((e) => (e[e.Collision = 0] = "Collision", e[e.ShapeIntersection = 1] = "ShapeIntersection", e[e.PointerIntersection = 2] = "PointerIntersection", e))(XE || {}), ZE, QE, $E, eD, tD, nD, rD, iD = [J], aD, oD;
rD = [dw], nD = [dw], tD = [dw], eD = [dw], $E = [dw], QE = [dw], ZE = [dw];
var sD = class {
	constructor() {
		Y(aD, 5, this), Z(this, oD, Y(aD, 8, this, "idle")), Y(aD, 11, this);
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
aD = PT(null), oD = /* @__PURE__ */ new WeakMap(), X(aD, 4, "value", iD, sD, oD), X(aD, 2, "current", rD, sD), X(aD, 2, "idle", nD, sD), X(aD, 2, "initializationPending", tD, sD), X(aD, 2, "initializing", eD, sD), X(aD, 2, "initialized", $E, sD), X(aD, 2, "dragging", QE, sD), X(aD, 2, "dropped", ZE, sD), RT(aD, sD);
var cD = class {
	constructor(e) {
		this.manager = e;
	}
	setDragSource(e) {
		let { dragOperation: t } = this.manager;
		t.sourceIdentifier = typeof e == "string" || typeof e == "number" ? e : e.id;
	}
	setDropTarget(e) {
		return q(() => {
			let { dragOperation: t } = this.manager, n = e ?? null;
			if (t.targetIdentifier === n) return Promise.resolve(!1);
			t.targetIdentifier = n;
			let r = qE({ operation: t.snapshot() });
			return t.status.dragging && this.manager.monitor.dispatch("dragover", r), this.manager.renderer.rendering.then(() => r.defaultPrevented);
		});
	}
	start(e) {
		return q(() => {
			let { dragOperation: t } = this.manager;
			if (e.source != null && this.setDragSource(e.source), !t.source) throw Error("Cannot start a drag operation without a drag source");
			if (!t.status.idle) throw Error("Cannot start a drag operation while another is active");
			let n = new AbortController(), { event: r, coordinates: i } = e;
			pC(() => {
				t.status.set("initialization-pending"), t.shape = null, t.canceled = !1, t.activatorEvent = r ?? null, t.position.reset(i);
			});
			let a = qE({ operation: t.snapshot() });
			return this.manager.monitor.dispatch("beforedragstart", a), a.defaultPrevented ? (t.reset(), n.abort(), n) : (t.status.set("initializing"), t.controller = n, this.manager.renderer.rendering.then(() => {
				if (n.signal.aborted) return;
				let { status: e } = t;
				e.current === "initializing" && pC(() => {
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
		return q(() => {
			let { dragOperation: t } = this.manager, { status: n, controller: r } = t;
			if (!n.dragging || !r || r.signal.aborted) return;
			let i = qE({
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
		return q(() => {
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
					let e = q(() => t.source?.status === "dropping"), r = () => {
						t.controller === n && (t.controller = void 0), t.reset();
					};
					if (e) {
						let { source: e } = t, n = FC(() => {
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
}, lD = class extends ZT {
	constructor(e, t) {
		super(e, t), this.manager = e, this.options = t;
	}
}, uD = class extends AbortController {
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
}, dD, fD = class {
	constructor(e) {
		this.options = e, Z(this, dD);
	}
	set controller(e) {
		HT(this, dD, e), e.signal.addEventListener("abort", () => this.abort());
	}
	activate(e) {
		var t;
		(t = VT(this, dD)) == null || t.activate(e);
	}
};
dD = /* @__PURE__ */ new WeakMap();
var pD = class extends ZT {
	constructor(e, t) {
		super(e, t), this.manager = e, this.options = t;
	}
	apply(e) {
		return e.transform;
	}
}, mD = class {
	constructor(e) {
		this.draggables = new vE(), this.droppables = new vE(), this.plugins = new eE(e), this.sensors = new eE(e), this.modifiers = new eE(e);
	}
	register(e, t) {
		if (e instanceof AE) return this.draggables.register(e.id, e);
		if (e instanceof WE) return this.droppables.register(e.id, e);
		if (e.prototype instanceof pD) return this.modifiers.register(e, t);
		if (e.prototype instanceof lD) return this.sensors.register(e, t);
		if (e.prototype instanceof ZT) return this.plugins.register(e, t);
		throw Error("Invalid instance type");
	}
	unregister(e) {
		if (e instanceof _E) return e instanceof AE ? this.draggables.unregister(e.id, e) : e instanceof WE ? this.droppables.unregister(e.id, e) : () => {};
		if (e.prototype instanceof pD) return this.modifiers.unregister(e);
		if (e.prototype instanceof lD) return this.sensors.unregister(e);
		if (e.prototype instanceof ZT) return this.plugins.unregister(e);
		throw Error("Invalid instance type");
	}
	destroy() {
		this.draggables.destroy(), this.droppables.destroy(), this.plugins.destroy(), this.sensors.destroy(), this.modifiers.destroy();
	}
}, hD, gD, _D, vD, yD, bD, xD, SD, CD = [dw], wD, TD, ED, DD, OD, kD, AD, jD, MD, ND;
SD = [J], xD = [J], bD = [J], yD = [J], vD = [J], _D = [dw], gD = [dw], hD = [dw];
var PD = class {
	constructor(e) {
		Y(DD, 5, this), Z(this, wD), Z(this, TD), Z(this, ED, new Pw(void 0, (e, t) => e && t ? e.equals(t) : e === t)), this.status = new sD(), Z(this, OD, Y(DD, 8, this, !1)), Y(DD, 11, this), Z(this, kD, Y(DD, 12, this, null)), Y(DD, 15, this), Z(this, AD, Y(DD, 16, this, null)), Y(DD, 19, this), Z(this, jD, Y(DD, 20, this, null)), Y(DD, 23, this), Z(this, MD, Y(DD, 24, this, [])), Y(DD, 27, this), this.position = new hT({
			x: 0,
			y: 0
		}), Z(this, ND, {
			x: 0,
			y: 0
		}), HT(this, wD, e);
	}
	get shape() {
		let { current: e, initial: t, previous: n } = VT(this, ED);
		return !e || !t ? null : {
			current: e,
			initial: t,
			previous: n
		};
	}
	set shape(e) {
		e ? VT(this, ED).current = e : VT(this, ED).reset();
	}
	get source() {
		let e = this.sourceIdentifier;
		if (e == null) return null;
		let t = VT(this, wD).registry.draggables.get(e);
		return t && HT(this, TD, t), t ?? VT(this, TD) ?? null;
	}
	get target() {
		let e = this.targetIdentifier;
		return e == null ? null : VT(this, wD).registry.droppables.get(e) ?? null;
	}
	get transform() {
		let { x: e, y: t } = this.position.delta, n = {
			x: e,
			y: t
		};
		for (let e of this.modifiers) n = e.apply(jT(AT({}, this.snapshot()), { transform: n }));
		return HT(this, ND, n), n;
	}
	snapshot() {
		return q(() => ({
			source: this.source,
			target: this.target,
			activatorEvent: this.activatorEvent,
			transform: VT(this, ND),
			shape: this.shape ? Fw(this.shape) : null,
			position: Fw(this.position),
			status: Fw(this.status),
			canceled: this.canceled
		}));
	}
	reset() {
		pC(() => {
			this.status.set("idle"), this.sourceIdentifier = null, this.targetIdentifier = null, VT(this, ED).reset(), this.position.reset({
				x: 0,
				y: 0
			}), HT(this, ND, {
				x: 0,
				y: 0
			}), this.modifiers = [];
		});
	}
};
DD = PT(null), wD = /* @__PURE__ */ new WeakMap(), TD = /* @__PURE__ */ new WeakMap(), ED = /* @__PURE__ */ new WeakMap(), OD = /* @__PURE__ */ new WeakMap(), kD = /* @__PURE__ */ new WeakMap(), AD = /* @__PURE__ */ new WeakMap(), jD = /* @__PURE__ */ new WeakMap(), MD = /* @__PURE__ */ new WeakMap(), ND = /* @__PURE__ */ new WeakMap(), X(DD, 2, "shape", CD, PD), X(DD, 4, "canceled", SD, PD, OD), X(DD, 4, "activatorEvent", xD, PD, kD), X(DD, 4, "sourceIdentifier", bD, PD, AD), X(DD, 4, "targetIdentifier", yD, PD, jD), X(DD, 4, "modifiers", vD, PD, MD), X(DD, 2, "source", _D, PD), X(DD, 2, "target", gD, PD), X(DD, 2, "transform", hD, PD), RT(DD, PD);
var FD = { get rendering() {
	return Promise.resolve();
} };
function ID(e, t) {
	return typeof e == "function" ? e(t) : e ?? t;
}
var LD = class {
	constructor(e) {
		this.destroy = () => {
			this.dragOperation.status.idle || this.actions.stop({ canceled: !0 }), this.dragOperation.modifiers.forEach((e) => e.destroy()), this.registry.destroy(), this.collisionObserver.destroy();
		};
		let t = e ?? {}, n = ID(t.plugins, []), r = ID(t.sensors, []), i = ID(t.modifiers, []), a = t.renderer ?? FD, o = new KE(this), s = new mD(this);
		this.registry = s, this.monitor = o, this.renderer = a, this.actions = new cD(this), this.dragOperation = new PD(this), this.collisionObserver = new aE(this), this.plugins = [JE, ...n], this.modifiers = i, this.sensors = r;
		let { destroy: c } = this, l = pw(() => {
			let e = q(() => this.dragOperation.modifiers), t = this.modifiers;
			for (let n of e) t.includes(n) || n.destroy();
			this.dragOperation.modifiers = (this.dragOperation.source?.modifiers)?.map((e) => {
				let { plugin: t, options: n } = KT(e);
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
}, RD = (e) => {
	throw TypeError(e);
}, zD = (e, t, n) => t.has(e) || RD("Cannot " + n), Q = (e, t, n) => (zD(e, t, "read from private field"), t.get(e)), BD = (e, t, n) => t.has(e) ? RD("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), VD = (e, t, n, r) => (zD(e, t, "write to private field"), t.set(e, n), n), HD = (e, t, n) => (zD(e, t, "access private method"), n);
function UD(e) {
	return e ? e instanceof KeyframeEffect || "getKeyframes" in e && typeof e.getKeyframes == "function" : !1;
}
function WD(e, t) {
	let n = e.getAnimations(), r = null;
	for (let e of n) {
		if (e.playState !== "running") continue;
		let { effect: n } = e, i = (UD(n) ? n.getKeyframes() : []).filter(t);
		i.length > 0 && (r = [i[i.length - 1], e]);
	}
	return r;
}
function GD(e) {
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
function KD(e) {
	let t = Object.prototype.toString.call(e);
	return t === "[object Window]" || t === "[object global]";
}
function qD(e) {
	return "nodeType" in e;
}
function JD(e) {
	return e ? KD(e) ? e : qD(e) ? "defaultView" in e ? e.defaultView ?? window : e.ownerDocument?.defaultView ?? window : window : window;
}
function YD(e) {
	let { Document: t } = JD(e);
	return e instanceof t || "nodeType" in e && e.nodeType === Node.DOCUMENT_NODE;
}
function XD(e) {
	return !e || KD(e) ? !1 : e instanceof JD(e).HTMLElement || "namespaceURI" in e && typeof e.namespaceURI == "string" && e.namespaceURI.endsWith("html");
}
function ZD(e) {
	return e instanceof JD(e).SVGElement || "namespaceURI" in e && typeof e.namespaceURI == "string" && e.namespaceURI.endsWith("svg");
}
function QD(e) {
	return e ? KD(e) ? e.document : qD(e) ? YD(e) ? e : XD(e) || ZD(e) ? e.ownerDocument : document : document : document;
}
function $D(e) {
	let { documentElement: t } = QD(e), n = JD(e).visualViewport, r = n?.width ?? t.clientWidth, i = n?.height ?? t.clientHeight, a = n?.offsetTop ?? 0, o = n?.offsetLeft ?? 0;
	return {
		top: a,
		left: o,
		right: o + r,
		bottom: a + i,
		width: r,
		height: i
	};
}
function eO(e, t) {
	if (tO(e) && e.open === !1) return !1;
	let { overflow: n, overflowX: r, overflowY: i } = getComputedStyle(e);
	return n === "visible" && r === "visible" && i === "visible";
}
function tO(e) {
	return e.tagName === "DETAILS";
}
function nO(e, t = e.getBoundingClientRect(), n = 0) {
	let r = t, { ownerDocument: i } = e, a = i.defaultView ?? window, o = e.parentElement;
	for (; o && o !== i.documentElement;) {
		if (!eO(o)) {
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
function rO(e) {
	return {
		x: e.clientX,
		y: e.clientY
	};
}
var iO = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
function aO(e = document, t = /* @__PURE__ */ new Set()) {
	if (t.has(e)) return [];
	t.add(e);
	let n = [e];
	for (let r of Array.from(e.querySelectorAll("iframe, frame"))) try {
		let e = r.contentDocument;
		e && !t.has(e) && n.push(...aO(e, t));
	} catch {}
	try {
		let r = e.defaultView;
		if (r && r !== window.top) {
			let i = r.parent;
			i && i.document && i.document !== e && n.push(...aO(i.document, t));
		}
	} catch {}
	return n;
}
function oO() {
	return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
function sO() {
	let e = oO() ? window.visualViewport : null;
	return {
		x: e?.offsetLeft ?? 0,
		y: e?.offsetTop ?? 0
	};
}
function cO(e) {
	return !e || !qD(e) ? !1 : e instanceof JD(e).ShadowRoot;
}
function lO(e) {
	if (e && qD(e)) {
		let t = e.getRootNode();
		if (cO(t) || t instanceof Document) return t;
	}
	return QD(e);
}
function uO(e) {
	return e.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function dO(e) {
	let t = "input, textarea, select, canvas, [contenteditable]", n = e.cloneNode(!0), r = Array.from(e.querySelectorAll(t));
	return Array.from(n.querySelectorAll(t)).forEach((e, t) => {
		let n = r[t];
		fO(e) && fO(n) && (e.type !== "file" && (e.value = n.value), e.type === "radio" && e.name && (e.name = `Cloned__${e.name}`)), pO(e) && pO(n) && n.width > 0 && n.height > 0 && e.getContext("2d")?.drawImage(n, 0, 0);
	}), n;
}
function fO(e) {
	return "value" in e;
}
function pO(e) {
	return e.tagName === "CANVAS";
}
function mO(e, { x: t, y: n }) {
	let r = e.elementFromPoint(t, n);
	if (hO(r)) {
		let { contentDocument: e } = r;
		if (e) {
			let { left: i, top: a } = r.getBoundingClientRect();
			return mO(e, {
				x: t - i,
				y: n - a
			});
		}
	}
	return r;
}
function hO(e) {
	return e?.tagName === "IFRAME";
}
var gO = /* @__PURE__ */ new WeakMap();
function _O(e) {
	return e.closest("\n    input:not([disabled]),\n    select:not([disabled]),\n    textarea:not([disabled]),\n    button:not([disabled]),\n    a[href],\n    [contenteditable]:not([contenteditable=\"false\"])\n  ");
}
var vO = class {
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
function yO(e) {
	let t = e?.ownerDocument.defaultView;
	if (t && t.self !== t.parent) return t.frameElement;
}
function bO(e) {
	let t = /* @__PURE__ */ new Set(), n = yO(e);
	for (; n;) t.add(n), n = yO(n);
	return t;
}
function xO(e, t) {
	let n = setTimeout(e, t);
	return () => clearTimeout(n);
}
function SO(e, t) {
	let n = () => performance.now(), r, i;
	return function(...a) {
		let o = this;
		i ? (r?.(), r = xO(() => {
			e.apply(o, a), i = n();
		}, t - (n() - i))) : (e.apply(o, a), i = n());
	};
}
function CO(e, t) {
	return e === t ? !0 : !e || !t ? !1 : e.top == t.top && e.left == t.left && e.right == t.right && e.bottom == t.bottom;
}
function wO(e, t = e.getBoundingClientRect()) {
	let { width: n, height: r } = nO(e, t);
	return n > 0 && r > 0;
}
var TO = typeof ResizeObserver < "u" ? ResizeObserver : class {
	observe() {}
	unobserve() {}
	disconnect() {}
}, EO, DO = class extends TO {
	constructor(e) {
		super((t) => {
			Q(this, EO) ? e(t, this) : VD(this, EO, !0);
		}), BD(this, EO, !1);
	}
};
EO = /* @__PURE__ */ new WeakMap();
var OO = Array.from({ length: 100 }, (e, t) => t / 100), kO = 75, AO, jO, MO, NO, PO, FO, IO, LO, RO, zO, BO, VO = class {
	constructor(e, t, n = {
		debug: !1,
		skipInitial: !1
	}) {
		this.element = e, this.callback = t, BD(this, RO), this.disconnect = () => {
			var e, t, n;
			VD(this, IO, !0), (e = Q(this, MO)) == null || e.disconnect(), (t = Q(this, NO)) == null || t.disconnect(), Q(this, PO).disconnect(), (n = Q(this, FO)) == null || n.remove();
		}, BD(this, AO, !0), BD(this, jO), BD(this, MO), BD(this, NO), BD(this, PO), BD(this, FO), BD(this, IO, !1), BD(this, LO, SO(() => {
			var e;
			let { element: t } = this;
			if ((e = Q(this, NO)) == null || e.disconnect(), Q(this, IO) || !Q(this, AO) || !t.isConnected) return;
			let n = t.ownerDocument ?? document, { innerHeight: r, innerWidth: i } = n.defaultView ?? window, a = t.getBoundingClientRect(), { top: o, left: s, bottom: c, right: l } = nO(t, a), u = -Math.floor(o), d = -Math.floor(s), f = `${u}px ${-Math.floor(i - l)}px ${-Math.floor(r - c)}px ${d}px`;
			this.boundingClientRect = a, VD(this, NO, new IntersectionObserver((e) => {
				let [n] = e, { intersectionRect: r } = n;
				(n.intersectionRatio === 1 ? cT.intersectionRatio(r, nO(t)) : n.intersectionRatio) !== 1 && Q(this, LO).call(this);
			}, {
				threshold: OO,
				rootMargin: f,
				root: n
			})), Q(this, NO).observe(t), HD(this, RO, zO).call(this);
		}, kO)), this.boundingClientRect = e.getBoundingClientRect(), VD(this, AO, wO(e, this.boundingClientRect));
		let r = !0;
		this.callback = (e) => {
			r && (r = !1, n.skipInitial) || t(e);
		};
		let i = e.ownerDocument;
		n?.debug && (VD(this, FO, document.createElement("div")), Q(this, FO).style.background = "rgba(0,0,0,0.15)", Q(this, FO).style.position = "fixed", Q(this, FO).style.pointerEvents = "none", i.body.appendChild(Q(this, FO))), VD(this, PO, new IntersectionObserver((t) => {
			var n, r;
			let { boundingClientRect: i, isIntersecting: a } = t[t.length - 1], { width: o, height: s } = i, c = Q(this, AO);
			VD(this, AO, a), (o || s) && (c && !a ? ((n = Q(this, NO)) == null || n.disconnect(), this.callback(null), (r = Q(this, MO)) == null || r.disconnect(), VD(this, MO, void 0), Q(this, FO) && (Q(this, FO).style.visibility = "hidden")) : Q(this, LO).call(this), a && !Q(this, MO) && (VD(this, MO, new DO(Q(this, LO))), Q(this, MO).observe(e)));
		}, {
			threshold: OO,
			root: i
		})), Q(this, AO) && !n.skipInitial && this.callback(this.boundingClientRect), Q(this, PO).observe(e);
	}
};
AO = /* @__PURE__ */ new WeakMap(), jO = /* @__PURE__ */ new WeakMap(), MO = /* @__PURE__ */ new WeakMap(), NO = /* @__PURE__ */ new WeakMap(), PO = /* @__PURE__ */ new WeakMap(), FO = /* @__PURE__ */ new WeakMap(), IO = /* @__PURE__ */ new WeakMap(), LO = /* @__PURE__ */ new WeakMap(), RO = /* @__PURE__ */ new WeakSet(), zO = function() {
	Q(this, IO) || (HD(this, RO, BO).call(this), CO(this.boundingClientRect, Q(this, jO)) || (this.callback(this.boundingClientRect), VD(this, jO, this.boundingClientRect)));
}, BO = function() {
	if (Q(this, FO)) {
		let { top: e, left: t, width: n, height: r } = nO(this.element);
		Q(this, FO).style.overflow = "hidden", Q(this, FO).style.visibility = "visible", Q(this, FO).style.top = `${Math.floor(e)}px`, Q(this, FO).style.left = `${Math.floor(t)}px`, Q(this, FO).style.width = `${Math.floor(n)}px`, Q(this, FO).style.height = `${Math.floor(r)}px`;
	}
};
var HO = /* @__PURE__ */ new WeakMap(), UO = /* @__PURE__ */ new WeakMap();
function WO(e, t) {
	let n = HO.get(e);
	return n ||= {
		disconnect: new VO(e, (t) => {
			let n = HO.get(e);
			n && n.callbacks.forEach((e) => e(t));
		}, { skipInitial: !0 }).disconnect,
		callbacks: /* @__PURE__ */ new Set()
	}, n.callbacks.add(t), HO.set(e, n), () => {
		n.callbacks.delete(t), n.callbacks.size === 0 && (HO.delete(e), n.disconnect());
	};
}
function GO(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e) {
		let e = WO(r, t);
		n.add(e);
	}
	return () => n.forEach((e) => e());
}
function KO(e, t) {
	let n = e.ownerDocument;
	if (!UO.has(n)) {
		let e = new AbortController(), t = /* @__PURE__ */ new Set();
		document.addEventListener("scroll", (e) => t.forEach((t) => t(e)), {
			capture: !0,
			passive: !0,
			signal: e.signal
		}), UO.set(n, {
			disconnect: () => e.abort(),
			listeners: t
		});
	}
	let { listeners: r, disconnect: i } = UO.get(n) ?? {};
	return !r || !i ? () => {} : (r.add(t), () => {
		r.delete(t), r.size === 0 && (i(), UO.delete(n));
	});
}
var qO, JO, YO, XO, ZO = class {
	constructor(e, t, n) {
		this.callback = t, BD(this, qO), BD(this, JO, !1), BD(this, YO), BD(this, XO, SO((e) => {
			if (!Q(this, JO) && e.target && "contains" in e.target && typeof e.target.contains == "function") {
				for (let t of Q(this, YO)) if (e.target.contains(t)) {
					this.callback(Q(this, qO).boundingClientRect);
					break;
				}
			}
		}, kO));
		let r = bO(e), i = GO(r, t), a = KO(e, Q(this, XO));
		VD(this, YO, r), VD(this, qO, new VO(e, t, n)), this.disconnect = () => {
			Q(this, JO) || (VD(this, JO, !0), i(), a(), Q(this, qO).disconnect());
		};
	}
};
qO = /* @__PURE__ */ new WeakMap(), JO = /* @__PURE__ */ new WeakMap(), YO = /* @__PURE__ */ new WeakMap(), XO = /* @__PURE__ */ new WeakMap();
function QO(e) {
	return "showPopover" in e && "hidePopover" in e && typeof e.showPopover == "function" && typeof e.hidePopover == "function";
}
function $O(e) {
	try {
		QO(e) && e.isConnected && e.hasAttribute("popover") && !e.matches(":popover-open") && e.showPopover();
	} catch {}
}
var ek = class {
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
}, tk = new ek((e) => {
	typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : e();
}), nk = new ek((e) => setTimeout(e, 50)), rk = /* @__PURE__ */ new Map(), ik = rk.clear.bind(rk);
function ak(e, t = !1) {
	if (!t) return ok(e);
	let n = rk.get(e);
	return n || (n = ok(e), rk.set(e, n), nk.schedule(ik), n);
}
function ok(e) {
	return JD(e).getComputedStyle(e);
}
function sk(e) {
	return !iO || !e ? !1 : e === QD(e).scrollingElement;
}
function ck(e) {
	let t = JD(e), n = sk(e), r = n ? $D(e) : GD(e), i = t.visualViewport, a = n ? {
		height: i?.height ?? t.innerHeight,
		width: i?.width ?? t.innerWidth
	} : {
		height: e.clientHeight,
		width: e.clientWidth
	}, o = e.scrollWidth - a.width, s = ak(e, !0), c = n ? s.direction === "rtl" : lk(s), l = {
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
function lk(e) {
	let { direction: t, display: n, writingMode: r } = e, i = r === "vertical-lr" || r === "vertical-rl" || r === "sideways-lr" || r === "sideways-rl", a = i ? r === "vertical-rl" || r === "sideways-rl" : t === "rtl";
	if (n !== "flex" && n !== "inline-flex") return a;
	let { flexDirection: o, flexWrap: s } = e, c = o === "row" || o === "row-reverse";
	return a !== ((i ? !c : c) ? o === "row-reverse" || o === "column-reverse" : s === "wrap-reverse");
}
function uk(e, t, n = ck(e)) {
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
function dk(e, t = ak(e, !0)) {
	return t.position === "fixed" || t.position === "sticky";
}
function fk(e, t = ak(e, !0)) {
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
var pk = {
	excludeElement: !0,
	escapeShadowDOM: !0
};
function mk(e, t = pk) {
	let { limit: n, excludeElement: r, escapeShadowDOM: i } = t, a = /* @__PURE__ */ new Set();
	function o(t) {
		if (n != null && a.size >= n || !t) return a;
		if (YD(t) && t.scrollingElement != null && !a.has(t.scrollingElement)) return a.add(t.scrollingElement), a;
		if (i && cO(t)) return o(t.host);
		if (!XD(t)) return ZD(t) ? o(t.parentElement) : a;
		if (a.has(t)) return a;
		let s = ak(t, !0);
		if (r && t === e || fk(t, s) && a.add(t), dk(t, s)) {
			let { scrollingElement: e } = t.ownerDocument;
			return e && a.add(e), a;
		}
		return o(t.parentNode);
	}
	return e ? o(e) : a;
}
function hk(e, t = window.frameElement) {
	let n = {
		x: 0,
		y: 0,
		scaleX: 1,
		scaleY: 1
	};
	if (!e) return n;
	let r = yO(e);
	for (; r;) {
		if (r === t) return n;
		let e = GD(r), { x: i, y: a } = gk(r, e);
		n.x += e.left, n.y += e.top, n.scaleX *= i, n.scaleY *= a, r = yO(r);
	}
	return n;
}
function gk(e, t = GD(e)) {
	let n = Math.round(t.width), r = Math.round(t.height);
	if (XD(e)) return {
		x: n / e.offsetWidth,
		y: r / e.offsetHeight
	};
	let i = ak(e, !0);
	return {
		x: (parseFloat(i.width) || n) / n,
		y: (parseFloat(i.height) || r) / r
	};
}
function _k(e) {
	if (!e || e === "none") return null;
	let t = e.split(" "), n = parseFloat(t[0]), r = parseFloat(t[1]);
	return isNaN(n) && isNaN(r) ? null : {
		x: isNaN(n) ? r : n,
		y: isNaN(r) ? n : r
	};
}
function vk(e) {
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
function yk(e) {
	let { scale: t, transform: n, translate: r } = e, i = _k(t), a = vk(r), o = bk(n);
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
function bk(e) {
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
var xk = /* @__PURE__ */ ((e) => (e[e.Idle = 0] = "Idle", e[e.Forward = 1] = "Forward", e[e.Reverse = -1] = "Reverse", e))(xk || {}), Sk = {
	x: .2,
	y: .2
}, Ck = {
	x: 10,
	y: 10
};
function wk(e, t, n, r = 25, i = Sk, a = Ck, o = ck(e)) {
	let { x: s, y: c } = t, { rect: l, isTop: u, isBottom: d, isLeft: f, isRight: p } = o, m = hk(e), h = yk(ak(e, !0)), g = h !== null && h?.scaleX < 0, _ = h !== null && h?.scaleY < 0, v = new cT(l.left * m.scaleX + m.x, l.top * m.scaleY + m.y, l.width * m.scaleX, l.height * m.scaleY), y = {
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
function Tk(e, { block: t = "nearest", inline: n = "nearest" } = {}) {
	if (!XD(e)) return;
	let r = mk(e), i = [];
	for (let a of r) {
		if (!XD(a)) continue;
		let { top: r, left: o } = Dk(e, a), s = r, c = o;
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
function Ek(e) {
	let t = 0, n = 0, r = e;
	for (; r;) {
		t += r.offsetTop, n += r.offsetLeft;
		let e = r.offsetParent;
		if (!XD(e)) break;
		t += e.clientTop, n += e.clientLeft, r = e;
	}
	return {
		top: t,
		left: n
	};
}
function Dk(e, t) {
	let n = Ek(e), r = Ek(t);
	return {
		top: n.top - r.top - t.clientTop,
		left: n.left - r.left - t.clientLeft
	};
}
function Ok(e, t, n) {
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
function kk(e, t, n) {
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
function Ak({ element: e, keyframes: t, options: n }) {
	return e.animate(t, n).finished;
}
var jk = new ek((e) => setTimeout(e, 0)), Mk = /* @__PURE__ */ new Map(), Nk = Mk.clear.bind(Mk);
function Pk(e) {
	let t = e.ownerDocument, n = Mk.get(t);
	if (n) return n;
	n = t.getAnimations(), Mk.set(t, n), jk.schedule(Nk);
	let r = n.filter((t) => UD(t.effect) && t.effect.target === e);
	return Mk.set(e, r), n;
}
function Fk(e, t) {
	let n = Pk(e).filter((e) => {
		if (UD(e.effect)) {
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
var Ik = class extends cT {
	constructor(e, t = {}) {
		let { frameTransform: n = hk(e), ignoreTransforms: r, getBoundingClientRect: i = GD } = t, a = Fk(e, {
			properties: [
				"transform",
				"translate",
				"scale",
				"width",
				"height"
			],
			isValidTarget: (t) => (t !== e || oO()) && t.contains(e)
		}), o = i(e), { top: s, left: c, width: l, height: u } = o, d, f = ak(e), p = yk(f), m = {
			x: p?.scaleX ?? 1,
			y: p?.scaleY ?? 1
		}, h = Lk(e, f);
		a?.(), p && (d = kk(o, p, f.transformOrigin), (r || h) && (s = d.top, c = d.left, l = d.width, u = d.height));
		let g = {
			width: d?.width ?? l,
			height: d?.height ?? u
		};
		if (h && !r && d) {
			let e = Ok(d, h, f.transformOrigin);
			s = e.top, c = e.left, l = e.width, u = e.height, m.x = h.scaleX, m.y = h.scaleY;
		}
		n && (r || (c *= n.scaleX, l *= n.scaleX, s *= n.scaleY, u *= n.scaleY), c += n.x, s += n.y), super(c, s, l, u), this.scale = m, this.intrinsicWidth = g.width, this.intrinsicHeight = g.height;
	}
};
function Lk(e, t) {
	let n = e.getAnimations();
	if (!n.length) return null;
	let r, i, a, o = !1;
	for (let e of n) {
		if (e.playState !== "running") continue;
		let t = UD(e.effect) ? e.effect.getKeyframes() : [], n = t[t.length - 1];
		if (!n) continue;
		let { transform: s, translate: c, scale: l } = n;
		typeof s == "string" && s && (r = s, o = !0), typeof c == "string" && c && (i = c, o = !0), typeof l == "string" && l && (a = l, o = !0);
	}
	return o ? yk({
		transform: r ?? t.transform,
		translate: i ?? t.translate,
		scale: a ?? t.scale
	}) : null;
}
function Rk(e) {
	return "style" in e && typeof e.style == "object" && e.style !== null && "setProperty" in e.style && "removeProperty" in e.style && typeof e.style.setProperty == "function" && typeof e.style.removeProperty == "function";
}
var zk = class {
	constructor(e) {
		this.element = e, this.initial = /* @__PURE__ */ new Map();
	}
	set(e, t = "") {
		let { element: n } = this;
		if (Rk(n)) for (let [r, i] of Object.entries(e)) {
			let e = `${t}${r}`;
			this.initial.has(e) || this.initial.set(e, n.style.getPropertyValue(e)), n.style.setProperty(e, typeof i == "string" ? i : `${i}px`);
		}
	}
	remove(e, t = "") {
		let { element: n } = this;
		if (Rk(n)) for (let r of e) {
			let e = `${t}${r}`;
			n.style.removeProperty(e);
		}
	}
	reset() {
		let { element: e } = this;
		if (Rk(e)) {
			for (let [t, n] of this.initial) e.style.setProperty(t, n);
			e.getAttribute("style") === "" && e.removeAttribute("style");
		}
	}
};
function Bk(e) {
	return e ? e instanceof JD(e).Element || qD(e) && e.nodeType === Node.ELEMENT_NODE : !1;
}
function Vk(e) {
	if (!e) return !1;
	let { KeyboardEvent: t } = JD(e.target);
	return e instanceof t;
}
function Hk(e) {
	if (!e) return !1;
	let { PointerEvent: t } = JD(e.target);
	return e instanceof t;
}
function Uk(e) {
	if (!Bk(e)) return !1;
	let { tagName: t } = e;
	return t === "INPUT" || t === "TEXTAREA" || Wk(e);
}
function Wk(e) {
	return e.hasAttribute("contenteditable") && e.getAttribute("contenteditable") !== "false";
}
var Gk = {};
function Kk(e) {
	let t = Gk[e] == null ? 0 : Gk[e] + 1;
	return Gk[e] = t, `${e}-${t}`;
}
// ../../node_modules/.pnpm/@dnd-kit+collision@0.5.3/node_modules/@dnd-kit/collision/dist/index.js
var qk = ({ dragOperation: e, droppable: t }) => {
	let n = e.position.current;
	if (!n) return null;
	let { id: r } = t;
	return t.shape && t.shape.containsPoint(n) ? {
		id: r,
		value: 1 / sT.distance(t.shape.center, n),
		type: XE.PointerIntersection,
		priority: YE.High
	} : null;
}, Jk = ({ dragOperation: e, droppable: t }) => {
	let { shape: n } = e;
	if (!t.shape || !n?.current) return null;
	let r = n.current.intersectionArea(t.shape);
	if (r) {
		let { position: i } = e, a = sT.distance(t.shape.center, i.current), o = r / (n.current.area + t.shape.area - r) / a;
		return {
			id: t.id,
			value: o,
			type: XE.ShapeIntersection,
			priority: YE.Normal
		};
	}
	return null;
}, Yk = (e) => qk(e) ?? Jk(e), Xk = Object.create, Zk = Object.defineProperty, Qk = Object.defineProperties, $k = Object.getOwnPropertyDescriptor, eA = Object.getOwnPropertyDescriptors, tA = Object.getOwnPropertySymbols, nA = Object.prototype.hasOwnProperty, rA = Object.prototype.propertyIsEnumerable, iA = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), aA = (e) => {
	throw TypeError(e);
}, oA = (e, t, n) => t in e ? Zk(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, sA = (e, t) => {
	for (var n in t ||= {}) nA.call(t, n) && oA(e, n, t[n]);
	if (tA) for (var n of tA(t)) rA.call(t, n) && oA(e, n, t[n]);
	return e;
}, cA = (e, t) => Qk(e, eA(t)), lA = (e, t) => Zk(e, "name", {
	value: t,
	configurable: !0
}), uA = (e, t) => {
	var n = {};
	for (var r in e) nA.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && tA) for (var r of tA(e)) t.indexOf(r) < 0 && rA.call(e, r) && (n[r] = e[r]);
	return n;
}, dA = (e) => [
	,
	,
	,
	Xk(e?.[iA("metadata")] ?? null)
], fA = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], pA = (e) => e !== void 0 && typeof e != "function" ? aA("Function expected") : e, mA = (e, t, n, r, i) => ({
	kind: fA[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? aA("Already initialized") : i.push(pA(e || null))
}), hA = (e, t) => oA(t, iA("metadata"), e[3]), gA = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, _A = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = fA[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && $k(d < 4 ? i : {
		get [n]() {
			return $(this, a);
		},
		set [n](e) {
			return xA(this, a, e);
		}
	}, n));
	d ? p && d < 4 && lA(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : lA(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = mA(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => yA(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? $ : SA)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => xA(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? pA(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? aA("Object expected") : (pA(o = s.get) && (v.get = o), pA(o = s.set) && (v.set = o), pA(o = s.init) && g.unshift(o));
	return d || hA(e, i), v && Zk(i, n, v), p ? d ^ 4 ? a : v : i;
}, vA = (e, t, n) => t.has(e) || aA("Cannot " + n), yA = (e, t) => Object(t) === t ? e.has(t) : aA("Cannot use the \"in\" operator on this value"), $ = (e, t, n) => (vA(e, t, "read from private field"), n ? n.call(e) : t.get(e)), bA = (e, t, n) => t.has(e) ? aA("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), xA = (e, t, n, r) => (vA(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), SA = (e, t, n) => (vA(e, t, "access private method"), n), CA = {
	role: "button",
	roleDescription: "draggable"
}, wA = "dnd-kit-description", TA = "dnd-kit-announcement", EA = { draggable: "To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel." }, DA = {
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
function OA(e) {
	let t = e.tagName.toLowerCase();
	return [
		"input",
		"select",
		"textarea",
		"a",
		"button"
	].includes(t);
}
function kA(e) {
	return (e.getAttribute("role") ?? "button") === "button";
}
function AA(e, t) {
	let n = document.createElement("div");
	return n.id = e, n.style.setProperty("display", "none"), n.textContent = t, n;
}
function jA(e) {
	let t = document.createElement("div");
	return t.id = e, t.setAttribute("role", "status"), t.setAttribute("aria-live", "polite"), t.setAttribute("aria-atomic", "true"), t.style.setProperty("position", "fixed"), t.style.setProperty("width", "1px"), t.style.setProperty("height", "1px"), t.style.setProperty("margin", "-1px"), t.style.setProperty("border", "0"), t.style.setProperty("padding", "0"), t.style.setProperty("overflow", "hidden"), t.style.setProperty("clip", "rect(0 0 0 0)"), t.style.setProperty("clip-path", "inset(100%)"), t.style.setProperty("white-space", "nowrap"), t;
}
var MA = ["dragover", "dragmove"], NA = class extends ZT {
	constructor(e, t) {
		super(e);
		let { id: n, idPrefix: { description: r = wA, announcement: i = TA } = {}, announcements: a = DA, screenReaderInstructions: o = EA, debounce: s = 500 } = t ?? {}, c = n ? `${r}-${n}` : Kk(r), l = n ? `${i}-${n}` : Kk(i), u, d, f, p, m = (e = p) => {
			f && e && f?.nodeValue !== e && (f.nodeValue = e);
		}, h = () => tk.schedule(m), g = PA(h, s), _ = Object.entries(a).map(([e, t]) => this.manager.monitor.addEventListener(e, (n, r) => {
			let i = f;
			if (!i) return;
			let a = t?.(n, r);
			a && i.nodeValue !== a && (p = a, MA.includes(e) ? g() : (h(), g.cancel()));
		})), v = () => {
			let e = [];
			u?.isConnected || (u = AA(c, o.draggable), e.push(u)), d?.isConnected || (d = jA(l), f = document.createTextNode(""), d.appendChild(f), e.push(d)), e.length > 0 && document.body.append(...e);
		}, y = /* @__PURE__ */ new Set();
		function b() {
			for (let e of y) e();
		}
		this.registerEffect(() => {
			y.clear();
			for (let e of this.manager.registry.draggables.value) {
				let t = e.handle ?? e.element;
				if (t) {
					u && d || y.add(v), OA(t) && !oO() || t.hasAttribute("tabindex") || y.add(() => t.setAttribute("tabindex", "0")), !t.hasAttribute("role") && t.tagName.toLowerCase() !== "button" && y.add(() => t.setAttribute("role", CA.role)), t.hasAttribute("aria-roledescription") || y.add(() => t.setAttribute("aria-roledescription", CA.roleDescription)), t.hasAttribute("aria-describedby") || y.add(() => t.setAttribute("aria-describedby", c));
					let n = kA(t) ? ["aria-pressed", "aria-grabbed"] : ["aria-grabbed"];
					for (let r of n) {
						let n = String(e.isDragging);
						t.getAttribute(r) !== n && y.add(() => t.setAttribute(r, n));
					}
					let r = String(e.disabled);
					t.getAttribute("aria-disabled") !== r && y.add(() => t.setAttribute("aria-disabled", r));
				}
			}
			y.size > 0 && tk.schedule(b);
		}), this.destroy = () => {
			super.destroy(), u?.remove(), d?.remove(), _.forEach((e) => e());
		};
	}
};
function PA(e, t) {
	let n, r = () => {
		clearTimeout(n), n = setTimeout(e, t);
	};
	return r.cancel = () => clearTimeout(n), r;
}
var FA = /* @__PURE__ */ new Map();
function IA(e) {
	return cO(e) ? e.host.isConnected : e.defaultView != null;
}
var LA, RA, zA, BA, VA, HA, UA, WA, GA, KA, qA, JA, YA, XA, ZA, QA, $A = class extends (HA = QT, VA = [J], BA = [J], zA = [dw], RA = [dw], LA = [dw], HA) {
	constructor(e, t) {
		super(e, t), gA(UA, 5, this), bA(this, JA), bA(this, WA, gA(UA, 8, this, /* @__PURE__ */ new Map())), gA(UA, 11, this), bA(this, GA, gA(UA, 12, this, /* @__PURE__ */ new Set())), gA(UA, 15, this), bA(this, KA, /* @__PURE__ */ new Set()), bA(this, qA, /* @__PURE__ */ new Map()), this.registerEffect(SA(this, JA, YA));
	}
	register(e, t) {
		return q(() => {
			let n = new Map(this.registeredRules);
			n.set(e, t?.retain ?? !1), this.registeredRules = n;
		}), () => {
			q(() => {
				let t = new Map(this.registeredRules);
				t.delete(e), this.registeredRules = t;
			});
		};
	}
	addRoot(e) {
		return q(() => {
			let t = new Set(this.additionalRoots);
			t.add(e), this.additionalRoots = t;
		}), () => {
			q(() => {
				let t = new Set(this.additionalRoots);
				t.delete(e), this.additionalRoots = t;
			});
		};
	}
	get sourceRoot() {
		let { source: e } = this.manager.dragOperation;
		return lO(e?.element ?? null);
	}
	get targetRoot() {
		let { target: e } = this.manager.dragOperation;
		return lO(e?.element ?? null);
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
		for (let e of $(this, qA).values()) for (let t of e.values()) t();
		$(this, qA).clear(), $(this, KA).clear(), super.destroy();
	}
};
UA = dA(HA), WA = /* @__PURE__ */ new WeakMap(), GA = /* @__PURE__ */ new WeakMap(), KA = /* @__PURE__ */ new WeakMap(), qA = /* @__PURE__ */ new WeakMap(), JA = /* @__PURE__ */ new WeakSet(), YA = function() {
	let { roots: e, registeredRules: t } = this;
	for (let t of e) $(this, KA).add(t);
	let n = /* @__PURE__ */ new Map();
	for (let r of $(this, KA)) {
		let i = e.has(r);
		if (!i && !IA(r)) $(this, KA).delete(r);
		else for (let [e, a] of t) {
			if (!i && !a) continue;
			let t = n.get(r);
			t || (t = /* @__PURE__ */ new Set(), n.set(r, t)), t.add(e);
		}
	}
	for (let [e, t] of $(this, qA)) {
		let r = n.get(e);
		for (let [e, n] of t) r?.has(e) || (n(), t.delete(e));
		t.size === 0 && $(this, qA).delete(e);
	}
	for (let [e, t] of n) {
		let n = $(this, qA).get(e);
		n || (n = /* @__PURE__ */ new Map(), $(this, qA).set(e, n));
		for (let r of t) n.has(r) || n.set(r, SA(this, JA, XA).call(this, e, r));
	}
}, XA = function(e, t) {
	let n = FA.get(e);
	n || (n = /* @__PURE__ */ new Map(), FA.set(e, n));
	let r = n.get(t);
	if (!r) {
		let i = YD(e) ? SA(this, JA, ZA).call(this, e, n, t) : SA(this, JA, QA).call(this, e, n, t);
		if (!i) return () => {};
		r = i, n.set(t, r);
	}
	r.refCount++;
	let i = !1;
	return () => {
		i || (i = !0, r.refCount--, r.refCount === 0 && r.cleanup());
	};
}, ZA = function(e, t, n) {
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
			a.disconnect(), r.remove(), t.delete(n), t.size === 0 && FA.delete(e);
		}
	};
}, QA = function(e, t, n) {
	!("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets)) && process.env.NODE_ENV !== "production" && console.error("Cannot inject styles: This browser doesn't support adoptedStyleSheets");
	let { CSSStyleSheet: r } = e.ownerDocument.defaultView ?? {};
	if (!r) return process.env.NODE_ENV !== "production" && console.error("Cannot inject styles: CSSStyleSheet constructor not available"), null;
	let i = new r();
	return i.replaceSync(n), e.adoptedStyleSheets.push(i), {
		refCount: 0,
		cleanup: () => {
			if (cO(e) && e.host?.isConnected) {
				let t = e.adoptedStyleSheets.indexOf(i);
				t !== -1 && e.adoptedStyleSheets.splice(t, 1);
			}
			t.delete(n), t.size === 0 && FA.delete(e);
		}
	};
}, _A(UA, 4, "registeredRules", VA, $A, WA), _A(UA, 4, "additionalRoots", BA, $A, GA), _A(UA, 2, "sourceRoot", zA, $A), _A(UA, 2, "targetRoot", RA, $A), _A(UA, 2, "roots", LA, $A), hA(UA, $A), $A.configure = GT($A);
var ej = $A, tj = class extends ZT {
	constructor(e, t) {
		super(e, t), this.manager = e;
		let { cursor: n = "grabbing" } = t ?? {}, r = e.registry.plugins.get(ej)?.register(`* { cursor: ${n} !important; }`);
		if (r) {
			let e = this.destroy.bind(this);
			this.destroy = () => {
				r(), e();
			};
		}
	}
}, nj = "data-dnd-", rj = `${nj}dropping`, ij = "--dnd-", aj = `${nj}dragging`, oj = `${nj}placeholder`, sj = [
	aj,
	oj,
	"popover",
	"aria-pressed",
	"aria-grabbing"
], cj = ["view-transition-name"], lj = `
  :is(:root,:host) [${aj}] {
    position: fixed !important;
    pointer-events: none !important;
    touch-action: none;
    z-index: calc(infinity);
    will-change: translate;
    top: var(${ij}top, 0px) !important;
    left: var(${ij}left, 0px) !important;
    right: unset !important;
    bottom: unset !important;
    width: var(${ij}width, auto);
    max-width: var(${ij}width, auto);
    height: var(${ij}height, auto);
    max-height: var(${ij}height, auto);
    transform: var(${ij}transform, none) !important;
    transition: var(${ij}transition) !important;
  }

  :is(:root,:host) [${oj}] {
    transition: none;
  }

  :is(:root,:host) [${oj}='hidden'] {
    visibility: hidden;
  }

  [${aj}] * {
    pointer-events: none !important;
  }

  [${aj}]:not([${rj}]) {
    translate: var(${ij}translate) !important;
  }

  [${aj}][style*='${ij}scale'] {
    scale: var(${ij}scale) !important;
    transform-origin: var(${ij}transform-origin) !important;
  }

  @layer dnd-kit {
    :where([${aj}][popover]) {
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
  [${aj}]::backdrop, [${nj}overlay]:not([${aj}]) {
    display: none;
    visibility: hidden;
  }
`.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
function uj(e, t = "hidden") {
	return q(() => {
		let { element: n, manager: r } = e;
		if (!n || !r) return;
		let i = dj(n, r.registry.droppables), a = [], o = dO(n), { remove: s } = o;
		return fj(i, o, a), pj(o, t), o.remove = () => {
			a.forEach((e) => e()), s.call(o);
		}, o;
	});
}
function dj(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) if (r.element && (e === r.element || e.contains(r.element))) {
		let e = `${nj}${Kk("dom-id")}`;
		r.element.setAttribute(e, ""), n.set(r, e);
	}
	return n;
}
function fj(e, t, n) {
	for (let [r, i] of e) {
		if (!r.element) continue;
		let e = `[${i}]`, a = t.matches(e) ? t : t.querySelector(e);
		if (r.element.removeAttribute(i), !a) continue;
		let o = r.element;
		r.proxy = a, a.removeAttribute(i), gO.set(o, a), n.push(() => {
			gO.delete(o), r.proxy = void 0;
		});
	}
}
function pj(e, t = "hidden") {
	e.setAttribute("inert", "true"), e.setAttribute("tab-index", "-1"), e.setAttribute("aria-hidden", "true"), e.setAttribute(oj, t);
}
function mj(e, t) {
	return e === t || yO(e) === yO(t);
}
function hj(e) {
	let { target: t } = e;
	"newState" in e && e.newState === "closed" && Bk(t) && t.hasAttribute("popover") && requestAnimationFrame(() => $O(t));
}
function gj(e) {
	return e.tagName === "TR";
}
function _j(e, t, n) {
	let r = new MutationObserver((r) => {
		let i = !1;
		for (let n of r) {
			if (n.target !== e) {
				i = !0;
				continue;
			}
			if (n.type !== "attributes") continue;
			let r = n.attributeName;
			if (r.startsWith("aria-") || sj.includes(r)) continue;
			let a = e.getAttribute(r);
			if (r === "style") {
				if (Rk(e) && Rk(t)) {
					let n = e.style;
					for (let e of Array.from(t.style)) n.getPropertyValue(e) === "" && t.style.removeProperty(e);
					for (let e of Array.from(n)) {
						if (cj.includes(e) || e.startsWith(ij)) continue;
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
function vj(e, t, n) {
	let r = new MutationObserver((r) => {
		for (let i of r) if (i.addedNodes.length !== 0) for (let r of Array.from(i.addedNodes)) {
			if (r.contains(e) && e.nextElementSibling !== t) {
				e.insertAdjacentElement("afterend", t), $O(n);
				return;
			}
			if (r.contains(t) && t.previousElementSibling !== e) {
				t.insertAdjacentElement("beforebegin", e), $O(n);
				return;
			}
		}
		e.isConnected && t.isConnected && e.nextElementSibling !== t && (e.insertAdjacentElement("afterend", t), $O(n));
	});
	return r.observe(e.ownerDocument.body, {
		childList: !0,
		subtree: !0
	}), r;
}
function yj(e) {
	return new ResizeObserver(() => {
		var t;
		let n = new Ik(e.placeholder, {
			frameTransform: e.frameTransform,
			ignoreTransforms: !0
		}), r = e.transformOrigin ?? {
			x: 1,
			y: 1
		}, i = (e.width - n.width) * r.x + e.delta.x, a = (e.height - n.height) * r.y + e.delta.y, o = sO();
		if (e.styles.set({
			width: n.width - e.widthOffset,
			height: n.height - e.heightOffset,
			top: e.top + a + o.y,
			left: e.left + i + o.x
		}, ij), (t = e.getElementMutationObserver()) == null || t.takeRecords(), gj(e.element) && gj(e.placeholder)) {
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
		e.dragOperation.shape = new cT(c * f.scaleX + f.x, l * f.scaleY + f.y, u * f.scaleX, d * f.scaleY);
	});
}
var bj = 250, xj = "ease";
function Sj(e) {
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
	let { duration: r = bj, easing: i = xj } = n ?? {};
	$O(e.feedbackElement);
	let [, a] = WD(e.feedbackElement, (e) => "translate" in e) ?? [];
	a?.pause();
	let o = e.placeholder ?? e.element, s = { frameTransform: mj(e.feedbackElement, o) ? null : void 0 }, c = new Ik(e.feedbackElement, s), l = vk(ak(e.feedbackElement).translate) ?? e.translate, u = new Ik(o, s), d = cT.delta(c, u, e.alignment), f = {
		x: l.x - d.x,
		y: l.y - d.y
	}, p = Math.round(c.intrinsicHeight) === Math.round(u.intrinsicHeight) ? {} : {
		minHeight: [`${c.intrinsicHeight}px`, `${u.intrinsicHeight}px`],
		maxHeight: [`${c.intrinsicHeight}px`, `${u.intrinsicHeight}px`]
	}, m = Math.round(c.intrinsicWidth) === Math.round(u.intrinsicWidth) ? {} : {
		minWidth: [`${c.intrinsicWidth}px`, `${u.intrinsicWidth}px`],
		maxWidth: [`${c.intrinsicWidth}px`, `${u.intrinsicWidth}px`]
	};
	e.styles.set({ transition: e.transition }, ij), e.feedbackElement.setAttribute(rj, ""), (t = e.getElementMutationObserver()) == null || t.takeRecords(), Ak({
		element: e.feedbackElement,
		keyframes: cA(sA(sA({}, p), m), { translate: [`${l.x}px ${l.y}px 0`, `${f.x}px ${f.y}px 0`] }),
		options: {
			duration: uO(JD(e.feedbackElement)) ? 0 : e.moved || e.feedbackElement !== e.element ? r : 0,
			easing: i
		}
	}).then(() => {
		e.feedbackElement.removeAttribute(rj), a?.finish(), e.cleanup(), requestAnimationFrame(e.restoreFocus);
	});
}
var Cj, wj, Tj, Ej, Dj, Oj, kj, Aj = class extends (wj = ZT, Cj = [J], wj) {
	constructor(e, t) {
		super(e, t), bA(this, Dj), bA(this, Ej, gA(Tj, 8, this)), gA(Tj, 11, this), this.state = {
			initial: {},
			current: {}
		};
		let n = e.registry.plugins.get(ej), r = n?.register(lj, { retain: !0 });
		if (r) {
			let e = this.destroy.bind(this);
			this.destroy = () => {
				r(), e();
			};
		}
		this.registerEffect(SA(this, Dj, Oj).bind(this, n)), this.registerEffect(SA(this, Dj, kj));
	}
};
Tj = dA(wj), Ej = /* @__PURE__ */ new WeakMap(), Dj = /* @__PURE__ */ new WeakSet(), Oj = function(e) {
	let { overlay: t } = this;
	if (!t || !e) return;
	let n = lO(t);
	if (n) return e.addRoot(n);
}, kj = function() {
	let { state: e, manager: t, options: n } = this, { dragOperation: r } = t, { position: i, source: a, status: o } = r;
	if (o.idle) {
		e.current = {}, e.initial = {};
		return;
	}
	if (!a) return;
	let { element: s } = a, c = a.pluginConfig(Aj), l = c?.feedback ?? n?.feedback ?? "default", u = typeof l == "function" ? l(a, t) : l;
	if (!s || u === "none" || !o.initialized || o.initializing) return;
	let { initial: d } = e, f = this.overlay ?? s, p = hk(f), m = hk(s), h = !mj(s, f), g = new Ik(s, {
		frameTransform: h ? m : null,
		ignoreTransforms: !h
	}), _ = {
		x: m.scaleX / p.scaleX,
		y: m.scaleY / p.scaleY
	}, { width: v, height: y, top: b, left: x } = g;
	h && (v /= _.x, y /= _.y);
	let S = new zk(f), C = ak(s), { transition: w, translate: T, boxSizing: E, paddingBlockStart: D, paddingBlockEnd: ee, paddingInlineStart: O, paddingInlineEnd: k, borderInlineStartWidth: te, borderInlineEndWidth: ne, borderBlockStartWidth: re, borderBlockEndWidth: ie } = C, ae = w.split(",").filter((e) => !/^\s*(transform|translate|scale)\b/.test(e)).join(","), oe = yk(C), se = C.transform, ce = u === "clone", le = E === "content-box", ue = le ? parseInt(O) + parseInt(k) + parseInt(te) + parseInt(ne) : 0, de = le ? parseInt(D) + parseInt(ee) + parseInt(re) + parseInt(ie) : 0, A = u !== "move" && !this.overlay ? uj(a, ce ? "clone" : "hidden") : null, fe = q(() => Vk(t.dragOperation.activatorEvent));
	if (!d.translate) {
		if (this.overlay && oe) d.translate = {
			x: oe.x,
			y: oe.y
		};
		else if (T !== "none") {
			let e = vk(T);
			e && (d.translate = e);
		}
	}
	if (!d.transformOrigin) {
		let e = q(() => i.current), t = x + (oe?.x ?? 0), n = b + (oe?.y ?? 0);
		d.transformOrigin = {
			x: (e.x - t * p.scaleX - p.x) / (v * p.scaleX),
			y: (e.y - n * p.scaleY - p.y) / (y * p.scaleY)
		};
	}
	let { transformOrigin: j } = d, pe = b * p.scaleY + p.y, me = x * p.scaleX + p.x;
	if (!d.coordinates && (d.coordinates = {
		x: me,
		y: pe
	}, _.x !== 1 || _.y !== 1)) {
		let { scaleX: e, scaleY: t } = m, { x: n, y: r } = j;
		d.coordinates.x += (v * e - v) * n, d.coordinates.y += (y * t - y) * r;
	}
	d.dimensions ||= {
		width: v,
		height: y
	}, d.frameTransform ||= p;
	let he = {
		x: d.coordinates.x - me,
		y: d.coordinates.y - pe
	}, ge = {
		width: (d.dimensions.width * d.frameTransform.scaleX - v * p.scaleX) * j.x,
		height: (d.dimensions.height * d.frameTransform.scaleY - y * p.scaleY) * j.y
	}, _e = {
		x: he.x / p.scaleX + ge.width,
		y: he.y / p.scaleY + ge.height
	}, ve = {
		left: x + _e.x,
		top: b + _e.y
	};
	f.setAttribute(aj, "true");
	let M = q(() => r.transform), ye = d.translate ?? {
		x: 0,
		y: 0
	}, be = M.x * p.scaleX + ye.x, xe = M.y * p.scaleY + ye.y, Se = sO();
	S.set({
		width: v - ue,
		height: y - de,
		top: ve.top + Se.y,
		left: ve.left + Se.x,
		translate: `${be}px ${xe}px 0`,
		transform: this.overlay ? "none" : se,
		transition: ae ? `${ae}, translate 0ms linear` : "translate 0ms linear",
		scale: h ? `${_.x} ${_.y}` : "",
		"transform-origin": `${j.x * 100}% ${j.y * 100}%`
	}, ij), A && (s.insertAdjacentElement("afterend", A), n?.rootElement && (typeof n.rootElement == "function" ? n.rootElement(a) : n.rootElement).appendChild(s)), QO(f) && (f.hasAttribute("popover") || f.setAttribute("popover", "manual"), $O(f), f.addEventListener("beforetoggle", hj));
	let Ce, we, Te, Ee = yj({
		placeholder: A,
		element: s,
		feedbackElement: f,
		frameTransform: p,
		transformOrigin: j,
		width: v,
		height: y,
		top: b,
		left: x,
		widthOffset: ue,
		heightOffset: de,
		delta: _e,
		styles: S,
		dragOperation: r,
		getTranslate: () => e.current.translate,
		getElementMutationObserver: () => Ce,
		getSavedCellWidths: () => Te,
		setSavedCellWidths: (e) => {
			Te = e;
		}
	}), N = new Ik(f);
	q(() => r.shape = N);
	let De = JD(f), Oe = (e) => {
		this.manager.actions.stop({ event: e });
	}, ke = uO(De);
	fe && De.addEventListener("resize", Oe), q(() => a.status) === "idle" && requestAnimationFrame(() => a.status = "dragging"), A && (Ee.observe(A), Ce = _j(s, A, ce), we = vj(s, A, f));
	let P = t.dragOperation.source?.id, Ae = () => {
		if (!fe || P == null) return;
		let e = t.registry.draggables.get(P), n = e?.handle ?? e?.element;
		XD(n) && n.focus();
	}, je = () => {
		Ce?.disconnect(), we?.disconnect(), Ee.disconnect(), De.removeEventListener("resize", Oe), QO(f) && (f.removeEventListener("beforetoggle", hj), f.removeAttribute("popover")), f.removeAttribute(aj), S.reset();
		let t = () => {
			if (Te && gj(s)) {
				let e = Array.from(s.cells);
				for (let [t, n] of e.entries()) n.style.width = Te[t] ?? "";
			}
			a.status = "idle";
			let t = e.current.translate != null, n = r.status.dragging;
			A && (!n && t || A.parentElement !== f.parentElement) && f.isConnected && A.replaceWith(f), A?.remove();
		};
		f === this.overlay ? setTimeout(t, 0) : t();
	}, Me = n?.dropAnimation, Ne = this, Pe = pw(() => {
		let { transform: t, status: i } = r;
		if ((t.x || t.y || e.current.translate) && i.dragging) {
			let i = d.translate ?? {
				x: 0,
				y: 0
			}, a = {
				x: t.x / p.scaleX + i.x,
				y: t.y / p.scaleY + i.y
			}, o = e.current.translate, s = q(() => r.modifiers), c = q(() => r.shape?.current), l = n?.keyboardTransition, u = fe && !ke && l !== null ? `${l?.duration ?? 250}ms ${l?.easing ?? "cubic-bezier(0.25, 1, 0.5, 1)"}` : "0ms linear";
			if (S.set({
				transition: ae ? `${ae}, translate ${u}` : `translate ${u}`,
				translate: `${a.x}px ${a.y}px 0`
			}, ij), Ce?.takeRecords(), c && c !== N && o && !s.length) {
				let e = sT.delta(a, o);
				r.shape = cT.from(c.boundingRectangle).translate(e.x * p.scaleX, e.y * p.scaleY);
			} else r.shape = new Ik(f);
			e.current.translate = a;
		}
	}, function() {
		if (r.status.dropped) {
			this.dispose(), a.status = "dropping";
			let n = c?.dropAnimation === void 0 ? Ne.dropAnimation === void 0 ? Me : Ne.dropAnimation : c.dropAnimation, r = e.current.translate, i = r != null;
			if (!r && s !== f && (r = {
				x: 0,
				y: 0
			}), !r || n === null) {
				je();
				return;
			}
			t.renderer.rendering.then(() => {
				Sj({
					source: a,
					element: s,
					feedbackElement: f,
					placeholder: A,
					translate: r,
					moved: i,
					transition: w,
					alignment: a.alignment,
					styles: S,
					animation: n ?? void 0,
					getElementMutationObserver: () => Ce,
					cleanup: je,
					restoreFocus: Ae
				});
			});
		}
	});
	return () => {
		je(), Pe();
	};
}, _A(Tj, 4, "overlay", Cj, Aj, Ej), hA(Tj, Aj), Aj.configure = GT(Aj);
var jj = Aj, Mj = !0, Nj = !1, Pj, Fj, Ij = [J], Lj = xk.Forward, Rj, zj, Bj;
Fj = (Pj = [J], xk.Reverse);
var Vj = class {
	constructor() {
		bA(this, zj, gA(Rj, 8, this, Mj)), gA(Rj, 11, this), bA(this, Bj, gA(Rj, 12, this, Mj)), gA(Rj, 15, this);
	}
	isLocked(e) {
		return e === xk.Idle ? !1 : e == null ? this[xk.Forward] === Mj && this[xk.Reverse] === Mj : this[e] === Mj;
	}
	unlock(e) {
		e !== xk.Idle && (this[e] = Nj);
	}
};
Rj = dA(null), zj = /* @__PURE__ */ new WeakMap(), Bj = /* @__PURE__ */ new WeakMap(), _A(Rj, 4, Lj, Ij, Vj, zj), _A(Rj, 4, Fj, Pj, Vj, Bj), hA(Rj, Vj);
var Hj = [xk.Forward, xk.Reverse], Uj = class {
	constructor() {
		this.x = new Vj(), this.y = new Vj();
	}
	isLocked() {
		return this.x.isLocked() && this.y.isLocked();
	}
}, Wj = class extends ZT {
	constructor(e) {
		super(e);
		let t = TC(new Uj()), n = null;
		this.signal = t, FC(() => {
			let { status: r } = e.dragOperation;
			if (!r.initialized) {
				n = null, t.value = new Uj();
				return;
			}
			let { delta: i } = e.dragOperation.position;
			if (n) {
				let e = {
					x: Gj(i.x, n.x),
					y: Gj(i.y, n.y)
				}, r = t.peek();
				pC(() => {
					for (let t of vT) for (let n of Hj) e[t] === n && r[t].unlock(n);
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
function Gj(e, t) {
	return Math.sign(e - t);
}
var Kj, qj, Jj, Yj, Xj, Zj, Qj = class extends (qj = QT, Kj = [J], qj) {
	constructor(e) {
		super(e), bA(this, Yj, gA(Jj, 8, this, !1)), gA(Jj, 11, this), bA(this, Xj), bA(this, Zj, () => {
			if (!$(this, Xj)) return;
			let { element: e, by: t } = $(this, Xj);
			t.y && (e.scrollTop += t.y), t.x && (e.scrollLeft += t.x);
		}), this.scroll = (e, t) => {
			if (this.disabled) return !1;
			let n = this.getScrollableElements();
			if (!n) return xA(this, Xj, void 0), !1;
			let { position: r } = this.manager.dragOperation, i = r?.current;
			if (i) {
				let { by: r } = e ?? {}, a = r ? {
					x: $j(r.x),
					y: $j(r.y)
				} : void 0, o = a ? void 0 : this.scrollIntentTracker.current;
				if (o?.isLocked()) return !1;
				for (let e of n) {
					let n = ck(e), s = uk(e, r, n);
					if (s.x || s.y) {
						let { speed: s, direction: c } = wk(e, i, a, t?.acceleration, t?.threshold, void 0, n);
						if (o) for (let e of vT) o[e].isLocked(c[e]) && (s[e] = 0, c[e] = 0);
						if (c.x || c.y) {
							let { x: t, y: n } = r ?? c, i = t * s.x, a = n * s.y;
							if (i || a) {
								let t = $(this, Xj)?.by;
								if (this.autoScrolling && t && (t.x && !i || t.y && !a)) continue;
								return xA(this, Xj, {
									element: e,
									by: {
										x: i,
										y: a
									}
								}), tk.schedule($(this, Zj)), !0;
							}
						}
					}
				}
			}
			return xA(this, Xj, void 0), !1;
		};
		let t = null, n = null, r = lw(() => {
			let { position: n, source: r } = e.dragOperation;
			if (!n) return null;
			let i = mO(lO(r?.element), n.current);
			return i && (t = i), i ?? t;
		}), i = lw(() => {
			let t = r.value, { documentElement: i } = QD(t);
			if (!t || t === i) {
				let { target: t } = e.dragOperation, r = t?.element;
				if (r) {
					let e = mk(r, { excludeElement: !1 });
					return n = e, e;
				}
			}
			if (t) {
				let e = mk(t, { excludeElement: !1 });
				return this.autoScrolling && n && e.size < n?.size ? n : (n = e, e);
			}
			return n = null, null;
		}, uw);
		this.getScrollableElements = () => i.value, this.scrollIntentTracker = new Wj(e), this.destroy = e.monitor.addEventListener("dragmove", (t) => {
			!this.disabled && !t.defaultPrevented && Vk(e.dragOperation.activatorEvent) && t.by && this.scroll({ by: t.by }) && t.preventDefault();
		});
	}
};
Jj = dA(qj), Yj = /* @__PURE__ */ new WeakMap(), Xj = /* @__PURE__ */ new WeakMap(), Zj = /* @__PURE__ */ new WeakMap(), _A(Jj, 4, "autoScrolling", Kj, Qj, Yj), hA(Jj, Qj);
function $j(e) {
	return e > 0 ? xk.Forward : e < 0 ? xk.Reverse : xk.Idle;
}
var eM = new class {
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
}), tM = 10, nM = class extends ZT {
	constructor(e, t) {
		super(e, t);
		let n = e.registry.plugins.get(Qj);
		if (!n) throw Error("AutoScroller plugin depends on Scroller plugin");
		this.destroy = FC(() => {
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
					let t = setInterval(() => eM.schedule(() => n.scroll(void 0, e)), tM);
					return () => {
						clearInterval(t);
					};
				}
				n.autoScrolling = !1;
			}
		});
	}
};
nM.configure = GT(nM);
var rM = nM, iM = {
	capture: !0,
	passive: !0
}, aM, oM = class extends QT {
	constructor(e) {
		super(e), bA(this, aM), this.handleScroll = () => {
			$(this, aM) ?? xA(this, aM, setTimeout(() => {
				this.manager.collisionObserver.forceUpdate(!1), xA(this, aM, void 0);
			}, 50));
		};
		let { dragOperation: t } = this.manager;
		this.destroy = FC(() => {
			if (t.status.dragging) {
				let e = t.source?.element?.ownerDocument ?? document;
				return e.addEventListener("scroll", this.handleScroll, iM), () => {
					e.removeEventListener("scroll", this.handleScroll, iM);
				};
			}
		});
	}
};
aM = /* @__PURE__ */ new WeakMap();
var sM = "* { user-select: none !important; -webkit-user-select: none !important; }", cM = class extends ZT {
	constructor(e) {
		super(e), this.manager = e;
		let t = e.registry.plugins.get(ej)?.register(sM);
		if (this.destroy = FC(() => {
			let { dragOperation: e } = this.manager;
			if (e.status.initialized) return lM(), document.addEventListener("selectionchange", lM, { capture: !0 }), () => {
				document.removeEventListener("selectionchange", lM, { capture: !0 });
			};
		}), t) {
			let e = this.destroy.bind(this);
			this.destroy = () => {
				t(), e();
			};
		}
	}
};
function lM() {
	var e;
	(e = document.getSelection()) == null || e.removeAllRanges();
}
function uM(e, t) {
	let n = fM(e.key);
	return t.some((e) => fM(e) === n);
}
var dM = /* @__PURE__ */ new Set(/* @__PURE__ */ "alt.altgraph.backspace.capslock.control.delete.end.enter.escape.home.insert.meta.pagedown.pageup.pause.printscreen.shift.space.tab.arrowdown.arrowleft.arrowright.arrowup.f1.f2.f3.f4.f5.f6.f7.f8.f9.f10.f11.f12".split("."));
function fM(e) {
	if (e === " " || e === "Spacebar") return "space";
	if (/^Key[A-Z]$/.test(e)) return e.slice(3).toLowerCase();
	if (/^Digit[0-9]$/.test(e)) return e.slice(5);
	if (e.length === 1) return e.toLowerCase();
	let t = e.toLowerCase();
	return dM.has(t) ? t : e;
}
var pM = Object.freeze({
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
}), mM, hM = class extends lD {
	constructor(e, t) {
		super(e), this.manager = e, this.options = t, bA(this, mM, []), this.listeners = new vO(), this.handleSourceKeyDown = (e, t, n) => {
			if (this.disabled || e.defaultPrevented || !Bk(e.target) || t.disabled) return;
			let { keyboardCodes: r = pM.keyboardCodes, preventActivation: i = pM.preventActivation } = n ?? {};
			uM(e, r.start) && this.manager.dragOperation.status.idle && (i?.(e, t) || this.handleStart(e, t, n));
		};
	}
	bind(e, t = this.options) {
		return FC(() => {
			let n = e.handle ?? e.element, r = (n) => {
				Vk(n) && this.handleSourceKeyDown(n, e, t);
			};
			if (n) return n.addEventListener("keydown", r), () => {
				n.removeEventListener("keydown", r);
			};
		});
	}
	handleStart(e, t, n) {
		let { element: r } = t;
		if (!r) throw Error("Source draggable does not have an associated element");
		e.preventDefault(), e.stopImmediatePropagation(), Tk(r);
		let { center: i } = new Ik(r);
		if (this.manager.actions.start({
			event: e,
			coordinates: {
				x: i.x,
				y: i.y
			},
			source: t
		}).signal.aborted) return this.cleanup();
		this.sideEffects();
		let a = QD(r), o = [this.listeners.bind(a, [{
			type: "keydown",
			listener: (e) => this.handleKeyDown(e, t, n),
			options: { capture: !0 }
		}])];
		$(this, mM).push(...o);
	}
	handleKeyDown(e, t, n) {
		let { keyboardCodes: r = pM.keyboardCodes } = n ?? {};
		if (uM(e, [...r.end, ...r.cancel])) {
			e.preventDefault();
			let t = uM(e, r.cancel);
			this.handleEnd(e, t);
		} else uM(e, r.up) ? this.handleMove("up", e) : uM(e, r.down) && this.handleMove("down", e), uM(e, r.left) ? this.handleMove("left", e) : uM(e, r.right) && this.handleMove("right", e);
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
		}, a = this.options?.offset ?? pM.offset;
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
		let e = this.manager.registry.plugins.get(rM);
		e?.disabled === !1 && (e.disable(), $(this, mM).push(() => {
			e.enable();
		}));
	}
	cleanup() {
		$(this, mM).forEach((e) => e()), xA(this, mM, []);
	}
	destroy() {
		this.cleanup(), this.listeners.clear();
	}
};
mM = /* @__PURE__ */ new WeakMap(), hM.configure = GT(hM), hM.defaults = pM;
var gM = hM, _M, vM = class extends fD {
	constructor() {
		super(...arguments), bA(this, _M);
	}
	onEvent(e) {
		switch (e.type) {
			case "pointerdown":
				xA(this, _M, rO(e));
				break;
			case "pointermove":
				if (!$(this, _M)) return;
				let { x: t, y: n } = rO(e), r = {
					x: t - $(this, _M).x,
					y: n - $(this, _M).y
				}, { tolerance: i } = this.options;
				if (i && gT(r, i)) {
					this.abort();
					return;
				}
				gT(r, this.options.value) && this.activate(e);
				break;
			case "pointerup": this.abort();
		}
	}
	abort() {
		xA(this, _M, void 0);
	}
};
_M = /* @__PURE__ */ new WeakMap();
var yM, bM, xM = class extends fD {
	constructor() {
		super(...arguments), bA(this, yM), bA(this, bM);
	}
	onEvent(e) {
		switch (e.type) {
			case "pointerdown":
				xA(this, bM, rO(e)), xA(this, yM, setTimeout(() => this.activate(e), this.options.value));
				break;
			case "pointermove":
				if (!$(this, bM)) return;
				let { x: t, y: n } = rO(e);
				gT({
					x: t - $(this, bM).x,
					y: n - $(this, bM).y
				}, this.options.tolerance) && this.abort();
				break;
			case "pointerup": this.abort();
		}
	}
	abort() {
		$(this, yM) && (clearTimeout($(this, yM)), xA(this, bM, void 0), xA(this, yM, void 0));
	}
};
yM = /* @__PURE__ */ new WeakMap(), bM = /* @__PURE__ */ new WeakMap();
var SM = class {};
SM.Delay = xM, SM.Distance = vM;
var CM = Object.freeze({
	activationConstraints(e, t) {
		let { pointerType: n, target: r } = e;
		if (n !== "mouse" || !Bk(r) || t.handle !== r && !t.handle?.contains(r)) return n === "touch" ? [new SM.Delay({
			value: 250,
			tolerance: 5
		})] : Uk(r) && !e.defaultPrevented ? [new SM.Delay({
			value: 200,
			tolerance: 0
		})] : [new SM.Delay({
			value: 200,
			tolerance: 10
		}), new SM.Distance({ value: 5 })];
	},
	preventActivation(e, t) {
		let { target: n } = e;
		if (n === t.element || n === t.handle || !Bk(n) || t.handle?.contains(n)) return !1;
		let r = _O(n);
		return r !== t.element && !!r;
	}
}), wM, TM = class extends lD {
	constructor(e, t) {
		super(e), this.manager = e, this.options = t, bA(this, wM, /* @__PURE__ */ new Set()), this.listeners = new vO(), this.latest = {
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
		let { activationConstraints: r = CM.activationConstraints } = n ?? {};
		return typeof r == "function" ? r(e, t) : r;
	}
	bind(e, t = this.options) {
		return FC(() => {
			let n = new AbortController(), { signal: r } = n, i = (n) => {
				Hk(n) && this.handlePointerDown(n, e, t);
			}, a = [e.handle ?? e.element];
			t?.activatorElements && (a = Array.isArray(t.activatorElements) ? t.activatorElements : t.activatorElements(e));
			for (let e of a) e && (jM(e.ownerDocument.defaultView), e.addEventListener("pointerdown", i, { signal: r }));
			return () => n.abort();
		});
	}
	handlePointerDown(e, t, n) {
		if (this.disabled || !e.isPrimary || e.button !== 0 || !Bk(e.target) || t.disabled || DM(e) || !this.manager.dragOperation.status.idle) return;
		let { preventActivation: r = CM.preventActivation } = n ?? {};
		if (r?.(e, t)) return;
		let { target: i } = e, a = XD(i) && i.draggable && i.getAttribute("draggable") === "true", o = hk(t.element), { x: s, y: c } = rO(e);
		this.initialCoordinates = {
			x: s * o.scaleX + o.x,
			y: c * o.scaleY + o.y
		};
		let l = this.activationConstraints(e, t, n);
		e.sensor = this;
		let u = new uD(l, (e) => this.handleStart(t, e));
		u.signal.onabort = () => this.handleCancel(e), u.onEvent(e), this.controller = u;
		let { pointerId: d } = e, f = (e) => (t) => {
			t.pointerId === d && e(t);
		}, p = aO(), m = this.listeners.bind(p, [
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
				listener: a ? this.handleCancel : OM,
				options: { capture: !0 }
			}
		]);
		$(this, wM).add(() => {
			m(), this.initialCoordinates = void 0;
		});
	}
	handlePointerMove(e, t) {
		var n;
		this.controller?.activated === !1 && ((n = this.controller) == null || n.onEvent(e));
		let { status: r } = this.manager.dragOperation;
		if (r.initializing || r.dragging) {
			let n = rO(e), i = hk(t.element);
			n.x = n.x * i.scaleX + i.x, n.y = n.y * i.scaleY + i.y, e.preventDefault(), e.stopPropagation(), this.latest.event = e, this.latest.coordinates = n, r.dragging && tk.schedule(this.handleMove);
		}
	}
	handlePointerUp(e) {
		let { status: t } = this.manager.dragOperation;
		if (!t.idle) {
			e.preventDefault(), e.stopPropagation();
			let n = !t.initialized, r = QD(e.target), i = r.defaultView;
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
		let a = QD(t.target).body;
		try {
			a.setPointerCapture(t.pointerId);
		} catch {
			this.handleCancel(t);
			return;
		}
		let o = Bk(t.target) ? [t.target, a] : a, s = this.listeners.bind(o, [
			{
				type: "touchmove",
				listener: OM,
				options: { passive: !1 }
			},
			{
				type: "click",
				listener: OM
			},
			{
				type: "contextmenu",
				listener: OM
			},
			{
				type: "keydown",
				listener: this.handleKeyDown
			}
		]);
		$(this, wM).add(s), n.renderer.rendering.then(() => {
			!i.signal.aborted && n.dragOperation.status.dragging && tk.schedule(this.handleMove);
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
		}, $(this, wM).forEach((e) => e()), $(this, wM).clear();
	}
	destroy() {
		this.cleanup(), this.listeners.clear();
	}
};
wM = /* @__PURE__ */ new WeakMap(), TM.configure = GT(TM), TM.defaults = CM;
var EM = TM;
function DM(e) {
	return "sensor" in e;
}
function OM(e) {
	e.preventDefault();
}
function kM() {}
var AM = /* @__PURE__ */ new WeakSet();
function jM(e) {
	e && !AM.has(e) && (e.addEventListener("touchmove", kM, {
		capture: !1,
		passive: !1
	}), AM.add(e));
}
var MM = {
	modifiers: [],
	plugins: [
		NA,
		rM,
		tj,
		jj,
		cM
	],
	sensors: [EM, gM]
}, NM = class extends LD {
	constructor(e = {}) {
		let t = ID(e.plugins, MM.plugins), n = ID(e.sensors, MM.sensors), r = ID(e.modifiers, MM.modifiers);
		super(cA(sA({}, e), {
			plugins: [
				oM,
				Qj,
				ej,
				...t
			],
			sensors: n,
			modifiers: r
		}));
	}
}, PM, FM, IM, LM, RM, zM, BM = class extends (IM = AE, FM = [J], PM = [J], IM) {
	constructor(e, t) {
		var n = e, { element: r, effects: i = () => [], handle: a } = n, o = uA(n, [
			"element",
			"effects",
			"handle"
		]);
		super(sA({ effects: () => [...i(), () => {
			let { manager: e } = this;
			if (!e) return;
			let t = (this.sensors?.map(KT) ?? [...e.sensors]).map((t) => {
				let n = t instanceof lD ? t : e.registry.register(t.plugin), r = t instanceof lD ? void 0 : t.options;
				return n.bind(this, r);
			});
			return function() {
				t.forEach((e) => e());
			};
		}] }, o), t), bA(this, RM, gA(LM, 8, this)), gA(LM, 11, this), bA(this, zM, gA(LM, 12, this)), gA(LM, 15, this), this.element = r, this.handle = a;
	}
};
LM = dA(IM), RM = /* @__PURE__ */ new WeakMap(), zM = /* @__PURE__ */ new WeakMap(), _A(LM, 4, "handle", FM, BM, RM), _A(LM, 4, "element", PM, BM, zM), hA(LM, BM);
var VM, HM, UM, WM, GM, KM, qM, JM, YM, XM, ZM = class extends (UM = WE, HM = [J], VM = [J], UM) {
	constructor(e, t) {
		var n = e, { element: r, effects: i = () => [] } = n, a = uA(n, ["element", "effects"]);
		let { collisionDetector: o = Yk } = a, s = (e) => {
			let { manager: t, element: n } = this;
			if (!n || e === null) {
				this.shape = void 0;
				return;
			}
			if (!t) return;
			let r = new Ik(n), i = q(() => this.shape);
			return r && i?.equals(r) ? i : (this.shape = r, r);
		}, c = TC(!1);
		super(cA(sA({}, a), {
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
						let t = new ZO(e, s);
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
		}), t), bA(this, YM), bA(this, GM, gA(WM, 8, this)), gA(WM, 11, this), bA(this, XM, gA(WM, 12, this)), gA(WM, 15, this), this.element = r, this.refreshShape = () => s();
	}
	set element(e) {
		xA(this, YM, e, JM);
	}
	get element() {
		return this.proxy ?? $(this, YM, qM);
	}
};
WM = dA(UM), GM = /* @__PURE__ */ new WeakMap(), YM = /* @__PURE__ */ new WeakSet(), XM = /* @__PURE__ */ new WeakMap(), KM = _A(WM, 20, "#element", HM, YM, GM), qM = KM.get, JM = KM.set, _A(WM, 4, "proxy", VM, ZM, XM), hA(WM, ZM);
// ../../node_modules/.pnpm/@dnd-kit+react@0.5.3_react-dom@19.3.1_react@19.3.1/node_modules/@dnd-kit/react/utilities.js
function QM(e) {
	return typeof e == "object" && !!e && "current" in e;
}
function $M(e) {
	if (e != null) return QM(e) ? e.current ?? void 0 : e;
}
// ../../node_modules/.pnpm/@dnd-kit+react@0.5.3_react-dom@19.3.1_react@19.3.1/node_modules/@dnd-kit/react/hooks.js
var eN = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? g : f;
function tN() {
	let e = b(0)[1];
	return u(() => {
		e((e) => e + 1);
	}, [e]);
}
function nN(e, t = !1) {
	let n = y(e.peek()), r = y(!1), i = tN();
	return eN(() => FC(() => {
		let a = n.current, o = e.value;
		if (a !== o) {
			if (n.current = o, !r.current) return;
			t ? Re(i) : i();
		}
	}), [
		e,
		t,
		i
	]), { get value() {
		return r.current = !0, e.peek();
	} };
}
function rN(e, t = [], n = !1) {
	let r = y(e);
	return r.current = e, nN(_(() => lw(() => r.current()), t), n);
}
function iN(e) {
	let t = y(e);
	return eN(() => {
		t.current = e;
	}, [e]), t;
}
function aN(e, t) {
	let n = tN(), r = iN(t), i = _(() => {
		let t = /* @__PURE__ */ new Map();
		return {
			tracked: t,
			propertyCount: TC(0),
			active: !1,
			proxy: e && new Proxy(e, { get(e, n) {
				let r = e[n];
				return t.has(n) || t.set(n, r), r;
			} })
		};
	}, [e]);
	return eN(() => {
		i.propertyCount.value = i.tracked.size;
	}), eN(() => {
		if (!e) return;
		let { tracked: t, propertyCount: a } = i;
		i.active = !0;
		let o = FC(() => {
			a.value;
			let o = !1, s = !1;
			for (let [n, i] of t) {
				let a = e[n];
				Object.is(i, a) || (o = !0, t.set(n, a), s = q(() => r.current?.call(r, n, i, a)) === !0 || s);
			}
			o && (s ? queueMicrotask(() => {
				i.active && Re(n);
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
function oN(e, t, n = f, r = Object.is) {
	let i = y(e);
	n(() => {
		let n = i.current;
		r(e, n) || (i.current = e, t(e, n));
	}, [t, e]);
}
function sN(e, t) {
	let n = y($M(e));
	eN(() => {
		let r = $M(e);
		r !== n.current && (n.current = r, t(r));
	});
}
// ../../node_modules/.pnpm/@dnd-kit+react@0.5.3_react-dom@19.3.1_react@19.3.1/node_modules/@dnd-kit/react/index.js
var cN = Object.defineProperty, lN = Object.defineProperties, uN = Object.getOwnPropertyDescriptors, dN = Object.getOwnPropertySymbols, fN = Object.prototype.hasOwnProperty, pN = Object.prototype.propertyIsEnumerable, mN = (e, t, n) => t in e ? cN(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, hN = (e, t) => {
	for (var n in t ||= {}) fN.call(t, n) && mN(e, n, t[n]);
	if (dN) for (var n of dN(t)) pN.call(t, n) && mN(e, n, t[n]);
	return e;
}, gN = (e, t) => lN(e, uN(t)), _N = (e, t) => {
	var n = {};
	for (var r in e) fN.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && dN) for (var r of dN(e)) t.indexOf(r) < 0 && pN.call(e, r) && (n[r] = e[r]);
	return n;
}, vN = new NM(), yN = i(vN), bN = c(o(({ children: e }, t) => {
	let [n, r] = b(0), i = y(null), a = y(null), o = _(() => ({
		renderer: { get rendering() {
			return i.current ?? Promise.resolve();
		} },
		trackRendering(e) {
			i.current ||= new Promise((e) => {
				a.current = e;
			}), l(() => {
				e(), r((e) => e + 1);
			});
		}
	}), []);
	return eN(() => {
		var e;
		(e = a.current) == null || e.call(a), i.current = null;
	}, [e, n]), m(t, () => o), null;
})), xN = [void 0, uw];
function SN(e) {
	var t = e, { children: n, onCollision: r, onBeforeDragStart: i, onDragStart: a, onDragMove: o, onDragOver: s, onDragEnd: c } = t, l = _N(t, [
		"children",
		"onCollision",
		"onBeforeDragStart",
		"onDragStart",
		"onDragMove",
		"onDragOver",
		"onDragEnd"
	]);
	let u = y(null), { plugins: d, modifiers: p, sensors: m } = l, h = ID(d, MM.plugins), g = ID(m, MM.sensors), _ = ID(p, MM.modifiers), v = iN(i), b = iN(a), x = iN(s), S = iN(o), C = iN(c), E = iN(r), D = CN(() => l.manager ?? new NM(l));
	return f(() => {
		if (!u.current) throw Error("Renderer not found");
		let { renderer: e, trackRendering: t } = u.current, { monitor: n } = D;
		D.renderer = e;
		let r = [
			n.addEventListener("beforedragstart", (e) => {
				let n = v.current;
				n && t(() => n(e, D));
			}),
			n.addEventListener("dragstart", (e) => b.current?.call(b, e, D)),
			n.addEventListener("dragover", (e) => {
				let n = x.current;
				n && t(() => n(e, D));
			}),
			n.addEventListener("dragmove", (e) => {
				let n = S.current;
				n && t(() => n(e, D));
			}),
			n.addEventListener("dragend", (e) => {
				let n = C.current;
				n && t(() => n(e, D));
			}),
			n.addEventListener("collision", (e) => E.current?.call(E, e, D))
		];
		return () => r.forEach((e) => e());
	}, [D]), oN(h, () => D && (D.plugins = h), ...xN), oN(g, () => D && (D.sensors = g), ...xN), oN(_, () => D && (D.modifiers = _), ...xN), /* @__PURE__ */ T(yN.Provider, {
		value: D,
		children: [/* @__PURE__ */ w(bN, {
			ref: u,
			children: n
		}), n]
	});
}
function CN(e) {
	let t = y(null);
	return t.current ||= e(), h(() => () => t.current?.destroy(), []), t.current;
}
function wN() {
	return d(yN);
}
function TN(e) {
	let t = wN() ?? void 0, [n] = b(() => e(t));
	return n.manager !== t && (n.manager = t), eN(n.register, [t, n]), n;
}
function EN(e) {
	let { disabled: t, data: n, element: r, handle: i, id: a, modifiers: o, sensors: s, plugins: c } = e, l = TN((t) => new BM(gN(hN({}, e), {
		register: !1,
		handle: $M(i),
		element: $M(r)
	}), t)), d = aN(l, DN);
	return oN(a, () => l.id = a), sN(i, (e) => l.handle = e), sN(r, (e) => l.element = e), oN(n, () => n && (l.data = n)), oN(t, () => l.disabled = t === !0), oN(s, () => l.sensors = s, void 0, uw), oN(o, () => l.modifiers = o, void 0, uw), oN(c, () => l.plugins = c, void 0, uw), oN(e.alignment, () => l.alignment = e.alignment), {
		draggable: d,
		get isDragging() {
			return d.isDragging;
		},
		get isDropping() {
			return d.isDropping;
		},
		get isDragSource() {
			return d.isDragSource;
		},
		handleRef: u((e) => {
			l.handle = e ?? void 0;
		}, [l]),
		ref: u((e) => {
			(e || !l.element?.isConnected || l.manager?.dragOperation.status.idle) && (l.element = e ?? void 0);
		}, [l])
	};
}
function DN(e, t, n) {
	return !(e !== "isDragSource" || n || !t);
}
function ON({ children: e, className: t, dropAnimation: n, style: r, tag: i, disabled: o }) {
	let s = y(null), c = wN(), l = rN(() => c?.dragOperation.source, [c]).value ?? null, u = typeof o == "function" ? o(l) : o;
	f(() => {
		if (!s.current || !c || u) return;
		let e = c.plugins.find((e) => e instanceof jj);
		if (e) return e.overlay = s.current, () => {
			e.overlay = void 0;
		};
	}, [c, u]), f(() => {
		if (!c) return;
		let e = c.plugins.find((e) => e instanceof jj);
		if (e) return e.dropAnimation = n, () => {
			e.dropAnimation = void 0;
		};
	}, [c, n]);
	let d = _(() => {
		if (!c) return null;
		let e = new Proxy(c.registry, { get(e, t) {
			return t === "register" || t === "unregister" ? kN : e[t];
		} });
		return new Proxy(c, { get(t, n) {
			return n === "registry" ? e : t[n];
		} });
	}, [c]);
	return /* @__PURE__ */ w(yN.Provider, {
		value: d,
		children: a(i || "div", {
			ref: s,
			className: t,
			style: r,
			"data-dnd-overlay": !0
		}, p())
	});
	function p() {
		return !l || u ? null : typeof e == "function" ? /* @__PURE__ */ w(AN, {
			source: l,
			children: e
		}) : e;
	}
}
function kN() {
	return () => {};
}
function AN({ children: e, source: t }) {
	return e(aN(t));
}
var jN = Object.create, MN = Object.defineProperty, NN = Object.getOwnPropertyDescriptor, PN = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), FN = (e) => {
	throw TypeError(e);
}, IN = (e, t, n) => t in e ? MN(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, LN = (e) => [
	,
	,
	,
	jN(e?.[PN("metadata")] ?? null)
], RN = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], zN = (e) => e !== void 0 && typeof e != "function" ? FN("Function expected") : e, BN = (e, t, n, r, i) => ({
	kind: RN[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? FN("Already initialized") : i.push(zN(e || null))
}), VN = (e, t) => IN(t, PN("metadata"), e[3]), HN = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) a[i].call(n);
	return r;
}, UN = (e, t, n, r, i, a) => {
	for (var o, s, c, l, u = t & 7, d = !1, f = !1, p = 2, m = RN[u + 5], h = e[p] || (e[p] = []), g = (i = i.prototype, NN(i, n)), _ = r.length - 1; _ >= 0; _--) c = BN(u, n, s = {}, e[3], h), c.static = d, c.private = f, l = c.access = { has: (e) => n in e }, l.get = (e) => e[n], o = (0, r[_])(g[m], c), s._ = 1, zN(o) && (g[m] = o);
	return g && MN(i, n, g), i;
}, WN = (e, t, n) => t.has(e) || FN("Cannot " + n), GN = (e, t, n) => (WN(e, t, "read from private field"), t.get(e)), KN = (e, t, n) => t.has(e) ? FN("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), qN = (e, t, n, r) => (WN(e, t, "write to private field"), t.set(e, n), n), JN = class e {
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
}, YN, XN, ZN, QN, $N, eP = class extends (ZN = Pw, XN = [dw], YN = [dw], ZN) {
	constructor(e) {
		let t = JN.from(e);
		super(t, (e, t) => JN.equals(e, t)), HN($N, 5, this), KN(this, QN, 0), this.velocity = {
			x: 0,
			y: 0
		};
	}
	get delta() {
		return JN.delta(this.current, this.initial);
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
		let { current: t } = this, n = JN.from(e), r = {
			x: n.x - t.x,
			y: n.y - t.y
		}, i = Date.now(), a = i - GN(this, QN), o = (e) => Math.round(e / a * 100);
		pC(() => {
			qN(this, QN, i), this.velocity = {
				x: o(r.x),
				y: o(r.y)
			}, super.current = n;
		});
	}
	reset(e = this.defaultValue) {
		super.reset(JN.from(e)), this.velocity = {
			x: 0,
			y: 0
		};
	}
};
$N = LN(ZN), QN = /* @__PURE__ */ new WeakMap(), UN($N, 2, "delta", XN, eP), UN($N, 2, "direction", YN, eP), VN($N, eP);
var tP = /* @__PURE__ */ ((e) => (e.Horizontal = "x", e.Vertical = "y", e))(tP || {});
Object.values(tP);
var nP = ({ dragOperation: e, droppable: t }) => {
	let n = e.position.current;
	if (!n) return null;
	let { id: r } = t;
	return t.shape && t.shape.containsPoint(n) ? {
		id: r,
		value: 1 / JN.distance(t.shape.center, n),
		type: XE.PointerIntersection,
		priority: YE.High
	} : null;
}, rP = ({ dragOperation: e, droppable: t }) => {
	let { shape: n } = e;
	if (!t.shape || !n?.current) return null;
	let r = n.current.intersectionArea(t.shape);
	if (r) {
		let { position: i } = e, a = JN.distance(t.shape.center, i.current), o = r / (n.current.area + t.shape.area - r) / a;
		return {
			id: t.id,
			value: o,
			type: XE.ShapeIntersection,
			priority: YE.Normal
		};
	}
	return null;
}, iP = (e) => nP(e) ?? rP(e);
function aP(e) {
	let { collisionDetector: t, data: n, disabled: r, element: i, id: a, accept: o, type: s } = e, c = TN((t) => new ZM(gN(hN({}, e), {
		register: !1,
		element: $M(i)
	}), t)), l = aN(c);
	return oN(a, () => c.id = a), sN(i, (e) => c.element = e), oN(o, () => c.accept = o, void 0, uw), oN(t, () => c.collisionDetector = t ?? iP), oN(n, () => n && (c.data = n)), oN(r, () => c.disabled = r === !0), oN(s, () => c.type = s), {
		droppable: l,
		get isDropTarget() {
			return l.isDropTarget;
		},
		ref: u((e) => {
			(e || !c.element?.isConnected || c.manager?.dragOperation.status.idle) && (c.element = e ?? void 0);
		}, [c])
	};
}
function oP() {
	let e = wN(), t = rN(() => e?.dragOperation.source, [e]), n = rN(() => e?.dragOperation.target, [e]);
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
var sP = {
	ARROW_UP: "ArrowUp",
	ARROW_DOWN: "ArrowDown",
	HOME: "Home",
	END: "End",
	PAGE_UP: "PageUp",
	PAGE_DOWN: "PageDown",
	ENTER: "Enter",
	SPACE: "Space"
};
function cP(e) {
	return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function lP(e) {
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
function uP(e, t) {
	let { items: n, isItemFocusable: r, getItemKey: i, context: a, onKeyDown: o, disableKeyboardNavigation: s, totalCount: c, rangeChanged: l, mapScrollIndex: d, mapRangeIndex: p, scrollerRef: m, scrollPaddingTop: h, ...g } = e, v = y(null), x = y(null), [S, C] = b(e.items[0] ? i(e.items[0]) : void 0), [w, T] = b(void 0), E = _(() => {
		let e = /* @__PURE__ */ new Map();
		return n.forEach((t, n) => e.set(i(t), n)), e;
	}, [n, i]), [D, ee] = b(!1);
	f(() => {
		n.length && (!S || E.get(S) === void 0) && C(i(n[0]));
	}, [
		n,
		i,
		S,
		E
	]);
	let O = u((e, t) => {
		let r = Math.max(0, Math.min(e, n.length - 1));
		if (n[r]) {
			let e = i(n[r]);
			C(e);
			let a = d ? d(r) : r, o = typeof h == "function" ? h(r) : h ?? 0;
			v.current?.scrollIntoView({
				index: a,
				align: t,
				behavior: "auto",
				...o > 0 ? { calculateViewLocation: lP(o) } : {}
			});
		}
	}, [
		n,
		i,
		d,
		h
	]), k = u((e, t, i) => {
		let a = n.length, o;
		for (let i = e; t ? i < a : i >= 0; i += t ? 1 : -1) if (r(n[i])) {
			o = i;
			break;
		}
		o !== void 0 && O(o, i);
	}, [
		O,
		n,
		r
	]), te = u((e) => {
		let t = S ? E.get(S) : void 0, r = !1;
		if (!e || cP(e)) o?.(e);
		else if (s) o?.(e);
		else {
			if (e.code === sP.ARROW_UP && t !== void 0) k(t - 1, !1), r = !0;
			else if (e.code === sP.ARROW_DOWN && t !== void 0) k(t + 1, !0), r = !0;
			else if (e.code === sP.HOME) O(0), r = !0;
			else if (e.code === sP.END) O(n.length - 1), r = !0;
			else if (e.code === sP.PAGE_DOWN && w && t !== void 0) {
				let e = w.endIndex - w.startIndex;
				k(Math.min(t + e, n.length - 1), !0, "start"), r = !0;
			} else if (e.code === sP.PAGE_UP && w && t !== void 0) {
				let e = w.endIndex - w.startIndex;
				k(Math.max(t - e, 0), !1, "start"), r = !0;
			}
			if (r) {
				if (x.current instanceof HTMLElement) {
					let e = document.activeElement;
					e && e !== x.current && x.current.contains(e) && x.current.focus({ preventScroll: !0 });
				}
				e.stopPropagation(), e.preventDefault();
			} else o?.(e);
		}
	}, [
		O,
		k,
		S,
		E,
		w,
		n,
		o,
		s
	]), ne = u((e) => {
		x.current = e, m?.(e);
	}, [m]), re = u((e, t) => {
		let n = i(e);
		ee(!0), C(n), t.stopPropagation();
	}, [i]), ie = u((e) => {
		if (e?.currentTarget !== x.current || typeof S != "string") return;
		ee(!0);
		let t = E.get(S);
		t !== void 0 && w && (t < w.startIndex || t > w.endIndex) && O(t), e.stopPropagation(), e.preventDefault();
	}, [
		E,
		w,
		O,
		S
	]), ae = u((e) => {
		e.currentTarget.contains(e.relatedTarget) || ee(!1);
	}, []), oe = _(() => ({
		tabIndexKey: S,
		focused: D,
		context: e.context || {}
	}), [
		S,
		D,
		e.context
	]), se = u((e) => {
		let t = p ? {
			startIndex: p(e.startIndex),
			endIndex: p(e.endIndex)
		} : e;
		T(t), l?.(e);
	}, [l, p]), ce = u((e) => {
		v.current = e, t?.(e);
	}, [t]), le = u((e, t) => i(t), [i]);
	return {
		...g,
		computeItemKey: le,
		ref: ce,
		scrollerRef: ne,
		onKeyDown: te,
		onFocus: ie,
		onBlur: ae,
		rangeChanged: se,
		onFocusForGetItemComponent: re,
		context: oe
	};
}
// src/core/VirtualizedList/FlatVirtualizedList/FlatVirtualizedList.tsx
function dP(e) {
	let { getItemComponent: t, scrollHandleRef: n, ...r } = e, { onFocusForGetItemComponent: i, ...a } = uP(r, n), o = u((e, n, r) => t(e, n, r, i), [t, i]);
	return /* @__PURE__ */ w(Pe, {
		itemContent: o,
		data: e.items,
		...a
	});
}
var fP = {
	stickyRoot: "_stickyRoot_3tgsb_12",
	stickyHeader: "_stickyHeader_3tgsb_32",
	stickyRow: "_stickyRow_3tgsb_23"
}, pP = t.forwardRef(function({ item: e, context: t, children: n, ...r }, i) {
	let a = typeof e == "object" && !!e && "header" in e;
	return /* @__PURE__ */ w("div", {
		...r,
		ref: i,
		className: a ? fP.stickyRow : void 0,
		children: n
	});
});
function mP(e) {
	let { getItemComponent: t, groups: n, getGroupHeaderComponent: r, isItemFocusable: i, isGroupHeaderFocusable: a, getItemKey: o, getHeaderKey: s, scrollHandleRef: c, renderStickyHeader: l, ...d } = e, [p, m] = b(0), h = _(() => n.flatMap((e) => [{ header: e.header }, ...e.items.map((e) => ({ item: e }))]), [n]), v = _(() => n.flatMap((e, t) => Array(1 + e.items.length).fill(t)), [n]), x = u((e) => {
		let t = h[e];
		return t && "header" in t ? 0 : p;
	}, [h, p]), S = u((e) => "header" in e ? s(e.header) : o(e.item), [s, o]), C = u((e) => "header" in e ? a(e.header) : i(e.item), [a, i]), { onFocusForGetItemComponent: E, scrollerRef: D, ...ee } = uP({
		...d,
		items: h,
		isItemFocusable: C,
		getItemKey: S,
		scrollPaddingTop: x
	}, c), O = u((e, t) => {
		E({ item: e }, t);
	}, [E]), k = u((e, t) => {
		E({ header: e }, t);
	}, [E]), te = u((e, n, i) => {
		let a = h[e], o = v[e];
		if ("header" in a) return r(o, a.header, i, k);
		let s = e - (o + 1);
		return t(s, a.item, i, O, o);
	}, [
		h,
		v,
		r,
		t,
		O,
		k
	]), ne = y([]), re = y(null), ie = y(null), [ae, oe] = b(0), se = u(() => {
		let e = ie.current;
		if (!e || v.length === 0) return;
		let t = e.scrollTop, n = ne.current, r = n.length ? n[0].index : 0, i = n.length ? n[0].offset : 0;
		for (let e of n) e.offset <= t + 1 && e.offset > i && (i = e.offset, r = e.index);
		let a = v[r] ?? 0;
		oe((e) => e === a ? e : a);
	}, [v]), ce = u((e) => {
		ne.current = e.map((e) => ({
			index: e.index,
			offset: e.offset
		})), se();
	}, [se]), le = u((e) => {
		D?.(e), ie.current = e instanceof HTMLElement ? e : null;
	}, [D]), ue = u((e) => {
		let t = ie.current;
		t && (t.scrollTop += e.deltaY * (e.deltaMode === 1 ? 16 : 1));
	}, []);
	g(() => {
		re.current && m(re.current.offsetHeight);
	}, [ae, n]), f(() => {
		se();
	}, [n, se]);
	let de = Math.min(ae, n.length - 1), A = l && de >= 0 ? l(de, n[de].header, ee.context) : null;
	return /* @__PURE__ */ T("div", {
		className: fP.stickyRoot,
		children: [A != null && /* @__PURE__ */ w("div", {
			className: fP.stickyHeader,
			ref: re,
			onWheel: ue,
			children: A
		}), /* @__PURE__ */ w(Pe, {
			itemContent: te,
			data: h,
			...ee,
			components: { Item: pP },
			scrollerRef: le,
			itemsRendered: ce,
			onScroll: se
		})]
	});
}
// src/core/VirtualizedList/accessbility.ts
function hP(e, t) {
	switch (e) {
		case "listbox": return { role: "listbox" };
		case "treegrid": return {
			role: "treegrid",
			"aria-rowcount": t
		};
	}
}
function gP(e, t, n) {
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
function _P(e, t, n) {
	return {
		role: "row",
		"aria-level": 1,
		"aria-posinset": t + 1,
		"aria-rowindex": e + 1,
		"aria-setsize": n
	};
}
// ../../node_modules/.pnpm/@dnd-kit+abstract@0.5.3/node_modules/@dnd-kit/abstract/modifiers.js
var vP = Object.defineProperty, yP = Object.defineProperties, bP = Object.getOwnPropertyDescriptors, xP = Object.getOwnPropertySymbols, SP = Object.prototype.hasOwnProperty, CP = Object.prototype.propertyIsEnumerable, wP = (e, t, n) => t in e ? vP(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, TP = (e, t) => {
	for (var n in t ||= {}) SP.call(t, n) && wP(e, n, t[n]);
	if (xP) for (var n of xP(t)) CP.call(t, n) && wP(e, n, t[n]);
	return e;
}, EP = (e, t) => yP(e, bP(t)), DP = class extends pD {
	apply({ transform: e }) {
		if (!this.options) return e;
		let { axis: t, value: n } = this.options;
		return EP(TP({}, e), { [t]: n });
	}
};
DP.configure = GT(DP);
var OP = DP, kP = OP.configure({
	axis: "x",
	value: 0
});
OP.configure({
	axis: "y",
	value: 0
});
var AP = class extends pD {
	apply({ transform: e }) {
		let { size: t = 20 } = this.options ?? {}, n = typeof t == "number" ? t : t.x, r = typeof t == "number" ? t : t.y;
		return EP(TP({}, e), {
			x: Math.ceil(e.x / n) * n,
			y: Math.ceil(e.y / r) * r
		});
	}
};
AP.configure = GT(AP);
var jP = {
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
}, MP = { sectionLabel: "_sectionLabel_rnzlx_8" };
// src/room-list/VirtualizedRoomListView/RoomListItemWrapper/RoomListItemView/RoomListItemMoreOptionsMenu.tsx
function NP({ vm: e, onOpenChange: t }) {
	let [n, r] = b(!1);
	return /* @__PURE__ */ w(ve, {
		open: n,
		onOpenChange: (e) => {
			r(e), t?.(e);
		},
		title: H("room_list|room|more_options"),
		showTitle: !1,
		align: "start",
		trigger: /* @__PURE__ */ w(j, {
			tooltip: H("room_list|room|more_options"),
			"aria-label": H("room_list|room|more_options"),
			size: "24px",
			style: { padding: "2px" },
			children: /* @__PURE__ */ w(w2, {})
		}),
		children: /* @__PURE__ */ w(PP, { vm: e })
	});
}
function PP({ vm: e }) {
	let t = V(e), n = t.sections.length > 0, r = _(() => t.sections.some((e) => e.isSelected), [t.sections]);
	return /* @__PURE__ */ T("div", {
		onKeyDown: (e) => e.stopPropagation(),
		children: [
			t.canMarkAsRead && /* @__PURE__ */ w(M, {
				Icon: f2,
				label: H("room_list|more_options|mark_read"),
				onSelect: e.onMarkAsRead,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			}),
			t.canMarkAsUnread && /* @__PURE__ */ w(M, {
				Icon: m2,
				label: H("room_list|more_options|mark_unread"),
				onSelect: e.onMarkAsUnread,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			}),
			t.canChangeSection && /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w(ke, {
				checked: t.isFavourite,
				Icon: Wy,
				label: H("room_list|more_options|favourited"),
				onSelect: e.onToggleFavorite,
				onClick: (e) => e.stopPropagation()
			}), /* @__PURE__ */ w(ke, {
				checked: t.isLowPriority,
				Icon: Bv,
				label: H("room_list|more_options|low_priority"),
				onSelect: e.onToggleLowPriority,
				onClick: (e) => e.stopPropagation()
			})] }),
			/* @__PURE__ */ w(M, {
				Icon: X2,
				label: H("common|settings"),
				onSelect: () => e.onSettingSelection(),
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			}),
			/* @__PURE__ */ w(Ce, {}),
			t.canInvite && /* @__PURE__ */ w(M, {
				Icon: o4,
				label: H("action|invite"),
				onSelect: e.onInvite,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			}),
			t.canCopyRoomLink && /* @__PURE__ */ w(M, {
				Icon: o2,
				label: H("room_list|more_options|copy_link"),
				onSelect: e.onCopyRoomLink,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			}),
			t.areSectionsEnabled && t.canChangeSection && /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ T(Te, {
				trigger: /* @__PURE__ */ w(M, {
					Icon: Hv,
					label: H("room_list|more_options|move_to_section"),
					onSelect: null
				}),
				children: [
					t.sections.map((t) => /* @__PURE__ */ w(M, {
						label: t.name,
						labelProps: { className: MP.sectionLabel },
						onSelect: () => e.onToggleSection(t.tag),
						onClick: (e) => e.stopPropagation(),
						hideChevron: !0,
						"aria-checked": t.isSelected,
						children: t.isSelected && /* @__PURE__ */ w(ny, {
							color: "var(--cpd-color-icon-tertiary)",
							width: "24px",
							height: "24px"
						})
					}, t.tag)),
					n && /* @__PURE__ */ w(Ce, {}),
					/* @__PURE__ */ w(M, {
						label: H("action|new_section"),
						onSelect: e.onCreateSection,
						hideChevron: !0
					})
				]
			}), r && /* @__PURE__ */ w(M, {
				Icon: v2,
				label: H("room_list|more_options|remove_from_section"),
				onSelect: e.onRemoveFromSection,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			})] }),
			/* @__PURE__ */ w(Ce, {}),
			/* @__PURE__ */ w(M, {
				kind: "critical",
				Icon: i2,
				label: H("room_list|more_options|leave_room"),
				onSelect: e.onLeaveRoom,
				onClick: (e) => e.stopPropagation(),
				hideChevron: !0
			})
		]
	});
}
// src/room-list/VirtualizedRoomListView/RoomListItemWrapper/RoomListItemView/RoomListItemContextMenu.tsx
var FP = ({ vm: e, children: t }) => /* @__PURE__ */ w(ie, {
	title: H("room_list|room|more_options"),
	showTitle: !1,
	hasAccessibleAlternative: !0,
	trigger: t,
	children: /* @__PURE__ */ w(PP, { vm: e })
}), IP = ({ hasAnyNotificationOrActivity: e, muted: t, callType: n, isUnsentMessage: r, invited: i, isMention: a, isNotification: o, isActivityNotification: s, count: c }) => !e && !t && !n ? null : /* @__PURE__ */ T(B, {
	align: "center",
	justify: "center",
	gap: "var(--cpd-space-1x)",
	"data-testid": "notification-decoration",
	children: [
		r && /* @__PURE__ */ w(Py, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-critical-primary)"
		}),
		n === "video" && /* @__PURE__ */ w(f4, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-accent-primary)"
		}),
		n === "voice" && /* @__PURE__ */ w(S4, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-accent-primary)"
		}),
		i && /* @__PURE__ */ w(My, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-accent-primary)"
		}),
		a && /* @__PURE__ */ w(g2, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-accent-primary)"
		}),
		(a || o) && /* @__PURE__ */ w(je, { count: c || null }),
		s && /* @__PURE__ */ w(Ae, {}),
		t && /* @__PURE__ */ w(b2, {
			width: "20px",
			height: "20px",
			fill: "var(--cpd-color-icon-tertiary)"
		})
	]
}), LP = /* @__PURE__ */ function(e) {
	return e.AllMessages = "all_messages", e.AllMessagesLoud = "all_messages_loud", e.MentionsOnly = "mentions_only", e.Mute = "mute", e;
}({});
// src/room-list/VirtualizedRoomListView/RoomListItemWrapper/RoomListItemView/RoomListItemNotificationMenu.tsx
function RP({ vm: e, onOpenChange: t }) {
	let n = V(e), [r, i] = b(!1), a = n.roomNotifState === LP.Mute, o = /* @__PURE__ */ w(ny, {
		width: "24px",
		height: "24px",
		color: "var(--cpd-color-icon-primary)"
	});
	return /* @__PURE__ */ w(ve, {
		open: r,
		onOpenChange: (e) => {
			i(e), t?.(e);
		},
		title: H("room_list|notification_options"),
		showTitle: !1,
		align: "start",
		trigger: /* @__PURE__ */ w(j, {
			size: "24px",
			style: { padding: "2px" },
			tooltip: H("room_list|notification_options"),
			"aria-label": H("room_list|notification_options"),
			children: w(a ? b2 : S2, {})
		}),
		children: /* @__PURE__ */ T("div", {
			onKeyDown: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ w(M, {
					"aria-selected": n.roomNotifState === LP.AllMessages,
					hideChevron: !0,
					label: H("notifications|default_settings"),
					onSelect: () => e.onSetRoomNotifState(LP.AllMessages),
					onClick: (e) => e.stopPropagation(),
					children: n.roomNotifState === LP.AllMessages && o
				}),
				/* @__PURE__ */ w(M, {
					"aria-selected": n.roomNotifState === LP.AllMessagesLoud,
					hideChevron: !0,
					label: H("notifications|all_messages"),
					onSelect: () => e.onSetRoomNotifState(LP.AllMessagesLoud),
					onClick: (e) => e.stopPropagation(),
					children: n.roomNotifState === LP.AllMessagesLoud && o
				}),
				/* @__PURE__ */ w(M, {
					"aria-selected": n.roomNotifState === LP.MentionsOnly,
					hideChevron: !0,
					label: H("notifications|mentions_keywords"),
					onSelect: () => e.onSetRoomNotifState(LP.MentionsOnly),
					onClick: (e) => e.stopPropagation(),
					children: n.roomNotifState === LP.MentionsOnly && o
				}),
				/* @__PURE__ */ w(M, {
					"aria-selected": n.roomNotifState === LP.Mute,
					hideChevron: !0,
					label: H("notifications|mute_room"),
					onSelect: () => e.onSetRoomNotifState(LP.Mute),
					onClick: (e) => e.stopPropagation(),
					children: n.roomNotifState === LP.Mute && o
				})
			]
		})
	});
}
var zP = {
	roomListItem: "_roomListItem_12r2c_8",
	hoverMenu: "_hoverMenu_12r2c_32",
	keyboardActive: "_keyboardActive_12r2c_42",
	container: "_container_12r2c_49",
	selected: "_selected_12r2c_54",
	notificationDecoration: "_notificationDecoration_12r2c_63",
	dragging: "_dragging_12r2c_76",
	dragSource: "_dragSource_12r2c_82",
	content: "_content_12r2c_86",
	text: "_text_12r2c_91",
	ellipsis: "_ellipsis_12r2c_95",
	roomName: "_roomName_12r2c_96",
	userStatusEmoji: "_userStatusEmoji_12r2c_108",
	bold: "_bold_12r2c_132",
	firstItem: "_firstItem_12r2c_145",
	lastItem: "_lastItem_12r2c_149"
}, BP = ({ showMoreOptionsMenu: e, showNotificationMenu: t, vm: n, onMenuOpenChange: r }) => /* @__PURE__ */ T(B, {
	className: zP.hoverMenu,
	align: "center",
	gap: "var(--cpd-space-1x)",
	children: [e && /* @__PURE__ */ w(NP, {
		vm: n,
		onOpenChange: r
	}), t && /* @__PURE__ */ w(RP, {
		vm: n,
		onOpenChange: r
	})]
}), VP = c(function({ vm: e, renderAvatar: t, isDragging: n = !1, showHoverMenu: r = !1, onMenuOpenChange: i }) {
	let a = V(e);
	return /* @__PURE__ */ T(B, {
		className: (0, R.default)(zP.container, { [zP.dragging]: n }),
		gap: "var(--cpd-space-3x)",
		align: "center",
		children: [t(a.room), /* @__PURE__ */ T(B, {
			className: zP.content,
			gap: "var(--cpd-space-2x)",
			align: "center",
			justify: "space-between",
			children: [
				/* @__PURE__ */ T("div", {
					className: zP.ellipsis,
					children: [/* @__PURE__ */ T("div", {
						className: zP.roomName,
						title: a.name,
						"data-testid": "room-name",
						children: [a.name, a.userStatus && /* @__PURE__ */ w(P, {
							description: a.userStatus.text,
							maxWidth: "30ch",
							maxLines: 1,
							children: /* @__PURE__ */ w(N, {
								as: "span",
								className: zP.userStatusEmoji,
								children: a.userStatus.emoji
							})
						})]
					}), a.messagePreview && /* @__PURE__ */ w(N, {
						as: "div",
						size: "sm",
						className: zP.ellipsis,
						title: a.messagePreview,
						children: a.messagePreview
					})]
				}),
				!n && r && (a.showMoreOptionsMenu || a.showNotificationMenu) && /* @__PURE__ */ w(BP, {
					showMoreOptionsMenu: a.showMoreOptionsMenu,
					showNotificationMenu: a.showNotificationMenu,
					vm: e,
					onMenuOpenChange: i
				}),
				/* @__PURE__ */ w("div", {
					className: zP.notificationDecoration,
					"aria-hidden": !0,
					children: /* @__PURE__ */ w(IP, { ...a.notification })
				})
			]
		})]
	});
});
// src/room-list/VirtualizedRoomListView/RoomListItemWrapper/RoomListItemView/RoomListItemView.tsx
function HP(e, t) {
	return t.isUnsentMessage ? H("room_list|a11y|unsent_message", { roomName: e }) : t.invited ? H("room_list|a11y|invitation", { roomName: e }) : t.isMention && t.count ? H("room_list|a11y|mention", {
		roomName: e,
		count: t.count
	}) : t.hasUnreadCount && t.count ? H("room_list|a11y|unread", {
		roomName: e,
		count: t.count
	}) : t.callType === "voice" ? H("room_list|a11y|voice_call", { roomName: e }) : t.callType === "video" ? H("room_list|a11y|video_call", { roomName: e }) : H("room_list|a11y|default", { roomName: e });
}
var UP = c(function({ vm: e, isSelected: t, isFocused: n, onFocus: r, isFirstItem: i, isLastItem: a, renderAvatar: o, isDragSource: s = !1, ref: c, ...l }) {
	let d = y(null), p = J6([c, d]), m = V(e), [h, g] = b(!1), [_, v] = b(!1), [x, S] = b(0), C = u((e) => S((t) => Math.max(0, t + (e ? 1 : -1))), []);
	f(() => {
		n && d.current?.focus({ preventScroll: !0 });
	}, [n]);
	let T = () => v(!0), E = () => v(!1), D = (e) => {
		r(m.id, e), e.currentTarget.contains(e.target) && e.target.matches(":focus-visible") && g(!0);
	}, ee = (e) => {
		!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.querySelector("[data-state=\"open\"]") && g(!1);
	}, O = HP(m.name, m.notification);
	return /* @__PURE__ */ w(FP, {
		vm: e,
		children: /* @__PURE__ */ w(B, {
			as: "button",
			ref: p,
			className: (0, R.default)(zP.roomListItem, "mx_RoomListItemView", {
				[zP.keyboardActive]: h,
				[zP.selected]: t,
				[zP.bold]: m.isBold,
				[zP.firstItem]: i,
				[zP.lastItem]: a,
				[zP.dragSource]: s,
				mx_RoomListItemView_selected: t
			}),
			gap: "var(--cpd-space-3x)",
			align: "stretch",
			type: "button",
			"aria-label": O,
			onClick: e.onOpenRoom,
			onFocus: D,
			onBlur: ee,
			onMouseMove: T,
			onMouseLeave: E,
			tabIndex: n ? 0 : -1,
			"aria-selected": l.role === "option" ? t : void 0,
			...l,
			children: /* @__PURE__ */ w(VP, {
				vm: e,
				renderAvatar: o,
				showHoverMenu: _ || h || x > 0,
				onMenuOpenChange: C
			})
		})
	});
}), WP = c(function({ vm: e, isDragging: t = !1 }) {
	let { title: n, displaySectionMenu: r, notification: i, isExpanded: a } = V(e);
	return /* @__PURE__ */ T(B, {
		className: (0, R.default)(jP.container, { [jP.dragging]: t }),
		align: "center",
		justify: "space-between",
		gap: "var(--cpd-space-2x)",
		children: [
			/* @__PURE__ */ T(B, {
				align: "center",
				gap: "var(--cpd-space-0-5x)",
				children: [/* @__PURE__ */ w(cy, {
					className: jP.chevron,
					width: "24px",
					height: "24px",
					fill: "var(--cpd-color-icon-secondary)"
				}), /* @__PURE__ */ w("span", {
					className: jP.title,
					children: n
				})]
			}),
			!a && i && /* @__PURE__ */ w("div", {
				className: jP.notificationDecoration,
				"aria-hidden": !0,
				children: /* @__PURE__ */ w(IP, { ...i })
			}),
			r && !t && /* @__PURE__ */ w(GP, { vm: e })
		]
	});
});
function GP({ vm: e }) {
	let [t, n] = b(!1);
	return /* @__PURE__ */ w(ve, {
		open: t,
		onOpenChange: n,
		title: H("room_list|section_header|more_options"),
		showTitle: !1,
		align: "start",
		trigger: /* @__PURE__ */ w(j, {
			className: jP.menu,
			tooltip: H("room_list|section_header|more_options"),
			"aria-label": H("room_list|section_header|more_options"),
			size: "24px",
			style: { padding: "2px" },
			color: "var(--cpd-color-icon-primary)",
			children: /* @__PURE__ */ w(w2, { fill: "var(--cpd-color-icon-primary)" })
		}),
		children: /* @__PURE__ */ T("div", {
			onKeyDown: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ w(M, {
				hideChevron: !0,
				Icon: Ay,
				label: H("room_list|section_header|edit_section"),
				onSelect: () => e.editSection(),
				onClick: (e) => e.stopPropagation()
			}), /* @__PURE__ */ w(M, {
				hideChevron: !0,
				Icon: vy,
				label: H("room_list|section_header|remove_section"),
				onSelect: () => e.removeSection(),
				onClick: (e) => e.stopPropagation()
			})]
		})
	});
}
// src/room-list/VirtualizedRoomListView/dragAndDrop.ts
function KP(e) {
	return e?.type === "section";
}
function qP(e) {
	return e?.type === "room";
}
function JP(e, t) {
	switch (e) {
		case "nonDm": return !qP(t) || t.isDm;
		case "dm": return !qP(t) || !t.isDm;
		case "any": return !1;
		case "none": return !0;
	}
}
// src/room-list/VirtualizedRoomListView/RoomListSectionHeaderView/RoomListSectionHeaderView.tsx
var YP = c(function({ vm: e, isFocused: t, onFocus: n, indexInList: r, sectionIndex: i, sectionCount: a, roomCountInSection: o }) {
	let { translate: s } = z(), { id: c, title: l, isExpanded: u, isUnread: d, canBeReordered: p, acceptedRoomKind: m } = V(e), h = i === a - 1, { ref: g, handleRef: _, isDragSource: v } = EN({
		id: c,
		data: {
			type: "section",
			index: i
		},
		plugins: [jj.configure({ feedback: "clone" })],
		modifiers: [kP],
		disabled: !p
	}), { source: x } = oP(), S = x?.data, C = KP(S), { ref: T, isDropTarget: E } = aP({
		id: c,
		data: {
			type: "section",
			index: i
		},
		disabled: v || (C ? !p : JP(m, S))
	}), D = E && S?.type === "room", ee = E && C, O = KP(S) ? S.index : -1, k = ee && O > i, te = ee && !k, ne = ee && k, re = y(u);
	v || (re.current = u);
	let ie = v ? re.current : u, ae = y(null), oe = J6([
		...p ? [g, _] : [],
		T,
		ae
	]);
	f(() => {
		t && ae.current?.focus({ preventScroll: !0 });
	}, [t]);
	let [se, ce] = b(!1), le = (e) => {
		n(c, e), !e.currentTarget.contains(e.relatedTarget) && e.currentTarget.matches(":focus-visible") && ce(!0);
	}, ue = (e) => {
		!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.querySelector("[data-state=\"open\"]") && ce(!1);
	};
	return /* @__PURE__ */ w("div", {
		"aria-expanded": ie,
		..._P(r, i, o),
		children: /* @__PURE__ */ w("div", {
			role: "gridcell",
			"aria-expanded": ie,
			children: /* @__PURE__ */ w("button", {
				ref: oe,
				type: "button",
				className: (0, R.default)(jP.header, {
					[jP.keyboardActive]: se,
					[jP.firstHeader]: i === 0,
					[jP.lastHeader]: !u && h,
					[jP.unread]: d,
					[jP.dragSource]: v,
					[jP.dropTarget]: D,
					[jP.dropTargetBottom]: te,
					[jP.dropTargetTop]: ne
				}),
				onClick: () => !v && e.onClick(),
				onKeyDown: (t) => {
					t.code === "ArrowRight" && !u || t.code === "ArrowLeft" && u ? (t.preventDefault(), t.stopPropagation(), e.onClick()) : t.code === "ArrowRight" && u && o > 0 && (t.preventDefault(), t.stopPropagation(), t.currentTarget.dispatchEvent(new KeyboardEvent("keydown", {
						code: "ArrowDown",
						key: "ArrowDown",
						bubbles: !0
					})));
				},
				"aria-expanded": ie,
				onFocus: le,
				onBlur: ue,
				tabIndex: t ? 0 : -1,
				"aria-label": s(d ? "room_list|section_header|toggle_unread" : "room_list|section_header|toggle", { section: l }),
				children: /* @__PURE__ */ w(WP, { vm: e })
			})
		})
	});
}), XP = c(function({ vm: e, isFirst: t }) {
	let { isExpanded: n, isUnread: r } = V(e);
	return /* @__PURE__ */ w("div", {
		className: jP.stickyBackground,
		"aria-hidden": !0,
		children: /* @__PURE__ */ w("button", {
			type: "button",
			className: (0, R.default)(jP.header, {
				[jP.firstHeader]: t,
				[jP.unread]: r
			}),
			"aria-expanded": n,
			onClick: e.onClick,
			tabIndex: -1,
			children: /* @__PURE__ */ w(WP, { vm: e })
		})
	});
}), ZP = { dragOverlay: "_dragOverlay_s80l5_8" }, QP = c(function({ vm: e }) {
	return /* @__PURE__ */ w("div", {
		"aria-hidden": !0,
		className: (0, R.default)(jP.header, ZP.dragOverlay),
		children: /* @__PURE__ */ w(WP, {
			vm: e,
			isDragging: !0
		})
	});
}), $P = c(function({ roomIndex: e, roomCount: t, roomIndexInSection: n, isInFlatList: r, ...i }) {
	if (r) return /* @__PURE__ */ w(UP, {
		...i,
		...gP("listbox", e, t)
	});
	let a = n === 0;
	return /* @__PURE__ */ w("div", {
		...gP("treegrid", e, n),
		children: /* @__PURE__ */ w("div", {
			role: "gridcell",
			"aria-selected": i.isSelected,
			children: /* @__PURE__ */ w(eF, {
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
function eF(e) {
	let t = V(e.vm), { ref: n, handleRef: r, isDragSource: i } = EN({
		id: t.id,
		data: {
			type: "room",
			isDm: t.isDm
		},
		plugins: [jj.configure({ feedback: "clone" })],
		modifiers: [kP],
		disabled: !t.canChangeSection
	}), a = J6([n, r]);
	return /* @__PURE__ */ w(UP, {
		...e,
		ref: t.canChangeSection ? a : void 0,
		isDragSource: i
	});
}
var tF = { dragOverlay: "_dragOverlay_vsda5_8" }, nF = c(function({ vm: e, renderAvatar: t }) {
	return /* @__PURE__ */ w(B, {
		"aria-hidden": !0,
		className: (0, R.default)(zP.roomListItem, tF.dragOverlay),
		gap: "var(--cpd-space-3x)",
		align: "stretch",
		children: /* @__PURE__ */ w(VP, {
			vm: e,
			renderAvatar: t,
			isDragging: !0
		})
	});
});
// src/room-list/VirtualizedRoomListView/RoomListAccessibilityPlugin.ts
function rF(e, t = "polite") {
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
function iF(e, t) {
	let n = document.createElement("div");
	return n.id = e, n.style.display = "none", n.textContent = t, n;
}
var aF = class extends ZT {
	liveRegion;
	assertiveRegion;
	instructions;
	unsubscribers = [];
	constructor(e, t) {
		super(e, t);
		let n = crypto.randomUUID(), r = crypto.randomUUID(), i = crypto.randomUUID();
		this.liveRegion = rF(n), this.assertiveRegion = rF(r, "assertive"), document.body.append(this.liveRegion, this.assertiveRegion);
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
		t?.instructions && (this.instructions = iF(i, t.instructions), document.body.append(this.instructions), this.registerEffect(() => {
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
function oF(e) {
	let { translate: t } = z(), n = u((t) => KP(t.data) ? e.getSectionHeaderViewModel(t.id).getSnapshot().title : e.getRoomItemViewModel(t.id)?.getSnapshot().name, [e]), r = _(() => ({
		dragstart: ({ operation: { source: e } }) => {
			if (!e) return;
			let r = n(e);
			if (r !== void 0) return t("room_list|a11y|drag_start", { source: r });
		},
		dragover: ({ operation: { source: r, target: i } }) => {
			if (!r) return;
			let a = n(r);
			if (a === void 0) return;
			if (KP(r.data) && !i) return t("room_list|a11y|drag_over_original", { source: a });
			if (!i) return;
			let o = e.getSectionHeaderViewModel(i.id).getSnapshot().title;
			return KP(r.data) && KP(i.data) ? r.data.index > i.data.index ? t("room_list|a11y|drag_over_before", {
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
			if (KP(r.data) && !i) return t("room_list|a11y|drag_end_original", { source: o });
			if (!i) return;
			let s = e.getSectionHeaderViewModel(i.id).getSnapshot().title;
			return KP(r.data) && KP(i.data) ? r.data.index > i.data.index ? t("room_list|a11y|drag_end_before", {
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
	return u((e) => [...e.filter((e) => e !== NA), WT(aF, {
		announcements: r,
		instructions: i
	})], [r, i]);
}
var sF = { roomList: "_roomList_1yq7k_11" }, cF = 1300;
function lF(e, t) {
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
function uF({ vm: e, renderAvatar: n, onKeyDown: r }) {
	let { translate: i } = z(), { roomListState: a, sections: o, isFlatList: s } = V(e), c = a.activeRoomIndex, l = a.scrollToSectionTag, d = y(void 0), p = y(void 0), m = y(null), h = u((e) => {
		m.current = e;
	}, []), v = y(null), b = y(null), x = y(/* @__PURE__ */ new Map()), S = y(null), C = y(-1), E = u(() => {
		let t = -1;
		for (let [e, n] of x.current) {
			if (!n) continue;
			let r = Number(e.dataset.itemIndex);
			Number.isFinite(r) && r > t && (t = r);
		}
		t !== C.current && (C.current = t, e.updateVisibleFold(t));
	}, [e]), D = u((e) => {
		for (let t of e) x.current.set(t.target, t.isIntersecting);
		E();
	}, [E]), ee = u(() => {
		let e = v.current, t = b.current;
		if (!e || !t) return;
		let n = new Set(e.querySelectorAll("[data-item-index]"));
		for (let e of n) x.current.has(e) || (t.observe(e), x.current.set(e, !1));
		for (let e of x.current.keys()) n.has(e) || (t.unobserve(e), x.current.delete(e));
		E();
	}, [E]), O = u(() => {
		S.current === null && (S.current = requestAnimationFrame(() => {
			S.current = null, ee();
		}));
	}, [ee]), k = u((e) => {
		b.current?.disconnect(), b.current = null, x.current.clear(), C.current = -1, S.current !== null && (cancelAnimationFrame(S.current), S.current = null);
		let t = e instanceof HTMLElement ? e : null;
		v.current = t, t && (b.current = new IntersectionObserver(D, { root: t }), O());
	}, [D, O]), te = _(() => o.flatMap((e) => e.roomIds), [o]), ne = te.length, re = o.length, ie = ne + re, ae = _(() => o.map((e) => ({
		header: e.id,
		items: e.roomIds
	})), [o]), oe = u((e, t) => {
		let n, r, i = 0, a = 0;
		for (let s of o) {
			let o = i + s.roomIds.length;
			if (n === void 0 && e <= o && (n = a + Math.max(0, e - i - 1)), r === void 0 && t <= o && (r = a + Math.max(0, t - i)), n !== void 0 && r !== void 0) break;
			i = o + 1, a += s.roomIds.length;
		}
		return [n ?? 0, r ?? a];
	}, [o]), se = u((t) => {
		if (s) e.updateVisibleRooms(t.startIndex, t.endIndex + 1);
		else {
			let [n, r] = oe(t.startIndex, t.endIndex);
			e.updateVisibleRooms(n, r);
		}
		O();
	}, [
		e,
		O,
		s,
		oe
	]), ce = oF(e), le = u((e, r, i, a, o, s) => {
		let { activeRoomIndex: c, roomCount: l, vm: u, isFlatList: d } = i.context, f = c === e, p = u.getRoomItemViewModel(r);
		if (!p) return /* @__PURE__ */ w(t.Fragment, {}, `stale-${e}`);
		let m = i.focused && i.tabIndexKey === r, h = d && e === 0, g = !(!d && !o || e !== l - 1);
		return /* @__PURE__ */ w($P, {
			vm: p,
			renderAvatar: n,
			isSelected: f,
			isFocused: m,
			onFocus: a,
			roomIndex: e,
			roomIndexInSection: s || 0,
			roomCount: l,
			isFirstItem: h,
			isLastItem: g,
			isInFlatList: d
		}, r);
	}, [n]), ue = u((e, t, n, r, i) => {
		let { sections: a } = n.context, o = a[i].roomIds.findIndex((e) => e === t), s = i === a.length - 1;
		return le(e, t, n, r, s, o);
	}, [le]), de = u((e, t, n, r) => le(e, t, n, r), [le]), A = u((e, t, n, r) => {
		let { vm: i, sectionCount: a, sections: o } = n.context, s = i.getSectionHeaderViewModel(t), c = o.slice(0, e).reduce((e, t) => e + t.roomIds.length + 1, 0), l = o[e].roomIds.length, u = n.focused && n.tabIndexKey === t;
		return /* @__PURE__ */ w(YP, {
			vm: s,
			isFocused: u,
			onFocus: r,
			indexInList: c,
			sectionIndex: e,
			sectionCount: a,
			roomCountInSection: l
		}, t);
	}, []), fe = u((e, t, n) => {
		let r = n.context.vm.getSectionHeaderViewModel(t);
		return /* @__PURE__ */ w(XP, {
			vm: r,
			isFirst: e === 0
		}, t);
	}, []), j = u((e) => e, []), pe = u((e) => e, []), me = _(() => ({
		spaceId: a.spaceId || "",
		filterKeys: a.filterKeys,
		sections: o,
		activeRoomIndex: c,
		roomCount: ne,
		sectionCount: re,
		vm: e,
		isFlatList: s
	}), [
		a.spaceId,
		a.filterKeys,
		o,
		c,
		ne,
		re,
		e,
		s
	]), he = _(() => {
		if (c !== void 0) return s ? c : lF(o, c);
	}, [
		c,
		s,
		o
	]), ge = u((e) => {
		let { spaceId: t, filterKeys: n } = e.context.context, r = d.current !== t || !i0(p.current, n);
		return p.current = n, d.current = t, r ? {
			align: "start",
			index: he ?? 0,
			behavior: "auto"
		} : !1;
	}, [he]);
	g(() => {
		if (l === void 0) return;
		let e = o.findIndex((e) => e.id === l);
		if (e === -1) return;
		let t = o.slice(0, e).reduce((e, t) => e + t.roomIds.length + 1, 0);
		m.current?.scrollIntoView({
			index: t,
			align: "start",
			behavior: "auto"
		});
	}, [l, o]), f(() => (e.setScrollToIndex((e) => m.current?.scrollIntoView({
		index: e,
		align: "center",
		behavior: "auto"
	})), () => e.setScrollToIndex(void 0)), [e]);
	let _e = u(() => !0, []), ve = u(() => !0, []), M = _(() => ({
		top: cF,
		bottom: cF
	}), []), ye = {
		context: me,
		scrollIntoViewOnChange: ge,
		...he === void 0 ? {} : { initialTopMostItemIndex: he },
		"data-testid": "room-list",
		"aria-label": i("room_list|list_title"),
		getItemKey: j,
		isItemFocusable: _e,
		rangeChanged: se,
		scrollerRef: k,
		onKeyDown: r,
		increaseViewportBy: M,
		className: sF.roomList
	};
	return s ? /* @__PURE__ */ w(dP, {
		...ye,
		...hP("listbox"),
		scrollHandleRef: h,
		items: te,
		getItemComponent: de
	}) : /* @__PURE__ */ T(SN, {
		onDragStart: (t) => {
			e.onSectionOrRoomDragStart();
		},
		onDragEnd: (t) => {
			let { source: n, target: r } = t.operation;
			e.onSectionOrRoomDragEnd(), !t.canceled && n && r && (KP(n.data) ? e.changeSectionOrder(String(n.id), String(r.id)) : e.changeRoomSection(String(n.id), String(r.id)));
		},
		sensors: [EM.configure({ activationConstraints(e) {
			return e.pointerType === "touch" ? [new SM.Delay({
				value: 250,
				tolerance: 5
			})] : [new SM.Distance({ value: 5 })];
		} }), gM.configure({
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
		plugins: ce,
		children: [/* @__PURE__ */ w(ON, {
			dropAnimation: null,
			children: /* @__PURE__ */ w(fF, {
				vm: e,
				renderAvatar: n
			})
		}), /* @__PURE__ */ w(dF, {
			...ye,
			...hP("treegrid", ie),
			scrollHandleRef: h,
			groups: ae,
			getHeaderKey: pe,
			getGroupHeaderComponent: A,
			getItemComponent: ue,
			isGroupHeaderFocusable: ve,
			renderStickyHeader: fe
		})]
	});
}
function dF(e) {
	let { source: t } = oP();
	return /* @__PURE__ */ w(mP, {
		...e,
		disableKeyboardNavigation: t !== null
	});
}
function fF({ vm: e, renderAvatar: t }) {
	let { source: n } = oP();
	if (!n) return null;
	if (KP(n.data)) {
		let t = e.getSectionHeaderViewModel(String(n.id));
		return /* @__PURE__ */ w(QP, { vm: t });
	}
	let r = e.getRoomItemViewModel(String(n.id));
	return r ? /* @__PURE__ */ w(nF, {
		vm: r,
		renderAvatar: t
	}) : null;
}
var pF = { toast: "_toast_vbkbz_8" };
// src/room-list/RoomListView/RoomListToast/RoomListToast.tsx
function mF({ type: e, onClose: t, onClick: n }) {
	let { translate: r } = z();
	if (e === "unread_activity") return /* @__PURE__ */ w(Oe, {
		className: pF.toast,
		Icon: Bv,
		onClick: n,
		children: r("room_list|unread_messages")
	});
	let i = r(e === "section_created" ? "room_list|section_created" : "room_list|chat_moved");
	return /* @__PURE__ */ w(Oe, {
		className: pF.toast,
		onClose: t,
		tooltip: r("action|close"),
		children: i
	});
}
var hF = {
	list: "_list_1hk4o_8",
	scrollbar: "_scrollbar_1hk4o_13"
}, gF = ({ vm: e, renderAvatar: t, onKeyDown: n }) => {
	let r = V(e), i;
	return i = r.isLoadingRooms ? /* @__PURE__ */ w(aC, {}) : r.isRoomListEmpty ? /* @__PURE__ */ w(sC, { vm: e }) : /* @__PURE__ */ w(uF, {
		vm: e,
		renderAvatar: t,
		onKeyDown: n
	}), /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w("div", { children: /* @__PURE__ */ w(rC, {
		filterIds: r.filterIds,
		activeFilterId: r.activeFilterId,
		onToggleFilter: e.onToggleFilter
	}) }), /* @__PURE__ */ w(B, {
		direction: "column",
		className: hF.list,
		children: /* @__PURE__ */ T(sv, {
			className: hF.scrollbar,
			children: [i, r.toast && /* @__PURE__ */ w(mF, {
				type: r.toast,
				onClose: e.closeToast,
				onClick: e.scrollToUnreadActivity
			})]
		})
	})] });
}, _F = {
	"box-flex": "_box-flex_1odfs_9",
	"box-shrink": "_box-shrink_1odfs_13",
	"box-grow": "_box-grow_1odfs_17"
};
// src/core/utils/Box/Box.ts
function vF({ as: e = "div", flex: n = null, shrink: r = null, grow: i = null, className: a, children: o, ...s }) {
	let c = _(() => {
		let e = {};
		return n && (e["--mx-box-flex"] = n), r && (e["--mx-box-shrink"] = r), i && (e["--mx-box-grow"] = i), e;
	}, [
		n,
		i,
		r
	]);
	return t.createElement(e, {
		...s,
		className: (0, R.default)(a, {
			[_F["box-flex"]]: !!n,
			[_F["box-shrink"]]: !!r,
			[_F["box-grow"]]: !!i
		}),
		style: c
	}, o);
}
// src/resize/group/GroupView.tsx
function yF({ vm: e, children: t }) {
	return V(e), /* @__PURE__ */ w(ze, {
		onLayoutChanged: (t) => {
			let n = t[CF];
			e.onLeftPanelResized(n);
		},
		children: t
	});
}
var bF = {
	separator: "_separator_wo6l2_8",
	content: "_content_wo6l2_21",
	activeSeparatorContainer: "_activeSeparatorContainer_wo6l2_39",
	activeSeparator: "_activeSeparator_wo6l2_39",
	dragIcon: "_dragIcon_wo6l2_98"
};
// src/resize/separator/SeparatorView.tsx
function xF({ vm: e, className: t }) {
	let { translate: n } = z(), { isCollapsed: r } = V(e), i = r ? "bar" : "border", a = /* @__PURE__ */ w(P, {
		description: n("left_panel|separator_label"),
		placement: "right",
		disabled: i === "border",
		children: /* @__PURE__ */ w("div", {
			className: bF.content,
			children: /* @__PURE__ */ w(Oy, {
				className: bF.dragIcon,
				width: "20px",
				height: "12px",
				viewBox: "3.999704360961914 8.999704360961914 16.000295639038086 6.000591278076172",
				transform: "rotate(90)"
			})
		})
	}), o = /* @__PURE__ */ w("div", {
		className: bF.activeSeparatorContainer,
		children: /* @__PURE__ */ w("div", { className: bF.activeSeparator })
	});
	return /* @__PURE__ */ w(We, {
		className: (0, R.default)(bF.separator, t),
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
function SF({ vm: e, className: t, children: n, ...r }) {
	let { initialSize: i, isCollapsed: a } = V(e), [o, s] = Ge();
	f(() => {
		o && e.setPanelHandle(o);
	}, [e, o]);
	let c = i === void 0 ? r.defaultSize : `${i}%`;
	return /* @__PURE__ */ w(He, {
		inert: a,
		id: CF,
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
var CF = "left-panel", wF = {
	description: "_description_1qm4o_8",
	buttons: "_buttons_1qm4o_22"
};
// src/core/toast/GenericToast.tsx
function TF({ description: e, detail: t, primaryLabel: n, PrimaryIcon: r, secondaryLabel: i, SecondaryIcon: a, destructive: o, onPrimaryClick: s, onSecondaryClick: c, overrideWidth: l }) {
	let u = t ? /* @__PURE__ */ w("div", { children: t }) : null;
	return /* @__PURE__ */ T("div", { children: [/* @__PURE__ */ T("div", {
		className: wF.description,
		style: { maxWidth: l },
		children: [e, u]
	}), /* @__PURE__ */ T("div", {
		className: wF.buttons,
		"aria-live": "off",
		"data-testid": "toast-buttons",
		children: [c && i && /* @__PURE__ */ w(k, {
			onClick: c,
			kind: o === "secondary" ? "destructive" : "secondary",
			Icon: a,
			size: "md",
			children: i
		}), /* @__PURE__ */ w(k, {
			onClick: s,
			kind: o === "primary" ? "destructive" : "primary",
			Icon: r,
			size: "md",
			children: n
		})]
	})] });
}
// src/core/utils/ToastContext.ts
var EF = i(null);
EF.displayName = "ToastContext";
function DF() {
	let e = d(EF);
	if (!e) throw Error("Component must be wrapped in <ToastContext.Provider /> to use useToastContext");
	return e;
}
function OF() {
	let e = _(() => new kF(), []), [t, n] = b(e.getActiveToast()), r = u(() => {
		n(e.getActiveToast());
	}, [n, e]);
	return f(() => {
		e.setCallback(r);
	}, [e, r]), [t, e];
}
var kF = class {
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
}, AF = class e {
	namespace;
	root;
	constructor(e = [], t) {
		this.namespace = e, this.root = t;
	}
	get language() {
		return G0();
	}
	register = (e) => {
		let t = {};
		for (let n in e) for (let r in e[n]) t[r] = t[r] || {}, t[r][n] = e[n][r];
		for (let e in t) U0(e, this.nestUnderNamespace(t[e]));
	};
	registerLanguage = (e, t) => {
		let [n] = O0(e);
		U0(n, this.nestUnderNamespace(t));
	};
	nestUnderNamespace(e) {
		return this.namespace.reduceRight((e, t) => ({ [t]: e }), e);
	}
	translate = ((e, t, n) => {
		let r = [...this.namespace, e].join("|");
		return n ? H(r, t, n) : H(r, t);
	});
	humanizeTime = (e) => Tb(e, this.root ?? this);
	namespaced = (t) => new e([...this.namespace, ...t.split("|")], this.root ?? this);
};
// src/room/avatar/RoomAvatar/RoomAvatarView.tsx
function jF({ vm: e, ref: t }) {
	let { name: n, idName: r, urls: i, type: a, size: o, isClickable: s, className: c, altText: l = "Avatar", title: d, tabIndex: p, role: m, ariaHidden: h } = V(e), [g, _] = b(0);
	f(() => {
		_(0);
	}, [i]);
	let v = u(() => {
		_((e) => e + 1);
	}, []), y = i[g], x = {};
	return m ? x.role = m : s ? (x.role = "button", x["aria-live"] = "off") : y || (x.role = "presentation", x["aria-label"] = void 0), /* @__PURE__ */ w(D, {
		ref: t,
		src: y,
		id: r ?? "",
		name: n,
		type: a,
		size: o,
		className: c,
		"aria-label": l,
		onError: v,
		title: d,
		onClick: s ? e.onClick : void 0,
		tabIndex: p,
		"aria-hidden": h,
		"data-testid": "avatar-img",
		...x
	});
}
var MF = {
	statusText: "_statusText_t2gx5_8",
	menuStatusText: "_menuStatusText_t2gx5_20"
}, NF = function({ status: e, ref: t, className: n, ...r }) {
	return /* @__PURE__ */ T("div", {
		ref: t,
		...r,
		className: (0, R.default)(MF.statusText, n),
		children: [/* @__PURE__ */ w(N, {
			as: "span",
			className: MF.menuStatusEmoji,
			children: e.emoji
		}), /* @__PURE__ */ w(N, {
			as: "span",
			className: MF.menuStatusText,
			children: e.text
		})]
	});
};
// src/status/UserStatusIconView.tsx
function PF({ vm: e }) {
	let { status: t } = V(e);
	return t ? /* @__PURE__ */ w(P, {
		description: t.text,
		children: /* @__PURE__ */ w(N, {
			as: "span",
			children: t.emoji
		})
	}) : null;
}
var FF = {
	customThemes: "_customThemes_1kxi0_8",
	form: "_form_1kxi0_15",
	list: "_list_1kxi0_22",
	theme: "_theme_1kxi0_32",
	row: "_row_1kxi0_39",
	name: "_name_1kxi0_45",
	error: "_error_1kxi0_53"
}, IF = {
	InvalidSchema: "InvalidSchema",
	DownloadFailed: "DownloadFailed",
	AlreadyInstalled: "AlreadyInstalled",
	SaveFailed: "SaveFailed"
}, LF = {
	[IF.InvalidSchema]: q0("devtools|custom_themes|error_invalid"),
	[IF.DownloadFailed]: q0("devtools|custom_themes|error_downloading"),
	[IF.AlreadyInstalled]: q0("devtools|custom_themes|error_already_installed"),
	[IF.SaveFailed]: q0("devtools|custom_themes|error_save_failed")
};
function RF({ vm: e }) {
	let { themes: t, url: n, isDownloading: r, error: i } = V(e);
	return /* @__PURE__ */ T("div", {
		className: FF.customThemes,
		children: [/* @__PURE__ */ T(Se, {
			className: FF.form,
			onSubmit: (t) => {
				t.preventDefault(), e.addTheme();
			},
			children: [/* @__PURE__ */ T(se, {
				name: "customThemeUrl",
				children: [
					/* @__PURE__ */ w(ge, { children: H("devtools|custom_themes|url_label") }),
					/* @__PURE__ */ w(De, {
						value: n,
						onChange: (t) => e.setUrl(t.target.value)
					}),
					i ? /* @__PURE__ */ w(oe, { children: H(LF[i]) }) : /* @__PURE__ */ w(fe, { children: H("devtools|custom_themes|help") })
				]
			}), /* @__PURE__ */ w(k, {
				type: "submit",
				size: "md",
				disabled: r || n.trim() === "",
				children: H(r ? "devtools|custom_themes|downloading" : "devtools|custom_themes|add")
			})]
		}), t.length > 0 && /* @__PURE__ */ w("ul", {
			className: FF.list,
			"aria-label": H("devtools|custom_themes|installed_heading"),
			children: t.map((t) => /* @__PURE__ */ T("li", {
				className: FF.theme,
				"aria-label": t.name,
				children: [/* @__PURE__ */ T("div", {
					className: FF.row,
					children: [
						/* @__PURE__ */ w("span", {
							className: FF.name,
							children: t.name
						}),
						t.canRefresh && /* @__PURE__ */ w(j, {
							"aria-label": H("devtools|custom_themes|refresh"),
							tooltip: H("devtools|custom_themes|refresh"),
							disabled: t.isRefreshing,
							onClick: () => void e.refreshTheme(t.name),
							children: /* @__PURE__ */ w(B2, {})
						}),
						/* @__PURE__ */ w(j, {
							destructive: !0,
							"aria-label": H("action|delete"),
							tooltip: H("action|delete"),
							disabled: t.isRefreshing,
							onClick: () => void e.removeTheme(t.name),
							children: /* @__PURE__ */ w(vy, {})
						})
					]
				}), t.error && /* @__PURE__ */ w(N, {
					as: "span",
					size: "sm",
					className: FF.error,
					children: H(LF[t.error])
				})]
			}, t.name))
		})]
	});
}
export { L8 as ActionBarAction, R8 as ActionBarView, Vx as AudioPlayerView, sv as AutoHideScrollbar, v0 as AvatarWithDetails, C8 as BACKWARD_LOADING_KEY, B4 as Banner, S0 as BaseViewModel, vF as Box, ix as CallDirection, rx as CallType, hf as Clock, IF as CustomThemeError, RF as CustomThemesView, D3 as DEFAULT_EVENT_PRESENTATION, Mb as DateSeparatorView, Kx as DecryptionFailureBodyView, Ux as DecryptionFailureReason, t3 as DeleteKeyStorageView, B8 as DisambiguatedProfileView, y0 as Disposables, Cx as DmOngoingCallTileView, ox as DmTombstoneCallTileView, lb as DocumentViewerView, yx as DurationView, K8 as E2eMessageSharedIconView, G8 as E2ePadlock, H8 as E2ePadlockIcon, nb as ElementCallAppTileView, ib as ElementCallMockView, L4 as EmojiPicker, X8 as EncryptionEventState, Z8 as EncryptionEventView, N3 as EventContentBodyView, k3 as EventPresentationProvider, $8 as EventPreviewView, Y8 as EventTileBubble, ex as EventTileView, w8 as FORWARD_LOADING_KEY, R4 as FacePileView, K3 as FileBodyView, W3 as FileBodyViewInfoIcon, U3 as FileBodyViewState, dP as FlatVirtualizedList, B as Flex, TF as GenericToast, yF as GroupView, mP as GroupedVirtualizedList, F3 as HiddenBodyView, L3 as HiddenMediaPlaceholder, ab as HistoryVisibilityBadge, AF as I18nApi, Sf as I18nContext, x6 as ImageBodyView, y6 as ImageBodyViewPlaceholder, v6 as ImageBodyViewState, T6 as ImageReplyBodyView, C6 as ImageReplyBodyViewPlaceholder, r3 as IntegrationManagerInviteView, k0 as KEY_SEPARATOR, CF as LEFT_PANEL_ID, rS as LINKIFIED_DATA_ATTRIBUTE, SF as LeftResizablePanelView, $4 as LegacyCryptoUnsupportedView, sb as LightboxNavigationView, cS as LinkedText, oS as LinkedTextContext, Q9 as LinkifyMatrixOpaqueIdType, X9 as LinkifyOptionalSlashProtocols, Y9 as LinkifySupportedProtocols, U4 as MAX_PREVIEWS_WHEN_LIMITED, Ox as MJitsiWidgetEventView, Ax as MKeyVerificationRequestView, mb as MarkdownViewerView, H3 as MediaBody, AS as MediaPreviewGroupPreview, E0 as MemberAvatarView, q4 as MessageComposerUrlPreviewView, n5 as MessageTimestampView, D6 as MjolnirBodyView, C0 as MockViewModel, PP as MoreOptionContent, w3 as NotificationBadgeView, IP as NotificationDecoration, Z9 as PERMITTED_URL_SCHEMES, Ve as Panel, fb as PdfViewerView, U6 as Pill, X6 as PillInput, Mx as PinnedMessageBadge, Cf as PlayPauseButton, Qx as ReactionsRowButtonTooltipView, e5 as ReactionsRowButtonView, Zx as ReactionsRowView, E3 as ReadMarker, z3 as RedactedBodyView, Px as ReplyTileView, Be as ResizableGroup, PS as RichItem, RS as RichList, Ix as RoomAvatarEventView, jF as RoomAvatarView, sC as RoomListEmptyStateView, GS as RoomListHeaderView, VP as RoomListItemContent, FP as RoomListItemContextMenu, nF as RoomListItemDragOverlayView, BP as RoomListItemHoverMenu, NP as RoomListItemMoreOptionsMenu, RP as RoomListItemNotificationMenu, UP as RoomListItemView, $P as RoomListItemWrapper, aC as RoomListLoadingSkeleton, rC as RoomListPrimaryFilters, qS as RoomListSearchView, WP as RoomListSectionHeaderContent, YP as RoomListSectionHeaderView, XP as RoomListStickySectionHeaderView, mF as RoomListToast, gF as RoomListView, LP as RoomNotifState, bx as RoomOngoingCallTileView, ZS as RoomPickerView, Q6 as RoomStatusBarState, $6 as RoomStatusBarView, nx as RoomTombstoneCallTileView, Dx as RootCallTileView, dv as RovingAction, Mv as RovingGridIndexProvider, uv as RovingStateActionType, lv as RovingTabIndexContext, wv as RovingTabIndexProvider, Pv as RovingTabIndexWrapper, Z4 as SasEmoji, QS as SectionCreationView, h0 as SeekBar, Ue as Separator, xF as SeparatorView, x3 as SetStatusView, b0 as Snapshot, NF as StatusTextView, F6 as TextualBodyView, N6 as TextualBodyViewBodyWrapperKind, M6 as TextualBodyViewKind, Rx as TextualEventView, Jx as ThreadMessagePreviewView, Yx as ThreadSummaryView, V6 as TileErrorView, vb as TimelineSeparator, P8 as TimelineView, EF as ToastContext, kF as ToastRack, Iv as Toolbar, L6 as UnknownBodyView, V4 as UploadButton, S3 as UserMenu, PF as UserStatusIconView, A6 as VideoBodyView, k6 as VideoBodyViewState, x0 as ViewModelSubscriptions, z6 as ViewSourceEventView, uF as VirtualizedRoomListView, Fe as VirtuosoMockContext, a3 as WidgetCapabilitiesPromptView, hb as WidgetContextMenuView, tb as WidgetPipView, H as _t, $0 as _tDom, q0 as _td, jS as attachmentIcon, cv as checkInputableElement, Ke as clamp, qe as defaultNumber, tS as findLinksInString, _v as findNextSiblingElement, vv as findPreviousSiblingElement, Bx as formatBytes, mf as formatDateForInput, pf as formatSeconds, eS as generateLinkedTextOptions, hP as getContainerAccessibleProps, _P as getGroupHeaderAccessibleProps, gP as getItemAccessibleProps, av as getLangsJson, G0 as getLocale, O0 as getNormalizedLanguageKeys, Eb as humanizeRelativeTime, Tb as humanizeTime, nS as isLinkable, p3 as limitUserStatusInputText, MS as linkIcon, B9 as linkifyHtml, y9 as linkifyString, Q0 as lookupString, D0 as normalizeLanguageKey, Je as percentageOf, Ye as percentageWithin, U0 as registerTranslations, nv as replaceByRegexes, ev as sanitizeForTranslation, rv as setLanguage, K0 as setLocale, W0 as setMissingEntryGenerator, tv as substitute, Xe as sum, OF as useActiveToast, $S as useCollapseFilters, w0 as useCreateAutoDisposedViewModel, A3 as useEventPresentation, z as useI18n, sS as useLinkedTextContext, T0 as useMockedViewModel, Tv as useRovingTabIndex, DF as useToastContext, V as useViewModel, eC as useVisibleFilters };
