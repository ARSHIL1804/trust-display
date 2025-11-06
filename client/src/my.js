!(function () {
    "use strict";
    function e(e, i) {
        var n, a, o, r, s, l;
        let c;
        i || (i = { sort: "date", direction: "desc" }),
            (c =
                "order" in i
                    ? {
                          sort: i.sort,
                          direction: null === (n = i.order) || void 0 === n ? void 0 : n.direction,
                          positions: null === (a = i.order) || void 0 === a ? void 0 : a.positions,
                          pinned: null === (o = i.order) || void 0 === o ? void 0 : o.pinned,
                      }
                    : i);
        const d = null !== (r = null == c ? void 0 : c.positions) && void 0 !== r ? r : {},
            u = null !== (s = null == c ? void 0 : c.sort) && void 0 !== s ? s : "manual",
            p = (e, t) => {
                var i, n;
                if (!e) return 1;
                if (!t) return -1;
                const a = null !== (i = d[e.id]) && void 0 !== i ? i : 99999,
                    o = null !== (n = d[t.id]) && void 0 !== n ? n : 99999;
                return a - o;
            },
            m = (e, t) => {
                var i;
                const n = null !== (i = null == c ? void 0 : c.pinned) && void 0 !== i ? i : [],
                    a = n.indexOf(e.id),
                    o = n.indexOf(t.id);
                return -1 !== a && -1 === o ? -1 : -1 === a && -1 !== o ? 1 : a - o;
            },
            g = null !== (l = null == c ? void 0 : c.direction) && void 0 !== l ? l : "desc";
        if ("manual" === u) return e.sort(p);
        if ("random" === u) return e.sort(() => Math.random() - 0.5).sort(m);
        if ("date" === u) {
            const i = e.sort((e, i) => {
                var n, a;
                return e
                    ? i
                        ? t(
                              null !== (n = i.date) && void 0 !== n ? n : i.created_at,
                              null !== (a = e.date) && void 0 !== a ? a : e.created_at
                          )
                        : -1
                    : 1;
            });
            return "asc" === g ? i.reverse().sort(m) : i.sort(m);
        }
        if ("rating" == u) {
            const i = e
                .sort((e, i) => {
                    var n, a;
                    return e
                        ? i
                            ? t(
                                  null !== (n = i.date) && void 0 !== n ? n : i.created_at,
                                  null !== (a = e.date) && void 0 !== a ? a : e.created_at
                              )
                            : -1
                        : 1;
                })
                .sort((e, t) => {
                    var i, n;
                    return e
                        ? t
                            ? (null !== (i = t.rating) && void 0 !== i ? i : 0) -
                              (null !== (n = e.rating) && void 0 !== n ? n : 0)
                            : -1
                        : 1;
                });
            return "asc" === g ? i.reverse().sort(m) : i.sort(m);
        }
        if ("videos" == u) {
            const i = e.sort((e, i) => {
                    var n, a;
                    return e
                        ? i
                            ? t(
                                  null !== (n = i.date) && void 0 !== n ? n : i.created_at,
                                  null !== (a = e.date) && void 0 !== a ? a : e.created_at
                              )
                            : -1
                        : 1;
                }),
                n = i.filter((e) => "video" === e.type),
                a = i.filter((e) => "video" !== e.type);
            return n.concat(a).sort(m);
        }
        return e.sort(p).sort(m);
    }
    function t(e, t) {
        if (!e) return 1;
        if (!t) return -1;
        const i = new Date(e),
            n = new Date(t);
        return i.getTime() - n.getTime();
    }
    function i(e) {
        var t, i, a, o, r, s;
        let { review: l, lang: c, autoDetectLang: d, defaultLang: u } = e;
        if (
            (d && "undefined" != typeof window && (c = null !== (t = n(window.location.href)) && void 0 !== t ? t : u),
            !c)
        )
            return l;
        if (c === l.lang) return l;
        const p = null === (i = l.translations) || void 0 === i ? void 0 : i.find((e) => e.lang == c);
        return p
            ? ((l.text = null !== (a = p.text) && void 0 !== a ? a : l.text),
              (l.title = null !== (o = p.title) && void 0 !== o ? o : l.title),
              (l.html = null !== (r = p.text) && void 0 !== r ? r : l.html),
              (l.customer.tagline = null !== (s = p.customer_tagline) && void 0 !== s ? s : l.customer.tagline),
              Object.assign({}, l))
            : l;
    }
    function n(e) {
        var t;
        try {
            const i = /^(?:https?:\/\/)?([^\/]+)/i,
                n = /^(?:https?:\/\/)?[^\/]+\/([a-z]{2}(?:-[A-Z]{2})?)\//i,
                a = e.match(i),
                o = document.documentElement.lang,
                r = new URLSearchParams(window.location.search),
                s = null !== (t = r.get("lang")) && void 0 !== t ? t : r.get("language");
            if (s) return s.split("-")[0];
            if (o) return o.split("-")[0];
            if (a) {
                const e = a[1],
                    t = /^([a-z]{2}(?:-[A-Z]{2})?)\./i,
                    i = e.match(t);
                if (i) return i[1];
            }
            const l = e.match(n);
            return l ? l[1] : null;
        } catch (e) {
            return null;
        }
    }
    const a = ["popup", "toast"],
        o = (e) => a.includes(null == e ? void 0 : e.type);
    class r {
        getPageDetails() {
            var e;
            if (window !== window.top && (null === (e = document.referrer) || void 0 === e ? void 0 : e.length)) {
                const e = document.referrer;
                try {
                    const t = new URL(e);
                    return { url: t.href, host: t.hostname };
                } catch (e) {}
            }
            return { url: window.location.href, host: window.location.host };
        }
        _uuidv4() {
            return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (e) =>
                (e ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (e / 4)))).toString(16)
            );
        }
        async sendEvent(e, t, i) {
            var n, a, o;
            try {
                const r = i.widget,
                    c = e.getAttribute("data-session"),
                    d = e.getAttribute("data-id");
                let u = null === localStorage || void 0 === localStorage ? void 0 : localStorage.getItem("sj_v_id");
                u ||
                    ((u = this._uuidv4()),
                    null === localStorage || void 0 === localStorage || localStorage.setItem("sj_v_id", u));
                const p = Intl.DateTimeFormat().resolvedOptions().timeZone,
                    m = l[p],
                    g = this.getPageDetails();
                let f = g.url;
                const h = g.host,
                    b = null != e.querySelector(".sj-powered-by");
                if (null === (n = window.location.search) || void 0 === n ? void 0 : n.includes("preview")) return;
                if (s.includes(f)) return;
                const w = {
                    load_session_id: null != c ? c : "",
                    widget_id: d,
                    version: "1",
                    action: t,
                    visitor_id: u,
                    timestamp: new Date().toISOString(),
                    payload: JSON.stringify(
                        Object.assign(
                            Object.assign(
                                {
                                    country: m,
                                    page: f,
                                    host: h,
                                    design:
                                        null ===
                                            (o =
                                                null === (a = null == r ? void 0 : r.config) || void 0 === a
                                                    ? void 0
                                                    : a.design) || void 0 === o
                                            ? void 0
                                            : o.type,
                                    powered_by_enabled: b,
                                },
                                i
                            ),
                            { widget: void 0 }
                        )
                    ),
                };
                await fetch("https://analytics.senja.io/widget", { method: "POST", body: JSON.stringify(w) });
            } catch (e) {
                console.error(e);
            }
        }
        track(e, t) {
            var i;
            const n = this._uuidv4();
            e.setAttribute("data-session", n);
            const a = { sessionId: n, isVisible: !1, trackedView: !1 };
            window.addEventListener("senjaWidgetPoweredByClick", (i) => {
                i.detail.widget_id === e.getAttribute("data-id") &&
                    this.sendEvent(e, "powered_by_click", { widget: t });
            });
            const r = (i) => {
                    if (((a.isVisible = i), i)) {
                        if (((a.startTime = Date.now()), a.trackedView)) return;
                        (a.trackedView = !0), this.sendEvent(e, "view", { widget: t });
                    } else {
                        if (!a.startTime) return;
                        const i = Date.now(),
                            n = parseFloat(((i - a.startTime) / 1e3).toFixed(2));
                        this.sendEvent(e, "exit_view", { duration: n, widget: t });
                    }
                },
                s = new IntersectionObserver((e) => {
                    e.forEach((e) => {
                        r(e.isIntersecting);
                    });
                }),
                l = new MutationObserver((t) => {
                    t.forEach((t) => {
                        "childList" === t.type &&
                            t.removedNodes.forEach((t) => {
                                var i;
                                t === e &&
                                    (r(!1),
                                    null === (i = null == a ? void 0 : a.intersectionObserver) ||
                                        void 0 === i ||
                                        i.disconnect());
                            });
                    });
                });
            (a.mutationObserver = l),
                e.addEventListener("click", () => {
                    this.sendEvent(e, "click", { widget: t });
                }),
                (a.intersectionObserver = s);
            const c = o(null === (i = t.config) || void 0 === i ? void 0 : i.design);
            c ? r(!0) : s.observe(e), e.parentElement && l.observe(e.parentElement, { childList: !0 });
        }
    }
    const s = ["about:blank", "about:srcdoc", "about:invalid", "about:blank#blocked"],
        l = {
            "Asia/Barnaul": "RU",
            "Africa/Nouakchott": "MR",
            "Africa/Lusaka": "ZM",
            "Asia/Pyongyang": "KP",
            "Europe/Bratislava": "SK",
            "America/Belize": "BZ",
            "America/Maceio": "BR",
            "Pacific/Chuuk": "FM",
            "Indian/Comoro": "KM",
            "Pacific/Palau": "PW",
            "Asia/Jakarta": "ID",
            "Africa/Windhoek": "NA",
            "America/Chihuahua": "MX",
            "America/Nome": "US",
            "Africa/Mbabane": "SZ",
            "Africa/Porto-Novo": "BJ",
            "Europe/San_Marino": "SM",
            "Pacific/Fakaofo": "TK",
            "America/Denver": "US",
            "Europe/Belgrade": "RS",
            "America/Indiana/Tell_City": "US",
            "America/Fortaleza": "BR",
            "America/Halifax": "CA",
            "Europe/Bucharest": "RO",
            "America/Indiana/Petersburg": "US",
            "Europe/Kirov": "RU",
            "Europe/Athens": "GR",
            "America/Argentina/Ushuaia": "AR",
            "Europe/Monaco": "MC",
            "Europe/Vilnius": "LT",
            "Europe/Copenhagen": "DK",
            "Pacific/Kanton": "KI",
            "America/Caracas": "VE",
            "Asia/Almaty": "KZ",
            "Europe/Paris": "FR",
            "Africa/Blantyre": "MW",
            "Asia/Muscat": "OM",
            "America/North_Dakota/Beulah": "US",
            "America/Matamoros": "MX",
            "Asia/Irkutsk": "RU",
            "America/Costa_Rica": "CR",
            "America/Araguaina": "BR",
            "Atlantic/Canary": "ES",
            "America/Santo_Domingo": "DO",
            "America/Vancouver": "CA",
            "Africa/Addis_Ababa": "ET",
            "Africa/Accra": "GH",
            "Pacific/Kwajalein": "MH",
            "Asia/Baghdad": "IQ",
            "Australia/Adelaide": "AU",
            "Australia/Hobart": "AU",
            "America/Guayaquil": "EC",
            "America/Argentina/Tucuman": "AR",
            "Australia/Lindeman": "AU",
            "America/New_York": "US",
            "Pacific/Fiji": "FJ",
            "America/Antigua": "AG",
            "Africa/Casablanca": "MA",
            "America/Paramaribo": "SR",
            "Africa/Cairo": "EG",
            "America/Cayenne": "GF",
            "America/Detroit": "US",
            "Antarctica/Syowa": "AQ",
            "Africa/Douala": "CM",
            "America/Argentina/La_Rioja": "AR",
            "Africa/Lagos": "NG",
            "America/St_Barthelemy": "BL",
            "Asia/Nicosia": "CY",
            "Asia/Macau": "MO",
            "Europe/Riga": "LV",
            "Asia/Ashgabat": "TM",
            "Indian/Antananarivo": "MG",
            "America/Argentina/San_Juan": "AR",
            "Asia/Aden": "YE",
            "Asia/Tomsk": "RU",
            "America/Asuncion": "PY",
            "Pacific/Bougainville": "PG",
            "Asia/Vientiane": "LA",
            "America/Mazatlan": "MX",
            "Africa/Luanda": "AO",
            "Europe/Oslo": "NO",
            "Africa/Kinshasa": "CD",
            "Europe/Warsaw": "PL",
            "America/Grand_Turk": "TC",
            "Asia/Seoul": "KR",
            "Africa/Tripoli": "LY",
            "America/St_Thomas": "VI",
            "Asia/Kathmandu": "NP",
            "Pacific/Pitcairn": "PN",
            "Pacific/Nauru": "NR",
            "America/Curacao": "CW",
            "Asia/Kabul": "AF",
            "Pacific/Tongatapu": "TO",
            "Europe/Simferopol": "UA",
            "Asia/Ust-Nera": "RU",
            "Africa/Mogadishu": "SO",
            "Indian/Mayotte": "YT",
            "Pacific/Niue": "NU",
            "America/Thunder_Bay": "CA",
            "Atlantic/Azores": "PT",
            "Pacific/Gambier": "PF",
            "Europe/Stockholm": "SE",
            "Africa/Libreville": "GA",
            "America/Punta_Arenas": "CL",
            "America/Guatemala": "GT",
            "America/Noronha": "BR",
            "Europe/Helsinki": "FI",
            "Asia/Gaza": "PS",
            "Pacific/Kosrae": "FM",
            "America/Aruba": "AW",
            "America/Nassau": "BS",
            "Asia/Choibalsan": "MN",
            "America/Winnipeg": "CA",
            "America/Anguilla": "AI",
            "Asia/Thimphu": "BT",
            "Asia/Beirut": "LB",
            "Atlantic/Faroe": "FO",
            "Europe/Berlin": "DE",
            "Europe/Amsterdam": "NL",
            "Pacific/Honolulu": "US",
            "America/Regina": "CA",
            "America/Scoresbysund": "GL",
            "Europe/Vienna": "AT",
            "Europe/Tirane": "AL",
            "Africa/El_Aaiun": "EH",
            "America/Creston": "CA",
            "Asia/Qostanay": "KZ",
            "Asia/Ho_Chi_Minh": "VN",
            "Europe/Samara": "RU",
            "Europe/Rome": "IT",
            "Australia/Eucla": "AU",
            "America/El_Salvador": "SV",
            "America/Chicago": "US",
            "Africa/Abidjan": "CI",
            "Asia/Kamchatka": "RU",
            "Pacific/Tarawa": "KI",
            "America/Santiago": "CL",
            "America/Bahia": "BR",
            "Indian/Christmas": "CX",
            "Asia/Atyrau": "KZ",
            "Asia/Dushanbe": "TJ",
            "Europe/Ulyanovsk": "RU",
            "America/Yellowknife": "CA",
            "America/Recife": "BR",
            "Australia/Sydney": "AU",
            "America/Fort_Nelson": "CA",
            "Pacific/Efate": "VU",
            "Europe/Saratov": "RU",
            "Africa/Banjul": "GM",
            "Asia/Omsk": "RU",
            "Europe/Ljubljana": "SI",
            "Europe/Budapest": "HU",
            "Europe/Astrakhan": "RU",
            "America/Argentina/Buenos_Aires": "AR",
            "Pacific/Chatham": "NZ",
            "America/Argentina/Salta": "AR",
            "Africa/Niamey": "NE",
            "Asia/Pontianak": "ID",
            "Indian/Reunion": "RE",
            "Asia/Hong_Kong": "HK",
            "Antarctica/McMurdo": "AQ",
            "Africa/Malabo": "GQ",
            "America/Los_Angeles": "US",
            "America/Argentina/Cordoba": "AR",
            "Pacific/Pohnpei": "FM",
            "America/Tijuana": "MX",
            "America/Campo_Grande": "BR",
            "America/Dawson_Creek": "CA",
            "Asia/Novosibirsk": "RU",
            "Pacific/Pago_Pago": "AS",
            "Asia/Jerusalem": "IL",
            "Europe/Sarajevo": "BA",
            "Africa/Freetown": "SL",
            "Asia/Yekaterinburg": "RU",
            "America/Juneau": "US",
            "Africa/Ouagadougou": "BF",
            "Africa/Monrovia": "LR",
            "Europe/Kiev": "UA",
            "America/Argentina/San_Luis": "AR",
            "Asia/Tokyo": "JP",
            "Asia/Qatar": "QA",
            "America/La_Paz": "BO",
            "America/Bogota": "CO",
            "America/Thule": "GL",
            "Asia/Manila": "PH",
            "Asia/Hovd": "MN",
            "Asia/Tehran": "IR",
            "Atlantic/Madeira": "PT",
            "America/Metlakatla": "US",
            "Europe/Vatican": "VA",
            "Asia/Bishkek": "KG",
            "Asia/Dili": "TL",
            "Antarctica/Palmer": "AQ",
            "Atlantic/Cape_Verde": "CV",
            "Indian/Chagos": "IO",
            "America/Kentucky/Monticello": "US",
            "Africa/Algiers": "DZ",
            "Africa/Maseru": "LS",
            "Asia/Kuala_Lumpur": "MY",
            "Africa/Khartoum": "SD",
            "America/Argentina/Rio_Gallegos": "AR",
            "America/Blanc-Sablon": "CA",
            "Africa/Maputo": "MZ",
            "America/Tortola": "VG",
            "Atlantic/Bermuda": "BM",
            "America/Argentina/Catamarca": "AR",
            "America/Cayman": "KY",
            "America/Puerto_Rico": "PR",
            "Pacific/Majuro": "MH",
            "Europe/Busingen": "DE",
            "Pacific/Midway": "UM",
            "Indian/Cocos": "CC",
            "Asia/Singapore": "SG",
            "America/Boise": "US",
            "America/Nuuk": "GL",
            "America/Goose_Bay": "CA",
            "Australia/Broken_Hill": "AU",
            "Africa/Dar_es_Salaam": "TZ",
            "Africa/Asmara": "ER",
            "Asia/Samarkand": "UZ",
            "Asia/Tbilisi": "GE",
            "America/Argentina/Jujuy": "AR",
            "America/Indiana/Winamac": "US",
            "America/Porto_Velho": "BR",
            "Asia/Magadan": "RU",
            "Europe/Zaporozhye": "UA",
            "Antarctica/Casey": "AQ",
            "Asia/Shanghai": "CN",
            "Pacific/Norfolk": "NF",
            "Europe/Guernsey": "GG",
            "Australia/Brisbane": "AU",
            "Antarctica/DumontDUrville": "AQ",
            "America/Havana": "CU",
            "America/Atikokan": "CA",
            "America/Mexico_City": "MX",
            "America/Rankin_Inlet": "CA",
            "America/Cuiaba": "BR",
            "America/Resolute": "CA",
            "Africa/Ceuta": "ES",
            "Arctic/Longyearbyen": "SJ",
            "Pacific/Guam": "GU",
            "Asia/Damascus": "SY",
            "Asia/Colombo": "LK",
            "Asia/Yerevan": "AM",
            "America/Montserrat": "MS",
            "America/Belem": "BR",
            "Europe/Kaliningrad": "RU",
            "Atlantic/South_Georgia": "GS",
            "Asia/Tashkent": "UZ",
            "Asia/Kolkata": "IN",
            "America/St_Johns": "CA",
            "Asia/Srednekolymsk": "RU",
            "Asia/Yakutsk": "RU",
            "Europe/Prague": "CZ",
            "Africa/Djibouti": "DJ",
            "Asia/Dubai": "AE",
            "Europe/Uzhgorod": "UA",
            "America/Edmonton": "CA",
            "Asia/Famagusta": "CY",
            "America/Indiana/Knox": "US",
            "Asia/Hebron": "PS",
            "Asia/Taipei": "TW",
            "Europe/London": "GB",
            "Africa/Dakar": "SN",
            "Australia/Darwin": "AU",
            "America/Glace_Bay": "CA",
            "Antarctica/Vostok": "AQ",
            "America/Indiana/Vincennes": "US",
            "America/Nipigon": "CA",
            "Asia/Kuwait": "KW",
            "Pacific/Guadalcanal": "SB",
            "America/Toronto": "CA",
            "Africa/Gaborone": "BW",
            "Africa/Bujumbura": "BI",
            "Africa/Lubumbashi": "CD",
            "America/Merida": "MX",
            "America/Marigot": "MF",
            "Europe/Zagreb": "HR",
            "Pacific/Easter": "CL",
            "America/Santarem": "BR",
            "Pacific/Noumea": "NC",
            "America/Sitka": "US",
            "Atlantic/Stanley": "FK",
            "Pacific/Funafuti": "TV",
            "America/Iqaluit": "CA",
            "America/Rainy_River": "CA",
            "America/Anchorage": "US",
            "America/Lima": "PE",
            "Asia/Baku": "AZ",
            "America/Indiana/Vevay": "US",
            "Asia/Ulaanbaatar": "MN",
            "America/Managua": "NI",
            "Asia/Krasnoyarsk": "RU",
            "Asia/Qyzylorda": "KZ",
            "America/Eirunepe": "BR",
            "Europe/Podgorica": "ME",
            "Europe/Chisinau": "MD",
            "Europe/Mariehamn": "AX",
            "Europe/Volgograd": "RU",
            "Africa/Nairobi": "KE",
            "Europe/Isle_of_Man": "IM",
            "America/Menominee": "US",
            "Africa/Harare": "ZW",
            "Asia/Anadyr": "RU",
            "America/Moncton": "CA",
            "Indian/Maldives": "MV",
            "America/Whitehorse": "CA",
            "Antarctica/Mawson": "AQ",
            "Europe/Madrid": "ES",
            "America/Argentina/Mendoza": "AR",
            "America/Manaus": "BR",
            "Africa/Bangui": "CF",
            "Indian/Mauritius": "MU",
            "Africa/Tunis": "TN",
            "Australia/Lord_Howe": "AU",
            "America/Kentucky/Louisville": "US",
            "America/North_Dakota/Center": "US",
            "Asia/Novokuznetsk": "RU",
            "Asia/Makassar": "ID",
            "America/Port_of_Spain": "TT",
            "America/Bahia_Banderas": "MX",
            "Pacific/Auckland": "NZ",
            "America/Sao_Paulo": "BR",
            "Asia/Dhaka": "BD",
            "America/Pangnirtung": "CA",
            "Europe/Dublin": "IE",
            "Asia/Brunei": "BN",
            "Africa/Brazzaville": "CG",
            "America/Montevideo": "UY",
            "America/Jamaica": "JM",
            "America/Indiana/Indianapolis": "US",
            "America/Kralendijk": "BQ",
            "Europe/Gibraltar": "GI",
            "Pacific/Marquesas": "PF",
            "Pacific/Apia": "WS",
            "Europe/Jersey": "JE",
            "America/Phoenix": "US",
            "Africa/Ndjamena": "TD",
            "Asia/Karachi": "PK",
            "Africa/Kampala": "UG",
            "Asia/Sakhalin": "RU",
            "America/Martinique": "MQ",
            "Europe/Moscow": "RU",
            "Africa/Conakry": "GN",
            "America/Barbados": "BB",
            "Africa/Lome": "TG",
            "America/Ojinaga": "MX",
            "America/Tegucigalpa": "HN",
            "Asia/Bangkok": "TH",
            "Africa/Johannesburg": "ZA",
            "Europe/Vaduz": "LI",
            "Africa/Sao_Tome": "ST",
            "America/Cambridge_Bay": "CA",
            "America/Lower_Princes": "SX",
            "America/Miquelon": "PM",
            "America/St_Kitts": "KN",
            "Australia/Melbourne": "AU",
            "Europe/Minsk": "BY",
            "Asia/Vladivostok": "RU",
            "Europe/Sofia": "BG",
            "Antarctica/Davis": "AQ",
            "Pacific/Galapagos": "EC",
            "America/North_Dakota/New_Salem": "US",
            "Asia/Amman": "JO",
            "Pacific/Wallis": "WF",
            "America/Hermosillo": "MX",
            "Pacific/Kiritimati": "KI",
            "Antarctica/Macquarie": "AU",
            "America/Guyana": "GY",
            "Asia/Riyadh": "SA",
            "Pacific/Tahiti": "PF",
            "America/St_Vincent": "VC",
            "America/Cancun": "MX",
            "America/Grenada": "GD",
            "Pacific/Wake": "UM",
            "America/Dawson": "CA",
            "Europe/Brussels": "BE",
            "Indian/Kerguelen": "TF",
            "America/Yakutat": "US",
            "Indian/Mahe": "SC",
            "Atlantic/Reykjavik": "IS",
            "America/Panama": "PA",
            "America/Guadeloupe": "GP",
            "Europe/Malta": "MT",
            "Antarctica/Troll": "AQ",
            "Asia/Jayapura": "ID",
            "Asia/Bahrain": "BH",
            "Asia/Chita": "RU",
            "Europe/Tallinn": "EE",
            "Asia/Khandyga": "RU",
            "America/Rio_Branco": "BR",
            "Atlantic/St_Helena": "SH",
            "Africa/Juba": "SS",
            "America/Adak": "US",
            "Pacific/Saipan": "MP",
            "America/St_Lucia": "LC",
            "America/Inuvik": "CA",
            "Europe/Luxembourg": "LU",
            "Africa/Bissau": "GW",
            "Asia/Oral": "KZ",
            "America/Boa_Vista": "BR",
            "Europe/Skopje": "MK",
            "America/Port-au-Prince": "HT",
            "Pacific/Port_Moresby": "PG",
            "Europe/Andorra": "AD",
            "America/Indiana/Marengo": "US",
            "Africa/Kigali": "RW",
            "Africa/Bamako": "ML",
            "America/Dominica": "DM",
            "Asia/Aqtobe": "KZ",
            "Europe/Istanbul": "TR",
            "Pacific/Rarotonga": "CK",
            "America/Danmarkshavn": "GL",
            "Europe/Zurich": "CH",
            "Asia/Yangon": "MM",
            "America/Monterrey": "MX",
            "Europe/Lisbon": "PT",
            "Asia/Kuching": "MY",
            "Antarctica/Rothera": "AQ",
            "Australia/Perth": "AU",
            "Asia/Phnom_Penh": "KH",
            "America/Swift_Current": "CA",
            "Asia/Aqtau": "KZ",
            "Asia/Urumqi": "CN",
        };
    function c(e, t) {
        void 0 === t && (t = {});
        var i = t.insertAt;
        if (e && "undefined" != typeof document) {
            var n = document.head || document.getElementsByTagName("head")[0],
                a = document.createElement("style");
            (a.type = "text/css"),
                "top" === i && n.firstChild ? n.insertBefore(a, n.firstChild) : n.appendChild(a),
                a.styleSheet ? (a.styleSheet.cssText = e) : a.appendChild(document.createTextNode(e));
        }
    }
    var d =
        '.senja-embed *,.senja-embed :after,.senja-embed :before{border:0 solid #e5e7eb;box-sizing:border-box}.senja-embed :after,.senja-embed :before{--sj-tw-content:""}.senja-embed html{line-height:1.5;-webkit-text-size-adjust:100%;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;-moz-tab-size:4;-o-tab-size:4;tab-size:4}.senja-embed .text-2xl,.senja-embed .text-3xl,.senja-embed .text-4xl,.senja-embed .text-base,.senja-embed .text-lg,.senja-embed .text-sm,.senja-embed .text-xl{margin:0}.senja-embed body{line-height:inherit;margin:0}.senja-embed hr{border-top-width:1px;color:inherit;height:0}.senja-embed abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}.senja-embed h1,.senja-embed h2,.senja-embed h3,.senja-embed h4,.senja-embed h5,.senja-embed h6{font-size:inherit;font-weight:inherit}.senja-embed a{color:inherit;text-decoration:inherit}.senja-embed b,.senja-embed strong{font-weight:700}.senja-embed code,.senja-embed kbd,.senja-embed pre,.senja-embed samp{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em}.senja-embed small{font-size:80%}.senja-embed sub,.senja-embed sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}.senja-embed sub{bottom:-.25em}.senja-embed sup{top:-.5em}.senja-embed table{border-collapse:collapse;border-color:inherit;text-indent:0}.senja-embed button,.senja-embed input,.senja-embed optgroup,.senja-embed select,.senja-embed textarea{color:inherit;font-family:inherit;font-size:100%;line-height:inherit;margin:0;padding:0}.senja-embed button,.senja-embed select{text-transform:none}.senja-embed [type=button],.senja-embed [type=reset],.senja-embed [type=submit],.senja-embed button{-webkit-appearance:button;background-color:transparent;background-image:none}.senja-embed :-moz-focusring{outline:auto}.senja-embed :-moz-ui-invalid{box-shadow:none}.senja-embed progress{vertical-align:baseline}.senja-embed ::-webkit-inner-spin-button,.senja-embed ::-webkit-outer-spin-button{height:auto}.senja-embed [type=search]{-webkit-appearance:textfield;outline-offset:-2px}.senja-embed ::-webkit-search-decoration{-webkit-appearance:none}.senja-embed ::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}.senja-embed summary{display:list-item}.senja-embed blockquote,.senja-embed dd,.senja-embed dl,.senja-embed figure,.senja-embed h1,.senja-embed h2,.senja-embed h3,.senja-embed h4,.senja-embed h5,.senja-embed h6,.senja-embed hr,.senja-embed p,.senja-embed pre{margin:0}.senja-embed fieldset{margin:0;padding:0}.senja-embed legend{padding:0}.senja-embed menu,.senja-embed ol,.senja-embed ul{list-style:none;margin:0;padding:0}.senja-embed textarea{resize:vertical}.senja-embed input::-moz-placeholder,.senja-embed textarea::-moz-placeholder{color:#9ca3af;opacity:1}.senja-embed input::-moz-placeholder, .senja-embed textarea::-moz-placeholder{color:#9ca3af;opacity:1}.senja-embed input::placeholder,.senja-embed textarea::placeholder{color:#9ca3af;opacity:1}.senja-embed [role=button],.senja-embed button{cursor:pointer}.senja-embed :disabled{cursor:default}.senja-embed audio,.senja-embed canvas,.senja-embed embed,.senja-embed iframe,.senja-embed img,.senja-embed object,.senja-embed svg,.senja-embed video{display:block;vertical-align:middle}.senja-embed img,.senja-embed video{height:auto;max-width:100%}.senja-embed [hidden]{display:none}';
    c(d);
    var u =
        "*,:after,:before{--sj-tw-border-spacing-x:0;--sj-tw-border-spacing-y:0;--sj-tw-translate-x:0;--sj-tw-translate-y:0;--sj-tw-rotate:0;--sj-tw-skew-x:0;--sj-tw-skew-y:0;--sj-tw-scale-x:1;--sj-tw-scale-y:1;--sj-tw-pan-x: ;--sj-tw-pan-y: ;--sj-tw-pinch-zoom: ;--sj-tw-scroll-snap-strictness:proximity;--sj-tw-gradient-from-position: ;--sj-tw-gradient-via-position: ;--sj-tw-gradient-to-position: ;--sj-tw-ordinal: ;--sj-tw-slashed-zero: ;--sj-tw-numeric-figure: ;--sj-tw-numeric-spacing: ;--sj-tw-numeric-fraction: ;--sj-tw-ring-inset: ;--sj-tw-ring-offset-width:0px;--sj-tw-ring-offset-color:#fff;--sj-tw-ring-color:rgba(59,130,246,.5);--sj-tw-ring-offset-shadow:0 0 #0000;--sj-tw-ring-shadow:0 0 #0000;--sj-tw-shadow:0 0 #0000;--sj-tw-shadow-colored:0 0 #0000;--sj-tw-blur: ;--sj-tw-brightness: ;--sj-tw-contrast: ;--sj-tw-grayscale: ;--sj-tw-hue-rotate: ;--sj-tw-invert: ;--sj-tw-saturate: ;--sj-tw-sepia: ;--sj-tw-drop-shadow: ;--sj-tw-backdrop-blur: ;--sj-tw-backdrop-brightness: ;--sj-tw-backdrop-contrast: ;--sj-tw-backdrop-grayscale: ;--sj-tw-backdrop-hue-rotate: ;--sj-tw-backdrop-invert: ;--sj-tw-backdrop-opacity: ;--sj-tw-backdrop-saturate: ;--sj-tw-backdrop-sepia: }::backdrop{--sj-tw-border-spacing-x:0;--sj-tw-border-spacing-y:0;--sj-tw-translate-x:0;--sj-tw-translate-y:0;--sj-tw-rotate:0;--sj-tw-skew-x:0;--sj-tw-skew-y:0;--sj-tw-scale-x:1;--sj-tw-scale-y:1;--sj-tw-pan-x: ;--sj-tw-pan-y: ;--sj-tw-pinch-zoom: ;--sj-tw-scroll-snap-strictness:proximity;--sj-tw-gradient-from-position: ;--sj-tw-gradient-via-position: ;--sj-tw-gradient-to-position: ;--sj-tw-ordinal: ;--sj-tw-slashed-zero: ;--sj-tw-numeric-figure: ;--sj-tw-numeric-spacing: ;--sj-tw-numeric-fraction: ;--sj-tw-ring-inset: ;--sj-tw-ring-offset-width:0px;--sj-tw-ring-offset-color:#fff;--sj-tw-ring-color:rgba(59,130,246,.5);--sj-tw-ring-offset-shadow:0 0 #0000;--sj-tw-ring-shadow:0 0 #0000;--sj-tw-shadow:0 0 #0000;--sj-tw-shadow-colored:0 0 #0000;--sj-tw-blur: ;--sj-tw-brightness: ;--sj-tw-contrast: ;--sj-tw-grayscale: ;--sj-tw-hue-rotate: ;--sj-tw-invert: ;--sj-tw-saturate: ;--sj-tw-sepia: ;--sj-tw-drop-shadow: ;--sj-tw-backdrop-blur: ;--sj-tw-backdrop-brightness: ;--sj-tw-backdrop-contrast: ;--sj-tw-backdrop-grayscale: ;--sj-tw-backdrop-hue-rotate: ;--sj-tw-backdrop-invert: ;--sj-tw-backdrop-opacity: ;--sj-tw-backdrop-saturate: ;--sj-tw-backdrop-sepia: }.senja-embed :is(.pointer-events-none){pointer-events:none}.senja-embed :is(.pointer-events-auto){pointer-events:auto}.senja-embed :is(.visible){visibility:visible}.senja-embed :is(.static){position:static}.senja-embed :is(.fixed){position:fixed}.senja-embed :is(.absolute){position:absolute}.senja-embed :is(.relative){position:relative}.senja-embed :is(.inset-0){inset:0}.senja-embed :is(.inset-x-0){left:0;right:0}.senja-embed :is(.inset-x-2){left:8px;right:8px}.senja-embed :is(.inset-y-0){bottom:0;top:0}.senja-embed :is(.-top-2){top:-8px}.senja-embed :is(.bottom-0){bottom:0}.senja-embed :is(.bottom-8){bottom:32px}.senja-embed :is(.right-2){right:8px}.senja-embed :is(.right-4){right:16px}.senja-embed :is(.right-6){right:24px}.senja-embed :is(.top-2){top:8px}.senja-embed :is(.top-4){top:16px}.senja-embed :is(.top-6){top:24px}.senja-embed :is(.top-auto){top:auto}.senja-embed :is(.z-\\[9999998\\]){z-index:9999998}.senja-embed :is(.z-\\[999999\\]){z-index:999999}.senja-embed :is(.mx-auto){margin-left:auto;margin-right:auto}.senja-embed :is(.my-2){margin-bottom:8px;margin-top:8px}.senja-embed :is(.my-auto){margin-bottom:auto;margin-top:auto}.senja-embed :is(.-ml-1){margin-left:-4px}.senja-embed :is(.-mr-0){margin-right:0}.senja-embed :is(.-mr-0\\.5){margin-right:-2px}.senja-embed :is(.-mt-0){margin-top:0}.senja-embed :is(.-mt-0\\.5){margin-top:-2px}.senja-embed :is(.-mt-1){margin-top:-4px}.senja-embed :is(.-mt-12){margin-top:-48px}.senja-embed :is(.mb-1){margin-bottom:4px}.senja-embed :is(.mb-2){margin-bottom:8px}.senja-embed :is(.mr-2){margin-right:8px}.senja-embed :is(.mt-2){margin-top:8px}.senja-embed :is(.mt-4){margin-top:16px}.senja-embed :is(.mt-6){margin-top:24px}.senja-embed :is(.line-clamp-1){display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:1}.senja-embed :is(.line-clamp-3){display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3}.senja-embed :is(.block){display:block}.senja-embed :is(.inline){display:inline}.senja-embed :is(.flex){display:flex}.senja-embed :is(.grid){display:grid}.senja-embed :is(.hidden){display:none}.senja-embed :is(.h-20){height:80px}.senja-embed :is(.h-32){height:128px}.senja-embed :is(.h-36){height:144px}.senja-embed :is(.h-6){height:24px}.senja-embed :is(.h-full){height:100%}.senja-embed :is(.max-h-12){max-height:48px}.senja-embed :is(.w-20){width:80px}.senja-embed :is(.w-6){width:24px}.senja-embed :is(.w-\\[110px\\]){width:110px}.senja-embed :is(.w-fit){width:-moz-fit-content;width:fit-content}.senja-embed :is(.w-full){width:100%}.senja-embed :is(.max-w-\\[100px\\]){max-width:100px}.senja-embed :is(.max-w-\\[420px\\]){max-width:420px}.senja-embed :is(.max-w-lg){max-width:512px}.senja-embed :is(.flex-none){flex:none}.senja-embed :is(.flex-shrink){flex-shrink:1}.senja-embed :is(.flex-grow){flex-grow:1}.senja-embed :is(.origin-bottom){transform-origin:bottom}.senja-embed :is(.origin-bottom-right){transform-origin:bottom right}.senja-embed :is(.-rotate-45){--sj-tw-rotate:-45deg;transform:translate(var(--sj-tw-translate-x),var(--sj-tw-translate-y)) rotate(var(--sj-tw-rotate)) skewX(var(--sj-tw-skew-x)) skewY(var(--sj-tw-skew-y)) scaleX(var(--sj-tw-scale-x)) scaleY(var(--sj-tw-scale-y))}.senja-embed :is(.transform){transform:translate(var(--sj-tw-translate-x),var(--sj-tw-translate-y)) rotate(var(--sj-tw-rotate)) skewX(var(--sj-tw-skew-x)) skewY(var(--sj-tw-skew-y)) scaleX(var(--sj-tw-scale-x)) scaleY(var(--sj-tw-scale-y))}.senja-embed :is(.resize){resize:both}.senja-embed :is(.flex-col){flex-direction:column}.senja-embed :is(.flex-wrap){flex-wrap:wrap}.senja-embed :is(.items-start){align-items:flex-start}.senja-embed :is(.items-end){align-items:flex-end}.senja-embed :is(.items-center){align-items:center}.senja-embed :is(.items-stretch){align-items:stretch}.senja-embed :is(.justify-start){justify-content:flex-start}.senja-embed :is(.justify-end){justify-content:flex-end}.senja-embed :is(.justify-center){justify-content:center}.senja-embed :is(.justify-between){justify-content:space-between}.senja-embed :is(.gap-1){gap:4px}.senja-embed :is(.gap-2){gap:8px}.senja-embed :is(.gap-4){gap:16px}.senja-embed :is(.overflow-hidden){overflow:hidden}.senja-embed :is(.overflow-y-auto){overflow-y:auto}.senja-embed :is(.truncate){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.senja-embed :is(.whitespace-pre-line){white-space:pre-line}.senja-embed :is(.rounded){border-radius:4px}.senja-embed :is(.rounded-2xl){border-radius:16px}.senja-embed :is(.rounded-full){border-radius:9999px}.senja-embed :is(.rounded-lg){border-radius:8px}.senja-embed :is(.rounded-md){border-radius:6px}.senja-embed :is(.rounded-none){border-radius:0}.senja-embed :is(.rounded-l-2xl){border-bottom-left-radius:16px;border-top-left-radius:16px}.senja-embed :is(.rounded-r-2xl){border-bottom-right-radius:16px;border-top-right-radius:16px}.senja-embed :is(.border){border-width:1px}.senja-embed :is(.border-y){border-bottom-width:1px;border-top-width:1px}.senja-embed :is(.border-l){border-left-width:1px}.senja-embed :is(.border-r){border-right-width:1px}.senja-embed :is(.border-none){border-style:none}.senja-embed :is(.border-gray-200){--sj-tw-border-opacity:1;border-color:rgb(229 231 235/var(--sj-tw-border-opacity))}.senja-embed :is(.bg-black){--sj-tw-bg-opacity:1;background-color:rgb(0 0 0/var(--sj-tw-bg-opacity))}.senja-embed :is(.bg-gray-100){--sj-tw-bg-opacity:1;background-color:rgb(243 244 246/var(--sj-tw-bg-opacity))}.senja-embed :is(.bg-gray-200){--sj-tw-bg-opacity:1;background-color:rgb(229 231 235/var(--sj-tw-bg-opacity))}.senja-embed :is(.bg-gray-200\\/80){background-color:rgba(229,231,235,.8)}.senja-embed :is(.bg-white){--sj-tw-bg-opacity:1;background-color:rgb(255 255 255/var(--sj-tw-bg-opacity))}.senja-embed :is(.bg-white\\/60){background-color:hsla(0,0%,100%,.6)}.senja-embed :is(.bg-gradient-to-t){background-image:linear-gradient(to top,var(--sj-tw-gradient-stops))}.senja-embed :is(.from-black\\/70){--sj-tw-gradient-from:rgba(0,0,0,.7) var(--sj-tw-gradient-from-position);--sj-tw-gradient-to:transparent var(--sj-tw-gradient-to-position);--sj-tw-gradient-stops:var(--sj-tw-gradient-from),var(--sj-tw-gradient-to)}.senja-embed :is(.to-transparent){--sj-tw-gradient-to:transparent var(--sj-tw-gradient-to-position)}.senja-embed :is(.bg-cover){background-size:cover}.senja-embed :is(.bg-center){background-position:50%}.senja-embed :is(.object-contain){-o-object-fit:contain;object-fit:contain}.senja-embed :is(.object-cover){-o-object-fit:cover;object-fit:cover}.senja-embed :is(.p-1){padding:4px}.senja-embed :is(.p-2){padding:8px}.senja-embed :is(.p-4){padding:16px}.senja-embed :is(.px-4){padding-left:16px;padding-right:16px}.senja-embed :is(.px-6){padding-left:24px;padding-right:24px}.senja-embed :is(.px-\\[5px\\]){padding-left:5px;padding-right:5px}.senja-embed :is(.py-1){padding-bottom:4px;padding-top:4px}.senja-embed :is(.py-2){padding-bottom:8px;padding-top:8px}.senja-embed :is(.py-2\\.5){padding-bottom:10px;padding-top:10px}.senja-embed :is(.py-3){padding-bottom:12px;padding-top:12px}.senja-embed :is(.py-8){padding-bottom:32px;padding-top:32px}.senja-embed :is(.pb-8){padding-bottom:32px}.senja-embed :is(.text-left){text-align:left}.senja-embed :is(.text-center){text-align:center}.senja-embed :is(.align-middle){vertical-align:middle}.senja-embed :is(.text-\\[10px\\]){font-size:10px}.senja-embed :is(.text-base){font-size:16px;line-height:24px}.senja-embed :is(.text-lg){font-size:18px;line-height:28px}.senja-embed :is(.text-sm){font-size:14px;line-height:20px}.senja-embed :is(.text-xl){font-size:20px;line-height:28px}.senja-embed :is(.text-xs){font-size:12px;line-height:16px}.senja-embed :is(.font-medium){font-weight:500}.senja-embed :is(.font-normal){font-weight:400}.senja-embed :is(.leading-none){line-height:1}.senja-embed :is(.tracking-tight){letter-spacing:-.025em}.senja-embed :is(.text-gray-300){--sj-tw-text-opacity:1;color:rgb(209 213 219/var(--sj-tw-text-opacity))}.senja-embed :is(.text-gray-500){--sj-tw-text-opacity:1;color:rgb(107 114 128/var(--sj-tw-text-opacity))}.senja-embed :is(.text-gray-600){--sj-tw-text-opacity:1;color:rgb(75 85 99/var(--sj-tw-text-opacity))}.senja-embed :is(.text-gray-700){--sj-tw-text-opacity:1;color:rgb(55 65 81/var(--sj-tw-text-opacity))}.senja-embed :is(.text-white){--sj-tw-text-opacity:1;color:rgb(255 255 255/var(--sj-tw-text-opacity))}.senja-embed :is(.opacity-100){opacity:1}.senja-embed :is(.opacity-40){opacity:.4}.senja-embed :is(.opacity-50){opacity:.5}.senja-embed :is(.opacity-60){opacity:.6}.senja-embed :is(.opacity-80){opacity:.8}.senja-embed :is(.shadow){--sj-tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--sj-tw-shadow-colored:0 1px 3px 0 var(--sj-tw-shadow-color),0 1px 2px -1px var(--sj-tw-shadow-color);box-shadow:var(--sj-tw-ring-offset-shadow,0 0 #0000),var(--sj-tw-ring-shadow,0 0 #0000),var(--sj-tw-shadow)}.senja-embed :is(.shadow-2xl){--sj-tw-shadow:0 25px 50px -12px rgba(0,0,0,.25);--sj-tw-shadow-colored:0 25px 50px -12px var(--sj-tw-shadow-color);box-shadow:var(--sj-tw-ring-offset-shadow,0 0 #0000),var(--sj-tw-ring-shadow,0 0 #0000),var(--sj-tw-shadow)}.senja-embed :is(.shadow-sm){--sj-tw-shadow:0 1px 2px 0 rgba(0,0,0,.05);--sj-tw-shadow-colored:0 1px 2px 0 var(--sj-tw-shadow-color);box-shadow:var(--sj-tw-ring-offset-shadow,0 0 #0000),var(--sj-tw-ring-shadow,0 0 #0000),var(--sj-tw-shadow)}.senja-embed :is(.shadow-xl){--sj-tw-shadow:0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.1);--sj-tw-shadow-colored:0 20px 25px -5px var(--sj-tw-shadow-color),0 8px 10px -6px var(--sj-tw-shadow-color);box-shadow:var(--sj-tw-ring-offset-shadow,0 0 #0000),var(--sj-tw-ring-shadow,0 0 #0000),var(--sj-tw-shadow)}.senja-embed :is(.outline){outline-style:solid}.senja-embed :is(.backdrop-blur-lg){--sj-tw-backdrop-blur:blur(16px);-webkit-backdrop-filter:var(--sj-tw-backdrop-blur) var(--sj-tw-backdrop-brightness) var(--sj-tw-backdrop-contrast) var(--sj-tw-backdrop-grayscale) var(--sj-tw-backdrop-hue-rotate) var(--sj-tw-backdrop-invert) var(--sj-tw-backdrop-opacity) var(--sj-tw-backdrop-saturate) var(--sj-tw-backdrop-sepia);backdrop-filter:var(--sj-tw-backdrop-blur) var(--sj-tw-backdrop-brightness) var(--sj-tw-backdrop-contrast) var(--sj-tw-backdrop-grayscale) var(--sj-tw-backdrop-hue-rotate) var(--sj-tw-backdrop-invert) var(--sj-tw-backdrop-opacity) var(--sj-tw-backdrop-saturate) var(--sj-tw-backdrop-sepia)}.senja-embed :is(.backdrop-blur-md){--sj-tw-backdrop-blur:blur(12px);-webkit-backdrop-filter:var(--sj-tw-backdrop-blur) var(--sj-tw-backdrop-brightness) var(--sj-tw-backdrop-contrast) var(--sj-tw-backdrop-grayscale) var(--sj-tw-backdrop-hue-rotate) var(--sj-tw-backdrop-invert) var(--sj-tw-backdrop-opacity) var(--sj-tw-backdrop-saturate) var(--sj-tw-backdrop-sepia);backdrop-filter:var(--sj-tw-backdrop-blur) var(--sj-tw-backdrop-brightness) var(--sj-tw-backdrop-contrast) var(--sj-tw-backdrop-grayscale) var(--sj-tw-backdrop-hue-rotate) var(--sj-tw-backdrop-invert) var(--sj-tw-backdrop-opacity) var(--sj-tw-backdrop-saturate) var(--sj-tw-backdrop-sepia)}.senja-embed :is(.duration-100){transition-duration:.1s}.senja-embed :is(.duration-200){transition-duration:.2s}.senja-embed :is(.hover\\:scale-\\[1\\.02\\]:hover){--sj-tw-scale-x:1.02;--sj-tw-scale-y:1.02;transform:translate(var(--sj-tw-translate-x),var(--sj-tw-translate-y)) rotate(var(--sj-tw-rotate)) skewX(var(--sj-tw-skew-x)) skewY(var(--sj-tw-skew-y)) scaleX(var(--sj-tw-scale-x)) scaleY(var(--sj-tw-scale-y))}.senja-embed :is(.hover\\:border-transparent:hover){border-color:transparent}.senja-embed :is(.hover\\:bg-white\\/20:hover){background-color:hsla(0,0%,100%,.2)}.senja-embed :is(.hover\\:bg-gradient-to-r:hover){background-image:linear-gradient(to right,var(--sj-tw-gradient-stops))}.senja-embed :is(.hover\\:from-\\[\\#6701EF\\]:hover){--sj-tw-gradient-from:#6701ef var(--sj-tw-gradient-from-position);--sj-tw-gradient-to:rgba(103,1,239,0) var(--sj-tw-gradient-to-position);--sj-tw-gradient-stops:var(--sj-tw-gradient-from),var(--sj-tw-gradient-to)}.senja-embed :is(.hover\\:to-purple-500:hover){--sj-tw-gradient-to:#a855f7 var(--sj-tw-gradient-to-position)}.senja-embed :is(.hover\\:text-white:hover){--sj-tw-text-opacity:1;color:rgb(255 255 255/var(--sj-tw-text-opacity))}.senja-embed :is(.hover\\:shadow-xl:hover){--sj-tw-shadow:0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.1);--sj-tw-shadow-colored:0 20px 25px -5px var(--sj-tw-shadow-color),0 8px 10px -6px var(--sj-tw-shadow-color);box-shadow:var(--sj-tw-ring-offset-shadow,0 0 #0000),var(--sj-tw-ring-shadow,0 0 #0000),var(--sj-tw-shadow)}.senja-embed :is(.group:hover .group-hover\\:-mr-0){margin-right:0}.senja-embed :is(.group:hover .group-hover\\:scale-105){--sj-tw-scale-x:1.05;--sj-tw-scale-y:1.05;transform:translate(var(--sj-tw-translate-x),var(--sj-tw-translate-y)) rotate(var(--sj-tw-rotate)) skewX(var(--sj-tw-skew-x)) skewY(var(--sj-tw-skew-y)) scaleX(var(--sj-tw-scale-x)) scaleY(var(--sj-tw-scale-y))}.senja-embed :is(.group:hover .group-hover\\:opacity-100){opacity:1}@media (min-width:640px){.senja-embed :is(.sm\\:inset-x-8){left:32px;right:32px}.senja-embed :is(.sm\\:p-1){padding:4px}.senja-embed :is(.sm\\:text-xl){font-size:20px;line-height:28px}.senja-embed :is(.sm\\:hover\\:scale-\\[1\\.02\\]:hover){--sj-tw-scale-x:1.02;--sj-tw-scale-y:1.02;transform:translate(var(--sj-tw-translate-x),var(--sj-tw-translate-y)) rotate(var(--sj-tw-rotate)) skewX(var(--sj-tw-skew-x)) skewY(var(--sj-tw-skew-y)) scaleX(var(--sj-tw-scale-x)) scaleY(var(--sj-tw-scale-y))}}@media (min-width:768px){.senja-embed :is(.md\\:text-xl){font-size:20px;line-height:28px}}@media (min-width:1280px){.senja-embed :is(.xl\\:opacity-0){opacity:0}}";
    c(u);
    const p = (t, i) => {
        const n = new r();
        window.addEventListener("senjaWidgetLoaded", function (a) {
            var o;
            let r = a.detail;
            const s = r.id,
                l = r.widget,
                c = r.designId,
                d = r.aggregate;
            let u = r.reviews;
            if (
                "random" ==
                (null === (o = null == l ? void 0 : l.testimonial_arrangement) || void 0 === o ? void 0 : o.sort)
            )
                try {
                    u = e(u, l.testimonial_arrangement);
                } catch (e) {
                    console.warn("Error ordering reviews", e);
                }
            if (c !== t) return;
            (u = m(u, l)), g(l);
            const p = Array.from(document.querySelectorAll(`.senja-embed[data-id="${s}"]`));
            p.forEach((e) => {
                e &&
                    "true" !== e.getAttribute("data-built") &&
                    (e.setAttribute("data-built", "true"),
                    e.removeAttribute("data-building"),
                    f({ targetDiv: e, widget: l, reviews: u, builder: i, aggregate: d }),
                    "false" != e.getAttribute("data-track") && n.track(e, l));
            });
        });
    };
    function m(e, t) {
        return e.map((e) => {
            var n, a, o, r;
            return i({
                review: e,
                lang:
                    null === (a = null === (n = t.filters) || void 0 === n ? void 0 : n.languages) || void 0 === a
                        ? void 0
                        : a[0],
                defaultLang: null === (o = t.config) || void 0 === o ? void 0 : o.defaultLang,
                autoDetectLang: null === (r = t.config) || void 0 === r ? void 0 : r.autoSwapTranslations,
            });
        });
    }
    function g(e, t) {
        var i, n;
        let a = document.querySelector("#senja-widget-css");
        a ||
            ((a = document.createElement("style")),
            (a.id = "senja-widget-css"),
            (a.textContent = ".senja-embed {  -webkit-text-size-adjust: 100%; }")),
            (null === (i = e.config) || void 0 === i ? void 0 : i.customCss) &&
                (a.textContent =
                    a.textContent + "\n" + (null === (n = e.config) || void 0 === n ? void 0 : n.customCss)),
            document.head.appendChild(a),
            t && t.appendChild(a);
    }
    function f(e) {
        var t, i, n, a;
        const { targetDiv: o, widget: r, reviews: s, builder: l } = e,
            c = null !== (t = o.getAttribute("data-mode")) && void 0 !== t ? t : "dom";
        if ("dom" == c)
            l(o, {
                widget: r,
                reviews: s,
                design: r.config.design,
                showAttribution: null === (i = r.config) || void 0 === i ? void 0 : i.showAttribution,
                aggregate: e.aggregate,
            });
        else if ("shadow" == c) {
            const t = o.attachShadow({ mode: "open" }),
                i = document.createElement("style");
            (i.innerHTML = `\n\t\t\t:host { font-family: inherit; text-align: left; }\n\t\t\t${d}\n\t\t\t${u}\n\t\t\t${null !== (n = r.config.customCss) && void 0 !== n ? n : ""}\n\t\t`),
                t.appendChild(i);
            const c = document.createElement("div");
            (c.className = "senja-embed"),
                c.setAttribute("data-id", r.id),
                c.setAttribute("data-built", "true"),
                t.appendChild(c),
                l(c, {
                    widget: r,
                    reviews: s,
                    design: r.config.design,
                    showAttribution: null === (a = r.config) || void 0 === a ? void 0 : a.showAttribution,
                    aggregate: e.aggregate,
                });
        }
    }
    function h() {}
    const b = (e) => e;
    function w(e, t) {
        for (const i in t) e[i] = t[i];
        return e;
    }
    function v(e) {
        return e();
    }
    function y() {
        return Object.create(null);
    }
    function j(e) {
        e.forEach(v);
    }
    function x(e) {
        return "function" == typeof e;
    }
    function A(e, t) {
        return e != e ? t == t : e !== t || (e && "object" == typeof e) || "function" == typeof e;
    }
    let k;
    function $(e, t) {
        return e === t || (k || (k = document.createElement("a")), (k.href = t), e === k.href);
    }
    function _(e) {
        return 0 === Object.keys(e).length;
    }
    function M(e, t, i, n) {
        if (e) {
            const a = S(e, t, i, n);
            return e[0](a);
        }
    }
    function S(e, t, i, n) {
        return e[1] && n ? w(i.ctx.slice(), e[1](n(t))) : i.ctx;
    }
    function C(e, t, i, n) {
        if (e[2] && n) {
            const a = e[2](n(i));
            if (void 0 === t.dirty) return a;
            if ("object" == typeof a) {
                const e = [],
                    i = Math.max(t.dirty.length, a.length);
                for (let n = 0; n < i; n += 1) e[n] = t.dirty[n] | a[n];
                return e;
            }
            return t.dirty | a;
        }
        return t.dirty;
    }
    function L(e, t, i, n, a, o) {
        if (a) {
            const r = S(t, i, n, o);
            e.p(r, a);
        }
    }
    function E(e) {
        if (e.ctx.length > 32) {
            const t = [],
                i = e.ctx.length / 32;
            for (let e = 0; e < i; e++) t[e] = -1;
            return t;
        }
        return -1;
    }
    function P(e) {
        const t = {};
        for (const i in e) "$" !== i[0] && (t[i] = e[i]);
        return t;
    }
    function z(e) {
        return null == e ? "" : e;
    }
    function T(e) {
        const t = "string" == typeof e && e.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);
        return t ? [parseFloat(t[1]), t[2] || "px"] : [e, "px"];
    }
    const R = "undefined" != typeof window;
    let B = R ? () => window.performance.now() : () => Date.now(),
        U = R ? (e) => requestAnimationFrame(e) : h;
    const I = new Set();
    function N(e) {
        I.forEach((t) => {
            t.c(e) || (I.delete(t), t.f());
        }),
            0 !== I.size && U(N);
    }
    function D(e) {
        let t;
        return (
            0 === I.size && U(N),
            {
                promise: new Promise((i) => {
                    I.add((t = { c: e, f: i }));
                }),
                abort() {
                    I.delete(t);
                },
            }
        );
    }
    function O(e, t) {
        e.appendChild(t);
    }
    function W(e, t, i) {
        const n = F(e);
        if (!n.getElementById(t)) {
            const e = Y("style");
            (e.id = t), (e.textContent = i), H(n, e);
        }
    }
    function F(e) {
        if (!e) return document;
        const t = e.getRootNode ? e.getRootNode() : e.ownerDocument;
        return t && t.host ? t : e.ownerDocument;
    }
    function G(e) {
        const t = Y("style");
        return (t.textContent = "/* empty */"), H(F(e), t), t.sheet;
    }
    function H(e, t) {
        return O(e.head || e, t), t.sheet;
    }
    function K(e, t, i) {
        e.insertBefore(t, i || null);
    }
    function Z(e) {
        e.parentNode && e.parentNode.removeChild(e);
    }
    function V(e, t) {
        for (let i = 0; i < e.length; i += 1) e[i] && e[i].d(t);
    }
    function Y(e) {
        return document.createElement(e);
    }
    function X(e) {
        return document.createElementNS("http://www.w3.org/2000/svg", e);
    }
    function q(e) {
        return document.createTextNode(e);
    }
    function Q() {
        return q(" ");
    }
    function J() {
        return q("");
    }
    function ee(e, t, i, n) {
        return e.addEventListener(t, i, n), () => e.removeEventListener(t, i, n);
    }
    function te(e) {
        return function (t) {
            return t.stopPropagation(), e.call(this, t);
        };
    }
    function ie(e, t, i) {
        null == i ? e.removeAttribute(t) : e.getAttribute(t) !== i && e.setAttribute(t, i);
    }
    const ne = ["width", "height"];
    function ae(e, t) {
        const i = Object.getOwnPropertyDescriptors(e.__proto__);
        for (const n in t)
            null == t[n]
                ? e.removeAttribute(n)
                : "style" === n
                  ? (e.style.cssText = t[n])
                  : "__value" === n
                    ? (e.value = e[n] = t[n])
                    : i[n] && i[n].set && -1 === ne.indexOf(n)
                      ? (e[n] = t[n])
                      : ie(e, n, t[n]);
    }
    function oe(e, t) {
        Object.keys(t).forEach((i) => {
            re(e, i, t[i]);
        });
    }
    function re(e, t, i) {
        t in e ? (e[t] = ("boolean" == typeof e[t] && "" === i) || i) : ie(e, t, i);
    }
    function se(e) {
        return /-/.test(e) ? oe : ae;
    }
    function le(e) {
        return Array.from(e.childNodes);
    }
    function ce(e, t) {
        (t = "" + t), e.data !== t && (e.data = t);
    }
    function de(e, t, i, n) {
        null == i ? e.style.removeProperty(t) : e.style.setProperty(t, i, n ? "important" : "");
    }
    function ue(e, t, { bubbles: i = !1, cancelable: n = !1 } = {}) {
        return new CustomEvent(e, { detail: t, bubbles: i, cancelable: n });
    }
    const pe = new Map();
    let me = 0,
        ge;
    function fe(e) {
        let t = 5381,
            i = e.length;
        for (; i--; ) t = ((t << 5) - t) ^ e.charCodeAt(i);
        return t >>> 0;
    }
    function he(e, t) {
        const i = { stylesheet: G(t), rules: {} };
        return pe.set(e, i), i;
    }
    function be(e, t, i, n, a, o, r, s = 0) {
        const l = 16.666 / n;
        let c = "{\n";
        for (let e = 0; e <= 1; e += l) {
            const n = t + (i - t) * o(e);
            c += 100 * e + `%{${r(n, 1 - n)}}\n`;
        }
        const d = c + `100% {${r(i, 1 - i)}}\n}`,
            u = `__svelte_${fe(d)}_${s}`,
            p = F(e),
            { stylesheet: m, rules: g } = pe.get(p) || he(p, e);
        g[u] || ((g[u] = !0), m.insertRule(`@keyframes ${u} ${d}`, m.cssRules.length));
        const f = e.style.animation || "";
        return (e.style.animation = `${f ? `${f}, ` : ""}${u} ${n}ms linear ${a}ms 1 both`), (me += 1), u;
    }
    function we(e, t) {
        const i = (e.style.animation || "").split(", "),
            n = i.filter(t ? (e) => e.indexOf(t) < 0 : (e) => -1 === e.indexOf("__svelte")),
            a = i.length - n.length;
        a && ((e.style.animation = n.join(", ")), (me -= a), me || ve());
    }
    function ve() {
        U(() => {
            me ||
                (pe.forEach((e) => {
                    const { ownerNode: t } = e.stylesheet;
                    t && Z(t);
                }),
                pe.clear());
        });
    }
    function ye(e) {
        ge = e;
    }
    function je() {
        if (!ge) throw new Error("Function called outside component initialization");
        return ge;
    }
    function xe(e) {
        je().$$.on_mount.push(e);
    }
    function Ae(e) {
        je().$$.on_destroy.push(e);
    }
    function ke() {
        const e = je();
        return (t, i, { cancelable: n = !1 } = {}) => {
            const a = e.$$.callbacks[t];
            if (a) {
                const o = ue(t, i, { cancelable: n });
                return (
                    a.slice().forEach((t) => {
                        t.call(e, o);
                    }),
                    !o.defaultPrevented
                );
            }
            return !0;
        };
    }
    function $e(e, t) {
        const i = e.$$.callbacks[t.type];
        i && i.slice().forEach((e) => e.call(this, t));
    }
    const _e = [],
        Me = [];
    let Se = [];
    const Ce = [],
        Le = Promise.resolve();
    let Ee = !1;
    function Pe() {
        Ee || ((Ee = !0), Le.then(Ne));
    }
    function ze() {
        return Pe(), Le;
    }
    function Te(e) {
        Se.push(e);
    }
    function Re(e) {
        Ce.push(e);
    }
    const Be = new Set();
    let Ue = 0,
        Ie;
    function Ne() {
        if (0 !== Ue) return;
        const e = ge;
        do {
            try {
                for (; Ue < _e.length; ) {
                    const e = _e[Ue];
                    Ue++, ye(e), De(e.$$);
                }
            } catch (e) {
                throw ((_e.length = 0), (Ue = 0), e);
            }
            for (ye(null), _e.length = 0, Ue = 0; Me.length; ) Me.pop()();
            for (let e = 0; e < Se.length; e += 1) {
                const t = Se[e];
                Be.has(t) || (Be.add(t), t());
            }
            Se.length = 0;
        } while (_e.length);
        for (; Ce.length; ) Ce.pop()();
        (Ee = !1), Be.clear(), ye(e);
    }
    function De(e) {
        if (null !== e.fragment) {
            e.update(), j(e.before_update);
            const t = e.dirty;
            (e.dirty = [-1]), e.fragment && e.fragment.p(e.ctx, t), e.after_update.forEach(Te);
        }
    }
    function Oe(e) {
        const t = [],
            i = [];
        Se.forEach((n) => (-1 === e.indexOf(n) ? t.push(n) : i.push(n))), i.forEach((e) => e()), (Se = t);
    }
    function We() {
        return (
            Ie ||
                ((Ie = Promise.resolve()),
                Ie.then(() => {
                    Ie = null;
                })),
            Ie
        );
    }
    function Fe(e, t, i) {
        e.dispatchEvent(ue(`${t ? "intro" : "outro"}${i}`));
    }
    const Ge = new Set();
    let He;
    function Ke() {
        He = { r: 0, c: [], p: He };
    }
    function Ze() {
        He.r || j(He.c), (He = He.p);
    }
    function Ve(e, t) {
        e && e.i && (Ge.delete(e), e.i(t));
    }
    function Ye(e, t, i, n) {
        if (e && e.o) {
            if (Ge.has(e)) return;
            Ge.add(e),
                He.c.push(() => {
                    Ge.delete(e), n && (i && e.d(1), n());
                }),
                e.o(t);
        } else n && n();
    }
    const Xe = { duration: 0 };
    function qe(e, t, i, n) {
        const a = { direction: "both" };
        let o = t(e, i, a),
            r = n ? 0 : 1,
            s = null,
            l = null,
            c = null,
            d;
        function u() {
            c && we(e, c);
        }
        function p(e, t) {
            const i = e.b - r;
            return (
                (t *= Math.abs(i)),
                { a: r, b: e.b, d: i, duration: t, start: e.start, end: e.start + t, group: e.group }
            );
        }
        function m(t) {
            const { delay: i = 0, duration: n = 300, easing: a = b, tick: m = h, css: g } = o || Xe,
                f = { start: B() + i, b: t };
            t || ((f.group = He), (He.r += 1)),
                "inert" in e && (t ? void 0 !== d && (e.inert = d) : ((d = e.inert), (e.inert = !0))),
                s || l
                    ? (l = f)
                    : (g && (u(), (c = be(e, r, t, n, i, a, g))),
                      t && m(0, 1),
                      (s = p(f, n)),
                      Te(() => Fe(e, t, "start")),
                      D((t) => {
                          if (
                              (l &&
                                  t > l.start &&
                                  ((s = p(l, n)),
                                  (l = null),
                                  Fe(e, s.b, "start"),
                                  g && (u(), (c = be(e, r, s.b, s.duration, 0, a, o.css)))),
                              s)
                          )
                              if (t >= s.end)
                                  m((r = s.b), 1 - r),
                                      Fe(e, s.b, "end"),
                                      l || (s.b ? u() : --s.group.r || j(s.group.c)),
                                      (s = null);
                              else if (t >= s.start) {
                                  const e = t - s.start;
                                  (r = s.a + s.d * a(e / s.duration)), m(r, 1 - r);
                              }
                          return !(!s && !l);
                      }));
        }
        return {
            run(e) {
                x(o)
                    ? We().then(() => {
                          const t = { direction: e ? "in" : "out" };
                          (o = o(t)), m(e);
                      })
                    : m(e);
            },
            end() {
                u(), (s = l = null);
            },
        };
    }
    function Qe(e) {
        return void 0 !== e?.length ? e : Array.from(e);
    }
    function Je(e, t) {
        const i = {},
            n = {},
            a = { $$scope: 1 };
        let o = e.length;
        for (; o--; ) {
            const r = e[o],
                s = t[o];
            if (s) {
                for (const e in r) e in s || (n[e] = 1);
                for (const e in s) a[e] || ((i[e] = s[e]), (a[e] = 1));
                e[o] = s;
            } else for (const e in r) a[e] = 1;
        }
        for (const e in n) e in i || (i[e] = void 0);
        return i;
    }
    function et(e, t, i) {
        const n = e.$$.props[t];
        void 0 !== n && ((e.$$.bound[n] = i), i(e.$$.ctx[n]));
    }
    function tt(e) {
        e && e.c();
    }
    function it(e, t, i) {
        const { fragment: n, after_update: a } = e.$$;
        n && n.m(t, i),
            Te(() => {
                const t = e.$$.on_mount.map(v).filter(x);
                e.$$.on_destroy ? e.$$.on_destroy.push(...t) : j(t), (e.$$.on_mount = []);
            }),
            a.forEach(Te);
    }
    function nt(e, t) {
        const i = e.$$;
        null !== i.fragment &&
            (Oe(i.after_update),
            j(i.on_destroy),
            i.fragment && i.fragment.d(t),
            (i.on_destroy = i.fragment = null),
            (i.ctx = []));
    }
    function at(e, t) {
        -1 === e.$$.dirty[0] && (_e.push(e), Pe(), e.$$.dirty.fill(0)), (e.$$.dirty[(t / 31) | 0] |= 1 << t % 31);
    }
    function ot(e, t, i, n, a, o, r, s = [-1]) {
        const l = ge;
        ye(e);
        const c = (e.$$ = {
            fragment: null,
            ctx: [],
            props: o,
            update: h,
            not_equal: a,
            bound: y(),
            on_mount: [],
            on_destroy: [],
            on_disconnect: [],
            before_update: [],
            after_update: [],
            context: new Map(t.context || (l ? l.$$.context : [])),
            callbacks: y(),
            dirty: s,
            skip_bound: !1,
            root: t.target || l.$$.root,
        });
        r && r(c.root);
        let d = !1;
        if (
            ((c.ctx = i
                ? i(e, t.props || {}, (t, i, ...n) => {
                      const o = n.length ? n[0] : i;
                      return (
                          c.ctx &&
                              a(c.ctx[t], (c.ctx[t] = o)) &&
                              (!c.skip_bound && c.bound[t] && c.bound[t](o), d && at(e, t)),
                          i
                      );
                  })
                : []),
            c.update(),
            (d = !0),
            j(c.before_update),
            (c.fragment = !!n && n(c.ctx)),
            t.target)
        ) {
            if (t.hydrate) {
                const e = le(t.target);
                c.fragment && c.fragment.l(e), e.forEach(Z);
            } else c.fragment && c.fragment.c();
            t.intro && Ve(e.$$.fragment), it(e, t.target, t.anchor), Ne();
        }
        ye(l);
    }
    class rt {
        $$ = void 0;
        $$set = void 0;
        $destroy() {
            nt(this, 1), (this.$destroy = h);
        }
        $on(e, t) {
            if (!x(t)) return h;
            const i = this.$$.callbacks[e] || (this.$$.callbacks[e] = []);
            return (
                i.push(t),
                () => {
                    const e = i.indexOf(t);
                    -1 !== e && i.splice(e, 1);
                }
            );
        }
        $set(e) {
            this.$$set && !_(e) && ((this.$$.skip_bound = !0), this.$$set(e), (this.$$.skip_bound = !1));
        }
    }
    const st = "4";
    function lt(e, t) {
        try {
            const i = ct(e, t);
            return i;
        } catch (t) {
            throw (console.error("error", e, t), t);
        }
    }
    function ct(e, t) {
        var i;
        if (!e) return null;
        let n = !0,
            a = e;
        if (e.includes("https://senja-io.s3.us-west-1.amazonaws.com"))
            a = e.replace("https://senja-io.s3.us-west-1.amazonaws.com", "https://cdn.senja.io");
        else {
            if (e.includes("image.mux.com")) {
                let i = e;
                if (e.includes(".gif")) return e;
                (e.includes(".jpg") || e.includes(".png")) &&
                    (((null == t ? void 0 : t.format) &&
                        "auto" != (null == t ? void 0 : t.format) &&
                        "webp" != (null == t ? void 0 : t.format)) ||
                        (i = i.replace(".jpg", ".webp")),
                    "png" == (null == t ? void 0 : t.format) && (i = i.replace(".jpg", ".png")),
                    "jpg" == (null == t ? void 0 : t.format) && (i = i.replace(".png", ".jpg")));
                const n = new URL(i);
                return (
                    (null == t ? void 0 : t.width) && n.searchParams.set("width", `${t.width}`),
                    (null == t ? void 0 : t.height) && n.searchParams.set("height", `${t.height}`),
                    n.toString()
                );
            }
            if (e.includes("https://lh3.googleusercontent.com"))
                a = e.replace("https://lh3.googleusercontent.com", "https://senja-lh3.b-cdn.net");
            else {
                if (e.includes("https://ph-avatars.imgix.net")) {
                    const i = new URL(e);
                    return (
                        (null == t ? void 0 : t.width) && i.searchParams.set("w", `${t.width}`),
                        (null == t ? void 0 : t.height) && i.searchParams.set("w", `${t.height}`),
                        i.toString()
                    );
                }
                if (e.includes("https://ik.imagekit.io/senja/")) {
                    const n = e.split("https://ik.imagekit.io/senja")[0],
                        o = e.split("https://ik.imagekit.io/senja")[1];
                    if (e.includes("tr:")) return e;
                    const r = [];
                    return (
                        (null == t ? void 0 : t.width) && r.push(`w-${t.width}`),
                        (null == t ? void 0 : t.height) && r.push(`h-${t.height}`),
                        r.push(`f-${null !== (i = null == t ? void 0 : t.format) && void 0 !== i ? i : "webp"}`),
                        (a = r.length > 0 ? `${n}https://ik.imagekit.io/senja/tr:${r.join(",")}${o}` : e),
                        a
                    );
                }
                n = !1;
            }
        }
        if (n) {
            const e = new URL(a);
            return (
                (null == t ? void 0 : t.width) && e.searchParams.set("width", `${t.width}`),
                (null == t ? void 0 : t.height) && e.searchParams.set("height", `${t.height}`),
                (null == t ? void 0 : t.format) && e.searchParams.set("format", null == t ? void 0 : t.format),
                e.toString()
            );
        }
        return e;
    }
    function dt(e) {
        let t, i, n, a;
        return {
            c() {
                (t = Y("img")),
                    ie(t, "alt", (i = e[0].alt ?? e[0].id)),
                    ie(t, "width", e[3]),
                    ie(t, "height", e[3]),
                    $(t.src, (n = lt(e[0].src, { format: "png", width: 2 * parseInt(e[3]?.toString()) }))) ||
                        ie(t, "src", n),
                    ie(t, "style", (a = "width: " + e[3] + "px; height: " + e[3] + "px; object-fit: contain; " + e[8])),
                    ie(t, "class", e[9]);
            },
            m(e, i) {
                K(e, t, i);
            },
            p(e, o) {
                1 & o && i !== (i = e[0].alt ?? e[0].id) && ie(t, "alt", i),
                    8 & o && ie(t, "width", e[3]),
                    8 & o && ie(t, "height", e[3]),
                    9 & o &&
                        !$(t.src, (n = lt(e[0].src, { format: "png", width: 2 * parseInt(e[3]?.toString()) }))) &&
                        ie(t, "src", n),
                    264 & o &&
                        a !== (a = "width: " + e[3] + "px; height: " + e[3] + "px; object-fit: contain; " + e[8]) &&
                        ie(t, "style", a),
                    512 & o && ie(t, "class", e[9]);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function ut(e) {
        let t,
            i = e[0].svg + "";
        return {
            c() {
                (t = X("svg")),
                    ie(t, "xmlns", "http://www.w3.org/2000/svg"),
                    ie(t, "width", e[3]),
                    ie(t, "height", e[3]),
                    ie(t, "viewBox", e[4]),
                    ie(t, "stroke", e[1]),
                    ie(t, "fill", e[2]),
                    ie(t, "style", e[8]),
                    ie(t, "stroke-width", e[5]),
                    ie(t, "stroke-linecap", e[6]),
                    ie(t, "stroke-linejoin", e[7]),
                    ie(t, "class", e[9]);
            },
            m(e, n) {
                K(e, t, n), (t.innerHTML = i);
            },
            p(e, n) {
                1 & n && i !== (i = e[0].svg + "") && (t.innerHTML = i),
                    8 & n && ie(t, "width", e[3]),
                    8 & n && ie(t, "height", e[3]),
                    16 & n && ie(t, "viewBox", e[4]),
                    2 & n && ie(t, "stroke", e[1]),
                    4 & n && ie(t, "fill", e[2]),
                    256 & n && ie(t, "style", e[8]),
                    32 & n && ie(t, "stroke-width", e[5]),
                    64 & n && ie(t, "stroke-linecap", e[6]),
                    128 & n && ie(t, "stroke-linejoin", e[7]),
                    512 & n && ie(t, "class", e[9]);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function pt(e) {
        let t;
        function i(e, t) {
            return "lucide" == e[0].type ? ut : "image" == e[0].type ? dt : void 0;
        }
        let n = i(e),
            a = n && n(e);
        return {
            c() {
                a && a.c(), (t = J());
            },
            m(e, i) {
                a && a.m(e, i), K(e, t, i);
            },
            p(e, [o]) {
                n === (n = i(e)) && a ? a.p(e, o) : (a && a.d(1), (a = n && n(e)), a && (a.c(), a.m(t.parentNode, t)));
            },
            i: h,
            o: h,
            d(e) {
                e && Z(t), a && a.d(e);
            },
        };
    }
    function mt(e, t, i) {
        let { data: n } = t,
            { stroke: a = "currentColor" } = t,
            { fill: o = "none" } = t,
            { size: r = "24" } = t,
            { viewBox: s = "0 0 24 24" } = t,
            { strokeWidth: l = "2" } = t,
            { strokeLinecap: c = "round" } = t,
            { strokeLinejoin: d = "round" } = t,
            { style: u = "" } = t,
            { class: p = "" } = t;
        return (
            (e.$$set = (e) => {
                "data" in e && i(0, (n = e.data)),
                    "stroke" in e && i(1, (a = e.stroke)),
                    "fill" in e && i(2, (o = e.fill)),
                    "size" in e && i(3, (r = e.size)),
                    "viewBox" in e && i(4, (s = e.viewBox)),
                    "strokeWidth" in e && i(5, (l = e.strokeWidth)),
                    "strokeLinecap" in e && i(6, (c = e.strokeLinecap)),
                    "strokeLinejoin" in e && i(7, (d = e.strokeLinejoin)),
                    "style" in e && i(8, (u = e.style)),
                    "class" in e && i(9, (p = e.class));
            }),
            [n, a, o, r, s, l, c, d, u, p]
        );
    }
    "undefined" != typeof window && (window.__svelte || (window.__svelte = { v: new Set() })).v.add(st);
    class gt extends rt {
        constructor(e) {
            super(),
                ot(this, e, mt, pt, A, {
                    data: 0,
                    stroke: 1,
                    fill: 2,
                    size: 3,
                    viewBox: 4,
                    strokeWidth: 5,
                    strokeLinecap: 6,
                    strokeLinejoin: 7,
                    style: 8,
                    class: 9,
                });
        }
    }
    function ft(e) {
        W(
            e,
            "svelte-oniw8b",
            "#dots.svelte-oniw8b #dot1.svelte-oniw8b{animation:svelte-oniw8b-load 1s infinite}#dots.svelte-oniw8b #dot2.svelte-oniw8b{animation:svelte-oniw8b-load 1s infinite;animation-delay:0.2s}#dots.svelte-oniw8b #dot3.svelte-oniw8b{animation:svelte-oniw8b-load 1s infinite;animation-delay:0.4s}@keyframes svelte-oniw8b-load{0%{opacity:0}50%{opacity:1}100%{opacity:0}}"
        );
    }
    function ht(e) {
        let t, i, n, a, o, r, s, l, c;
        return {
            c() {
                (t = X("svg")),
                    (i = X("defs")),
                    (n = X("g")),
                    (a = X("g")),
                    (o = X("circle")),
                    (r = X("circle")),
                    (s = X("circle")),
                    ie(o, "id", "dot1"),
                    ie(o, "cx", "25"),
                    ie(o, "cy", "30"),
                    ie(o, "r", "13"),
                    ie(o, "class", "svelte-oniw8b"),
                    ie(r, "id", "dot2"),
                    ie(r, "cx", "65"),
                    ie(r, "cy", "30"),
                    ie(r, "r", "13"),
                    ie(r, "class", "svelte-oniw8b"),
                    ie(s, "id", "dot3"),
                    ie(s, "cx", "105"),
                    ie(s, "cy", "30"),
                    ie(s, "r", "13"),
                    ie(s, "class", "svelte-oniw8b"),
                    ie(a, "id", "dots"),
                    ie(a, "fill", "currentColor"),
                    ie(a, "class", "svelte-oniw8b"),
                    ie(n, "id", "Page-1"),
                    ie(n, "stroke", "none"),
                    ie(n, "stroke-width", "1"),
                    ie(n, "fill", "none"),
                    ie(n, "fill-rule", "evenodd"),
                    ie(t, "id", "dots"),
                    ie(t, "width", (l = e[0] + "px")),
                    ie(t, "viewBox", "0 0 132 58"),
                    ie(t, "version", "1.1"),
                    ie(t, "xmlns", "http://www.w3.org/2000/svg"),
                    ie(t, "xmlns:xlink", "http://www.w3.org/1999/xlink"),
                    ie(t, "class", (c = z(e[1]) + " svelte-oniw8b"));
            },
            m(e, l) {
                K(e, t, l), O(t, i), O(t, n), O(n, a), O(a, o), O(a, r), O(a, s);
            },
            p(e, [i]) {
                1 & i && l !== (l = e[0] + "px") && ie(t, "width", l),
                    2 & i && c !== (c = z(e[1]) + " svelte-oniw8b") && ie(t, "class", c);
            },
            i: h,
            o: h,
            d(e) {
                e && Z(t);
            },
        };
    }
    function bt(e, t, i) {
        let { size: n = 32 } = t,
            { class: a = "" } = t;
        return (
            (e.$$set = (e) => {
                "size" in e && i(0, (n = e.size)), "class" in e && i(1, (a = e.class));
            }),
            [n, a]
        );
    }
    class wt extends rt {
        constructor(e) {
            super(), ot(this, e, bt, ht, A, { size: 0, class: 1 }, ft);
        }
    }
    function vt(e) {
        let t, i, n, a;
        return (
            (n = new wt({})),
            {
                c() {
                    (t = Y("div")),
                        (i = Y("span")),
                        tt(n.$$.fragment),
                        ie(i, "class", e[4]),
                        ie(t, "class", "absolute inset-0 flex items-center justify-center");
                },
                m(e, o) {
                    K(e, t, o), O(t, i), it(n, i, null), (a = !0);
                },
                p(e, t) {
                    (!a || 16 & t) && ie(i, "class", e[4]);
                },
                i(e) {
                    a || (Ve(n.$$.fragment, e), (a = !0));
                },
                o(e) {
                    Ye(n.$$.fragment, e), (a = !1);
                },
                d(e) {
                    e && Z(t), nt(n);
                },
            }
        );
    }
    function yt(e) {
        let t,
            i,
            n,
            a,
            o,
            r,
            s,
            l,
            c,
            d = e[6] && vt(e);
        return {
            c() {
                (t = Y("div")),
                    (i = Y("img")),
                    (o = Q()),
                    d && d.c(),
                    ie(i, "draggable", e[5]),
                    ie(i, "class", (n = e[7].class + " duration-100 " + (e[6] ? "opacity-0" : "opacity-100"))),
                    $(i.src, (a = e[0])) || ie(i, "src", a),
                    ie(i, "alt", e[1]),
                    ie(i, "style", e[2]),
                    ie(t, "class", (r = e[3] + " relative"));
            },
            m(n, a) {
                K(n, t, a), O(t, i), O(t, o), d && d.m(t, null), (s = !0), l || ((c = ee(i, "load", e[8])), (l = !0));
            },
            p(e, [o]) {
                (!s || 32 & o) && ie(i, "draggable", e[5]),
                    (!s ||
                        (192 & o &&
                            n !== (n = e[7].class + " duration-100 " + (e[6] ? "opacity-0" : "opacity-100")))) &&
                        ie(i, "class", n),
                    (!s || (1 & o && !$(i.src, (a = e[0])))) && ie(i, "src", a),
                    (!s || 2 & o) && ie(i, "alt", e[1]),
                    (!s || 4 & o) && ie(i, "style", e[2]),
                    e[6]
                        ? d
                            ? (d.p(e, o), 64 & o && Ve(d, 1))
                            : ((d = vt(e)), d.c(), Ve(d, 1), d.m(t, null))
                        : d &&
                          (Ke(),
                          Ye(d, 1, 1, () => {
                              d = null;
                          }),
                          Ze()),
                    (!s || (8 & o && r !== (r = e[3] + " relative"))) && ie(t, "class", r);
            },
            i(e) {
                s || (Ve(d), (s = !0));
            },
            o(e) {
                Ye(d), (s = !1);
            },
            d(e) {
                e && Z(t), d && d.d(), (l = !1), c();
            },
        };
    }
    function jt(e, t, i) {
        let { src: n } = t,
            { alt: a = "" } = t,
            { style: o = "" } = t,
            { containerClass: r = "" } = t,
            { iconClass: s = "" } = t,
            { draggable: l = !0 } = t,
            c = !0;
        const d = () => i(6, (c = !1));
        return (
            (e.$$set = (e) => {
                i(7, (t = w(w({}, t), P(e)))),
                    "src" in e && i(0, (n = e.src)),
                    "alt" in e && i(1, (a = e.alt)),
                    "style" in e && i(2, (o = e.style)),
                    "containerClass" in e && i(3, (r = e.containerClass)),
                    "iconClass" in e && i(4, (s = e.iconClass)),
                    "draggable" in e && i(5, (l = e.draggable));
            }),
            (t = P(t)),
            [n, a, o, r, s, l, c, t, d]
        );
    }
    class xt extends rt {
        constructor(e) {
            super(),
                ot(this, e, jt, yt, A, { src: 0, alt: 1, style: 2, containerClass: 3, iconClass: 4, draggable: 5 });
        }
    }
    const At = "#374151",
        kt = "#FBBF24",
        $t = "#ffcd3640";
    var _t = (e) => "number" == typeof e && e === Number(e) && Number.isFinite(e);
    function Mt(e) {
        W(
            e,
            "svelte-g0yi58",
            "svg.svelte-g0yi58{width:var(--width);height:var(--height);margin-right:2px;flex:none;overflow:visible}"
        );
    }
    function St(e) {
        let t, i, n, a, o, r, s, l;
        return {
            c() {
                (t = X("defs")),
                    (i = X("linearGradient")),
                    (n = X("stop")),
                    (a = X("stop")),
                    (r = X("stop")),
                    ie(n, "offset", "0%"),
                    de(n, "stop-color", e[5]),
                    de(n, "stop-opacity", "1"),
                    ie(a, "offset", (o = 100 * e[0] + "%")),
                    de(a, "stop-color", e[5]),
                    de(a, "stop-opacity", "1"),
                    ie(r, "offset", (s = 100 * e[0] + "%")),
                    de(r, "stop-color", e[6]),
                    de(r, "stop-opacity", "1"),
                    ie(i, "id", (l = "grad-" + e[1])),
                    ie(i, "x1", "0%"),
                    ie(i, "y1", "0%"),
                    ie(i, "x2", "100%"),
                    ie(i, "y2", "0%");
            },
            m(e, o) {
                K(e, t, o), O(t, i), O(i, n), O(i, a), O(i, r);
            },
            p(e, t) {
                1 & t && o !== (o = 100 * e[0] + "%") && ie(a, "offset", o),
                    1 & t && s !== (s = 100 * e[0] + "%") && ie(r, "offset", s),
                    2 & t && l !== (l = "grad-" + e[1]) && ie(i, "id", l);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function Ct(e) {
        let t,
            i,
            n,
            a,
            o = 1 !== e[0] && 0 !== e[0] && St(e);
        return {
            c() {
                (t = X("svg")),
                    o && o.c(),
                    (i = X("path")),
                    ie(i, "fill", (n = 1 === e[0] ? e[5] : 0 === e[0] ? e[6] : `url(#grad-${e[1]})`)),
                    ie(
                        i,
                        "d",
                        "M187.183 57.47a9.955 9.955 0\n    00-8.587-6.86l-54.167-4.918-21.42-50.134a9.978 9.978 0 00-9.172-6.052 9.972\n    9.972 0 00-9.172 6.061l-21.42 50.125L9.07 50.611a9.973 9.973 0 00-8.578\n    6.858 9.964 9.964 0 002.917 10.596l40.944 35.908-12.073 53.184a9.97 9.97 0\n    003.878 10.298A9.953 9.953 0 0042 169.357a9.937 9.937 0\n    005.114-1.424l46.724-27.925 46.707 27.925a9.936 9.936 0 0010.964-.478 9.979\n    9.979 0 003.88-10.298l-12.074-53.184 40.944-35.9a9.98 9.98 0\n    002.925-10.604zm0 0"
                    ),
                    ie(t, "xmlns", "http://www.w3.org/2000/svg"),
                    ie(t, "width", e[4]),
                    ie(t, "height", e[7]),
                    ie(t, "viewBox", "0 -10 187.673 179.503"),
                    de(t, "--width", e[4]),
                    de(t, "--height", e[7]),
                    ie(t, "stroke", e[3]),
                    ie(t, "stroke-width", (a = e[2] + "px")),
                    ie(t, "stroke-linejoin", "round"),
                    ie(t, "stroke-linecap", "round"),
                    ie(t, "vector-effect", "non-scaling-stroke"),
                    ie(t, "class", "svelte-g0yi58");
            },
            m(e, n) {
                K(e, t, n), o && o.m(t, null), O(t, i);
            },
            p(e, [r]) {
                1 !== e[0] && 0 !== e[0]
                    ? o
                        ? o.p(e, r)
                        : ((o = St(e)), o.c(), o.m(t, i))
                    : o && (o.d(1), (o = null)),
                    3 & r &&
                        n !== (n = 1 === e[0] ? e[5] : 0 === e[0] ? e[6] : `url(#grad-${e[1]})`) &&
                        ie(i, "fill", n),
                    16 & r && ie(t, "width", e[4]),
                    16 & r && de(t, "--width", e[4]),
                    8 & r && ie(t, "stroke", e[3]),
                    4 & r && a !== (a = e[2] + "px") && ie(t, "stroke-width", a);
            },
            i: h,
            o: h,
            d(e) {
                e && Z(t), o && o.d();
            },
        };
    }
    function Lt(e, t, i) {
        let { full: n } = t,
            { id: a } = t,
            { config: o = {} } = t;
        const r = o.fullColor || "#ffcf00",
            s = o.emptyColor || "#7f7f7f";
        let { strokeWidth: l = 0 } = t,
            { stroke: c = "currentColor" } = t,
            d = o.size && _t(o.size) ? o.size : 20;
        d += "px";
        const u = d;
        return (
            (e.$$set = (e) => {
                "full" in e && i(0, (n = e.full)),
                    "id" in e && i(1, (a = e.id)),
                    "config" in e && i(8, (o = e.config)),
                    "strokeWidth" in e && i(2, (l = e.strokeWidth)),
                    "stroke" in e && i(3, (c = e.stroke));
            }),
            [n, a, l, c, d, r, s, u, o]
        );
    }
    class Et extends rt {
        constructor(e) {
            super(), ot(this, e, Lt, Ct, A, { full: 0, id: 1, config: 8, strokeWidth: 2, stroke: 3 }, Mt);
        }
    }
    var Pt = () => "_" + Math.random().toString(36).substr(2, 9);
    function zt(e) {
        W(
            e,
            "svelte-11fw6uj",
            "div.svelte-11fw6uj{display:flex;gap:0.1rem}span.svelte-11fw6uj{color:#7f7f7f;line-height:1;align-self:center;margin-left:8px}"
        );
    }
    function Tt(e, t, i) {
        const n = e.slice();
        return (n[14] = t[i]), n;
    }
    function Rt(e) {
        let t, i;
        return (
            (t = new Et({ props: { id: e[0], full: e[14], config: e[3], stroke: e[4], strokeWidth: e[5] } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    1 & i && (n.id = e[0]),
                        128 & i && (n.full = e[14]),
                        8 & i && (n.config = e[3]),
                        16 & i && (n.stroke = e[4]),
                        32 & i && (n.strokeWidth = e[5]),
                        t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function Bt(e) {
        let t, i;
        return {
            c() {
                (t = Y("span")), (i = q(e[1])), de(t, "font-size", e[6] + "px"), ie(t, "class", "svelte-11fw6uj");
            },
            m(e, n) {
                K(e, t, n), O(t, i);
            },
            p(e, n) {
                2 & n && ce(i, e[1]), 64 & n && de(t, "font-size", e[6] + "px");
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function Ut(e) {
        let t,
            i,
            n,
            a = Qe(e[7]),
            o = [];
        for (let t = 0; t < a.length; t += 1) o[t] = Rt(Tt(e, a, t));
        const r = (e) =>
            Ye(o[e], 1, 1, () => {
                o[e] = null;
            });
        let s = e[3].showText && Bt(e);
        return {
            c() {
                t = Y("div");
                for (let e = 0; e < o.length; e += 1) o[e].c();
                (i = Q()), s && s.c(), ie(t, "style", e[2]), ie(t, "class", "sj-star-rating svelte-11fw6uj");
            },
            m(e, a) {
                K(e, t, a);
                for (let e = 0; e < o.length; e += 1) o[e] && o[e].m(t, null);
                O(t, i), s && s.m(t, null), (n = !0);
            },
            p(e, [l]) {
                if (185 & l) {
                    let n;
                    for (a = Qe(e[7]), n = 0; n < a.length; n += 1) {
                        const r = Tt(e, a, n);
                        o[n] ? (o[n].p(r, l), Ve(o[n], 1)) : ((o[n] = Rt(r)), o[n].c(), Ve(o[n], 1), o[n].m(t, i));
                    }
                    for (Ke(), n = a.length; n < o.length; n += 1) r(n);
                    Ze();
                }
                e[3].showText ? (s ? s.p(e, l) : ((s = Bt(e)), s.c(), s.m(t, null))) : s && (s.d(1), (s = null)),
                    (!n || 4 & l) && ie(t, "style", e[2]);
            },
            i(e) {
                if (!n) {
                    for (let e = 0; e < a.length; e += 1) Ve(o[e]);
                    n = !0;
                }
            },
            o(e) {
                o = o.filter(Boolean);
                for (let e = 0; e < o.length; e += 1) Ye(o[e]);
                n = !1;
            },
            d(e) {
                e && Z(t), V(o, e), s && s.d();
            },
        };
    }
    function It(e, t, i) {
        let n,
            a,
            o,
            r,
            s,
            l,
            c,
            { id: d = Pt() } = t,
            { rating: u } = t,
            { style: p = "" } = t,
            { config: m = {} } = t,
            { stroke: g = "currentColor" } = t,
            { strokeWidth: f = 0 } = t,
            h = m.size && _t(m.size) ? m.size : 20;
        return (
            (h = h / 2 < 16 ? 16 : h / 2),
            (e.$$set = (e) => {
                "id" in e && i(0, (d = e.id)),
                    "rating" in e && i(1, (u = e.rating)),
                    "style" in e && i(2, (p = e.style)),
                    "config" in e && i(3, (m = e.config)),
                    "stroke" in e && i(4, (g = e.stroke)),
                    "strokeWidth" in e && i(5, (f = e.strokeWidth));
            }),
            (e.$$.update = () => {
                2 & e.$$.dirty &&
                    (!_t(u) || u < 0 || u > 5) &&
                    console.error(`Rating prop must be a number between 0 and 5. Received ${u}`),
                    2 & e.$$.dirty && i(13, (n = Math.floor(u))),
                    8194 & e.$$.dirty && i(12, (a = Math.round(100 * (u - n)) / 100)),
                    2 & e.$$.dirty && i(11, (o = Math.floor(5 - u))),
                    8192 & e.$$.dirty && i(10, (r = Array(n).fill(1))),
                    4096 & e.$$.dirty && i(9, (s = 0 !== a ? [a] : [])),
                    2048 & e.$$.dirty && i(8, (l = Array(o).fill(0))),
                    1792 & e.$$.dirty && i(7, (c = r.concat(s).concat(l)));
            }),
            [d, u, p, m, g, f, h, c, l, s, r, o, a, n]
        );
    }
    class Nt extends rt {
        constructor(e) {
            super(), ot(this, e, It, Ut, A, { id: 0, rating: 1, style: 2, config: 3, stroke: 4, strokeWidth: 5 }, zt);
        }
    }
    function Dt(e) {
        let t, i;
        return (
            (t = new Nt({
                props: {
                    rating: Ot(e[1]),
                    style: e[0],
                    stroke: e[4],
                    strokeWidth: e[5],
                    config: {
                        emptyColor: e[3] == e[6] ? "rgb(229 231 235)" : "rgba(180 180 180 / 0.5)",
                        size: e[2],
                        fullColor: e[3],
                    },
                },
            })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, [i]) {
                    const n = {};
                    2 & i && (n.rating = Ot(e[1])),
                        1 & i && (n.style = e[0]),
                        16 & i && (n.stroke = e[4]),
                        32 & i && (n.strokeWidth = e[5]),
                        12 & i &&
                            (n.config = {
                                emptyColor: e[3] == e[6] ? "rgb(229 231 235)" : "rgba(180 180 180 / 0.5)",
                                size: e[2],
                                fullColor: e[3],
                            }),
                        t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function Ot(e) {
        let t = e;
        return isNaN(e) && (t = 5), e < 0 && (t = -e), e > 5 && e <= 10 ? (t = e / 2) : e > 10 && (t = 5), t;
    }
    function Wt(e, t, i) {
        const n = kt;
        let { style: a = "" } = t,
            { rating: o = 0 } = t,
            { size: r = 20 } = t,
            { color: s = n } = t,
            { stroke: l = "currentColor" } = t,
            { strokeWidth: c = 0 } = t;
        return (
            (e.$$set = (e) => {
                "style" in e && i(0, (a = e.style)),
                    "rating" in e && i(1, (o = e.rating)),
                    "size" in e && i(2, (r = e.size)),
                    "color" in e && i(3, (s = e.color)),
                    "stroke" in e && i(4, (l = e.stroke)),
                    "strokeWidth" in e && i(5, (c = e.strokeWidth));
            }),
            [a, o, r, s, l, c, n]
        );
    }
    class Ft extends rt {
        constructor(e) {
            super(), ot(this, e, Wt, Dt, A, { style: 0, rating: 1, size: 2, color: 3, stroke: 4, strokeWidth: 5 });
        }
    }
    const Gt = {
            type: "lucide",
            svg: '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>',
        },
        Ht = {
            type: "lucide",
            svg: '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',
        },
        Kt = {
            type: "lucide",
            svg: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>',
        },
        Zt = {
            type: "lucide",
            svg: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
        },
        Vt = {
            type: "lucide",
            svg: '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>',
        },
        Yt = {
            type: "lucide",
            svg: '<path d="m22 8-6 4 6 4V8Z"></path><rect x="2" y="6" width="14" height="12" rx="2" ry="2"></rect>',
        },
        Xt = {
            type: "lucide",
            svg: '<path d="M17 6.1H3"></path><path d="M21 12.1H3"></path><path d="M15.1 18H3"></path>',
        },
        qt = {
            type: "lucide",
            svg: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M8 13h2"></path><path d="M8 17h2"></path><path d="M14 13h2"></path><path d="M14 17h2"></path>',
        },
        Qt = { type: "lucide", svg: '<polygon points="5 3 19 12 5 21 5 3"></polygon>' },
        Jt = {
            id: "apple_podcasts",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/apple-podcasts_qu93U89iEW.png?updatedAt=1683237865905",
        },
        ei = {
            id: "app_store",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/app-store-logo_e_ZmR6wR4.png?updatedAt=1683237874270",
        },
        ti = {
            id: "kit",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/5NyyZOEi_400x400_urVVAs7_X.jpg?updatedAt=1727950875403",
        },
        ii = {
            id: "bubble",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/bubble-logo_foz6MHVo6.png?updatedAt=1683237858026",
        },
        ni = {
            id: "capterra",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/capterra-logo_dW13Iq2VO.png?updatedAt=1683237846036",
        },
        ai = {
            id: "carrd",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/carrd-logo_6Ez0I7JFW.png?updatedAt=1683237844102",
        },
        oi = {
            id: "discord",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/discord_logo_ryxE_0yTF.png?updatedAt=1683238202180",
        },
        ri = {
            id: "facebook",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/facebook_bFffK2WVJ.png?updatedAt=1683237837525",
        },
        si = {
            id: "g2",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/g2-logo_KM4Oxlm17.png?updatedAt=1683238273960",
        },
        li = {
            id: "google",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/google-logo_nQ-UQh1h8.png?updatedAt=1683237861964",
        },
        ci = {
            id: "gumroad",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/gumroad-logo_nCzndaRQ_.png?updatedAt=1683238414669",
        },
        di = {
            id: "instagram",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/instagram__BkwWamZT.png?updatedAt=1683238469749",
        },
        ui = {
            id: "linkedin",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/linkedin-icon_SZpzTuOcL.webp?updatedAt=1683237860003",
        },
        pi = {
            id: "notion",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/Notion_app_logo_iQm2Tu3qyG.png?updatedAt=1683237872290",
        },
        mi = {
            id: "play_store",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/play-store-logo_RAQM30ZRp.png?updatedAt=1683238557113",
        },
        gi = {
            id: "podia",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/podia_4tKUTxXZB.jpeg?updatedAt=1683238615189",
        },
        fi = {
            id: "product_hunt",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/Product_Hunt_Logo_ehjmNNDY1.png?updatedAt=1683237851917",
        },
        hi = {
            id: "reddit",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/reddit-icon_aG2n8H0yo.png?updatedAt=1683237829748",
        },
        bi = {
            id: "shopify",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/shopify-bag-logo-png-0_bWwJIGhd5.png?updatedAt=1683237847822",
        },
        wi = {
            id: "slack",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/slack_8_D44fyw_.png?updatedAt=1683237854107",
        },
        vi = {
            id: "softr",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/softr-logo_fM83KqgVPW.png?updatedAt=1683237870169",
        },
        yi = {
            id: "squarespace",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/squarespace-logo-png-transparent_1QPRixGxz.png?updatedAt=1683237841693",
        },
        ji = {
            id: "teachable",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/teachable_Zz1pI_yxo.png?updatedAt=1683238787277",
        },
        xi = {
            id: "telegram",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/telegram-logo_gXNupXImO.png?updatedAt=1683237876703",
        },
        Ai = {
            id: "trustpilot",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/trustpilot-logo_Hdn_TGo6b.png?updatedAt=1683237856080",
        },
        ki = {
            id: "youtube",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/youtube_5osZnL0bQ.png?updatedAt=1683238870218",
        },
        $i = {
            id: "twitter",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/x-logo_Q29Cxf5Qo.png?updatedAt=1726153505611",
        },
        _i = {
            id: "typedream",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/typedream_8OC8v60Pn.png?updatedAt=1683237839558",
        },
        Mi = {
            id: "unicorn_platform",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/unicorn-platform_Zja5Yqr3M.png?updatedAt=1683237835498",
        },
        Si = {
            id: "webflow",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/webflow_logo_icon_169218_l2_U2hF5m.png?updatedAt=1683237863925",
        },
        Ci = {
            id: "whatsapp",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/whatsapp-logo_Xt5raTHb3.webp?updatedAt=1683237867825",
        },
        Li = {
            id: "wix",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/Wix-Logo_wZb7vDZjR.png?updatedAt=1683238950272",
        },
        Ei = {
            id: "wordpress",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/wordpress-icon-logo-45667D3313-seeklogo.com_ZBGPOZ0Ib.png?updatedAt=1683237849828",
        },
        Pi = {
            id: "yelp",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/yelp_JPn4XDkwE.png?updatedAt=1683237990771",
        },
        zi = {
            id: "zapier",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/zapier_ylMcpjHcH.webp?updatedAt=1683239048590",
        },
        Ti = {
            id: "figma",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/figma_Large_Ugt243kDz.png?updatedAt=1684321035062",
        },
        Ri = {
            id: "sketch",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/sketch-logos-idLLygx0ut_49UXAfh4s.png?updatedAt=1684321032883",
        },
        Bi = {
            id: "patreon",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/patreon-logos-ido-ACGeiB_gS-PG3jFD.png?updatedAt=1684321032822",
        },
        Ui = {
            id: "framer",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/framer_5PeczhHYK.png?updatedAt=1684321032574",
        },
        Ii = {
            id: "click_funnels",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/clickfunnels-logos-idNFbBFNFQ__qNJcj4mD.png?updatedAt=1684321032644",
        },
        Ni = {
            id: "skillshare",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/skillshare_xUns0kSMM.jpg?updatedAt=1710859046835",
        },
        Di = {
            id: "elementor",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/Elementor-Logo-Symbol-Red_9QslX6u9R.png?updatedAt=1684321032536",
        },
        Oi = {
            id: "memberstack",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/memberstack-logos-id9FS_zbIG_IY4aovBUE.png?updatedAt=1684321032497",
        },
        Wi = {
            id: "udemy",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/Udemy_logo_6GJgRAMfK.png?updatedAt=1709751703186",
        },
        Fi = {
            id: "kajabi",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/kajabi-2_nzW82_vdo.webp?updatedAt=1684321032609",
        },
        Gi = {
            id: "thinkific",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/thinkific-logos-id_WkEb-We_Y9v-y0-sa.png?updatedAt=1684321032179",
        },
        Hi = {
            id: "wordpress_org",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/wordpress-logo-9F351E1870-seeklogo.com_zja2Oa0Zt.png?updatedAt=1684327801481",
        },
        Ki = {
            id: "buy_me_a_coffee",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/buymeacoffee_Sk5tMywBW.png?updatedAt=1685640814115",
        },
        Zi = {
            id: "whop",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/whop-logo-square_1nKVzlAzI.png?updatedAt=1685640814749",
        },
        Vi = {
            id: "tiktok",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/tiktok_UAciSu8FQ.webp?updatedAt=1685640814514",
        },
        Yi = {
            id: "passionfroot",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/passionfroot_X0oCUPNQS.png?updatedAt=1685640813925",
        },
        Xi = {
            id: "lemon_squeezy",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/lemon_squeezy_LpemO5gDZ.png?updatedAt=1685640813905",
        },
        qi = {
            id: "pinterest",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/pinterest_Ajtml0MBg.png?updatedAt=1685641136048",
        },
        Qi = {
            id: "zillow",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/zillow-logo_olB--SMtZ.png?updatedAt=1709307180674",
        },
        Ji = {
            id: "appsumo",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/appsumo-logo_hs2fpXy43.png?updatedAt=1709307181654",
        },
        en = {
            id: "amazon",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/Amazon_icon_g7S332xl3.png?updatedAt=1709307181813",
        },
        tn = {
            id: "chrome_web_store",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/Google_Chrome_Web_Store_icon_2015.svg_Zw8C9quImI.png?updatedAt=1709757059969",
        },
        nn = {
            id: "airbnb",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/airbnb_yzYJ9VUaC.png?updatedAt=1710858443141",
        },
        an = {
            id: "realtor",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/realtor_fhBeLPNyU.png?updatedAt=1710858442782",
        },
        on = {
            id: "testimonial_to",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/idGJDYcUK8_logos_T9JZE39ZI.png?updatedAt=1711034604079",
        },
        rn = {
            id: "fiverr",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/pngegg_ab6AfhKr2.png?updatedAt=1712157355470",
        },
        sn = {
            id: "sourceforge",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/sourceforge-logo-0372412E49-seeklogo.com%20(1)_rZ0kk9If6.png?updatedAt=1715347912023",
        },
        ln = {
            id: "skool",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/idYtQZyeoz_1716815523736_Mmg2O7QP1N.png?updatedAt=1716815549821",
        },
        cn = {
            id: "homestars",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/social-homestars_YfqmKKTj1.png?updatedAt=1718631124444",
        },
        dn = {
            id: "stripe",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/498440_1mwe5aNY4.webp?updatedAt=1740391453394",
        },
        un = {
            id: "paddle",
            type: "image",
            src: "https://ik.imagekit.io/senja/Logos/6650569f805f968dce141899_fb2be6ff-41f1-56df-b568-e46dadb0ca30_UGsLxrrJQ.svg?updatedAt=1740391458541",
        },
        pn = [
            Jt,
            ei,
            ii,
            ni,
            ai,
            oi,
            ri,
            si,
            li,
            ci,
            di,
            ui,
            pi,
            mi,
            gi,
            fi,
            hi,
            bi,
            wi,
            vi,
            yi,
            ji,
            xi,
            Ai,
            $i,
            _i,
            Mi,
            Si,
            Ci,
            rn,
            Li,
            Ei,
            Pi,
            ki,
            zi,
            Ti,
            Ui,
            Ri,
            Bi,
            Ui,
            Ii,
            Ni,
            Di,
            Oi,
            Wi,
            Fi,
            Gi,
            Hi,
            Zi,
            Vi,
            Yi,
            Xi,
            Ki,
            qi,
            en,
            Qi,
            Ji,
            tn,
            nn,
            an,
            on,
            sn,
            ln,
            cn,
            ti,
            dn,
            un,
        ];
    function mn(e) {
        let t, i;
        return (
            (t = new gt({ props: { data: e[4], size: e[5], style: e[2], class: e[1] } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    16 & i && (n.data = e[4]), 4 & i && (n.style = e[2]), 2 & i && (n.class = e[1]), t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function gn(e) {
        let t, i;
        return (
            (t = new gt({ props: { data: qt, size: e[5], class: e[1], style: e[2], fill: e[3] } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    2 & i && (n.class = e[1]), 4 & i && (n.style = e[2]), 8 & i && (n.fill = e[3]), t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function fn(e) {
        let t, i;
        return (
            (t = new gt({ props: { data: Kt, size: e[5], class: e[1], style: e[2], fill: e[3] } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    2 & i && (n.class = e[1]), 4 & i && (n.style = e[2]), 8 & i && (n.fill = e[3]), t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function hn(e) {
        let t, i;
        return (
            (t = new gt({ props: { data: Yt, size: e[5], class: e[1], style: e[2], fill: e[3] } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    2 & i && (n.class = e[1]), 4 & i && (n.style = e[2]), 8 & i && (n.fill = e[3]), t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function bn(e) {
        let t, i;
        return (
            (t = new gt({ props: { data: Xt, size: e[5], class: e[1], style: e[2], fill: e[3] } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    2 & i && (n.class = e[1]), 4 & i && (n.style = e[2]), 8 & i && (n.fill = e[3]), t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function wn(e) {
        let t, i;
        return (
            (t = new gt({ props: { data: Zt, size: e[5], class: "text-gray-500 " + e[1], style: e[2], fill: e[3] } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    2 & i && (n.class = "text-gray-500 " + e[1]),
                        4 & i && (n.style = e[2]),
                        8 & i && (n.fill = e[3]),
                        t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function vn(e) {
        let t, i, n, a, o;
        const r = [wn, bn, hn, fn, gn, mn],
            s = [];
        function l(e, t) {
            return "web_page" == e[0]
                ? 0
                : "text" == e[0]
                  ? 1
                  : "video" == e[0]
                    ? 2
                    : "image" == e[0]
                      ? 3
                      : "csv" == e[0]
                        ? 4
                        : e[4]
                          ? 5
                          : -1;
        }
        return (
            ~(i = l(e)) && (n = s[i] = r[i](e)),
            {
                c() {
                    (t = Y("div")), n && n.c(), ie(t, "class", (a = e[7].wrapperClass ?? e[6]));
                },
                m(e, n) {
                    K(e, t, n), ~i && s[i].m(t, null), (o = !0);
                },
                p(e, c) {
                    let d = i;
                    (i = l(e)),
                        i === d
                            ? ~i && s[i].p(e, c)
                            : (n &&
                                  (Ke(),
                                  Ye(s[d], 1, 1, () => {
                                      s[d] = null;
                                  }),
                                  Ze()),
                              ~i
                                  ? ((n = s[i]), n ? n.p(e, c) : ((n = s[i] = r[i](e)), n.c()), Ve(n, 1), n.m(t, null))
                                  : (n = null)),
                        (!o || (128 & c && a !== (a = e[7].wrapperClass ?? e[6]))) && ie(t, "class", a);
                },
                i(e) {
                    o || (Ve(n), (o = !0));
                },
                o(e) {
                    Ye(n), (o = !1);
                },
                d(e) {
                    e && Z(t), ~i && s[i].d();
                },
            }
        );
    }
    function yn(e) {
        let t = e[0],
            i,
            n,
            a = vn(e);
        return {
            c() {
                a.c(), (i = J());
            },
            m(e, t) {
                a.m(e, t), K(e, i, t), (n = !0);
            },
            p(e, [n]) {
                1 & n && A(t, (t = e[0]))
                    ? (Ke(), Ye(a, 1, 1, h), Ze(), (a = vn(e)), a.c(), Ve(a, 1), a.m(i.parentNode, i))
                    : a.p(e, n);
            },
            i(e) {
                n || (Ve(a), (n = !0));
            },
            o(e) {
                Ye(a), (n = !1);
            },
            d(e) {
                e && Z(i), a.d(e);
            },
        };
    }
    function jn(e, t, i) {
        let n;
        var a, o, r, s, l, c, d, u, p, m, g, f;
        let { size: h = 24 } = t,
            { customPrefs: b = {} } = t,
            { integration: v } = t;
        const y =
                null !==
                    (s =
                        null !== (o = null === (a = b[v]) || void 0 === a ? void 0 : a.size) && void 0 !== o
                            ? o
                            : null === (r = b["*"]) || void 0 === r
                              ? void 0
                              : r.size) && void 0 !== s
                    ? s
                    : h,
            j =
                null !==
                    (u =
                        null !== (c = null === (l = b[v]) || void 0 === l ? void 0 : l.class) && void 0 !== c
                            ? c
                            : null === (d = b["*"]) || void 0 === d
                              ? void 0
                              : d.class) && void 0 !== u
                    ? u
                    : "";
        let { class: x = "" } = t,
            {
                style: A = null !==
                    (f =
                        null !== (m = null === (p = b[v]) || void 0 === p ? void 0 : p.style) && void 0 !== m
                            ? m
                            : null === (g = b["*"]) || void 0 === g
                              ? void 0
                              : g.style) && void 0 !== f
                    ? f
                    : "",
            } = t,
            { fill: k = "transparent" } = t;
        return (
            (e.$$set = (e) => {
                i(7, (t = w(w({}, t), P(e)))),
                    "size" in e && i(8, (h = e.size)),
                    "customPrefs" in e && i(9, (b = e.customPrefs)),
                    "integration" in e && i(0, (v = e.integration)),
                    "class" in e && i(1, (x = e.class)),
                    "style" in e && i(2, (A = e.style)),
                    "fill" in e && i(3, (k = e.fill));
            }),
            (e.$$.update = () => {
                1 & e.$$.dirty && i(4, (n = pn.find((e) => e.id == v)));
            }),
            (t = P(t)),
            [v, x, A, k, n, y, j, t, h, b]
        );
    }
    class xn extends rt {
        constructor(e) {
            super(), ot(this, e, jn, yn, A, { size: 8, customPrefs: 9, integration: 0, class: 1, style: 2, fill: 3 });
        }
    }
    var An = {};
    function kn() {
        try {
            const e = navigator.userAgent.toLowerCase();
            return /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(e);
        } catch (e) {
            return !1;
        }
    }
    !(function e(t, i, n, a) {
        var o = !!(
                t.Worker &&
                t.Blob &&
                t.Promise &&
                t.OffscreenCanvas &&
                t.OffscreenCanvasRenderingContext2D &&
                t.HTMLCanvasElement &&
                t.HTMLCanvasElement.prototype.transferControlToOffscreen &&
                t.URL &&
                t.URL.createObjectURL
            ),
            r = "function" == typeof Path2D && "function" == typeof DOMMatrix,
            s = (function () {
                if (!t.OffscreenCanvas) return !1;
                var e = new OffscreenCanvas(1, 1),
                    i = e.getContext("2d");
                i.fillRect(0, 0, 1, 1);
                var n = e.transferToImageBitmap();
                try {
                    i.createPattern(n, "no-repeat");
                } catch (e) {
                    return !1;
                }
                return !0;
            })();
        function l() {}
        function c(e) {
            var n = i.exports.Promise,
                a = void 0 !== n ? n : t.Promise;
            return "function" == typeof a ? new a(e) : (e(l, l), null);
        }
        var d =
                ((u = s),
                (p = new Map()),
                {
                    transform: function (e) {
                        if (u) return e;
                        if (p.has(e)) return p.get(e);
                        var t = new OffscreenCanvas(e.width, e.height),
                            i = t.getContext("2d");
                        return i.drawImage(e, 0, 0), p.set(e, t), t;
                    },
                    clear: function () {
                        p.clear();
                    },
                }),
            u,
            p,
            m =
                ((g = Math.floor(1e3 / 60)),
                (b = {}),
                (w = 0),
                "function" == typeof requestAnimationFrame && "function" == typeof cancelAnimationFrame
                    ? ((f = function (e) {
                          var t = Math.random();
                          return (
                              (b[t] = requestAnimationFrame(function i(n) {
                                  w === n || w + g - 1 < n
                                      ? ((w = n), delete b[t], e())
                                      : (b[t] = requestAnimationFrame(i));
                              })),
                              t
                          );
                      }),
                      (h = function (e) {
                          b[e] && cancelAnimationFrame(b[e]);
                      }))
                    : ((f = function (e) {
                          return setTimeout(e, g);
                      }),
                      (h = function (e) {
                          return clearTimeout(e);
                      })),
                { frame: f, cancel: h }),
            g,
            f,
            h,
            b,
            w,
            v = (function () {
                var t,
                    i,
                    a = {};
                function r(e) {
                    function t(t, i) {
                        e.postMessage({ options: t || {}, callback: i });
                    }
                    (e.init = function t(i) {
                        var n = i.transferControlToOffscreen();
                        e.postMessage({ canvas: n }, [n]);
                    }),
                        (e.fire = function n(o, r, s) {
                            if (i) return t(o, null), i;
                            var l = Math.random().toString(36).slice(2);
                            return (
                                (i = c(function (n) {
                                    function r(t) {
                                        t.data.callback === l &&
                                            (delete a[l],
                                            e.removeEventListener("message", r),
                                            (i = null),
                                            d.clear(),
                                            s(),
                                            n());
                                    }
                                    e.addEventListener("message", r),
                                        t(o, l),
                                        (a[l] = r.bind(null, { data: { callback: l } }));
                                })),
                                i
                            );
                        }),
                        (e.reset = function t() {
                            for (var i in (e.postMessage({ reset: !0 }), a)) a[i](), delete a[i];
                        });
                }
                return function () {
                    if (t) return t;
                    if (!n && o) {
                        var i = [
                            "var CONFETTI, SIZE = {}, module = {};",
                            "(" + e.toString() + ")(this, module, true, SIZE);",
                            "onmessage = function(msg) {",
                            "  if (msg.data.options) {",
                            "    CONFETTI(msg.data.options).then(function () {",
                            "      if (msg.data.callback) {",
                            "        postMessage({ callback: msg.data.callback });",
                            "      }",
                            "    });",
                            "  } else if (msg.data.reset) {",
                            "    CONFETTI && CONFETTI.reset();",
                            "  } else if (msg.data.resize) {",
                            "    SIZE.width = msg.data.resize.width;",
                            "    SIZE.height = msg.data.resize.height;",
                            "  } else if (msg.data.canvas) {",
                            "    SIZE.width = msg.data.canvas.width;",
                            "    SIZE.height = msg.data.canvas.height;",
                            "    CONFETTI = module.exports.create(msg.data.canvas);",
                            "  }",
                            "}",
                        ].join("\n");
                        try {
                            t = new Worker(URL.createObjectURL(new Blob([i])));
                        } catch (e) {
                            return (
                                void 0 !== typeof console &&
                                    "function" == typeof console.warn &&
                                    console.warn("ðŸŽŠ Could not load worker", e),
                                null
                            );
                        }
                        r(t);
                    }
                    return t;
                };
            })(),
            y = {
                particleCount: 50,
                angle: 90,
                spread: 45,
                startVelocity: 45,
                decay: 0.9,
                gravity: 1,
                drift: 0,
                ticks: 200,
                x: 0.5,
                y: 0.5,
                shapes: ["square", "circle"],
                zIndex: 100,
                colors: ["#26ccff", "#a25afd", "#ff5e7e", "#88ff5a", "#fcff42", "#ffa62d", "#ff36ff"],
                disableForReducedMotion: !1,
                scalar: 1,
            },
            j;
        function x(e, t) {
            return t ? t(e) : e;
        }
        function A(e) {
            return !(null == e);
        }
        function k(e, t, i) {
            return x(e && A(e[t]) ? e[t] : y[t], i);
        }
        function $(e) {
            return e < 0 ? 0 : Math.floor(e);
        }
        function _(e, t) {
            return Math.floor(Math.random() * (t - e)) + e;
        }
        function M(e) {
            return parseInt(e, 16);
        }
        function S(e) {
            return e.map(C);
        }
        function C(e) {
            var t = String(e).replace(/[^0-9a-f]/gi, "");
            return (
                t.length < 6 && (t = t[0] + t[0] + t[1] + t[1] + t[2] + t[2]),
                { r: M(t.substring(0, 2)), g: M(t.substring(2, 4)), b: M(t.substring(4, 6)) }
            );
        }
        function L(e) {
            var t = k(e, "origin", Object);
            return (t.x = k(t, "x", Number)), (t.y = k(t, "y", Number)), t;
        }
        function E(e) {
            (e.width = document.documentElement.clientWidth), (e.height = document.documentElement.clientHeight);
        }
        function P(e) {
            var t = e.getBoundingClientRect();
            (e.width = t.width), (e.height = t.height);
        }
        function z(e) {
            var t = document.createElement("canvas");
            return (
                (t.style.position = "fixed"),
                (t.style.top = "0px"),
                (t.style.left = "0px"),
                (t.style.pointerEvents = "none"),
                (t.style.zIndex = e),
                t
            );
        }
        function T(e, t, i, n, a, o, r, s, l) {
            e.save(), e.translate(t, i), e.rotate(o), e.scale(n, a), e.arc(0, 0, 1, r, s, l), e.restore();
        }
        function R(e) {
            var t = e.angle * (Math.PI / 180),
                i = e.spread * (Math.PI / 180);
            return {
                x: e.x,
                y: e.y,
                wobble: 10 * Math.random(),
                wobbleSpeed: Math.min(0.11, 0.1 * Math.random() + 0.05),
                velocity: 0.5 * e.startVelocity + Math.random() * e.startVelocity,
                angle2D: -t + (0.5 * i - Math.random() * i),
                tiltAngle: (0.5 * Math.random() + 0.25) * Math.PI,
                color: e.color,
                shape: e.shape,
                tick: 0,
                totalTicks: e.ticks,
                decay: e.decay,
                drift: e.drift,
                random: Math.random() + 2,
                tiltSin: 0,
                tiltCos: 0,
                wobbleX: 0,
                wobbleY: 0,
                gravity: 3 * e.gravity,
                ovalScalar: 0.6,
                scalar: e.scalar,
                flat: e.flat,
            };
        }
        function B(e, t) {
            (t.x += Math.cos(t.angle2D) * t.velocity + t.drift),
                (t.y += Math.sin(t.angle2D) * t.velocity + t.gravity),
                (t.velocity *= t.decay),
                t.flat
                    ? ((t.wobble = 0),
                      (t.wobbleX = t.x + 10 * t.scalar),
                      (t.wobbleY = t.y + 10 * t.scalar),
                      (t.tiltSin = 0),
                      (t.tiltCos = 0),
                      (t.random = 1))
                    : ((t.wobble += t.wobbleSpeed),
                      (t.wobbleX = t.x + 10 * t.scalar * Math.cos(t.wobble)),
                      (t.wobbleY = t.y + 10 * t.scalar * Math.sin(t.wobble)),
                      (t.tiltAngle += 0.1),
                      (t.tiltSin = Math.sin(t.tiltAngle)),
                      (t.tiltCos = Math.cos(t.tiltAngle)),
                      (t.random = Math.random() + 2));
            var i = t.tick++ / t.totalTicks,
                n = t.x + t.random * t.tiltCos,
                a = t.y + t.random * t.tiltSin,
                o = t.wobbleX + t.random * t.tiltCos,
                s = t.wobbleY + t.random * t.tiltSin;
            if (
                ((e.fillStyle = "rgba(" + t.color.r + ", " + t.color.g + ", " + t.color.b + ", " + (1 - i) + ")"),
                e.beginPath(),
                r && "path" === t.shape.type && "string" == typeof t.shape.path && Array.isArray(t.shape.matrix))
            )
                e.fill(
                    D(
                        t.shape.path,
                        t.shape.matrix,
                        t.x,
                        t.y,
                        0.1 * Math.abs(o - n),
                        0.1 * Math.abs(s - a),
                        (Math.PI / 10) * t.wobble
                    )
                );
            else if ("bitmap" === t.shape.type) {
                var l = (Math.PI / 10) * t.wobble,
                    c = 0.1 * Math.abs(o - n),
                    u = 0.1 * Math.abs(s - a),
                    p = t.shape.bitmap.width * t.scalar,
                    m = t.shape.bitmap.height * t.scalar,
                    g = new DOMMatrix([Math.cos(l) * c, Math.sin(l) * c, -Math.sin(l) * u, Math.cos(l) * u, t.x, t.y]);
                g.multiplySelf(new DOMMatrix(t.shape.matrix));
                var f = e.createPattern(d.transform(t.shape.bitmap), "no-repeat");
                f.setTransform(g),
                    (e.globalAlpha = 1 - i),
                    (e.fillStyle = f),
                    e.fillRect(t.x - p / 2, t.y - m / 2, p, m),
                    (e.globalAlpha = 1);
            } else if ("circle" === t.shape)
                e.ellipse
                    ? e.ellipse(
                          t.x,
                          t.y,
                          Math.abs(o - n) * t.ovalScalar,
                          Math.abs(s - a) * t.ovalScalar,
                          (Math.PI / 10) * t.wobble,
                          0,
                          2 * Math.PI
                      )
                    : T(
                          e,
                          t.x,
                          t.y,
                          Math.abs(o - n) * t.ovalScalar,
                          Math.abs(s - a) * t.ovalScalar,
                          (Math.PI / 10) * t.wobble,
                          0,
                          2 * Math.PI
                      );
            else if ("star" === t.shape)
                for (
                    var h = (Math.PI / 2) * 3,
                        b = 4 * t.scalar,
                        w = 8 * t.scalar,
                        v = t.x,
                        y = t.y,
                        j = 5,
                        x = Math.PI / j;
                    j--;

                )
                    (v = t.x + Math.cos(h) * w),
                        (y = t.y + Math.sin(h) * w),
                        e.lineTo(v, y),
                        (h += x),
                        (v = t.x + Math.cos(h) * b),
                        (y = t.y + Math.sin(h) * b),
                        e.lineTo(v, y),
                        (h += x);
            else
                e.moveTo(Math.floor(t.x), Math.floor(t.y)),
                    e.lineTo(Math.floor(t.wobbleX), Math.floor(a)),
                    e.lineTo(Math.floor(o), Math.floor(s)),
                    e.lineTo(Math.floor(n), Math.floor(t.wobbleY));
            return e.closePath(), e.fill(), t.tick < t.totalTicks;
        }
        function U(e, t, i, o, r) {
            var s = t.slice(),
                l = e.getContext("2d"),
                u,
                p,
                g = c(function (t) {
                    function c() {
                        (u = p = null), l.clearRect(0, 0, o.width, o.height), d.clear(), r(), t();
                    }
                    function g() {
                        !n ||
                            (o.width === a.width && o.height === a.height) ||
                            ((o.width = e.width = a.width), (o.height = e.height = a.height)),
                            o.width || o.height || (i(e), (o.width = e.width), (o.height = e.height)),
                            l.clearRect(0, 0, o.width, o.height),
                            (s = s.filter(function (e) {
                                return B(l, e);
                            })),
                            s.length ? (u = m.frame(g)) : c();
                    }
                    (u = m.frame(g)), (p = c);
                });
            return {
                addFettis: function (e) {
                    return (s = s.concat(e)), g;
                },
                canvas: e,
                promise: g,
                reset: function () {
                    u && m.cancel(u), p && p();
                },
            };
        }
        function I(e, i) {
            var n = !e,
                a = !!k(i || {}, "resize"),
                r = !1,
                s = k(i, "disableForReducedMotion", Boolean),
                l = o && !!k(i || {}, "useWorker"),
                d = l ? v() : null,
                u = n ? E : P,
                p = !(!e || !d) && !!e.__confetti_initialized,
                m = "function" == typeof matchMedia && matchMedia("(prefers-reduced-motion)").matches,
                g;
            function f(t, i, n) {
                for (
                    var a = k(t, "particleCount", $),
                        o = k(t, "angle", Number),
                        r = k(t, "spread", Number),
                        s = k(t, "startVelocity", Number),
                        l = k(t, "decay", Number),
                        c = k(t, "gravity", Number),
                        d = k(t, "drift", Number),
                        p = k(t, "colors", S),
                        m = k(t, "ticks", Number),
                        f = k(t, "shapes"),
                        h = k(t, "scalar"),
                        b = !!k(t, "flat"),
                        w = L(t),
                        v = a,
                        y = [],
                        j = e.width * w.x,
                        x = e.height * w.y;
                    v--;

                )
                    y.push(
                        R({
                            x: j,
                            y: x,
                            angle: o,
                            spread: r,
                            startVelocity: s,
                            color: p[v % p.length],
                            shape: f[_(0, f.length)],
                            ticks: m,
                            decay: l,
                            gravity: c,
                            drift: d,
                            scalar: h,
                            flat: b,
                        })
                    );
                return g ? g.addFettis(y) : ((g = U(e, y, u, i, n)), g.promise);
            }
            function h(i) {
                var o = s || k(i, "disableForReducedMotion", Boolean),
                    l = k(i, "zIndex", Number);
                if (o && m)
                    return c(function (e) {
                        e();
                    });
                n && g ? (e = g.canvas) : n && !e && ((e = z(l)), document.body.appendChild(e)), a && !p && u(e);
                var h = { width: e.width, height: e.height };
                function b() {
                    if (d) {
                        var t = {
                            getBoundingClientRect: function () {
                                if (!n) return e.getBoundingClientRect();
                            },
                        };
                        return u(t), void d.postMessage({ resize: { width: t.width, height: t.height } });
                    }
                    h.width = h.height = null;
                }
                function w() {
                    (g = null),
                        a && ((r = !1), t.removeEventListener("resize", b)),
                        n && e && (document.body.contains(e) && document.body.removeChild(e), (e = null), (p = !1));
                }
                return (
                    d && !p && d.init(e),
                    (p = !0),
                    d && (e.__confetti_initialized = !0),
                    a && !r && ((r = !0), t.addEventListener("resize", b, !1)),
                    d ? d.fire(i, h, w) : f(i, h, w)
                );
            }
            return (
                (h.reset = function () {
                    d && d.reset(), g && g.reset();
                }),
                h
            );
        }
        function N() {
            return j || (j = I(null, { useWorker: !0, resize: !0 })), j;
        }
        function D(e, t, i, n, a, o, r) {
            var s = new Path2D(e),
                l = new Path2D();
            l.addPath(s, new DOMMatrix(t));
            var c = new Path2D();
            return (
                c.addPath(
                    l,
                    new DOMMatrix([Math.cos(r) * a, Math.sin(r) * a, -Math.sin(r) * o, Math.cos(r) * o, i, n])
                ),
                c
            );
        }
        function O(e) {
            if (!r) throw new Error("path confetti are not supported in this browser");
            var t, i;
            "string" == typeof e ? (t = e) : ((t = e.path), (i = e.matrix));
            var n = new Path2D(t),
                a = document.createElement("canvas"),
                o = a.getContext("2d");
            if (!i) {
                for (var s = 1e3, l = s, c = s, d = 0, u = 0, p, m, g = 0; g < s; g += 2)
                    for (var f = 0; f < s; f += 2)
                        o.isPointInPath(n, g, f, "nonzero") &&
                            ((l = Math.min(l, g)), (c = Math.min(c, f)), (d = Math.max(d, g)), (u = Math.max(u, f)));
                (p = d - l), (m = u - c);
                var h = 10,
                    b = Math.min(h / p, h / m);
                i = [b, 0, 0, b, -Math.round(p / 2 + l) * b, -Math.round(m / 2 + c) * b];
            }
            return { type: "path", path: t, matrix: i };
        }
        function W(e) {
            var t,
                i = 1,
                n = "#000000",
                a =
                    '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
            "string" == typeof e
                ? (t = e)
                : ((t = e.text),
                  (i = "scalar" in e ? e.scalar : i),
                  (a = "fontFamily" in e ? e.fontFamily : a),
                  (n = "color" in e ? e.color : n));
            var o = 10 * i,
                r = o + "px " + a,
                s = new OffscreenCanvas(o, o),
                l = s.getContext("2d");
            l.font = r;
            var c = l.measureText(t),
                d = Math.ceil(c.actualBoundingBoxRight + c.actualBoundingBoxLeft),
                u = Math.ceil(c.actualBoundingBoxAscent + c.actualBoundingBoxDescent),
                p = 2,
                m = c.actualBoundingBoxLeft + 2,
                g = c.actualBoundingBoxAscent + 2;
            (d += 4),
                (u += 4),
                (s = new OffscreenCanvas(d, u)),
                (l = s.getContext("2d")),
                (l.font = r),
                (l.fillStyle = n),
                l.fillText(t, m, g);
            var f = 1 / i;
            return {
                type: "bitmap",
                bitmap: s.transferToImageBitmap(),
                matrix: [f, 0, 0, f, (-d * f) / 2, (-u * f) / 2],
            };
        }
        (i.exports = function () {
            return N().apply(this, arguments);
        }),
            (i.exports.reset = function () {
                N().reset();
            }),
            (i.exports.create = I),
            (i.exports.shapeFromPath = O),
            (i.exports.shapeFromText = W);
    })(
        (function () {
            return "undefined" != typeof window ? window : "undefined" != typeof self ? self : this || {};
        })(),
        An,
        !1
    ),
        An.exports.create;
    const $n = [
        { title: "Text", id: "text" },
        { title: "Video", id: "video" },
        { title: "CSV", id: "csv" },
        { title: "Twitter", id: "twitter" },
        { title: "Facebook", id: "facebook" },
        { title: "Product Hunt", id: "product_hunt" },
        { title: "Linkedin", id: "linkedin" },
        { title: "Reddit", id: "reddit" },
        { title: "Capterra", id: "capterra" },
        { title: "Trustpilot", id: "trustpilot" },
        { title: "Shopify", id: "shopify" },
        { title: "G2", id: "g2" },
        { title: "Google", id: "google" },
        { title: "Play Store", id: "play_store" },
        { title: "App Store", id: "app_store" },
        { title: "Slack", id: "slack" },
        { title: "Yelp", id: "yelp" },
        { title: "Apple Podcasts", id: "apple_podcasts" },
        { title: "Whatsapp", id: "whatsapp" },
        { title: "Telegram", id: "telegram" },
        { title: "Youtube", id: "youtube" },
    ];
    function _n(e, t = !1, i) {
        var n, a, o, r;
        const s =
                null === (a = e.customer.integrations[null !== (n = e.integration) && void 0 !== n ? n : "twitter"]) ||
                void 0 === a
                    ? void 0
                    : a.username,
            l = !!s,
            c = !!(null === (o = e.customer) || void 0 === o ? void 0 : o.tagline),
            d = Mn(e, i);
        if (l || c) {
            const t = (null == s ? void 0 : s.startsWith("@")) ? s : `@${s}`;
            return "twitter" === e.integration
                ? s
                    ? t
                    : null != d
                      ? d
                      : ""
                : "product_hunt" == e.integration
                  ? l
                      ? t
                      : d
                  : null != d
                    ? d
                    : "";
        }
        return t && e.integration
            ? `Posted on ${null === (r = $n.find((t) => t.id == e.integration)) || void 0 === r ? void 0 : r.title}`
            : "";
    }
    function Mn(e, t) {
        var i, n, a;
        if (!t) return null === (i = e.customer) || void 0 === i ? void 0 : i.tagline;
        if (e.lang == t) return null === (n = e.customer) || void 0 === n ? void 0 : n.tagline;
        if (e.translations) {
            const i = e.translations.find((e) => e.lang == t);
            if (i) return i.customer_tagline;
        }
        return null === (a = e.customer) || void 0 === a ? void 0 : a.tagline;
    }
    function Sn(e, t) {
        const i = Cn(e);
        return e.thumbnail_url && !(null == t ? void 0 : t.animated)
            ? e.thumbnail_url
            : i
              ? `https://image.mux.com/${i}/${(null == t ? void 0 : t.animated) ? "animated.webp" : "thumbnail.jpg"}`
              : null;
    }
    function Cn(e) {
        var t, i, n;
        if (!e.media_asset) return null;
        const a = null === (t = e.media_asset) || void 0 === t ? void 0 : t.metadata;
        if (!(null == a ? void 0 : a.playback_ids)) return null;
        const o = a.playback_ids;
        return null !== (n = null === (i = o.find((e) => "public" === e.policy)) || void 0 === i ? void 0 : i.id) &&
            void 0 !== n
            ? n
            : "";
    }
    function Ln(...e) {
        return e.filter(Boolean).join(" ");
    }
    function En(e) {
        const t = e - 1;
        return t * t * t + 1;
    }
    function Pn(e, { delay: t = 0, duration: i = 400, easing: n = b } = {}) {
        const a = +getComputedStyle(e).opacity;
        return { delay: t, duration: i, easing: n, css: (e) => "opacity: " + e * a };
    }
    function zn(e, { delay: t = 0, duration: i = 400, easing: n = En, x: a = 0, y: o = 0, opacity: r = 0 } = {}) {
        const s = getComputedStyle(e),
            l = +s.opacity,
            c = "none" === s.transform ? "" : s.transform,
            d = l * (1 - r),
            [u, p] = T(a),
            [m, g] = T(o);
        return {
            delay: t,
            duration: i,
            easing: n,
            css: (e, t) =>
                `\n\t\t\ttransform: ${c} translate(${(1 - e) * u}${p}, ${(1 - e) * m}${g});\n\t\t\topacity: ${l - d * t}`,
        };
    }
    function Tn(e, { delay: t = 0, duration: i = 400, easing: n = En, start: a = 0, opacity: o = 0 } = {}) {
        const r = getComputedStyle(e),
            s = +r.opacity,
            l = "none" === r.transform ? "" : r.transform,
            c = 1 - a,
            d = s * (1 - o);
        return {
            delay: t,
            duration: i,
            easing: n,
            css: (e, t) => `\n\t\t\ttransform: ${l} scale(${1 - c * t});\n\t\t\topacity: ${s - d * t}\n\t\t`,
        };
    }
    $n.filter((e) => "csv" !== e.id && "video" !== e.id);
    class Rn {
        static async loadScript(e) {
            if (!this.scripts.has(e)) {
                let t = document.querySelector(`script[src="${e}"]`);
                if (!t) {
                    const i = new Promise((i, n) => {
                        (t = document.createElement("script")),
                            (t.src = e),
                            (t.async = !0),
                            (t.onload = () => i(t)),
                            (t.onerror = n),
                            document.head.appendChild(t);
                    });
                    this.scripts.set(e, i);
                }
            }
            return this.scripts.get(e);
        }
    }
    function Bn(e, t, i) {
        const n = ke();
        let { font: a } = t;
        async function o() {
            try {
                if ("undefined" == typeof window) return;
                const e = "https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js";
                await Rn.loadScript(e),
                    window.WebFont?.load({
                        google: { families: [`${a}:400,700&display=swap`] },
                        active: () => {
                            n("fontsLoaded");
                        },
                    });
            } catch (e) {
                console.error(e);
            }
        }
        return (
            xe(() => {
                a && o();
            }),
            (e.$$set = (e) => {
                "font" in e && i(0, (a = e.font));
            }),
            [a]
        );
    }
    Rn.scripts = new Map();
    class Un extends rt {
        constructor(e) {
            super(), ot(this, e, Bn, null, A, { font: 0 });
        }
    }
    const In = (e) => ({ text: 8 & e }),
        Nn = (e) => ({ text: e[3] }),
        Dn = (e) => ({ text: 4 & e }),
        On = (e) => ({ text: e[2] });
    function Wn(e) {
        let t, i, n, a;
        const o = [Gn, Fn],
            r = [];
        function s(e, t) {
            return e[5] ? 0 : e[6] ? 1 : -1;
        }
        return (
            ~(t = s(e)) && (i = r[t] = o[t](e)),
            {
                c() {
                    i && i.c(), (n = J());
                },
                m(e, i) {
                    ~t && r[t].m(e, i), K(e, n, i), (a = !0);
                },
                p(e, a) {
                    let l = t;
                    (t = s(e)),
                        t === l
                            ? ~t && r[t].p(e, a)
                            : (i &&
                                  (Ke(),
                                  Ye(r[l], 1, 1, () => {
                                      r[l] = null;
                                  }),
                                  Ze()),
                              ~t
                                  ? ((i = r[t]),
                                    i ? i.p(e, a) : ((i = r[t] = o[t](e)), i.c()),
                                    Ve(i, 1),
                                    i.m(n.parentNode, n))
                                  : (i = null));
                },
                i(e) {
                    a || (Ve(i), (a = !0));
                },
                o(e) {
                    Ye(i), (a = !1);
                },
                d(e) {
                    e && Z(n), ~t && r[t].d(e);
                },
            }
        );
    }
    function Fn(e) {
        let t, i, n, a;
        const o = e[10].label,
            r = M(o, e, e[9], Nn),
            s = r || Hn(e);
        return {
            c() {
                (t = Y("button")),
                    s && s.c(),
                    ie(t, "class", "border-none"),
                    de(t, "opacity", "0.8"),
                    de(t, "transform", "scale(0.95)"),
                    de(t, "margin-top", "1px"),
                    de(t, "transform-origin", "top left");
            },
            m(o, r) {
                K(o, t, r), s && s.m(t, null), (i = !0), n || ((a = ee(t, "click", te(e[8]))), (n = !0));
            },
            p(e, t) {
                r
                    ? r.p && (!i || 520 & t) && L(r, o, e, e[9], i ? C(o, e[9], t, In) : E(e[9]), Nn)
                    : s && s.p && (!i || 8 & t) && s.p(e, i ? t : -1);
            },
            i(e) {
                i || (Ve(s, e), (i = !0));
            },
            o(e) {
                Ye(s, e), (i = !1);
            },
            d(e) {
                e && Z(t), s && s.d(e), (n = !1), a();
            },
        };
    }
    function Gn(e) {
        let t, i, n, a;
        const o = e[10].label,
            r = M(o, e, e[9], On),
            s = r || Kn(e);
        return {
            c() {
                (t = Y("button")),
                    s && s.c(),
                    ie(t, "class", "border-none"),
                    de(t, "opacity", "0.8"),
                    de(t, "transform", "scale(0.95)"),
                    de(t, "margin-top", "1px"),
                    de(t, "transform-origin", "top left");
            },
            m(o, r) {
                K(o, t, r), s && s.m(t, null), (i = !0), n || ((a = ee(t, "click", te(e[7]))), (n = !0));
            },
            p(e, t) {
                r
                    ? r.p && (!i || 516 & t) && L(r, o, e, e[9], i ? C(o, e[9], t, Dn) : E(e[9]), On)
                    : s && s.p && (!i || 4 & t) && s.p(e, i ? t : -1);
            },
            i(e) {
                i || (Ve(s, e), (i = !0));
            },
            o(e) {
                Ye(s, e), (i = !1);
            },
            d(e) {
                e && Z(t), s && s.d(e), (n = !1), a();
            },
        };
    }
    function Hn(e) {
        let t, i;
        return {
            c() {
                (t = Y("span")), (i = q(e[3]));
            },
            m(e, n) {
                K(e, t, n), O(t, i);
            },
            p(e, t) {
                8 & t && ce(i, e[3]);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function Kn(e) {
        let t, i;
        return {
            c() {
                (t = Y("span")), (i = q(e[2]));
            },
            m(e, n) {
                K(e, t, n), O(t, i);
            },
            p(e, t) {
                4 & t && ce(i, e[2]);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function Zn(e) {
        let t, i, n, a;
        const o = e[10].default,
            r = M(o, e, e[9], null);
        let s = e[1] && Wn(e);
        return {
            c() {
                (t = Y("div")),
                    (i = Y("div")),
                    r && r.c(),
                    (n = Q()),
                    s && s.c(),
                    de(i, "overflow", "hidden"),
                    de(i, "display", "-webkit-box"),
                    de(i, "-webkit-line-clamp", e[1] ? `${e[0]}` : "10000"),
                    de(i, "-webkit-box-orient", "vertical");
            },
            m(o, l) {
                K(o, t, l), O(t, i), r && r.m(i, null), e[11](i), O(t, n), s && s.m(t, null), (a = !0);
            },
            p(e, [n]) {
                r && r.p && (!a || 512 & n) && L(r, o, e, e[9], a ? C(o, e[9], n, null) : E(e[9]), null),
                    (!a || 3 & n) && de(i, "-webkit-line-clamp", e[1] ? `${e[0]}` : "10000"),
                    e[1]
                        ? s
                            ? (s.p(e, n), 2 & n && Ve(s, 1))
                            : ((s = Wn(e)), s.c(), Ve(s, 1), s.m(t, null))
                        : s &&
                          (Ke(),
                          Ye(s, 1, 1, () => {
                              s = null;
                          }),
                          Ze());
            },
            i(e) {
                a || (Ve(r, e), Ve(s), (a = !0));
            },
            o(e) {
                Ye(r, e), Ye(s), (a = !1);
            },
            d(i) {
                i && Z(t), r && r.d(i), e[11](null), s && s.d();
            },
        };
    }
    function Vn(e, t, i) {
        let { $$slots: n = {}, $$scope: a } = t,
            { maxLines: o = 10 } = t,
            { enable: r = !0 } = t,
            { text: s = "Read more" } = t,
            { readLessText: l = "Read less" } = t;
        const c = ke();
        let d = o,
            u,
            p = !1,
            m = !1,
            g;
        function f() {
            u &&
                (g && g.disconnect(),
                (g = new ResizeObserver(() => {
                    h();
                })),
                g.observe(u),
                h(),
                setTimeout(h, 100));
        }
        async function h() {
            if ((await ze(), !u)) return;
            const { scrollHeight: e, clientHeight: t } = u;
            if (0 === t) return setTimeout(h, 100);
            const n = p;
            i(5, (p = e > t)), (n === p && n) || c("calculated");
        }
        async function b() {
            i(0, (o = 1e4)), await ze(), await h(), await ze(), c("readMore"), i(6, (m = !0));
        }
        async function w() {
            i(0, (o = d)), await ze(), await h(), await ze(), c("readMore"), i(6, (m = !1));
        }
        function v(e) {
            Me[e ? "unshift" : "push"](() => {
                (u = e), i(4, u);
            });
        }
        return (
            xe(
                () => (
                    f(),
                    () => {
                        g && g.disconnect();
                    }
                )
            ),
            (e.$$set = (e) => {
                "maxLines" in e && i(0, (o = e.maxLines)),
                    "enable" in e && i(1, (r = e.enable)),
                    "text" in e && i(2, (s = e.text)),
                    "readLessText" in e && i(3, (l = e.readLessText)),
                    "$$scope" in e && i(9, (a = e.$$scope));
            }),
            [o, r, s, l, u, p, m, b, w, a, n, v]
        );
    }
    class Yn extends rt {
        constructor(e) {
            super(), ot(this, e, Vn, Zn, A, { maxLines: 0, enable: 1, text: 2, readLessText: 3 });
        }
    }
    function Xn(e) {
        let t, i, n, a, o, r, s, l, c;
        return {
            c() {
                (t = X("svg")),
                    (i = X("defs")),
                    (n = X("style")),
                    (a = q(
                        ".cls-1 {\n\t\t\t\tfill: var(--inner-color);\n\t\t\t}\n\t\t\t.cls-2 {\n\t\t\t\tfill: var(--outer-color);\n\t\t\t}\n\t\t"
                    )),
                    (o = X("g")),
                    (r = X("g")),
                    (s = X("path")),
                    (l = X("path")),
                    (c = X("path")),
                    ie(s, "class", "cls-1"),
                    ie(
                        s,
                        "d",
                        "M239.53,111.88,128.9,222.51,93.62,187.23h0L35.36,129l0,0L18.3,111.83a62.5,62.5,0,0,1,0-88.38l5.17-5.15a62.51,62.51,0,0,1,88.38,0l17.09,17.09,17.06-17a62.42,62.42,0,0,1,88.36,0l5.17,5.16A62.49,62.49,0,0,1,239.53,111.88Z"
                    ),
                    ie(l, "class", "cls-2"),
                    ie(
                        l,
                        "d",
                        "M204.24,76.59,93.65,187.18l0,0h0L35.36,129l0,0L18.3,111.83a62.5,62.5,0,0,1,0-88.38l5.17-5.15a62.51,62.51,0,0,1,88.38,0l17.09,17.09,17.06-17A62.47,62.47,0,0,1,216.66,5.91,62.5,62.5,0,0,1,204.24,76.59Z"
                    ),
                    ie(c, "class", "cls-1"),
                    ie(
                        c,
                        "d",
                        "M128.94,35.39c-17.51,22-37.38,36.89-57.62,39.78a37.72,37.72,0,1,1-8-74.89C65.11.12,66.87,0,68.61,0A62.22,62.22,0,0,1,111.85,18.3Z"
                    ),
                    ie(r, "id", "Layer_1-2"),
                    ie(r, "data-name", "Layer 1"),
                    ie(o, "id", "Layer_2"),
                    ie(o, "data-name", "Layer 2"),
                    ie(t, "width", e[0]),
                    ie(t, "height", e[0]),
                    ie(t, "class", e[1]),
                    ie(t, "xmlns", "http://www.w3.org/2000/svg"),
                    ie(t, "viewBox", "0 0 257.84 222.51"),
                    de(t, "--inner-color", e[2]),
                    de(t, "--outer-color", e[3]);
            },
            m(e, d) {
                K(e, t, d), O(t, i), O(i, n), O(n, a), O(t, o), O(o, r), O(r, s), O(r, l), O(r, c);
            },
            p(e, [i]) {
                1 & i && ie(t, "width", e[0]),
                    1 & i && ie(t, "height", e[0]),
                    2 & i && ie(t, "class", e[1]),
                    4 & i && de(t, "--inner-color", e[2]),
                    8 & i && de(t, "--outer-color", e[3]);
            },
            i: h,
            o: h,
            d(e) {
                e && Z(t);
            },
        };
    }
    function qn(e, t, i) {
        let n,
            a,
            { size: o = "32px" } = t,
            { class: r = "" } = t,
            { style: s = "colored" } = t;
        return (
            (e.$$set = (e) => {
                "size" in e && i(0, (o = e.size)),
                    "class" in e && i(1, (r = e.class)),
                    "style" in e && i(4, (s = e.style));
            }),
            (e.$$.update = () => {
                16 & e.$$.dirty && i(3, (n = "white" === s ? "#fff" : "#8b41f2")),
                    16 & e.$$.dirty && i(2, (a = "white" === s ? "#f3f4f6" : "#6701e6"));
            }),
            [o, r, a, n, s]
        );
    }
    class Qn extends rt {
        constructor(e) {
            super(), ot(this, e, qn, Xn, A, { size: 0, class: 1, style: 4 });
        }
    }
    function Jn(e) {
        var t;
        try {
            const t = new URL("https://senja.io?utm_medium=powered_by");
            if (
                (t.searchParams.append("utm_source", e.source),
                e.content && t.searchParams.append("utm_content", e.content),
                e.campaign && t.searchParams.append("utm_campaign", e.campaign),
                e.userProvidedUrl)
            ) {
                const t = new URL(e.userProvidedUrl);
                return (
                    t.searchParams.append("utm_source", e.source),
                    t.searchParams.append("utm_medium", "powered_by"),
                    e.content && t.searchParams.append("utm_content", e.content),
                    e.campaign && t.searchParams.append("utm_campaign", e.campaign),
                    t.toString()
                );
            }
            return t.toString();
        } catch (i) {
            return (
                console.log(i),
                `https://senja.io?utm_medium=powered_by&utm_source=${e.source}&utm_content=${null !== (t = e.content) && void 0 !== t ? t : ""}`
            );
        }
    }
    function ea(e) {
        W(e, "svelte-yfjn2g", "a.svelte-yfjn2g{border-bottom:none !important}");
    }
    function ta(e) {
        let t, i, n, a;
        const o = e[8].default,
            r = M(o, e, e[7], null),
            s = r || na(e);
        return {
            c() {
                (t = Y("a")),
                    s && s.c(),
                    ie(t, "target", "_blank"),
                    ie(t, "href", e[4]),
                    ie(t, "class", "sj-powered-by flex justify-end svelte-yfjn2g");
            },
            m(o, r) {
                K(o, t, r), s && s.m(t, null), (i = !0), n || ((a = ee(t, "click", e[5])), (n = !0));
            },
            p(e, n) {
                r
                    ? r.p && (!i || 128 & n) && L(r, o, e, e[7], i ? C(o, e[7], n, null) : E(e[7]), null)
                    : s && s.p && (!i || 2 & n) && s.p(e, i ? n : -1),
                    (!i || 16 & n) && ie(t, "href", e[4]);
            },
            i(e) {
                i || (Ve(s, e), (i = !0));
            },
            o(e) {
                Ye(s, e), (i = !1);
            },
            d(e) {
                e && Z(t), s && s.d(e), (n = !1), a();
            },
        };
    }
    function ia(e) {
        let t, i, n, a, o, r;
        const s = e[8].default,
            l = M(s, e, e[7], null),
            c = l || aa(e);
        return {
            c() {
                (t = Y("div")),
                    (i = Y("a")),
                    c && c.c(),
                    ie(i, "target", "_blank"),
                    ie(i, "rel", "nofollow"),
                    ie(i, "href", e[4]),
                    ie(i, "class", " svelte-yfjn2g"),
                    ie(t, "class", (n = "sj-powered-by flex " + ("start" == e[3] ? "justify-start" : "justify-end")));
            },
            m(n, s) {
                K(n, t, s), O(t, i), c && c.m(i, null), (a = !0), o || ((r = ee(i, "click", e[5])), (o = !0));
            },
            p(e, o) {
                l
                    ? l.p && (!a || 128 & o) && L(l, s, e, e[7], a ? C(s, e[7], o, null) : E(e[7]), null)
                    : c && c.p && (!a || 4 & o) && c.p(e, a ? o : -1),
                    (!a || 16 & o) && ie(i, "href", e[4]),
                    (!a ||
                        (8 & o &&
                            n !== (n = "sj-powered-by flex " + ("start" == e[3] ? "justify-start" : "justify-end")))) &&
                        ie(t, "class", n);
            },
            i(e) {
                a || (Ve(c, e), (a = !0));
            },
            o(e) {
                Ye(c, e), (a = !1);
            },
            d(e) {
                e && Z(t), c && c.d(e), (o = !1), r();
            },
        };
    }
    function na(e) {
        let t, i;
        return (
            (t = new Qn({ props: { class: "inline", size: e[1] } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    2 & i && (n.size = e[1]), t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function aa(e) {
        let t, i, n, a, o, r, s, l, c, d;
        return (
            (n = new Qn({ props: { class: "-mt-0.5 inline", size: 14 } })),
            (l = new gt({ props: { data: Vt, size: 14, class: "mr-2 -rotate-45" } })),
            {
                c() {
                    (t = Y("div")),
                        (i = Y("div")),
                        tt(n.$$.fragment),
                        (o = Q()),
                        (r = Y("div")),
                        (r.textContent = "Collect testimonials with Senja"),
                        (s = Q()),
                        tt(l.$$.fragment),
                        ie(
                            i,
                            "class",
                            (a = Ln(
                                !e[2] &&
                                    "-mr-0.5 rounded-full bg-white p-1 px-[5px] shadow-xl group-hover:-mr-0 group-hover:scale-105"
                            ))
                        ),
                        ie(r, "class", "py-1"),
                        ie(
                            t,
                            "class",
                            (c = Ln(
                                " group flex  items-center gap-1 rounded-full   align-middle text-xs font-medium",
                                e[2]
                                    ? ""
                                    : "mb-1 origin-bottom-right border bg-white text-gray-600 backdrop-blur-lg duration-200 hover:scale-[1.02] hover:border-transparent hover:bg-gradient-to-r hover:from-[#6701EF] hover:to-purple-500 hover:text-white"
                            ))
                        );
                },
                m(e, a) {
                    K(e, t, a), O(t, i), it(n, i, null), O(t, o), O(t, r), O(t, s), it(l, t, null), (d = !0);
                },
                p(e, n) {
                    (!d ||
                        (4 & n &&
                            a !==
                                (a = Ln(
                                    !e[2] &&
                                        "-mr-0.5 rounded-full bg-white p-1 px-[5px] shadow-xl group-hover:-mr-0 group-hover:scale-105"
                                )))) &&
                        ie(i, "class", a),
                        (!d ||
                            (4 & n &&
                                c !==
                                    (c = Ln(
                                        " group flex  items-center gap-1 rounded-full   align-middle text-xs font-medium",
                                        e[2]
                                            ? ""
                                            : "mb-1 origin-bottom-right border bg-white text-gray-600 backdrop-blur-lg duration-200 hover:scale-[1.02] hover:border-transparent hover:bg-gradient-to-r hover:from-[#6701EF] hover:to-purple-500 hover:text-white"
                                    )))) &&
                            ie(t, "class", c);
                },
                i(e) {
                    d || (Ve(n.$$.fragment, e), Ve(l.$$.fragment, e), (d = !0));
                },
                o(e) {
                    Ye(n.$$.fragment, e), Ye(l.$$.fragment, e), (d = !1);
                },
                d(e) {
                    e && Z(t), nt(n), nt(l);
                },
            }
        );
    }
    function oa(e) {
        let t, i, n, a;
        const o = [ia, ta],
            r = [];
        function s(e, t) {
            return "logo_with_text" == e[0] ? 0 : 1;
        }
        return (
            (t = s(e)),
            (i = r[t] = o[t](e)),
            {
                c() {
                    i.c(), (n = J());
                },
                m(e, i) {
                    r[t].m(e, i), K(e, n, i), (a = !0);
                },
                p(e, [a]) {
                    let l = t;
                    (t = s(e)),
                        t === l
                            ? r[t].p(e, a)
                            : (Ke(),
                              Ye(r[l], 1, 1, () => {
                                  r[l] = null;
                              }),
                              Ze(),
                              (i = r[t]),
                              i ? i.p(e, a) : ((i = r[t] = o[t](e)), i.c()),
                              Ve(i, 1),
                              i.m(n.parentNode, n));
                },
                i(e) {
                    a || (Ve(i), (a = !0));
                },
                o(e) {
                    Ye(i), (a = !1);
                },
                d(e) {
                    e && Z(n), r[t].d(e);
                },
            }
        );
    }
    function ra(e, t, i) {
        let n,
            { $$slots: a = {}, $$scope: o } = t,
            { style: r = "logo_with_text" } = t,
            { logoSize: s = 24 } = t,
            { design: l } = t,
            { textOnly: c = !1 } = t,
            { justify: d = "end" } = t;
        function u(e) {
            const t = e.target.closest("div.senja-embed")?.getAttribute("data-id") ?? "",
                i = new CustomEvent("senjaWidgetPoweredByClick", { detail: { design_id: l?.type, widget_id: t } });
            window.dispatchEvent(i);
        }
        return (
            (e.$$set = (e) => {
                "style" in e && i(0, (r = e.style)),
                    "logoSize" in e && i(1, (s = e.logoSize)),
                    "design" in e && i(6, (l = e.design)),
                    "textOnly" in e && i(2, (c = e.textOnly)),
                    "justify" in e && i(3, (d = e.justify)),
                    "$$scope" in e && i(7, (o = e.$$scope));
            }),
            (e.$$.update = () => {
                64 & e.$$.dirty &&
                    i(
                        4,
                        (n = Jn({
                            source: "widget",
                            content: l?.type ?? "",
                            userProvidedUrl: "undefined" != typeof window ? window.SenjaAffiliatePoweredBy : void 0,
                        }))
                    );
            }),
            [r, s, c, d, n, u, l, o, a]
        );
    }
    class sa extends rt {
        constructor(e) {
            super(), ot(this, e, ra, oa, A, { style: 0, logoSize: 1, design: 6, textOnly: 2, justify: 3 }, ea);
        }
    }
    function la(e) {
        let t;
        const i = e[3].default,
            n = M(i, e, e[2], null);
        return {
            c() {
                n && n.c();
            },
            m(e, i) {
                n && n.m(e, i), (t = !0);
            },
            p(e, a) {
                n && n.p && (!t || 4 & a) && L(n, i, e, e[2], t ? C(i, e[2], a, null) : E(e[2]), null);
            },
            i(e) {
                t || (Ve(n, e), (t = !0));
            },
            o(e) {
                Ye(n, e), (t = !1);
            },
            d(e) {
                n && n.d(e);
            },
        };
    }
    function ca(e) {
        let t = e[0],
            i,
            n,
            a = e[0] && da(e);
        return {
            c() {
                a && a.c(), (i = J());
            },
            m(e, t) {
                a && a.m(e, t), K(e, i, t), (n = !0);
            },
            p(e, n) {
                e[0]
                    ? t
                        ? A(t, e[0])
                            ? (a.d(1), (a = da(e)), (t = e[0]), a.c(), a.m(i.parentNode, i))
                            : a.p(e, n)
                        : ((a = da(e)), (t = e[0]), a.c(), a.m(i.parentNode, i))
                    : t && (a.d(1), (a = null), (t = e[0]));
            },
            i(e) {
                n || (Ve(a, e), (n = !0));
            },
            o(e) {
                Ye(a, e), (n = !1);
            },
            d(e) {
                e && Z(i), a && a.d(e);
            },
        };
    }
    function da(e) {
        let t, i;
        const n = e[3].default,
            a = M(n, e, e[2], null);
        let o = [{ class: e[1] }],
            r = {};
        for (let e = 0; e < o.length; e += 1) r = w(r, o[e]);
        return {
            c() {
                (t = Y(e[0])), a && a.c(), se(e[0])(t, r);
            },
            m(e, n) {
                K(e, t, n), a && a.m(t, null), (i = !0);
            },
            p(e, s) {
                a && a.p && (!i || 4 & s) && L(a, n, e, e[2], i ? C(n, e[2], s, null) : E(e[2]), null),
                    se(e[0])(t, (r = Je(o, [(!i || 2 & s) && { class: e[1] }])));
            },
            i(e) {
                i || (Ve(a, e), (i = !0));
            },
            o(e) {
                Ye(a, e), (i = !1);
            },
            d(e) {
                e && Z(t), a && a.d(e);
            },
        };
    }
    function ua(e) {
        let t, i, n, a;
        const o = [ca, la],
            r = [];
        function s(e, t) {
            return e[0] ? 0 : 1;
        }
        return (
            (t = s(e)),
            (i = r[t] = o[t](e)),
            {
                c() {
                    i.c(), (n = J());
                },
                m(e, i) {
                    r[t].m(e, i), K(e, n, i), (a = !0);
                },
                p(e, [a]) {
                    let l = t;
                    (t = s(e)),
                        t === l
                            ? r[t].p(e, a)
                            : (Ke(),
                              Ye(r[l], 1, 1, () => {
                                  r[l] = null;
                              }),
                              Ze(),
                              (i = r[t]),
                              i ? i.p(e, a) : ((i = r[t] = o[t](e)), i.c()),
                              Ve(i, 1),
                              i.m(n.parentNode, n));
                },
                i(e) {
                    a || (Ve(i), (a = !0));
                },
                o(e) {
                    Ye(i), (a = !1);
                },
                d(e) {
                    e && Z(n), r[t].d(e);
                },
            }
        );
    }
    function pa(e, t, i) {
        let { $$slots: n = {}, $$scope: a } = t,
            { tag: o = null } = t,
            { class: r = "" } = t;
        return (
            (e.$$set = (e) => {
                "tag" in e && i(0, (o = e.tag)),
                    "class" in e && i(1, (r = e.class)),
                    "$$scope" in e && i(2, (a = e.$$scope));
            }),
            [o, r, a, n]
        );
    }
    class ma extends rt {
        constructor(e) {
            super(), ot(this, e, pa, ua, A, { tag: 0, class: 1 });
        }
    }
    function ga(e) {
        W(
            e,
            "svelte-15z69jy",
            ".aspect-container.svelte-15z69jy{width:var(--aspect-width);height:var(--aspect-height);padding-top:var(--aspect-padding-top);padding-left:var(--aspect-padding-left);position:relative}.aspect-content.svelte-15z69jy{position:absolute;top:0;left:0;bottom:0;right:0}"
        );
    }
    function fa(e) {
        let t;
        const i = e[10].default,
            n = M(i, e, e[11], null);
        return {
            c() {
                n && n.c();
            },
            m(e, i) {
                n && n.m(e, i), (t = !0);
            },
            p(e, a) {
                n && n.p && (!t || 2048 & a) && L(n, i, e, e[11], t ? C(i, e[11], a, null) : E(e[11]), null);
            },
            i(e) {
                t || (Ve(n, e), (t = !0));
            },
            o(e) {
                Ye(n, e), (t = !1);
            },
            d(e) {
                n && n.d(e);
            },
        };
    }
    function ha(e) {
        let t, i, n;
        return (
            (t = new ma({ props: { $$slots: { default: [ba] }, $$scope: { ctx: e } } })),
            {
                c() {
                    (i = Y("div")),
                        tt(t.$$.fragment),
                        de(i, "display", "contents"),
                        de(i, "--aspect-padding-top", e[5]),
                        de(i, "--aspect-padding-left", e[4]),
                        de(i, "--aspect-width", e[3]),
                        de(i, "--aspect-height", e[2]);
                },
                m(e, a) {
                    K(e, i, a), it(t, i, null), (n = !0);
                },
                p(e, n) {
                    32 & n && de(i, "--aspect-padding-top", e[5]),
                        16 & n && de(i, "--aspect-padding-left", e[4]),
                        8 & n && de(i, "--aspect-width", e[3]),
                        4 & n && de(i, "--aspect-height", e[2]);
                    const a = {};
                    2050 & n && (a.$$scope = { dirty: n, ctx: e }), t.$set(a);
                },
                i(e) {
                    n || (Ve(t.$$.fragment, e), (n = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (n = !1);
                },
                d(e) {
                    e && t && Z(i), nt(t, e);
                },
            }
        );
    }
    function ba(e) {
        let t, i, n, a;
        const o = e[10].default,
            r = M(o, e, e[11], null);
        return {
            c() {
                (t = Y("div")),
                    (i = Y("div")),
                    r && r.c(),
                    ie(i, "class", (n = "aspect-content " + e[1] + " svelte-15z69jy")),
                    ie(t, "class", "aspect-container svelte-15z69jy");
            },
            m(e, n) {
                K(e, t, n), O(t, i), r && r.m(i, null), (a = !0);
            },
            p(e, t) {
                r && r.p && (!a || 2048 & t) && L(r, o, e, e[11], a ? C(o, e[11], t, null) : E(e[11]), null),
                    (!a || (2 & t && n !== (n = "aspect-content " + e[1] + " svelte-15z69jy"))) && ie(i, "class", n);
            },
            i(e) {
                a || (Ve(r, e), (a = !0));
            },
            o(e) {
                Ye(r, e), (a = !1);
            },
            d(e) {
                e && Z(t), r && r.d(e);
            },
        };
    }
    function wa(e) {
        let t, i, n, a;
        const o = [ha, fa],
            r = [];
        function s(e, t) {
            return e[0] ? 0 : 1;
        }
        return (
            (t = s(e)),
            (i = r[t] = o[t](e)),
            {
                c() {
                    i.c(), (n = J());
                },
                m(e, i) {
                    r[t].m(e, i), K(e, n, i), (a = !0);
                },
                p(e, [a]) {
                    let l = t;
                    (t = s(e)),
                        t === l
                            ? r[t].p(e, a)
                            : (Ke(),
                              Ye(r[l], 1, 1, () => {
                                  r[l] = null;
                              }),
                              Ze(),
                              (i = r[t]),
                              i ? i.p(e, a) : ((i = r[t] = o[t](e)), i.c()),
                              Ve(i, 1),
                              i.m(n.parentNode, n));
                },
                i(e) {
                    a || (Ve(i), (a = !0));
                },
                o(e) {
                    Ye(i), (a = !1);
                },
                d(e) {
                    e && Z(n), r[t].d(e);
                },
            }
        );
    }
    function va(e, t, i) {
        let n,
            a,
            o,
            r,
            s,
            { $$slots: l = {}, $$scope: c } = t,
            { ratio: d = 16 / 9 } = t,
            { enabled: u = !0 } = t,
            { useWidth: p = !0 } = t,
            { fullHeight: m = !1 } = t,
            { class: g = "" } = t;
        return (
            (e.$$set = (e) => {
                "ratio" in e && i(6, (d = e.ratio)),
                    "enabled" in e && i(0, (u = e.enabled)),
                    "useWidth" in e && i(7, (p = e.useWidth)),
                    "fullHeight" in e && i(8, (m = e.fullHeight)),
                    "class" in e && i(1, (g = e.class)),
                    "$$scope" in e && i(11, (c = e.$$scope));
            }),
            (e.$$.update = () => {
                64 & e.$$.dirty && i(9, (n = (1 / d) * 100)),
                    640 & e.$$.dirty && i(5, (a = p ? `${n}%` : "")),
                    640 & e.$$.dirty && i(4, (o = p ? "" : `${n}%`)),
                    128 & e.$$.dirty && i(3, (r = p ? "100%" : "")),
                    384 & e.$$.dirty && i(2, (s = p && !m ? "" : "100%"));
            }),
            [u, g, s, r, o, a, d, p, m, n, l, c]
        );
    }
    class ya extends rt {
        constructor(e) {
            super(), ot(this, e, va, wa, A, { ratio: 6, enabled: 0, useWidth: 7, fullHeight: 8, class: 1 }, ga);
        }
    }
    function ja(e) {
        let t, i, n, a;
        return {
            c() {
                (t = X("svg")),
                    (i = X("circle")),
                    (n = X("path")),
                    ie(i, "class", "opacity-25"),
                    ie(i, "cx", "12"),
                    ie(i, "cy", "12"),
                    ie(i, "r", "10"),
                    ie(i, "stroke", "currentColor"),
                    ie(i, "stroke-width", "4"),
                    ie(n, "class", "opacity-75"),
                    ie(n, "fill", "currentColor"),
                    ie(
                        n,
                        "d",
                        "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ),
                    ie(t, "class", (a = "animate-spin " + (e[4] ?? ""))),
                    ie(t, "xmlns", "http://www.w3.org/2000/svg"),
                    ie(t, "fill", "none"),
                    de(t, "width", e[0]),
                    de(t, "height", e[0]),
                    ie(t, "viewBox", "0 0 24 24"),
                    de(t, "color", e[1] ?? null);
            },
            m(e, a) {
                K(e, t, a), O(t, i), O(t, n);
            },
            p(e, i) {
                16 & i && a !== (a = "animate-spin " + (e[4] ?? "")) && ie(t, "class", a),
                    1 & i && de(t, "width", e[0]),
                    1 & i && de(t, "height", e[0]);
                const n = 1 & i;
                (n || 3 & i) && de(t, "color", e[1] ?? null);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function xa(e) {
        let t, i, n, a, o, r, s, l, c, d, u;
        return {
            c() {
                (t = Y("div")),
                    (i = Y("div")),
                    (n = Q()),
                    (a = Y("div")),
                    (o = Q()),
                    (r = Y("div")),
                    (s = Q()),
                    (l = Y("div")),
                    (d = Q()),
                    (u = Y("style")),
                    (u.textContent =
                        ".lds-ring {\n\t\t\tdisplay: inline-block;\n\t\t\tposition: relative;\n\t\t\twidth: var(--lds-size);\n\t\t\theight: var(--lds-size);\n\t\t}\n\t\t.lds-ring div {\n\t\t\tbox-sizing: border-box;\n\t\t\tdisplay: block;\n\t\t\tposition: absolute;\n\t\t\twidth: var(--lds-size);\n\t\t\theight: var(--lds-size);\n\t\t\tborder: 2px solid var(--lds-color);\n\t\t\tborder-radius: 50%;\n\t\t\tanimation: lds-ring 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;\n\t\t\tborder-color: var(--lds-color) transparent transparent transparent;\n\t\t}\n\t\t.lds-ring div:nth-child(1) {\n\t\t\tanimation-delay: -0.45s;\n\t\t}\n\t\t.lds-ring div:nth-child(2) {\n\t\t\tanimation-delay: -0.3s;\n\t\t}\n\t\t.lds-ring div:nth-child(3) {\n\t\t\tanimation-delay: -0.15s;\n\t\t}\n\t\t@keyframes lds-ring {\n\t\t\t0% {\n\t\t\t\ttransform: rotate(0deg);\n\t\t\t}\n\t\t\t100% {\n\t\t\t\ttransform: rotate(360deg);\n\t\t\t}\n\t\t}"),
                    de(t, "opacity", e[2]),
                    de(t, "--lds-color", e[1] ?? "currentColor"),
                    de(t, "--lds-size", e[0]),
                    ie(t, "class", (c = "lds-ring " + e[4]));
            },
            m(e, c) {
                K(e, t, c), O(t, i), O(t, n), O(t, a), O(t, o), O(t, r), O(t, s), O(t, l), K(e, d, c), K(e, u, c);
            },
            p(e, i) {
                4 & i && de(t, "opacity", e[2]),
                    2 & i && de(t, "--lds-color", e[1] ?? "currentColor"),
                    1 & i && de(t, "--lds-size", e[0]),
                    16 & i && c !== (c = "lds-ring " + e[4]) && ie(t, "class", c);
            },
            d(e) {
                e && (Z(t), Z(d), Z(u));
            },
        };
    }
    function Aa(e) {
        let t;
        function i(e, t) {
            return "material" == e[3] ? xa : ja;
        }
        let n = i(e),
            a = n(e);
        return {
            c() {
                a.c(), (t = J());
            },
            m(e, i) {
                a.m(e, i), K(e, t, i);
            },
            p(e, [o]) {
                n === (n = i(e)) && a ? a.p(e, o) : (a.d(1), (a = n(e)), a && (a.c(), a.m(t.parentNode, t)));
            },
            i: h,
            o: h,
            d(e) {
                e && Z(t), a.d(e);
            },
        };
    }
    function ka(e, t, i) {
        let { size: n = "48px" } = t,
            { color: a = null } = t,
            { opacity: o = 1 } = t,
            { theme: r = "material" } = t,
            { class: s = "" } = t;
        return (
            (e.$$set = (e) => {
                "size" in e && i(0, (n = e.size)),
                    "color" in e && i(1, (a = e.color)),
                    "opacity" in e && i(2, (o = e.opacity)),
                    "theme" in e && i(3, (r = e.theme)),
                    "class" in e && i(4, (s = e.class));
            }),
            [n, a, o, r, s]
        );
    }
    class $a extends rt {
        constructor(e) {
            super(), ot(this, e, ka, Aa, A, { size: 0, color: 1, opacity: 2, theme: 3, class: 4 });
        }
    }
    function _a() {
        try {
            if ((console.log("getHls"), window.Hls)) return window.Hls;
            const e = "https://widget.senja.io/js/hls.js";
            console.log("src", e);
            const t = document.querySelector(`script[src="${e}"]`);
            if ((console.log("existingScript", t), t))
                return "true" === t.getAttribute("data-loaded")
                    ? Promise.resolve(window.Hls)
                    : new Promise((e, i) => {
                          t.addEventListener("load", () => {
                              e(window.Hls), t.setAttribute("data-loaded", "true");
                          }),
                              t.addEventListener("error", () => {
                                  i("load error");
                              });
                      });
            const i = document.createElement("script");
            return (
                (i.type = "text/javascript"),
                document.head.appendChild(i),
                new Promise((t, n) => {
                    (i.onload = () => {
                        t(window.Hls), i.setAttribute("data-loaded", "true");
                    }),
                        (i.onerror = () => {
                            n("load error");
                        }),
                        (i.src = e);
                })
            );
        } catch (e) {
            throw e;
        }
    }
    function Ma(e) {
        var t, i;
        return !!(null === (i = null === (t = e.media) || void 0 === t ? void 0 : t[0]) || void 0 === i
            ? void 0
            : i.external);
    }
    function Sa(e) {
        var t, i, n, a, o;
        if ("video" != (null == e ? void 0 : e.type)) return;
        if (
            "video" ==
            (null === (i = null === (t = e.media) || void 0 === t ? void 0 : t[0]) || void 0 === i ? void 0 : i.type)
        ) {
            const t = null !== (n = e.media[0].width) && void 0 !== n ? n : 16,
                i = null !== (a = e.media[0].height) && void 0 !== a ? a : 9;
            return t / i;
        }
        const r = null === (o = e.media_asset) || void 0 === o ? void 0 : o.metadata;
        if (!r) return 4 / 3;
        const s = r.aspect_ratio;
        if (!s) return 4 / 3;
        const [l, c] = s.split(":").map((e) => parseInt(e));
        return l / c;
    }
    async function Ca(e, t, i) {
        var n, a, o;
        if ("undefined" == typeof window) return;
        if (null === (n = window.location.href) || void 0 === n ? void 0 : n.includes("preview=true")) return;
        await La.loadScript("https://src.litix.io/core/4/mux.js");
        const r = window.mux.utils.now();
        window.mux.monitor(e, {
            debug: !1,
            data: {
                env_key: "ur7ktq7kbsjgmh3ppg0vuu2vk",
                player_name: i.player,
                player_init_time: r,
                video_id: null === (a = null == t ? void 0 : t.media_asset) || void 0 === a ? void 0 : a.id,
                video_title: `Testimonial by ${null === (o = null == t ? void 0 : t.customer) || void 0 === o ? void 0 : o.name}`,
                custom_1: t.id,
                custom_2: i.widgetId,
            },
        });
    }
    class La {
        static async loadScript(e) {
            if (!this.scripts.has(e)) {
                let t = document.querySelector(`script[src="${e}"]`);
                if (!t) {
                    const i = new Promise((i, n) => {
                        (t = document.createElement("script")),
                            (t.src = e),
                            (t.async = !0),
                            (t.onload = () => i(t)),
                            (t.onerror = n),
                            document.head.appendChild(t);
                    });
                    this.scripts.set(e, i);
                }
            }
            return this.scripts.get(e);
        }
    }
    La.scripts = new Map();
    const Ea = (e) => ({ loading: 8192 & e[0], playing: 4096 & e[0] }),
        Pa = (e) => ({ class: "h-full w-full", loading: e[13], togglePlay: e[5], playing: e[12] });
    function za(e) {
        let t,
            i = e[17](),
            n,
            a = i && Ta(e);
        return {
            c() {
                (t = Y("video")),
                    a && a.c(),
                    (t.playsInline = !0),
                    ie(t, "disablepictureinpicture", !0),
                    ie(t, "preload", "metadata"),
                    ie(t, "class", (n = "relative h-full w-full bg-black object-cover " + e[6]));
            },
            m(i, n) {
                K(i, t, n), a && a.m(t, null), e[30](t);
            },
            p(e, o) {
                i && a.p(e, o),
                    64 & o[0] &&
                        n !== (n = "relative h-full w-full bg-black object-cover " + e[6]) &&
                        ie(t, "class", n);
            },
            d(i) {
                i && Z(t), a && a.d(), e[30](null);
            },
        };
    }
    function Ta(e) {
        let t, i;
        return {
            c() {
                (t = Y("track")),
                    ie(t, "kind", "captions"),
                    $(t.src, (i = e[17]())) || ie(t, "src", i),
                    (t.default = !0);
            },
            m(e, i) {
                K(e, t, i);
            },
            p: h,
            d(e) {
                e && Z(t);
            },
        };
    }
    function Ra(e) {
        let t, i;
        return {
            c() {
                (t = Y("div")),
                    (i = Y("div")),
                    ie(i, "class", "h-full w-full bg-cover bg-center"),
                    de(i, "background-image", `url(${lt(e[15], { width: e[3] ? 400 : e[10], format: "webp" })})`),
                    ie(t, "class", "absolute inset-0 overflow-hidden rounded-none bg-black");
            },
            m(e, n) {
                K(e, t, n), O(t, i);
            },
            p(e, t) {
                1032 & t[0] &&
                    de(i, "background-image", `url(${lt(e[15], { width: e[3] ? 400 : e[10], format: "webp" })})`);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function Ba(e) {
        let t, i, n, a;
        return (
            (i = new $a({ props: { class: "text-white" } })),
            {
                c() {
                    (t = Y("div")),
                        tt(i.$$.fragment),
                        ie(
                            t,
                            "class",
                            "pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
                        );
                },
                m(e, n) {
                    K(e, t, n), it(i, t, null), (a = !0);
                },
                i(e) {
                    a ||
                        (Ve(i.$$.fragment, e),
                        e &&
                            Te(() => {
                                a && (n || (n = qe(t, Pn, { duration: 200 }, !0)), n.run(1));
                            }),
                        (a = !0));
                },
                o(e) {
                    Ye(i.$$.fragment, e), e && (n || (n = qe(t, Pn, { duration: 200 }, !1)), n.run(0)), (a = !1);
                },
                d(e) {
                    e && Z(t), nt(i), e && n && n.end();
                },
            }
        );
    }
    function Ua(e) {
        let t, i, n, a, o, r, s, l, c;
        const d = e[29].controls,
            u = M(d, e, e[33], Pa),
            p = u || Da(e);
        return (
            (s = new xn({ props: { integration: e[0].integration, size: 24 } })),
            {
                c() {
                    (t = Y("div")),
                        (n = Q()),
                        (a = Y("div")),
                        p && p.c(),
                        (o = Q()),
                        (r = Y("div")),
                        tt(s.$$.fragment),
                        ie(
                            t,
                            "class",
                            "absolute inset-x-0 bottom-0 top-auto h-32 bg-gradient-to-t from-black/70 to-transparent"
                        ),
                        ie(r, "class", "absolute right-6 top-6"),
                        ie(a, "class", "absolute inset-x-0 inset-y-0");
                },
                m(e, i) {
                    K(e, t, i), K(e, n, i), K(e, a, i), p && p.m(a, null), O(a, o), O(a, r), it(s, r, null), (c = !0);
                },
                p(e, t) {
                    u
                        ? u.p &&
                          (!c || (12288 & t[0]) | (4 & t[1])) &&
                          L(u, d, e, e[33], c ? C(d, e[33], t, Ea) : E(e[33]), Pa)
                        : p && p.p && (!c || 4100 & t[0]) && p.p(e, c ? t : [-1, -1]);
                    const i = {};
                    1 & t[0] && (i.integration = e[0].integration), s.$set(i);
                },
                i(e) {
                    c ||
                        (e &&
                            Te(() => {
                                c && (i || (i = qe(t, Pn, { duration: 200 }, !0)), i.run(1));
                            }),
                        Ve(p, e),
                        Ve(s.$$.fragment, e),
                        e &&
                            Te(() => {
                                c && (l || (l = qe(a, Pn, { duration: 200 }, !0)), l.run(1));
                            }),
                        (c = !0));
                },
                o(e) {
                    e && (i || (i = qe(t, Pn, { duration: 200 }, !1)), i.run(0)),
                        Ye(p, e),
                        Ye(s.$$.fragment, e),
                        e && (l || (l = qe(a, Pn, { duration: 200 }, !1)), l.run(0)),
                        (c = !1);
                },
                d(e) {
                    e && (Z(t), Z(n), Z(a)), e && i && i.end(), p && p.d(e), nt(s), e && l && l.end();
                },
            }
        );
    }
    function Ia(e) {
        let t, i;
        return (
            (t = new gt({ props: { data: Qt, fill: "currentColor", size: e[2] } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    4 & i[0] && (n.size = e[2]), t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function Na(e) {
        let t, i;
        return (
            (t = new gt({ props: { data: Gt, fill: "currentColor", size: e[2] } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    4 & i[0] && (n.size = e[2]), t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function Da(e) {
        let t, i, n, a, o, r, s, l;
        const c = [Na, Ia],
            d = [];
        function u(e, t) {
            return e[12] ? 0 : 1;
        }
        return (
            (n = u(e)),
            (a = d[n] = c[n](e)),
            {
                c() {
                    (t = Y("div")),
                        (i = Y("button")),
                        a.c(),
                        ie(i, "aria-label", (o = e[12] ? "Pause" : "Play")),
                        ie(i, "aria-live", "polite"),
                        ie(i, "class", "rounded p-1 text-white duration-200 hover:bg-white/20"),
                        ie(t, "class", "flex h-full flex-col items-center justify-center p-4");
                },
                m(a, o) {
                    K(a, t, o), O(t, i), d[n].m(i, null), (r = !0), s || ((l = ee(i, "click", te(e[5]))), (s = !0));
                },
                p(e, t) {
                    let s = n;
                    (n = u(e)),
                        n === s
                            ? d[n].p(e, t)
                            : (Ke(),
                              Ye(d[s], 1, 1, () => {
                                  d[s] = null;
                              }),
                              Ze(),
                              (a = d[n]),
                              a ? a.p(e, t) : ((a = d[n] = c[n](e)), a.c()),
                              Ve(a, 1),
                              a.m(i, null)),
                        (!r || (4096 & t[0] && o !== (o = e[12] ? "Pause" : "Play"))) && ie(i, "aria-label", o);
                },
                i(e) {
                    r || (Ve(a), (r = !0));
                },
                o(e) {
                    Ye(a), (r = !1);
                },
                d(e) {
                    e && Z(t), d[n].d(), (s = !1), l();
                },
            }
        );
    }
    function Oa(e) {
        let t,
            i,
            n,
            a,
            o,
            r,
            s,
            l,
            c = e[9] && za(e),
            d = ((!e[12] && !e[11]) || e[13]) && Ra(e),
            u = e[13] && Ba(),
            p = e[14] && Ua(e);
        return {
            c() {
                (t = Y("div")),
                    (i = Y("div")),
                    c && c.c(),
                    (n = Q()),
                    d && d.c(),
                    (a = Q()),
                    u && u.c(),
                    (o = Q()),
                    p && p.c(),
                    ie(i, "class", "video-container h-full w-full"),
                    ie(t, "class", "relative h-full w-full");
            },
            m(m, g) {
                K(m, t, g),
                    O(t, i),
                    c && c.m(i, null),
                    e[31](i),
                    O(t, n),
                    d && d.m(t, null),
                    O(t, a),
                    u && u.m(t, null),
                    O(t, o),
                    p && p.m(t, null),
                    (r = !0),
                    s ||
                        ((l = [
                            ee(t, "click", e[5]),
                            ee(t, "mouseenter", e[32]),
                            ee(t, "mouseleave", e[18]),
                            ee(t, "keydown", e[5]),
                        ]),
                        (s = !0));
            },
            p(e, n) {
                e[9] ? (c ? c.p(e, n) : ((c = za(e)), c.c(), c.m(i, null))) : c && (c.d(1), (c = null)),
                    (!e[12] && !e[11]) || e[13]
                        ? d
                            ? d.p(e, n)
                            : ((d = Ra(e)), d.c(), d.m(t, a))
                        : d && (d.d(1), (d = null)),
                    e[13]
                        ? u
                            ? 8192 & n[0] && Ve(u, 1)
                            : ((u = Ba()), u.c(), Ve(u, 1), u.m(t, o))
                        : u &&
                          (Ke(),
                          Ye(u, 1, 1, () => {
                              u = null;
                          }),
                          Ze()),
                    e[14]
                        ? p
                            ? (p.p(e, n), 16384 & n[0] && Ve(p, 1))
                            : ((p = Ua(e)), p.c(), Ve(p, 1), p.m(t, null))
                        : p &&
                          (Ke(),
                          Ye(p, 1, 1, () => {
                              p = null;
                          }),
                          Ze());
            },
            i(e) {
                r || (Ve(u), Ve(p), (r = !0));
            },
            o(e) {
                Ye(u), Ye(p), (r = !1);
            },
            d(i) {
                i && Z(t), c && c.d(), e[31](null), d && d.d(), u && u.d(), p && p.d(), (s = !1), j(l);
            },
        };
    }
    function Wa(e) {
        let t, i;
        return (
            (t = new ya({
                props: {
                    ratio: e[4] ?? e[16](),
                    enabled: e[1],
                    fullHeight: !0,
                    $$slots: { default: [Oa] },
                    $$scope: { ctx: e },
                },
            })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    16 & i[0] && (n.ratio = e[4] ?? e[16]()),
                        2 & i[0] && (n.enabled = e[1]),
                        (32717 & i[0]) | (4 & i[1]) && (n.$$scope = { dirty: i, ctx: e }),
                        t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function Fa(e) {
        let t = "WEBVTT\n\n";
        return (t += e.replace(/(\d+)\,(\d+)/g, "$1.$2").replace(/--> /g, "--\x3e ")), t;
    }
    function Ga(e, t, i) {
        let { $$slots: n = {}, $$scope: a } = t,
            { review: o } = t,
            { maintainAspectRatio: r = !0 } = t,
            { widgetId: s } = t,
            { playbackButtonSize: l = 32 } = t,
            { animatedThumbnail: c = !1 } = t,
            { thumbnailWidth: d } = t,
            { thumbnail: u } = t,
            { aspectRatio: p } = t,
            { player: m = "widget_player" } = t,
            { activeSubtitle: g } = t,
            { containerWidth: f } = t,
            h,
            b,
            w = !1,
            v = 400,
            y,
            j,
            x = !1;
        const A = o.media_asset?.metadata ?? {},
            k = u ?? Sn(o, { animated: c });
        function $() {
            if (!A.playback_ids) return null;
            const e = A.playback_ids;
            return e.find((e) => "public" === e.policy).id;
        }
        function _() {
            const e = $();
            return `https://stream.mux.com/${e}.m3u8?max_resolution=720p`;
        }
        function M() {
            const e = Sa(o);
            return e;
        }
        function S() {
            const e = o.media_asset?.captions?.srt;
            if (!e) return null;
            if ("undefined" == typeof window) return null;
            const t = Fa(o.media_asset?.captions?.srt ?? ""),
                i = new Blob([t], { type: "text/vtt" }),
                n = URL.createObjectURL(i);
            return n;
        }
        async function C() {
            if (Ma(o)) return;
            i(8, (h.onended = () => i(12, (L = !1))), h);
            const e = _();
            if (h.canPlayType("application/vnd.apple.mpegurl")) {
                const t = document.createElement("source");
                (t.src = e), (t.type = "application/x-mpegURL"), h.appendChild(t);
            } else {
                try {
                    j = await _a();
                } catch (e) {
                    console.error("Error loading Hls module", e);
                }
                if ((console.log("Hls", j), j && j.isSupported())) {
                    const t = new j({ autoStartLoad: !1 });
                    t.loadSource(e), t.attachMedia(h), (P = t);
                } else console.error("This is a legacy browser that doesn't support MSE");
                await ze();
            }
            h.addEventListener("loadedmetadata", () => {
                const e = h.textTracks,
                    t = e[0];
                t &&
                    ((t.mode = "hidden"),
                    t.addEventListener("cuechange", (e) => {
                        const n = t.activeCues[0];
                        i(19, (g = n ? n.text : null));
                    }));
            }),
                h.addEventListener(
                    "ended",
                    () => {
                        i(12, (L = !1)), i(14, (W = !0));
                    },
                    !1
                ),
                i(
                    8,
                    (h.onplay = () => {
                        i(12, (L = !0)),
                            setTimeout(() => {
                                i(14, (W = !1));
                            }, 500);
                    }),
                    h
                ),
                i(
                    8,
                    (h.onpause = () => {
                        i(12, (L = !1)),
                            setTimeout(() => {
                                i(14, (W = !0));
                            }, 500);
                    }),
                    h
                ),
                h.addEventListener("error", (e) => {
                    console.error(e.target.error);
                }),
                Ca(h, o, { widgetId: s, player: m });
        }
        let L = !1,
            E = !1,
            P,
            z = !1;
        async function T() {
            z ||
                (P &&
                    (P.startLoad(),
                    (z = !0),
                    i(13, (E = !0)),
                    P.on(j.Events.FRAG_LOADED, () => {
                        i(13, (E = !1)), i(11, (x = !0));
                    })));
        }
        async function R() {
            if (!w)
                return (
                    i(9, (w = !0)),
                    new Promise((e) => {
                        setTimeout(async () => {
                            await C(), e(!0);
                        });
                    })
                );
        }
        async function B() {
            if (Ma(o)) return window.open(o.url, "_blank");
            await R(), await T();
            const e = document.querySelectorAll("video");
            e.forEach((e) => {
                e !== h && e.pause();
            }),
                await h.play();
        }
        function U() {
            h.pause();
        }
        function I() {
            return L;
        }
        function N() {
            L ? U() : B();
        }
        function D() {
            L && i(14, (W = !1));
        }
        let { class: O = "" } = t,
            W = !0;
        async function F() {
            if (f) return void i(10, (v = d ?? 400));
            if (!b) return;
            await ze();
            const e = b.getBoundingClientRect().width;
            i(10, (v = d ?? Math.round(e || 400)));
        }
        function G(e) {
            Me[e ? "unshift" : "push"](() => {
                (h = e), i(8, h);
            });
        }
        function H(e) {
            Me[e ? "unshift" : "push"](() => {
                (b = e), i(7, b);
            });
        }
        Ae(() => {
            y?.disconnect();
        });
        const K = () => i(14, (W = !0));
        return (
            (e.$$set = (e) => {
                "review" in e && i(0, (o = e.review)),
                    "maintainAspectRatio" in e && i(1, (r = e.maintainAspectRatio)),
                    "widgetId" in e && i(20, (s = e.widgetId)),
                    "playbackButtonSize" in e && i(2, (l = e.playbackButtonSize)),
                    "animatedThumbnail" in e && i(3, (c = e.animatedThumbnail)),
                    "thumbnailWidth" in e && i(21, (d = e.thumbnailWidth)),
                    "thumbnail" in e && i(22, (u = e.thumbnail)),
                    "aspectRatio" in e && i(4, (p = e.aspectRatio)),
                    "player" in e && i(23, (m = e.player)),
                    "activeSubtitle" in e && i(19, (g = e.activeSubtitle)),
                    "containerWidth" in e && i(24, (f = e.containerWidth)),
                    "class" in e && i(6, (O = e.class)),
                    "$$scope" in e && i(33, (a = e.$$scope));
            }),
            (e.$$.update = () => {
                268435584 & e.$$.dirty[0] &&
                    b &&
                    "undefined" != typeof window &&
                    (F(),
                    y && y.disconnect(),
                    i(
                        28,
                        (y = new ResizeObserver(() => {
                            F();
                        }))
                    ),
                    y.observe(b));
            }),
            [o, r, l, c, p, N, O, b, h, w, v, x, L, E, W, k, M, S, D, g, s, d, u, m, f, B, U, I, y, n, G, H, K, a]
        );
    }
    class Ha extends rt {
        constructor(e) {
            super(),
                ot(
                    this,
                    e,
                    Ga,
                    Wa,
                    A,
                    {
                        review: 0,
                        maintainAspectRatio: 1,
                        widgetId: 20,
                        playbackButtonSize: 2,
                        animatedThumbnail: 3,
                        thumbnailWidth: 21,
                        thumbnail: 22,
                        aspectRatio: 4,
                        player: 23,
                        activeSubtitle: 19,
                        containerWidth: 24,
                        play: 25,
                        pause: 26,
                        isPlaying: 27,
                        togglePlay: 5,
                        class: 6,
                    },
                    null,
                    [-1, -1]
                );
        }
        get play() {
            return this.$$.ctx[25];
        }
        get pause() {
            return this.$$.ctx[26];
        }
        get isPlaying() {
            return this.$$.ctx[27];
        }
        get togglePlay() {
            return this.$$.ctx[5];
        }
    }
    function Ka(e) {
        W(
            e,
            "svelte-1gw6447",
            ".sj-toast-modal mark{background-color:#ffcd3640;padding:0.125rem 0.25rem;color:inherit}"
        );
    }
    function Za(e) {
        let t,
            i,
            n,
            a,
            o,
            r,
            s,
            l,
            c,
            d,
            u,
            p,
            m,
            g,
            f,
            h,
            b,
            w,
            v = e[0].customer?.name + "",
            y,
            x,
            A,
            k = _n(e[0]),
            $,
            _,
            M,
            S,
            C,
            L,
            E,
            P,
            z,
            T,
            R,
            B;
        (d = new gt({ props: { data: Ht, size: 24 } })),
            (g = new xt({
                props: {
                    src: lt(e[0].customer?.avatar, { width: 160 }) ?? "",
                    alt: e[0].customer?.name,
                    class: "h-full w-full object-cover",
                    containerClass: "w-20 h-20 overflow-hidden rounded-full bg-gray-100 text-gray-300",
                },
            }));
        let U = e[0].integration && Va(e),
            I = k && Ya(e),
            N = e[0].customer?.company_logo && Xa(e),
            D = e[0].rating && qa(e),
            W = e[0].title && Qa(e),
            F = e[0].html && Ja(e),
            G = "video" == e[0].type && e[0].media_asset && eo(e),
            H = e[2] && ao(e),
            V = e[5] && oo(e);
        return {
            c() {
                (t = Y("div")),
                    (i = Y("div")),
                    (a = Q()),
                    (o = Y("div")),
                    (r = Y("div")),
                    (s = Y("div")),
                    (l = Y("div")),
                    (c = Y("button")),
                    tt(d.$$.fragment),
                    (u = Q()),
                    (p = Y("div")),
                    (m = Y("div")),
                    tt(g.$$.fragment),
                    (f = Q()),
                    (h = Y("div")),
                    (b = Y("div")),
                    (w = Y("div")),
                    (y = q(v)),
                    (x = Q()),
                    U && U.c(),
                    (A = Q()),
                    I && I.c(),
                    ($ = Q()),
                    N && N.c(),
                    (_ = Q()),
                    (M = Y("div")),
                    D && D.c(),
                    (S = Q()),
                    W && W.c(),
                    (C = Q()),
                    F && F.c(),
                    (L = Q()),
                    G && G.c(),
                    (E = Q()),
                    H && H.c(),
                    (P = Q()),
                    V && V.c(),
                    ie(i, "class", "fixed inset-0 bg-gray-200/80"),
                    ie(c, "class", "absolute right-2 top-2 rounded-md border-none p-1 text-white hover:bg-white/20"),
                    ie(l, "class", "relative h-20"),
                    de(l, "background-color", "var(--clr-primary)"),
                    ie(m, "class", "-ml-1 rounded-full bg-white/60 p-1"),
                    ie(w, "class", "flex items-center gap-2 truncate text-lg font-medium md:text-xl"),
                    de(w, "color", "var(--clr-popupText)"),
                    ie(b, "class", "mb-2 flex flex-col overflow-hidden"),
                    ie(h, "class", "flex w-full justify-between"),
                    ie(p, "class", "relative -mt-12 flex flex-col items-start gap-4 px-6"),
                    ie(M, "class", "flex flex-col gap-2 px-6 pb-8"),
                    ie(s, "class", "relative"),
                    de(s, "background-color", "var(--clr-popupBackground)"),
                    ie(
                        r,
                        "class",
                        "pointer-events-auto mx-auto w-full max-w-lg flex-none overflow-hidden rounded-lg shadow-2xl"
                    ),
                    ie(o, "class", "pointer-events-none relative my-auto w-full"),
                    ie(
                        t,
                        "class",
                        "sj-toast-modal fixed inset-0 z-[9999998] flex flex-col items-center overflow-y-auto px-4 py-8"
                    );
            },
            m(n, v) {
                K(n, t, v),
                    O(t, i),
                    O(t, a),
                    O(t, o),
                    O(o, r),
                    O(r, s),
                    O(s, l),
                    O(l, c),
                    it(d, c, null),
                    O(s, u),
                    O(s, p),
                    O(p, m),
                    it(g, m, null),
                    O(p, f),
                    O(p, h),
                    O(h, b),
                    O(b, w),
                    O(w, y),
                    O(w, x),
                    U && U.m(w, null),
                    O(b, A),
                    I && I.m(b, null),
                    O(h, $),
                    N && N.m(h, null),
                    O(s, _),
                    O(s, M),
                    D && D.m(M, null),
                    O(M, S),
                    W && W.m(M, null),
                    O(M, C),
                    F && F.m(M, null),
                    O(M, L),
                    G && G.m(M, null),
                    O(M, E),
                    H && H.m(M, null),
                    O(o, P),
                    V && V.m(o, null),
                    (T = !0),
                    R || ((B = [ee(i, "click", e[6]), ee(c, "click", e[7])]), (R = !0));
            },
            p(e, t) {
                const i = {};
                1 & t && (i.src = lt(e[0].customer?.avatar, { width: 160 }) ?? ""),
                    1 & t && (i.alt = e[0].customer?.name),
                    g.$set(i),
                    (!T || 1 & t) && v !== (v = e[0].customer?.name + "") && ce(y, v),
                    e[0].integration
                        ? U
                            ? (U.p(e, t), 1 & t && Ve(U, 1))
                            : ((U = Va(e)), U.c(), Ve(U, 1), U.m(w, null))
                        : U &&
                          (Ke(),
                          Ye(U, 1, 1, () => {
                              U = null;
                          }),
                          Ze()),
                    1 & t && (k = _n(e[0])),
                    k ? (I ? I.p(e, t) : ((I = Ya(e)), I.c(), I.m(b, null))) : I && (I.d(1), (I = null)),
                    e[0].customer?.company_logo
                        ? N
                            ? N.p(e, t)
                            : ((N = Xa(e)), N.c(), N.m(h, null))
                        : N && (N.d(1), (N = null)),
                    e[0].rating
                        ? D
                            ? (D.p(e, t), 1 & t && Ve(D, 1))
                            : ((D = qa(e)), D.c(), Ve(D, 1), D.m(M, S))
                        : D &&
                          (Ke(),
                          Ye(D, 1, 1, () => {
                              D = null;
                          }),
                          Ze()),
                    e[0].title ? (W ? W.p(e, t) : ((W = Qa(e)), W.c(), W.m(M, C))) : W && (W.d(1), (W = null)),
                    e[0].html ? (F ? F.p(e, t) : ((F = Ja(e)), F.c(), F.m(M, L))) : F && (F.d(1), (F = null)),
                    "video" == e[0].type && e[0].media_asset
                        ? G
                            ? (G.p(e, t), 1 & t && Ve(G, 1))
                            : ((G = eo(e)), G.c(), Ve(G, 1), G.m(M, E))
                        : G &&
                          (Ke(),
                          Ye(G, 1, 1, () => {
                              G = null;
                          }),
                          Ze()),
                    e[2] ? (H ? H.p(e, t) : ((H = ao(e)), H.c(), H.m(M, null))) : H && (H.d(1), (H = null)),
                    e[5]
                        ? V
                            ? (V.p(e, t), 32 & t && Ve(V, 1))
                            : ((V = oo(e)), V.c(), Ve(V, 1), V.m(o, null))
                        : V &&
                          (Ke(),
                          Ye(V, 1, 1, () => {
                              V = null;
                          }),
                          Ze());
            },
            i(e) {
                T ||
                    (Te(() => {
                        T && (n || (n = qe(i, Pn, { duration: 100 }, !0)), n.run(1));
                    }),
                    Ve(d.$$.fragment, e),
                    Ve(g.$$.fragment, e),
                    Ve(U),
                    Ve(D),
                    Ve(G),
                    Ve(V),
                    Te(() => {
                        T && (z || (z = qe(o, Tn, { start: 0.9, duration: 300 }, !0)), z.run(1));
                    }),
                    (T = !0));
            },
            o(e) {
                n || (n = qe(i, Pn, { duration: 100 }, !1)),
                    n.run(0),
                    Ye(d.$$.fragment, e),
                    Ye(g.$$.fragment, e),
                    Ye(U),
                    Ye(D),
                    Ye(G),
                    Ye(V),
                    z || (z = qe(o, Tn, { start: 0.9, duration: 300 }, !1)),
                    z.run(0),
                    (T = !1);
            },
            d(e) {
                e && Z(t),
                    e && n && n.end(),
                    nt(d),
                    nt(g),
                    U && U.d(),
                    I && I.d(),
                    N && N.d(),
                    D && D.d(),
                    W && W.d(),
                    F && F.d(),
                    G && G.d(),
                    H && H.d(),
                    V && V.d(),
                    e && z && z.end(),
                    (R = !1),
                    j(B);
            },
        };
    }
    function Va(e) {
        let t, i, n;
        return (
            (i = new xn({ props: { integration: e[0].integration, size: 18 } })),
            {
                c() {
                    (t = Y("div")),
                        tt(i.$$.fragment),
                        ie(t, "class", "rounded-full"),
                        de(t, "background-color", "inherit");
                },
                m(e, a) {
                    K(e, t, a), it(i, t, null), (n = !0);
                },
                p(e, t) {
                    const n = {};
                    1 & t && (n.integration = e[0].integration), i.$set(n);
                },
                i(e) {
                    n || (Ve(i.$$.fragment, e), (n = !0));
                },
                o(e) {
                    Ye(i.$$.fragment, e), (n = !1);
                },
                d(e) {
                    e && Z(t), nt(i);
                },
            }
        );
    }
    function Ya(e) {
        let t,
            i = _n(e[0]) + "",
            n;
        return {
            c() {
                (t = Y("div")),
                    (n = q(i)),
                    ie(t, "class", "truncate text-base"),
                    de(t, "color", "var(--clr-popupText)"),
                    de(t, "opacity", "0.5");
            },
            m(e, i) {
                K(e, t, i), O(t, n);
            },
            p(e, t) {
                1 & t && i !== (i = _n(e[0]) + "") && ce(n, i);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function Xa(e) {
        let t, i, n;
        return {
            c() {
                (t = Y("div")),
                    (i = Y("img")),
                    $(i.src, (n = lt(e[0].customer?.company_logo, { width: 300 }))) || ie(i, "src", n),
                    ie(i, "alt", ""),
                    ie(i, "class", "max-h-12 max-w-[100px] object-contain"),
                    ie(t, "class", "flex-none");
            },
            m(e, n) {
                K(e, t, n), O(t, i);
            },
            p(e, t) {
                1 & t && !$(i.src, (n = lt(e[0].customer?.company_logo, { width: 300 }))) && ie(i, "src", n);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function qa(e) {
        let t, i;
        return (
            (t = new Ft({ props: { style: "display: flex;", rating: e[0].rating, size: 24 } })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    1 & i && (n.rating = e[0].rating), t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function Qa(e) {
        let t,
            i,
            n = e[0].title + "",
            a;
        return {
            c() {
                (t = Y("div")),
                    (i = Y("h3")),
                    (a = q(n)),
                    ie(i, "class", "text-lg font-medium tracking-tight sm:text-xl"),
                    de(i, "color", "var(--clr-popupText)"),
                    ie(t, "class", "mt-2");
            },
            m(e, n) {
                K(e, t, n), O(t, i), O(i, a);
            },
            p(e, t) {
                1 & t && n !== (n = e[0].title + "") && ce(a, n);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function Ja(e) {
        let t,
            i = (e[0].html ?? e[0].text ?? "") + "";
        return {
            c() {
                (t = Y("div")),
                    ie(t, "class", "my-2 whitespace-pre-line text-base"),
                    de(t, "color", "var(--clr-popupText)");
            },
            m(e, n) {
                K(e, t, n), (t.innerHTML = i);
            },
            p(e, n) {
                1 & n && i !== (i = (e[0].html ?? e[0].text ?? "") + "") && (t.innerHTML = i);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function eo(e) {
        let t, i, n, a, o;
        i = new Ha({ props: { review: e[0], widgetId: e[1] } });
        let r = e[0].media_asset.captions?.transcript && to(e);
        return {
            c() {
                (t = Y("div")),
                    tt(i.$$.fragment),
                    (n = Q()),
                    r && r.c(),
                    (a = J()),
                    ie(t, "class", "my-2 overflow-hidden rounded-md bg-black");
            },
            m(e, s) {
                K(e, t, s), it(i, t, null), K(e, n, s), r && r.m(e, s), K(e, a, s), (o = !0);
            },
            p(e, t) {
                const n = {};
                1 & t && (n.review = e[0]),
                    2 & t && (n.widgetId = e[1]),
                    i.$set(n),
                    e[0].media_asset.captions?.transcript
                        ? r
                            ? (r.p(e, t), 1 & t && Ve(r, 1))
                            : ((r = to(e)), r.c(), Ve(r, 1), r.m(a.parentNode, a))
                        : r &&
                          (Ke(),
                          Ye(r, 1, 1, () => {
                              r = null;
                          }),
                          Ze());
            },
            i(e) {
                o || (Ve(i.$$.fragment, e), Ve(r), (o = !0));
            },
            o(e) {
                Ye(i.$$.fragment, e), Ye(r), (o = !1);
            },
            d(e) {
                e && (Z(t), Z(n), Z(a)), nt(i), r && r.d(e);
            },
        };
    }
    function to(e) {
        let t, i, n;
        return (
            (i = new Yn({
                props: {
                    maxLines: 5,
                    $$slots: {
                        label: [no, ({ text: e }) => ({ 9: e }), ({ text: e }) => (e ? 512 : 0)],
                        default: [io],
                    },
                    $$scope: { ctx: e },
                },
            })),
            {
                c() {
                    (t = Y("div")), tt(i.$$.fragment), ie(t, "class", "mt-2");
                },
                m(e, a) {
                    K(e, t, a), it(i, t, null), (n = !0);
                },
                p(e, t) {
                    const n = {};
                    1537 & t && (n.$$scope = { dirty: t, ctx: e }), i.$set(n);
                },
                i(e) {
                    n || (Ve(i.$$.fragment, e), (n = !0));
                },
                o(e) {
                    Ye(i.$$.fragment, e), (n = !1);
                },
                d(e) {
                    e && Z(t), nt(i);
                },
            }
        );
    }
    function io(e) {
        let t,
            i,
            n = e[0].media_asset.captions.transcript + "",
            a,
            o;
        return {
            c() {
                (t = Y("p")),
                    (i = Y("span")),
                    (i.textContent = "â€œ"),
                    (a = q(n)),
                    (o = Y("span")),
                    (o.textContent = "â€"),
                    ie(i, "class", "text-xl opacity-50"),
                    ie(o, "class", "text-xl opacity-50"),
                    ie(t, "class", "mt-2 text-base"),
                    de(t, "color", "var(--clr-popupText)");
            },
            m(e, n) {
                K(e, t, n), O(t, i), O(t, a), O(t, o);
            },
            p(e, t) {
                1 & t && n !== (n = e[0].media_asset.captions.transcript + "") && ce(a, n);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function no(e) {
        let t,
            i = e[9] + "",
            n;
        return {
            c() {
                (t = Y("span")),
                    (n = q(i)),
                    ie(t, "slot", "label"),
                    ie(t, "class", "text-base"),
                    de(t, "color", "var(--clr-primary)");
            },
            m(e, i) {
                K(e, t, i), O(t, n);
            },
            p(e, t) {
                512 & t && i !== (i = e[9] + "") && ce(n, i);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function ao(e) {
        let t, i, n, a;
        return {
            c() {
                (t = Y("a")),
                    (i = q(e[2])),
                    ie(t, "href", e[3]),
                    ie(t, "target", "_blank"),
                    ie(
                        t,
                        "class",
                        "mt-2 rounded-md px-4 py-2.5 text-center text-base font-medium duration-200 hover:scale-[1.02] hover:shadow-xl"
                    ),
                    de(t, "background-color", "var(--clr-ctaBackground)"),
                    de(t, "color", "var(--clr-ctaText)");
            },
            m(o, r) {
                K(o, t, r), O(t, i), n || ((a = ee(t, "click", e[8])), (n = !0));
            },
            p(e, n) {
                4 & n && ce(i, e[2]), 8 & n && ie(t, "href", e[3]);
            },
            d(e) {
                e && Z(t), (n = !1), a();
            },
        };
    }
    function oo(e) {
        let t, i, n;
        return (
            (i = new sa({ props: { design: e[4] } })),
            {
                c() {
                    (t = Y("div")), tt(i.$$.fragment), ie(t, "class", "mx-auto mt-4 w-full max-w-lg");
                },
                m(e, a) {
                    K(e, t, a), it(i, t, null), (n = !0);
                },
                p(e, t) {
                    const n = {};
                    16 & t && (n.design = e[4]), i.$set(n);
                },
                i(e) {
                    n || (Ve(i.$$.fragment, e), (n = !0));
                },
                o(e) {
                    Ye(i.$$.fragment, e), (n = !1);
                },
                d(e) {
                    e && Z(t), nt(i);
                },
            }
        );
    }
    function ro(e) {
        let t,
            i,
            n = e[0] && Za(e);
        return {
            c() {
                n && n.c(), (t = J());
            },
            m(e, a) {
                n && n.m(e, a), K(e, t, a), (i = !0);
            },
            p(e, [i]) {
                e[0]
                    ? n
                        ? (n.p(e, i), 1 & i && Ve(n, 1))
                        : ((n = Za(e)), n.c(), Ve(n, 1), n.m(t.parentNode, t))
                    : n &&
                      (Ke(),
                      Ye(n, 1, 1, () => {
                          n = null;
                      }),
                      Ze());
            },
            i(e) {
                i || (Ve(n), (i = !0));
            },
            o(e) {
                Ye(n), (i = !1);
            },
            d(e) {
                e && Z(t), n && n.d(e);
            },
        };
    }
    function so(e, t, i) {
        let { review: n } = t,
            { widgetId: a } = t,
            { ctaText: o } = t,
            { ctaUrl: r } = t,
            { design: s } = t,
            { showAttribution: l } = t;
        const c = () => i(0, (n = void 0)),
            d = () => i(0, (n = void 0)),
            u = () => {
                i(0, (n = void 0));
            };
        return (
            (e.$$set = (e) => {
                "review" in e && i(0, (n = e.review)),
                    "widgetId" in e && i(1, (a = e.widgetId)),
                    "ctaText" in e && i(2, (o = e.ctaText)),
                    "ctaUrl" in e && i(3, (r = e.ctaUrl)),
                    "design" in e && i(4, (s = e.design)),
                    "showAttribution" in e && i(5, (l = e.showAttribution));
            }),
            [n, a, o, r, s, l, c, d, u]
        );
    }
    class lo extends rt {
        constructor(e) {
            super(),
                ot(
                    this,
                    e,
                    so,
                    ro,
                    A,
                    { review: 0, widgetId: 1, ctaText: 2, ctaUrl: 3, design: 4, showAttribution: 5 },
                    Ka
                );
        }
    }
    function co(e) {
        const t =
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif';
        return e ? e + ", " + t : t;
    }
    const uo = (e) => {
        var t, i;
        const n = [];
        return (
            n.push(
                `--clr-highlight: ${null !== (i = null === (t = e.colors) || void 0 === t ? void 0 : t.highlight) && void 0 !== i ? i : $t}`
            ),
            n
        );
    };
    function po(e, t) {
        const i = t.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*"),
            n = new RegExp(`^${i}$`);
        return n.test(e);
    }
    const mo = (e) => {
        const { targeting: t, onActive: i, onInactive: n } = e,
            a = kn();
        if (!t) return i(), () => {};
        const o = t.hideOnMobile || !1;
        if (o && a) return n(), () => {};
        const r = () => {
            const e = window.location.pathname,
                a = window.location.host,
                o = `${a}${e}`,
                r = t.includePages || ["*"],
                s = t.excludePages || [],
                l = r.some(
                    (e) => (e.startsWith("/") && (e = `*${e}`), e.includes("://") && (e = e.split("://")[1]), po(o, e))
                ),
                c = s.some(
                    (e) => (e.startsWith("/") && (e = `*${e}`), e.includes("://") && (e = e.split("://")[1]), po(o, e))
                );
            l && !c ? i() : n();
        };
        function s(e) {
            Proxy &&
                (window.history.pushState = new Proxy(window.history.pushState, {
                    apply: (t, i, n) => {
                        t.apply(i, n), e();
                    },
                }));
        }
        return t.enablePageTargeting
            ? (window.addEventListener("popstate", r),
              window.addEventListener("pushState", r),
              s(r),
              r(),
              () => {
                  window.removeEventListener("popstate", r), window.removeEventListener("pushState", r);
              })
            : (i(), () => {});
    };
    function go(e) {
        W(
            e,
            "svelte-63gol1",
            ".sj-toast mark{border-radius:0.25rem /* 6px */;background-color:var(--clr-highlight);padding-left:0.25rem /* 4px */;padding-right:0.25rem /* 4px */;color:inherit}"
        );
    }
    function fo(e) {
        let t = e[3],
            i,
            n,
            a = $o(e);
        return {
            c() {
                a.c(), (i = J());
            },
            m(e, t) {
                a.m(e, t), K(e, i, t), (n = !0);
            },
            p(e, n) {
                8 & n && A(t, (t = e[3]))
                    ? (Ke(), Ye(a, 1, 1, h), Ze(), (a = $o(e)), a.c(), Ve(a, 1), a.m(i.parentNode, i))
                    : a.p(e, n);
            },
            i(e) {
                n || (Ve(a), (n = !0));
            },
            o(e) {
                Ye(a), (n = !1);
            },
            d(e) {
                e && Z(i), a.d(e);
            },
        };
    }
    function ho(e) {
        let t, i, n, a;
        const o = [wo, bo],
            r = [];
        function s(e, t) {
            return e[8].videoAnimatedThumbnail ? 0 : 1;
        }
        return (
            (i = s(e)),
            (n = r[i] = o[i](e)),
            {
                c() {
                    (t = Y("div")),
                        n.c(),
                        ie(t, "class", "relative w-[110px] flex-none overflow-hidden rounded-l-2xl object-cover");
                },
                m(e, n) {
                    K(e, t, n), r[i].m(t, null), (a = !0);
                },
                p(e, a) {
                    let l = i;
                    (i = s(e)),
                        i === l
                            ? r[i].p(e, a)
                            : (Ke(),
                              Ye(r[l], 1, 1, () => {
                                  r[l] = null;
                              }),
                              Ze(),
                              (n = r[i]),
                              n ? n.p(e, a) : ((n = r[i] = o[i](e)), n.c()),
                              Ve(n, 1),
                              n.m(t, null));
                },
                i(e) {
                    a || (Ve(n), (a = !0));
                },
                o(e) {
                    Ye(n), (a = !1);
                },
                d(e) {
                    e && Z(t), r[i].d();
                },
            }
        );
    }
    function bo(e) {
        let t, i;
        return (
            (t = new xt({
                props: {
                    src: lt(e[8].avatar, { width: 160 }) ?? "",
                    alt: "",
                    containerClass: "w-full h-full bg-gray-100 text-gray-300",
                    class: "h-full w-full object-cover",
                },
            })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    256 & i && (n.src = lt(e[8].avatar, { width: 160 }) ?? ""), t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function wo(e) {
        let t, i, n, a, o, r;
        return (
            (t = new xt({
                props: {
                    src: lt(e[8].videoAnimatedThumbnail, { width: 250 }) ?? "",
                    alt: "",
                    containerClass: "bg-gray-200 w-full text-gray-500 h-full object-cover",
                    class: "h-full w-full  object-cover",
                },
            })),
            (o = new gt({ props: { data: Qt, size: 14, fill: "currentColor" } })),
            {
                c() {
                    tt(t.$$.fragment),
                        (i = Q()),
                        (n = Y("div")),
                        (a = Y("div")),
                        tt(o.$$.fragment),
                        ie(a, "class", "rounded-full p-2 backdrop-blur-md"),
                        de(a, "background-color", "var(--clr-background)"),
                        de(a, "opacity", "0.2"),
                        ie(n, "class", "absolute inset-0 flex items-end justify-end p-2"),
                        de(n, "color", "var(--clr-text)");
                },
                m(e, s) {
                    it(t, e, s), K(e, i, s), K(e, n, s), O(n, a), it(o, a, null), (r = !0);
                },
                p(e, i) {
                    const n = {};
                    256 & i && (n.src = lt(e[8].videoAnimatedThumbnail, { width: 250 }) ?? ""), t.$set(n);
                },
                i(e) {
                    r || (Ve(t.$$.fragment, e), Ve(o.$$.fragment, e), (r = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), Ye(o.$$.fragment, e), (r = !1);
                },
                d(e) {
                    e && (Z(i), Z(n)), nt(t, e), nt(o);
                },
            }
        );
    }
    function vo(e) {
        let t,
            i,
            n = (e[1].showAvatars ?? !0) && ho(e);
        return {
            c() {
                n && n.c(), (t = J());
            },
            m(e, a) {
                n && n.m(e, a), K(e, t, a), (i = !0);
            },
            p(e, i) {
                (e[1].showAvatars ?? 1)
                    ? n
                        ? (n.p(e, i), 2 & i && Ve(n, 1))
                        : ((n = ho(e)), n.c(), Ve(n, 1), n.m(t.parentNode, t))
                    : n &&
                      (Ke(),
                      Ye(n, 1, 1, () => {
                          n = null;
                      }),
                      Ze());
            },
            i(e) {
                i || (Ve(n), (i = !0));
            },
            o(e) {
                Ye(n), (i = !1);
            },
            d(e) {
                e && Z(t), n && n.d(e);
            },
        };
    }
    function yo(e) {
        let t, i;
        return (
            (t = new Ft({
                props: {
                    rating: e[8].rating,
                    size: 16,
                    strokeWidth: e[1].colors.ratingStroke ? 12 : 0,
                    stroke: e[1].colors.ratingStroke ?? "currentColor",
                    color: "var(--clr-rating)",
                },
            })),
            {
                c() {
                    tt(t.$$.fragment);
                },
                m(e, n) {
                    it(t, e, n), (i = !0);
                },
                p(e, i) {
                    const n = {};
                    256 & i && (n.rating = e[8].rating),
                        2 & i && (n.strokeWidth = e[1].colors.ratingStroke ? 12 : 0),
                        2 & i && (n.stroke = e[1].colors.ratingStroke ?? "currentColor"),
                        t.$set(n);
                },
                i(e) {
                    i || (Ve(t.$$.fragment, e), (i = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), (i = !1);
                },
                d(e) {
                    nt(t, e);
                },
            }
        );
    }
    function jo(e) {
        let t,
            i,
            n = e[8].tagline + "",
            a;
        return {
            c() {
                (t = Y("span")), (i = q("/ ")), (a = q(n)), ie(t, "class", "");
            },
            m(e, n) {
                K(e, t, n), O(t, i), O(t, a);
            },
            p(e, t) {
                256 & t && n !== (n = e[8].tagline + "") && ce(a, n);
            },
            d(e) {
                e && Z(t);
            },
        };
    }
    function xo(e) {
        let t, i, n;
        return (
            (i = new xn({ props: { integration: e[4].integration, size: 12 } })),
            {
                c() {
                    (t = Y("div")),
                        tt(i.$$.fragment),
                        ie(t, "class", "rounded-full"),
                        de(t, "background-color", "var(--clr-background)");
                },
                m(e, a) {
                    K(e, t, a), it(i, t, null), (n = !0);
                },
                p(e, t) {
                    const n = {};
                    16 & t && (n.integration = e[4].integration), i.$set(n);
                },
                i(e) {
                    n || (Ve(i.$$.fragment, e), (n = !0));
                },
                o(e) {
                    Ye(i.$$.fragment, e), (n = !1);
                },
                d(e) {
                    e && Z(t), nt(i);
                },
            }
        );
    }
    function Ao(e) {
        let t, i, n, a, o;
        return (
            (i = new sa({
                props: { justify: "end", design: e[1], textOnly: !0, $$slots: { default: [ko] }, $$scope: { ctx: e } },
            })),
            {
                c() {
                    (t = Y("div")), tt(i.$$.fragment), ie(t, "class", "-mt-1");
                },
                m(r, s) {
                    K(r, t, s), it(i, t, null), (n = !0), a || ((o = ee(t, "click", te(e[13]))), (a = !0));
                },
                p(e, t) {
                    const n = {};
                    2 & t && (n.design = e[1]), 8388608 & t && (n.$$scope = { dirty: t, ctx: e }), i.$set(n);
                },
                i(e) {
                    n || (Ve(i.$$.fragment, e), (n = !0));
                },
                o(e) {
                    Ye(i.$$.fragment, e), (n = !1);
                },
                d(e) {
                    e && Z(t), nt(i), (a = !1), o();
                },
            }
        );
    }
    function ko(e) {
        let t;
        return {
            c() {
                (t = Y("div")),
                    (t.textContent = "Powered by Senja"),
                    ie(t, "class", "flex items-center gap-1 text-[10px] leading-none opacity-40");
            },
            m(e, i) {
                K(e, t, i);
            },
            p: h,
            d(e) {
                e && Z(t);
            },
        };
    }
    function $o(e) {
        let t,
            i,
            n,
            a = e[3],
            o,
            r,
            s,
            l,
            c = e[8].text + "",
            d,
            u,
            p,
            m,
            g = e[8].customerName + "",
            f,
            b,
            w,
            v,
            y,
            x,
            k,
            $,
            _,
            M,
            S,
            C,
            L,
            E = vo(e),
            P = e[8].rating && yo(e),
            z = e[8].tagline && jo(e),
            T = e[4].integration && xo(e),
            R = e[2] && Ao(e);
        return (
            ($ = new gt({ props: { data: Ht, size: 14 } })),
            {
                c() {
                    (t = Y("div")),
                        (i = Y("button")),
                        (n = Y("div")),
                        E.c(),
                        (o = Q()),
                        (r = Y("div")),
                        P && P.c(),
                        (s = Q()),
                        (l = Y("div")),
                        (d = Q()),
                        (u = Y("div")),
                        (p = Y("div")),
                        (m = Y("span")),
                        (f = q(g)),
                        (b = Q()),
                        z && z.c(),
                        (w = Q()),
                        T && T.c(),
                        (v = Q()),
                        R && R.c(),
                        (x = Q()),
                        (k = Y("button")),
                        tt($.$$.fragment),
                        ie(l, "class", "line-clamp-3 flex-none text-sm"),
                        ie(m, "class", ""),
                        ie(p, "class", "line-clamp-1 text-xs opacity-60"),
                        ie(u, "class", "line-clamp-1 flex w-full items-center gap-1"),
                        ie(
                            r,
                            "class",
                            (y =
                                "relative flex w-full flex-col justify-center gap-2 whitespace-pre-line " +
                                ((e[1].showAvatars ?? 1) ? "rounded-r-2xl" : "rounded-2xl border-l") +
                                " rounded-r-2xl border-y border-r border-gray-200 px-4 py-3 font-normal")
                        ),
                        ie(n, "class", "flex h-36 items-stretch"),
                        ie(k, "aria-label", "Close"),
                        ie(
                            k,
                            "class",
                            (_ =
                                "absolute grid " +
                                (e[5] ? "opacity-100" : "group-hover:opacity-100 xl:opacity-0") +
                                " -top-2 right-2 w-fit rounded-full border p-2 duration-100 sm:p-1")
                        ),
                        de(k, "background-color", "var(--clr-background)"),
                        ie(i, "aria-label", "See testimonial"),
                        ie(
                            i,
                            "class",
                            "group pointer-events-auto relative z-[999999] h-36 w-full max-w-[420px] origin-bottom rounded-2xl border-none text-left shadow-xl duration-200 sm:hover:scale-[1.02]"
                        ),
                        de(i, "background-color", "var(--clr-background)"),
                        de(i, "color", "var(--clr-text)"),
                        ie(
                            t,
                            "class",
                            Ln(
                                "sj-toast-popup items-start",
                                "pointer-events-none fixed inset-x-2 bottom-8 z-[999999] flex flex-col sm:inset-x-8"
                            )
                        );
                },
                m(a, g) {
                    K(a, t, g),
                        O(t, i),
                        O(i, n),
                        E.m(n, null),
                        O(n, o),
                        O(n, r),
                        P && P.m(r, null),
                        O(r, s),
                        O(r, l),
                        (l.innerHTML = c),
                        O(r, d),
                        O(r, u),
                        O(u, p),
                        O(p, m),
                        O(m, f),
                        O(p, b),
                        z && z.m(p, null),
                        O(u, w),
                        T && T.m(u, null),
                        O(r, v),
                        R && R.m(r, null),
                        O(i, x),
                        O(i, k),
                        it($, k, null),
                        (S = !0),
                        C || ((L = [ee(k, "click", te(e[14])), ee(i, "click", e[15])]), (C = !0));
                },
                p(e, t) {
                    8 & t && A(a, (a = e[3]))
                        ? (Ke(), Ye(E, 1, 1, h), Ze(), (E = vo(e)), E.c(), Ve(E, 1), E.m(n, o))
                        : E.p(e, t),
                        e[8].rating
                            ? P
                                ? (P.p(e, t), 256 & t && Ve(P, 1))
                                : ((P = yo(e)), P.c(), Ve(P, 1), P.m(r, s))
                            : P &&
                              (Ke(),
                              Ye(P, 1, 1, () => {
                                  P = null;
                              }),
                              Ze()),
                        (!S || 256 & t) && c !== (c = e[8].text + "") && (l.innerHTML = c),
                        (!S || 256 & t) && g !== (g = e[8].customerName + "") && ce(f, g),
                        e[8].tagline ? (z ? z.p(e, t) : ((z = jo(e)), z.c(), z.m(p, null))) : z && (z.d(1), (z = null)),
                        e[4].integration
                            ? T
                                ? (T.p(e, t), 16 & t && Ve(T, 1))
                                : ((T = xo(e)), T.c(), Ve(T, 1), T.m(u, null))
                            : T &&
                              (Ke(),
                              Ye(T, 1, 1, () => {
                                  T = null;
                              }),
                              Ze()),
                        e[2]
                            ? R
                                ? (R.p(e, t), 4 & t && Ve(R, 1))
                                : ((R = Ao(e)), R.c(), Ve(R, 1), R.m(r, null))
                            : R &&
                              (Ke(),
                              Ye(R, 1, 1, () => {
                                  R = null;
                              }),
                              Ze()),
                        (!S ||
                            (2 & t &&
                                y !==
                                    (y =
                                        "relative flex w-full flex-col justify-center gap-2 whitespace-pre-line " +
                                        ((e[1].showAvatars ?? 1) ? "rounded-r-2xl" : "rounded-2xl border-l") +
                                        " rounded-r-2xl border-y border-r border-gray-200 px-4 py-3 font-normal"))) &&
                            ie(r, "class", y),
                        (!S ||
                            (32 & t &&
                                _ !==
                                    (_ =
                                        "absolute grid " +
                                        (e[5] ? "opacity-100" : "group-hover:opacity-100 xl:opacity-0") +
                                        " -top-2 right-2 w-fit rounded-full border p-2 duration-100 sm:p-1"))) &&
                            ie(k, "class", _);
                },
                i(e) {
                    S ||
                        (Ve(E),
                        Ve(P),
                        Ve(T),
                        Ve(R),
                        Ve($.$$.fragment, e),
                        Te(() => {
                            S && (M || (M = qe(t, zn, { y: 20, duration: 300 }, !0)), M.run(1));
                        }),
                        (S = !0));
                },
                o(e) {
                    Ye(E),
                        Ye(P),
                        Ye(T),
                        Ye(R),
                        Ye($.$$.fragment, e),
                        M || (M = qe(t, zn, { y: 20, duration: 300 }, !1)),
                        M.run(0),
                        (S = !1);
                },
                d(e) {
                    e && Z(t),
                        E.d(e),
                        P && P.d(),
                        z && z.d(),
                        T && T.d(),
                        R && R.d(),
                        nt($),
                        e && M && M.end(),
                        (C = !1),
                        j(L);
                },
            }
        );
    }
    function _o(e) {
        let t, i, n, a, o, r, s, l;
        t = new Un({ props: { font: e[1].font } });
        let c = e[6] && fo(e);
        function d(t) {
            e[16](t);
        }
        let u = { showAttribution: e[2], design: e[1], ctaText: e[1].ctaText, ctaUrl: e[1].ctaUrl, widgetId: e[0].id };
        return (
            void 0 !== e[7] && (u.review = e[7]),
            (o = new lo({ props: u })),
            Me.push(() => et(o, "review", d)),
            {
                c() {
                    tt(t.$$.fragment),
                        (i = Q()),
                        (n = Y("div")),
                        c && c.c(),
                        (a = Q()),
                        tt(o.$$.fragment),
                        ie(n, "style", (s = e[9](e[1]))),
                        ie(n, "class", "sj-toast"),
                        de(n, "font-family", "var(--font)");
                },
                m(e, r) {
                    it(t, e, r), K(e, i, r), K(e, n, r), c && c.m(n, null), O(n, a), it(o, n, null), (l = !0);
                },
                p(e, [i]) {
                    const d = {};
                    2 & i && (d.font = e[1].font),
                        t.$set(d),
                        e[6]
                            ? c
                                ? (c.p(e, i), 64 & i && Ve(c, 1))
                                : ((c = fo(e)), c.c(), Ve(c, 1), c.m(n, a))
                            : c &&
                              (Ke(),
                              Ye(c, 1, 1, () => {
                                  c = null;
                              }),
                              Ze());
                    const u = {};
                    4 & i && (u.showAttribution = e[2]),
                        2 & i && (u.design = e[1]),
                        2 & i && (u.ctaText = e[1].ctaText),
                        2 & i && (u.ctaUrl = e[1].ctaUrl),
                        1 & i && (u.widgetId = e[0].id),
                        !r && 128 & i && ((r = !0), (u.review = e[7]), Re(() => (r = !1))),
                        o.$set(u),
                        (!l || (2 & i && s !== (s = e[9](e[1])))) && ie(n, "style", s);
                    const p = 2 & i;
                    p && de(n, "font-family", "var(--font)");
                },
                i(e) {
                    l || (Ve(t.$$.fragment, e), Ve(c), Ve(o.$$.fragment, e), (l = !0));
                },
                o(e) {
                    Ye(t.$$.fragment, e), Ye(c), Ye(o.$$.fragment, e), (l = !1);
                },
                d(e) {
                    e && (Z(i), Z(n)), nt(t, e), c && c.d(), nt(o);
                },
            }
        );
    }
    function Mo(e, t, i) {
        let n,
            a,
            { widget: o } = t,
            { design: r } = t,
            { reviews: s } = t,
            { showAttribution: l = !1 } = t,
            c = !1;
        function d(e) {
            let t = [];
            const i = e.colors;
            return (
                t.push(`--clr-primary: ${i.primary ?? "#8a5cf6"}`),
                t.push(`--clr-text: ${i.text ?? At}`),
                t.push(`--clr-popupText: ${i.popupText ?? At}`),
                t.push(`--clr-ctaText: ${i.ctaText ?? "#fff"}`),
                t.push(`--clr-background: ${i.background ?? "#fff"}`),
                t.push(`--clr-popupBackground: ${i.popupBackground ?? "#fff"}`),
                t.push(`--clr-ctaBackground: ${i.ctaBackground ?? "#000"}`),
                t.push(`--clr-rating: ${i.rating ?? "#8a5cf6"}`),
                t.push(`--font: ${co(e.font)}`),
                (t = [...t, ...uo(e)]),
                t.join("; ")
            );
        }
        function u(e) {
            let t = e.html ?? "";
            const i = e.customer?.avatar,
                n = e.customer?.name,
                a = _n(e);
            let o = null;
            if ("video" === e.type && ((o = Sn(e, { animated: !0 })), !t.trim().length)) {
                const i = e.media_asset?.captions?.transcript;
                t = i ?? "";
            }
            return { text: t, avatar: i, customerName: n, tagline: a, rating: e.rating, videoAnimatedThumbnail: o };
        }
        let p = 0,
            m = !1,
            g = !1,
            f = !1,
            h = 1e3 * (r.transitionDuration ?? 5),
            b;
        async function w() {
            await new Promise((e) => setTimeout(e, h)),
                m && (p < s.length - 1 ? i(3, p++, p) : i(3, (p = 0))),
                setTimeout(() => {
                    w();
                }, h);
        }
        function v() {
            const e = localStorage.getItem(`senja-toast-closed_${o.id}`);
            if (e) {
                const t = parseInt(e, 10),
                    i = new Date().getTime();
                if (i - t < 3e5) return !0;
            }
            return !1;
        }
        function y() {
            i(6, (m = !1)),
                (f = !0),
                localStorage.setItem(`senja-toast-closed_${o.id}`, new Date().getTime().toString());
        }
        function j(t) {
            $e.call(this, e, t);
        }
        xe(() => {
            if ((i(5, (c = kn())), w(), window.location.search.includes("preview=true"))) i(6, (m = !0));
            else {
                const e = v();
                if (e) return (f = !0), void i(6, (m = !1));
                setTimeout(() => {
                    mo({
                        targeting: o.config.targeting,
                        onActive: () => {
                            f || i(6, (m = !0));
                        },
                        onInactive: () => {
                            i(6, (m = !1)), i(3, (p = 0));
                        },
                    });
                }, 1e3);
            }
        });
        const x = () => {
                y();
            },
            A = () => i(7, (b = n));
        function k(e) {
            (b = e), i(7, b);
        }
        return (
            (e.$$set = (e) => {
                "widget" in e && i(0, (o = e.widget)),
                    "design" in e && i(1, (r = e.design)),
                    "reviews" in e && i(11, (s = e.reviews)),
                    "showAttribution" in e && i(2, (l = e.showAttribution));
            }),
            (e.$$.update = () => {
                2056 & e.$$.dirty && i(4, (n = s[p])), 16 & e.$$.dirty && i(8, (a = u(n))), e.$$.dirty;
            }),
            [o, r, l, p, n, c, m, b, a, d, y, s, g, j, x, A, k]
        );
    }
    class So extends rt {
        constructor(e) {
            super(), ot(this, e, Mo, _o, A, { widget: 0, design: 1, reviews: 11, showAttribution: 2 }, go);
        }
    }
    function Co() {
        p("toast", (e, t) => {
            new So({ target: e, props: t });
        });
    }
    Co();
})();
