System.register(["jimu-core/emotion","jimu-core","jimu-arcgis"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_core__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "jimu-arcgis"
/*!******************************!*\
  !*** external "jimu-arcgis" ***!
  \******************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__;

/***/ },

/***/ "jimu-core"
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ },

/***/ "@emotion/react/jsx-runtime"
/*!************************************!*\
  !*** external "jimu-core/emotion" ***!
  \************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other entry modules.
(() => {
/*!******************************************!*\
  !*** ./jimu-core/lib/set-public-path.ts ***!
  \******************************************/
/**
 * Webpack will replace __webpack_public_path__ with __webpack_require__.p to set the public path dynamically.
 * The reason why we can't set the publicPath in webpack config is: we change the publicPath when download.
 * */
__webpack_require__.p = window.jimuConfig.baseUrl;

})();

// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!**************************************************************************!*\
  !*** ./your-extensions/widgets/outage-map-widget/src/runtime/widget.tsx ***!
  \**************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (/* binding */ Widget)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-arcgis */ "jimu-arcgis");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};



const { useState, useEffect, useRef, useCallback } = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React;
// ── Config ────────────────────────────────────────────────────────────────────
const OUTAGE_URL = 'https://cityworks.pineviewwater.com/Cityworks_PineviewWater/gis/1/1/rest/services/qe/FeatureServer/13';
const VALVES_URL = 'https://services5.arcgis.com/eGcz6v4vGAUxtmgH/arcgis/rest/services/Irrigation/FeatureServer/7';
const ROADS_URL = 'https://services5.arcgis.com/eGcz6v4vGAUxtmgH/arcgis/rest/services/UnitRoads/FeatureServer/0';
// Fallback bbox half-width when no valves available (degrees, ~500 m)
const FALLBACK_HALF = 0.005;
// ── Helpers ───────────────────────────────────────────────────────────────────
// "V12,19,22PgD13" → ["V12PgD13", "V19PgD13", "V22PgD13"]
function parseValveIds(text3) {
    const m = text3.trim().match(/V([\d,\s]+)Pg([A-Za-z0-9]+)/i);
    if (!m)
        return [];
    const page = m[2];
    return m[1].split(',').map(n => n.trim()).filter(Boolean).map(n => `V${n}Pg${page}`);
}
function normalizeRoadToken(t) {
    return t.trim()
        .replace(/\.$/, '') // "Iowa Ave." → "Iowa Ave"
        .replace(/(\d+)([NSEWnsew])$/, '$1 $2') // "1300E" → "1300 E"
        .toUpperCase()
        .replace(/\s+/g, ' ')
        .trim();
}
function isNumericGridRoad(name) {
    return /^\d+\s+[NSEW]$/.test(name);
}
// Parses Text2 into query strategies.
// "/" separates sections; "&" separates subsections; "-" means "to" (cross streets or range).
// "along X" always wins as an explicit road name.
// "1850 N-2025 N & 700 E-850 E" → boundaryRoads (2D area — both N/S and E/W present)
// "4400 S-4200 S" or "800-950 E" → hasNamedSections (single direction range → WO proximity)
// "Madison-Jackson" → hasNamedSections (named → WO proximity)
function parseText2(text2) {
    const explicitRoads = [];
    const boundaryRoads = [];
    let hasNamedSections = false;
    if (!text2)
        return { explicitRoads, boundaryRoads, hasNamedSections };
    for (const section of text2.split('/')) {
        const s = section.trim();
        if (!s)
            continue;
        // "along X" — extract explicit road name, skip rest of section
        const alongRe = /\balong\s+([^\/&,]+)/gi;
        let alongMatch;
        let hasAlong = false;
        while ((alongMatch = alongRe.exec(s)) !== null) {
            const road = normalizeRoadToken(alongMatch[1]);
            if (road.length > 1)
                explicitRoads.push(road);
            hasAlong = true;
        }
        if (hasAlong)
            continue;
        // Collect all tokens across subsections ("&" joins)
        const allTokens = [];
        for (const sub of s.split('&')) {
            const rawParts = sub.trim().split('-').map(normalizeRoadToken).filter(t => t.length > 0);
            if (rawParts.length === 0)
                continue;
            // Expand range shorthand: "800-950 E" → ["800", "950 E"] → ["800 E", "950 E"]
            const lastDir = rawParts[rawParts.length - 1].match(/\s([NSEW])$/);
            const expanded = lastDir
                ? rawParts.map((t, i) => (i < rawParts.length - 1 && /^\d+$/.test(t)) ? `${t} ${lastDir[1]}` : t)
                : rawParts;
            allTokens.push(...expanded);
        }
        if (allTokens.length === 0)
            continue;
        if (allTokens.every(t => isNumericGridRoad(t))) {
            const hasNS = allTokens.some(t => /\d+\s+[NS]$/.test(t));
            const hasEW = allTokens.some(t => /\d+\s+[EW]$/.test(t));
            if (hasNS && hasEW) {
                // True 2D area — highlight all 4 boundary roads
                allTokens.forEach(t => { if (!boundaryRoads.includes(t))
                    boundaryRoads.push(t); });
            }
            else {
                // Single-direction range ("4400 S-4200 S") — WO proximity for the cross road
                hasNamedSections = true;
            }
        }
        else {
            // Named cross streets ("Madison-Jackson") — WO proximity
            hasNamedSections = true;
        }
    }
    return {
        explicitRoads: [...new Set(explicitRoads)],
        boundaryRoads: [...new Set(boundaryRoads)],
        hasNamedSections
    };
}
// ── Widget ────────────────────────────────────────────────────────────────────
function Widget(props) {
    const mapWidgetId = jimu_core__WEBPACK_IMPORTED_MODULE_1__.ReactRedux.useSelector((state) => {
        var _a;
        const widgets = (_a = state.appConfig) === null || _a === void 0 ? void 0 : _a.widgets;
        if (!widgets)
            return undefined;
        return Object.keys(widgets).find(id => widgets[id].uri === 'widgets/arcgis/arcgis-map/');
    });
    const [outages, setOutages] = useState([]);
    const [selected, setSelected] = useState(null);
    const [filter, setFilter] = useState('ALL');
    const [roadStatus, setRoadStatus] = useState('');
    const [loading, setLoading] = useState(true);
    const [apiModules, setApiModules] = useState(null);
    const [jimuMapView, setJimuMapView] = useState(null);
    const jimuMapViewRef = useRef(null);
    const graphicsLayerRef = useRef(null);
    // ── Load ArcGIS modules once ────────────────────────────────────────────────
    useEffect(() => {
        (0,jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.loadArcGISJSAPIModules)([
            'esri/layers/GraphicsLayer',
            'esri/Graphic',
            'esri/symbols/SimpleLineSymbol'
        ]).then(([GraphicsLayer, Graphic, SimpleLineSymbol]) => {
            setApiModules({ GraphicsLayer, Graphic, SimpleLineSymbol });
        });
    }, []);
    // ── Fetch outages ───────────────────────────────────────────────────────────
    useEffect(() => {
        const fields = 'WorkOrderId,Description,Text2,Text3,WOAddress,StatusCode,OBJECTID';
        fetch(`${OUTAGE_URL}/query?where=1%3D1&outFields=${fields}&returnGeometry=true&outSR=4326&f=json`)
            .then(r => r.json())
            .then(data => {
            if (!data.features)
                return;
            const parsed = data.features.map((f) => {
                var _a, _b, _c, _d;
                const a = f.attributes;
                return {
                    objectId: a.OBJECTID,
                    workOrderId: a.WorkOrderId,
                    description: a.Description || '',
                    text2: a.Text2 || '',
                    text3: a.Text3 || '',
                    address: a.WOAddress || '',
                    status: a.StatusCode || '',
                    lon: (_b = (_a = f.geometry) === null || _a === void 0 ? void 0 : _a.x) !== null && _b !== void 0 ? _b : null,
                    lat: (_d = (_c = f.geometry) === null || _c === void 0 ? void 0 : _c.y) !== null && _d !== void 0 ? _d : null
                };
            });
            setOutages(parsed);
            setLoading(false);
        })
            .catch(() => setLoading(false));
    }, []);
    // ── Add graphics layer when map view AND modules are both ready ─────────────
    useEffect(() => {
        if (!jimuMapView || !apiModules)
            return;
        const { GraphicsLayer } = apiModules;
        if (graphicsLayerRef.current) {
            try {
                jimuMapView.view.map.remove(graphicsLayerRef.current);
            }
            catch (_) { }
        }
        const gl = new GraphicsLayer({ id: 'outage-roads', title: 'Affected Roads' });
        jimuMapView.view.map.add(gl);
        graphicsLayerRef.current = gl;
    }, [jimuMapView, apiModules]);
    const onActiveViewChange = useCallback((jmv) => {
        jimuMapViewRef.current = jmv;
        setJimuMapView(jmv);
    }, []);
    // ── Click a work order ──────────────────────────────────────────────────────
    function selectOutage(o) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d, _e, _f;
            setSelected(o.objectId);
            const jmv = jimuMapViewRef.current;
            const gl = graphicsLayerRef.current;
            if (!jmv || !gl || !apiModules)
                return;
            const { Graphic, SimpleLineSymbol } = apiModules;
            gl.removeAll();
            setRoadStatus('');
            const hasCoords = o.lat != null && o.lon != null;
            const valveIds = parseValveIds(o.text3);
            if (!hasCoords && valveIds.length === 0) {
                setRoadStatus('Not placed on map and no valve data — open in Cityworks to add a location');
                return;
            }
            // ── 1. Determine geographic search bbox ───────────────────────────────────
            let bbox = null;
            if (valveIds.length > 0) {
                setRoadStatus('Finding valves...');
                try {
                    const whereClause = valveIds.map(id => `ValveID LIKE '%${id}%'`).join(' OR ');
                    const valveParams = {
                        where: whereClause,
                        outFields: 'ValveID',
                        returnGeometry: 'true',
                        outSR: '4326',
                        f: 'json'
                    };
                    if (hasCoords) {
                        Object.assign(valveParams, {
                            geometry: JSON.stringify({ x: o.lon, y: o.lat }),
                            geometryType: 'esriGeometryPoint',
                            inSR: '4326',
                            spatialRel: 'esriSpatialRelIntersects',
                            distance: '1000',
                            units: 'esriSRUnit_Meter'
                        });
                    }
                    const vData = yield fetch(`${VALVES_URL}/query?` + new URLSearchParams(valveParams)).then(r => r.json());
                    const pts = ((_a = vData.features) !== null && _a !== void 0 ? _a : [])
                        .map((f) => f.geometry)
                        .filter((g) => g && g.x != null && g.y != null);
                    if (pts.length > 0) {
                        const xs = pts.map(p => p.x);
                        const ys = pts.map(p => p.y);
                        let xmin = Math.min(...xs), xmax = Math.max(...xs);
                        let ymin = Math.min(...ys), ymax = Math.max(...ys);
                        const MIN_SPAN = 0.001;
                        if (xmax - xmin < MIN_SPAN) {
                            xmin -= MIN_SPAN / 2;
                            xmax += MIN_SPAN / 2;
                        }
                        if (ymax - ymin < MIN_SPAN) {
                            ymin -= MIN_SPAN / 2;
                            ymax += MIN_SPAN / 2;
                        }
                        bbox = { xmin, ymin, xmax, ymax };
                        // Zoom to valve centroid if no WO coords
                        if (!hasCoords) {
                            const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
                            const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
                            jmv.view.goTo({ center: [cx, cy], zoom: 16 });
                        }
                    }
                }
                catch (_) { }
            }
            // Fall back to WO point bbox if valve lookup failed or no valves
            if (!bbox && hasCoords) {
                bbox = {
                    xmin: o.lon - FALLBACK_HALF,
                    ymin: o.lat - FALLBACK_HALF,
                    xmax: o.lon + FALLBACK_HALF,
                    ymax: o.lat + FALLBACK_HALF
                };
            }
            if (!bbox) {
                setRoadStatus('Could not determine outage location');
                return;
            }
            if (hasCoords) {
                jmv.view.goTo({ center: [o.lon, o.lat], zoom: 16 });
            }
            // ── 2. Find roads to highlight ────────────────────────────────────────────
            setRoadStatus('Finding affected roads...');
            try {
                const lineSymbol = new SimpleLineSymbol({ color: [255, 100, 0, 230], width: 6 });
                const seen = new Set();
                let totalDrawn = 0;
                const drawFeats = (feats) => {
                    var _a, _b, _c;
                    for (const feat of feats) {
                        const oid = (_a = feat.attributes) === null || _a === void 0 ? void 0 : _a.OBJECTID;
                        if (oid != null && seen.has(oid))
                            continue;
                        if (oid != null)
                            seen.add(oid);
                        const paths = (_c = (_b = feat.geometry) === null || _b === void 0 ? void 0 : _b.paths) !== null && _c !== void 0 ? _c : [];
                        if (!paths.length)
                            continue;
                        gl.add(new Graphic({
                            geometry: { type: 'polyline', paths, spatialReference: { wkid: 4326 } },
                            symbol: lineSymbol,
                            attributes: feat.attributes
                        }));
                        totalDrawn++;
                    }
                };
                // Bbox-based filter (clips highlights to the affected valve/WO area)
                const bboxParam = {
                    geometry: JSON.stringify(bbox),
                    geometryType: 'esriGeometryEnvelope',
                    inSR: '4326',
                    spatialRel: 'esriSpatialRelIntersects',
                    outFields: 'FULLNAME,OBJECTID',
                    returnGeometry: 'true',
                    outSR: '4326',
                    f: 'json'
                };
                const { explicitRoads, boundaryRoads } = parseText2(o.text2);
                // ── A. Explicit "along X" roads — clip to valve bbox ─────────────────
                if (explicitRoads.length > 0) {
                    const where = explicitRoads.map(n => `FULLNAME LIKE '%${n}%'`).join(' OR ');
                    const data = yield fetch(`${ROADS_URL}/query?` + new URLSearchParams(Object.assign(Object.assign({}, bboxParam), { where })))
                        .then(r => r.json()).catch(() => ({ features: [] }));
                    drawFeats((_b = data.features) !== null && _b !== void 0 ? _b : []);
                }
                // ── B. Area outage boundary roads — query within 1000m of WO ─────────
                if (boundaryRoads.length > 0 && hasCoords) {
                    const where = boundaryRoads.map(n => `FULLNAME LIKE '%${n}%'`).join(' OR ');
                    const data = yield fetch(`${ROADS_URL}/query?` + new URLSearchParams({
                        geometry: JSON.stringify({ x: o.lon, y: o.lat }),
                        geometryType: 'esriGeometryPoint',
                        inSR: '4326',
                        spatialRel: 'esriSpatialRelIntersects',
                        distance: '1000',
                        units: 'esriSRUnit_Meter',
                        where,
                        outFields: 'FULLNAME,OBJECTID',
                        returnGeometry: 'true',
                        outSR: '4326',
                        f: 'json'
                    })).then(r => r.json()).catch(() => ({ features: [] }));
                    drawFeats((_c = data.features) !== null && _c !== void 0 ? _c : []);
                }
                // ── C. WO proximity — always run as reliable baseline ───────────────
                // Finds the road the WO point sits on, then clips it to the valve bbox.
                // Runs unconditionally so we always have something even if FULLNAME
                // format doesn't match what parseText2 constructed from Text2.
                if (hasCoords) {
                    const proximityData = yield fetch(`${ROADS_URL}/query?` + new URLSearchParams({
                        geometry: JSON.stringify({ x: o.lon, y: o.lat }),
                        geometryType: 'esriGeometryPoint',
                        inSR: '4326',
                        spatialRel: 'esriSpatialRelIntersects',
                        distance: '30',
                        units: 'esriSRUnit_Meter',
                        outFields: 'FULLNAME,OBJECTID',
                        returnGeometry: 'true',
                        outSR: '4326',
                        f: 'json'
                    })).then(r => r.json()).catch(() => ({ features: [] }));
                    const proximityFeats = (_d = proximityData.features) !== null && _d !== void 0 ? _d : [];
                    if (proximityFeats.length > 0) {
                        const mainRoadName = (_e = proximityFeats[0].attributes) === null || _e === void 0 ? void 0 : _e.FULLNAME;
                        if (mainRoadName) {
                            const data = yield fetch(`${ROADS_URL}/query?` + new URLSearchParams(Object.assign(Object.assign({}, bboxParam), { where: `FULLNAME = '${mainRoadName.replace(/'/g, "''")}'` }))).then(r => r.json()).catch(() => ({ features: [] }));
                            drawFeats((_f = data.features) !== null && _f !== void 0 ? _f : []);
                        }
                    }
                }
                if (totalDrawn === 0) {
                    setRoadStatus('No roads found in outage area');
                    return;
                }
                const srcParts = [];
                if (explicitRoads.length > 0)
                    srcParts.push(`${explicitRoads.length} explicit road${explicitRoads.length !== 1 ? 's' : ''}`);
                if (boundaryRoads.length > 0)
                    srcParts.push('area boundary');
                if (hasCoords)
                    srcParts.push('WO location');
                setRoadStatus(`${totalDrawn} segment${totalDrawn !== 1 ? 's' : ''} highlighted (${srcParts.join(' + ')})`);
            }
            catch (_) {
                setRoadStatus('Road query failed');
            }
        });
    }
    // ── Reset ─────────────────────────────────────────────────────────────────
    function reset() {
        var _a;
        setSelected(null);
        setRoadStatus('');
        (_a = graphicsLayerRef.current) === null || _a === void 0 ? void 0 : _a.removeAll();
    }
    // ── Render ────────────────────────────────────────────────────────────────
    const filtered = outages.filter(o => filter === 'ALL' || o.status.toUpperCase().includes(filter));
    const openCount = outages.filter(o => o.status.toUpperCase().includes('OPEN')).length;
    const doneCount = outages.filter(o => o.status.toUpperCase().includes('COMPLETE')).length;
    const C = {
        bg: '#1a1a1a',
        panel: '#242424',
        border: '#3a3a3a',
        textPrimary: '#e8e8e8',
        textMuted: '#a0a0a0',
        textDim: '#666',
        selBg: '#1e2e1e',
        selBar: '#52b788',
        badgeOpen: { bg: '#1a2e1a', fg: '#52b788' },
        badgeDone: { bg: '#2a1a1a', fg: '#d07070' },
        tagBg: '#1e2820',
        tagFg: '#7ecfaa',
    };
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', flexDirection: 'column', height: '100%', background: C.bg, color: C.textPrimary, fontFamily: 'Segoe UI, system-ui, sans-serif', overflow: 'hidden' }, children: [mapWidgetId && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.JimuMapViewComponent, { useMapWidgetId: mapWidgetId, onActiveViewChange: onActiveViewChange })), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { background: C.panel, borderBottom: `1px solid ${C.border}`, padding: '9px 12px', display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: C.selBar, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("circle", { cx: "12", cy: "9", r: "2.5" })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { fontSize: 11, fontWeight: 700, color: C.textPrimary, letterSpacing: '0.06em', textTransform: 'uppercase' }, children: "Active Outages" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { marginLeft: 'auto', fontSize: 10, background: C.badgeOpen.bg, color: C.badgeOpen.fg, padding: '2px 7px', borderRadius: 10, border: `1px solid ${C.border}` }, children: [openCount, " Open"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { fontSize: 10, background: C.badgeDone.bg, color: C.badgeDone.fg, padding: '2px 7px', borderRadius: 10, border: `1px solid ${C.border}` }, children: [doneCount, " Done"] }), selected !== null && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { onClick: reset, title: "Clear selection", style: {
                            marginLeft: 4, background: 'none', border: `1px solid ${C.border}`, borderRadius: 6,
                            color: C.textMuted, cursor: 'pointer', fontSize: 10, padding: '2px 8px', lineHeight: 1.4
                        }, children: "\u2715 Reset" }))] }), roadStatus && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { margin: '5px 10px 0', background: C.panel, border: `1px solid ${C.border}`, borderRadius: 6, padding: '4px 10px', fontSize: 11, color: roadStatus.includes('failed') ? '#e07070' : C.textMuted, flexShrink: 0 }, children: roadStatus })), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { display: 'flex', gap: 5, padding: '7px 10px', borderBottom: `1px solid ${C.border}`, background: C.panel, flexShrink: 0 }, children: ['ALL', 'OPEN', 'COMPLETE'].map(f => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { onClick: () => setFilter(f), style: {
                        fontSize: 10, padding: '3px 10px', borderRadius: 10, border: '1px solid',
                        borderColor: filter === f ? C.selBar : C.border,
                        background: filter === f ? C.selBg : 'transparent',
                        color: filter === f ? C.selBar : C.textDim,
                        cursor: 'pointer', fontWeight: filter === f ? 600 : 400, letterSpacing: '0.04em'
                    }, children: f }, f))) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { overflowY: 'auto', flex: 1 }, children: [loading && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { padding: 16, color: C.textDim, fontSize: 12 }, children: "Loading outages..." }), !loading && filtered.length === 0 && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { padding: 16, color: C.textDim, fontSize: 12 }, children: "No work orders." }), filtered.map(o => {
                        const isOpen = o.status.toUpperCase().includes('OPEN');
                        const isSel = selected === o.objectId;
                        const noCoords = !o.lat || !o.lon;
                        return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { onClick: () => { void selectOutage(o); }, style: {
                                padding: '9px 12px', borderBottom: `1px solid ${C.border}`, cursor: 'pointer',
                                background: isSel ? C.selBg : 'transparent',
                                borderLeft: `3px solid ${isSel ? C.selBar : 'transparent'}`,
                                opacity: noCoords && !o.text3 ? 0.5 : 1,
                                transition: 'background 0.1s'
                            }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { fontSize: 9, fontFamily: 'monospace', color: C.textDim }, children: ["WO-", o.workOrderId] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: {
                                                fontSize: 9, padding: '1px 6px', borderRadius: 8,
                                                background: isOpen ? C.badgeOpen.bg : C.badgeDone.bg,
                                                color: isOpen ? C.badgeOpen.fg : C.badgeDone.fg,
                                                border: `1px solid ${C.border}`
                                            }, children: isOpen ? 'OPEN' : 'DONE' }), noCoords && !o.text3 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { fontSize: 9, padding: '1px 6px', borderRadius: 8, background: '#2a2a2a', color: C.textDim, border: `1px solid ${C.border}` }, title: "Not placed on map", children: "no location" }))] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { fontSize: 12, fontWeight: 500, color: C.textPrimary, marginBottom: 3 }, children: o.description || '(no description)' }), o.text2 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { fontSize: 10, color: C.tagFg, background: C.tagBg, padding: '1px 6px', borderRadius: 3, display: 'inline-block', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }, children: o.text2 })), o.address && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { fontSize: 10, color: C.textDim, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }, children: o.address }))] }, o.objectId));
                    })] })] }));
}
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9vdXRhZ2UtbWFwLXdpZGdldC9kaXN0L3J1bnRpbWUvd2lkZ2V0LmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSx5RDs7Ozs7Ozs7Ozs7QUNBQSx1RDs7Ozs7Ozs7Ozs7QUNBQSx3RTs7Ozs7O1VDQUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0M1QkE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQSxFOzs7OztXQ1BBLHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7OztXQ05BLDJCOzs7Ozs7Ozs7O0FDQUE7OztLQUdLO0FBQ0wscUJBQXVCLEdBQUcsTUFBTSxDQUFDLFVBQVUsQ0FBQyxPQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDSjZCO0FBQ1k7QUFFNUYsTUFBTSxFQUFFLFFBQVEsRUFBRSxTQUFTLEVBQUUsTUFBTSxFQUFFLFdBQVcsRUFBRSxHQUFHLDRDQUFLO0FBRTFELGlGQUFpRjtBQUNqRixNQUFNLFVBQVUsR0FDZCx1R0FBdUc7QUFDekcsTUFBTSxVQUFVLEdBQ2QsK0ZBQStGO0FBQ2pHLE1BQU0sU0FBUyxHQUNiLDhGQUE4RjtBQUVoRyxzRUFBc0U7QUFDdEUsTUFBTSxhQUFhLEdBQUcsS0FBSztBQXFCM0IsaUZBQWlGO0FBQ2pGLDBEQUEwRDtBQUMxRCxTQUFTLGFBQWEsQ0FBRSxLQUFhO0lBQ25DLE1BQU0sQ0FBQyxHQUFHLEtBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsOEJBQThCLENBQUM7SUFDNUQsSUFBSSxDQUFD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TSxHQUFHLENBQUMsRUFBRSxDQUFDO3dCQUNuQixNQUFNLEVBQUUsR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQzt3QkFDNUIsTUFBTSxFQUFFLEdBQUcsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7d0JBQzVCLElBQUksSUFBSSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxFQUFFLENBQUMsRUFBRSxJQUFJLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLEVBQUUsQ0FBQzt3QkFDbEQsSUFBSSxJQUFJLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxFQUFFLElBQUksR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsRUFBRSxDQUFDO3dCQUNsRCxNQUFNLFFBQVEsR0FBRyxLQUFLO3dCQUN0QixJQUFJLElBQUksR0FBRyxJQUFJLEdBQUcsUUFBUSxFQUFFLENBQUM7NEJBQUMsSUFBSSxJQUFJLFFBQVEsR0FBRyxDQUFDLENBQUM7NEJBQUMsSUFBSSxJQUFJLFFBQVEsR0FBRyxDQUFDO3dCQUFDLENBQUM7d0JBQzFFLElBQUksSUFBSSxHQUFHLElBQUksR0FBRyxRQUFRLEVBQUUsQ0FBQzs0QkFBQyxJQUFJLElBQUksUUFBUSxHQUFHLENBQUMsQ0FBQzs0QkFBQyxJQUFJLElBQUksUUFBUSxHQUFHLENBQUM7d0JBQUMsQ0FBQzt3QkFDMUUsSUFBSSxHQUFHLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFO3dCQUVqQyx5Q0FBeUM7d0JBQ3pDLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQzs0QkFDZixNQUFNLEVBQUUsR0FBRyxHQUFHLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFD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LFdBQVcsRUFBRSxZQUFZLEVBQUUsQ0FBQyxFQUFFLFlBQUcsQ0FBQyxDQUFDLFdBQVcsSUFBSSxrQkFBa0IsR0FBTyxFQUNoSSxDQUFDLENBQUMsS0FBSyxJQUFJLENBQ1YseUVBQUssS0FBSyxFQUFFLEVBQUUsUUFBUSxFQUFFLEVBQUUsRUFBRSxLQUFLLEVBQUUsQ0FBQyxDQUFDLEtBQUssRUFBRSxVQUFVLEVBQUUsQ0FBQyxDQUFDLEtBQUssRUFBRSxPQUFPLEVBQUUsU0FBUyxFQUFFLFlBQVksRUFBRSxDQUFDLEVBQUUsT0FBTyxFQUFFLGNBQWMsRUFBRSxRQUFRLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsWUFBWSxFQUFFLFVBQVUsRUFBRSxVQUFVLEVBQUUsUUFBUSxFQUFFLFlBQ2xOLENBQUMsQ0FBQyxLQUFLLEdBQ0osQ0FDUCxFQUNBLENBQUMsQ0FBQyxPQUFPLElBQUksQ0FDWix5RUFBSyxLQUFLLEVBQUUsRUFBRSxRQUFRLEVBQUUsRUFBRSxFQUFFLEtBQUssRUFBRSxDQUFDLENBQUMsT0FBTyxFQUFFLFNBQVMsRUFBRSxDQUFDLEVBQUUsVUFBVSxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsUUFBUSxFQUFFLFlBQVksRUFBRSxVQUFVLEVBQUUsWUFBRyxDQUFDLENBQUMsT0FBTyxHQUFPLENBQ3BKLEtBNUJPLENBQUMsQ0FBQyxRQUFRLENBNkJkLENBQ1A7b0JBQ0gsQ0FBQyxDQUFDLElBQ0UsSUFDRixDQUNQO0FBQ0gsQ0FBQztBQUVPLFNBQVMsMkJBQTJCLENBQUMsR0FBRyxJQUFJLHFCQUF1QixHQUFHLEdBQUcsRUFBQyxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWFyY2dpc1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmUvZW1vdGlvblwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9qaW11LWNvcmUvbGliL3NldC1wdWJsaWMtcGF0aC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvb3V0YWdlLW1hcC13aWRnZXQvc3JjL3J1bnRpbWUvd2lkZ2V0LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9hcmNnaXNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9jb3JlX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX19lbW90aW9uX3JlYWN0X2pzeF9ydW50aW1lX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDaGVjayBpZiBtb2R1bGUgZXhpc3RzIChkZXZlbG9wbWVudCBvbmx5KVxuXHRpZiAoX193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0gPT09IHVuZGVmaW5lZCkge1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIG1vZHVsZUlkICsgXCInXCIpO1xuXHRcdGUuY29kZSA9ICdNT0RVTEVfTk9UX0ZPVU5EJztcblx0XHR0aHJvdyBlO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCJpbXBvcnQgeyBSZWFjdCwgdHlwZSBBbGxXaWRnZXRQcm9wcywgUmVhY3RSZWR1eCwgdHlwZSBJTVN0YXRlIH0gZnJvbSAnamltdS1jb3JlJ1xuaW1wb3J0IHsgSmltdU1hcFZpZXdDb21wb25lbnQsIHR5cGUgSmltdU1hcFZpZXcsIGxvYWRBcmNHSVNKU0FQSU1vZHVsZXMgfSBmcm9tICdqaW11LWFyY2dpcydcblxuY29uc3QgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZUNhbGxiYWNrIH0gPSBSZWFjdFxuXG4vLyDilIDilIAgQ29uZmlnIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuY29uc3QgT1VUQUdFX1VSTCA9XG4gICdodHRwczovL2NpdHl3b3Jrcy5waW5ldmlld3dhdGVyLmNvbS9DaXR5d29ya3NfUGluZXZpZXdXYXRlci9naXMvMS8xL3Jlc3Qvc2VydmljZXMvcWUvRmVhdHVyZVNlcnZlci8xMydcbmNvbnN0IFZBTFZFU19VUkwgPVxuICAnaHR0cHM6Ly9zZXJ2aWNlczUuYXJjZ2lzLmNvbS9lR2N6NnY0dkdBVXh0bWdIL2FyY2dpcy9yZXN0L3NlcnZpY2VzL0lycmlnYXRpb24vRmVhdHVyZVNlcnZlci83J1xuY29uc3QgUk9BRFNfVVJMID1cbiAgJ2h0dHBzOi8vc2VydmljZXM1LmFyY2dpcy5jb20vZUdjejZ2NHZHQVV4dG1nSC9hcmNnaXMvcmVzdC9zZXJ2aWNlcy9Vbml0Um9hZHMvRmVhdHVyZVNlcnZlci8wJ1xuXG4vLyBGYWxsYmFjayBiYm94IGhhbGYtd2lkdGggd2hlbiBubyB2YWx2ZXMgYXZhaWxhYmxlIChkZWdyZWVzLCB+NTAwIG0pXG5jb25zdCBGQUxMQkFDS19IQUxGID0gMC4wMDVcblxuLy8g4pSA4pSAIFR5cGVzIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuaW50ZXJmYWNlIE91dGFnZSB7XG4gIG9iamVjdElkOiBudW1iZXJcbiAgd29ya09yZGVySWQ6IHN0cmluZ1xuICBkZXNjcmlwdGlvbjogc3RyaW5nXG4gIHRleHQyOiBzdHJpbmdcbiAgdGV4dDM6IHN0cmluZ1xuICBhZGRyZXNzOiBzdHJpbmdcbiAgc3RhdHVzOiBzdHJpbmdcbiAgbGF0OiBudW1iZXIgfCBudWxsXG4gIGxvbjogbnVtYmVyIHwgbnVsbFxufVxuXG5pbnRlcmZhY2UgQXBpTW9kdWxlcyB7XG4gIEdyYXBoaWNzTGF5ZXI6IGFueVxuICBHcmFwaGljOiBhbnlcbiAgU2ltcGxlTGluZVN5bWJvbDogYW55XG59XG5cbi8vIOKUgOKUgCBIZWxwZXJzIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuLy8gXCJWMTIsMTksMjJQZ0QxM1wiIOKGkiBbXCJWMTJQZ0QxM1wiLCBcIlYxOVBnRDEzXCIsIFwiVjIyUGdEMTNcIl1cbmZ1bmN0aW9uIHBhcnNlVmFsdmVJZHMgKHRleHQzOiBzdHJpbmcpOiBzdHJpbmdbXSB7XG4gIGNvbnN0IG0gPSB0ZXh0My50cmltKCkubWF0Y2goL1YoW1xcZCxcXHNdKylQZyhbQS1aYS16MC05XSspL2kpXG4gIGlmICghbSkgcmV0dXJuIFtdXG4gIGNvbnN0IHBhZ2UgPSBtWzJdXG4gIHJldHVybiBtWzFdLnNwbGl0KCcsJykubWFwKG4gPT4gbi50cmltKCkpLmZpbHRlcihCb29sZWFuKS5tYXAobiA9PiBgViR7bn1QZyR7cGFnZX1gKVxufVxuXG5mdW5jdGlvbiBub3JtYWxpemVSb2FkVG9rZW4gKHQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiB0LnRyaW0oKVxuICAgIC5yZXBsYWNlKC9cXC4kLywgJycpICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBcIklvd2EgQXZlLlwiIOKGkiBcIklvd2EgQXZlXCJcbiAgICAucmVwbGFjZSgvKFxcZCspKFtOU0VXbnNld10pJC8sICckMSAkMicpICAgICAgLy8gXCIxMzAwRVwiIOKGkiBcIjEzMDAgRVwiXG4gICAgLnRvVXBwZXJDYXNlKClcbiAgICAucmVwbGFjZSgvXFxzKy9nLCAnICcpXG4gICAgLnRyaW0oKVxufVxuXG5mdW5jdGlvbiBpc051bWVyaWNHcmlkUm9hZCAobmFtZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHJldHVybiAvXlxcZCtcXHMrW05TRVddJC8udGVzdChuYW1lKVxufVxuXG5pbnRlcmZhY2UgVGV4dDJQYXJzZWQge1xuICBleHBsaWNpdFJvYWRzOiBzdHJpbmdbXSAgICAvLyBmcm9tIFwiYWxvbmcgWFwiIOKAlCBxdWVyeSB3aXRoaW4gdmFsdmUgYmJveFxuICBib3VuZGFyeVJvYWRzOiBzdHJpbmdbXSAgICAvLyBhbGwtbnVtZXJpYyAyRCBncmlkIHBhaXJzIOKAlCBxdWVyeSB3aXRoaW4gYXJlYSByYWRpdXNcbiAgaGFzTmFtZWRTZWN0aW9uczogYm9vbGVhbiAgLy8gbmFtZWQvc2luZ2xlLWRpciBjcm9zcyBzdHJlZXRzIOKAlCB1c2UgV08gcHJveGltaXR5XG59XG5cbi8vIFBhcnNlcyBUZXh0MiBpbnRvIHF1ZXJ5IHN0cmF0ZWdpZXMuXG4vLyBcIi9cIiBzZXBhcmF0ZXMgc2VjdGlvbnM7IFwiJlwiIHNlcGFyYXRlcyBzdWJzZWN0aW9uczsgXCItXCIgbWVhbnMgXCJ0b1wiIChjcm9zcyBzdHJlZXRzIG9yIHJhbmdlKS5cbi8vIFwiYWxvbmcgWFwiIGFsd2F5cyB3aW5zIGFzIGFuIGV4cGxpY2l0IHJvYWQgbmFtZS5cbi8vIFwiMTg1MCBOLTIwMjUgTiAmIDcwMCBFLTg1MCBFXCIg4oaSIGJvdW5kYXJ5Um9hZHMgKDJEIGFyZWEg4oCUIGJvdGggTi9TIGFuZCBFL1cgcHJlc2VudClcbi8vIFwiNDQwMCBTLTQyMDAgU1wiIG9yIFwiODAwLTk1MCBFXCIg4oaSIGhhc05hbWVkU2VjdGlvbnMgKHNpbmdsZSBkaXJlY3Rpb24gcmFuZ2Ug4oaSIFdPIHByb3hpbWl0eSlcbi8vIFwiTWFkaXNvbi1KYWNrc29uXCIg4oaSIGhhc05hbWVkU2VjdGlvbnMgKG5hbWVkIOKGkiBXTyBwcm94aW1pdHkpXG5mdW5jdGlvbiBwYXJzZVRleHQyICh0ZXh0Mjogc3RyaW5nKTogVGV4dDJQYXJzZWQge1xuICBjb25zdCBleHBsaWNpdFJvYWRzOiBzdHJpbmdbXSA9IFtdXG4gIGNvbnN0IGJvdW5kYXJ5Um9hZHM6IHN0cmluZ1tdID0gW11cbiAgbGV0IGhhc05hbWVkU2VjdGlvbnMgPSBmYWxzZVxuXG4gIGlmICghdGV4dDIpIHJldHVybiB7IGV4cGxpY2l0Um9hZHMsIGJvdW5kYXJ5Um9hZHMsIGhhc05hbWVkU2VjdGlvbnMgfVxuXG4gIGZvciAoY29uc3Qgc2VjdGlvbiBvZiB0ZXh0Mi5zcGxpdCgnLycpKSB7XG4gICAgY29uc3QgcyA9IHNlY3Rpb24udHJpbSgpXG4gICAgaWYgKCFzKSBjb250aW51ZVxuXG4gICAgLy8gXCJhbG9uZyBYXCIg4oCUIGV4dHJhY3QgZXhwbGljaXQgcm9hZCBuYW1lLCBza2lwIHJlc3Qgb2Ygc2VjdGlvblxuICAgIGNvbnN0IGFsb25nUmUgPSAvXFxiYWxvbmdcXHMrKFteXFwvJixdKykvZ2lcbiAgICBsZXQgYWxvbmdNYXRjaDogUmVnRXhwRXhlY0FycmF5IHwgbnVsbFxuICAgIGxldCBoYXNBbG9uZyA9IGZhbHNlXG4gICAgd2hpbGUgKChhbG9uZ01hdGNoID0gYWxvbmdSZS5leGVjKHMpKSAhPT0gbnVsbCkge1xuICAgICAgY29uc3Qgcm9hZCA9IG5vcm1hbGl6ZVJvYWRUb2tlbihhbG9uZ01hdGNoWzFdKVxuICAgICAgaWYgKHJvYWQubGVuZ3RoID4gMSkgZXhwbGljaXRSb2Fkcy5wdXNoKHJvYWQpXG4gICAgICBoYXNBbG9uZyA9IHRydWVcbiAgICB9XG4gICAgaWYgKGhhc0Fsb25nKSBjb250aW51ZVxuXG4gICAgLy8gQ29sbGVjdCBhbGwgdG9rZW5zIGFjcm9zcyBzdWJzZWN0aW9ucyAoXCImXCIgam9pbnMpXG4gICAgY29uc3QgYWxsVG9rZW5zOiBzdHJpbmdbXSA9IFtdXG4gICAgZm9yIChjb25zdCBzdWIgb2Ygcy5zcGxpdCgnJicpKSB7XG4gICAgICBjb25zdCByYXdQYXJ0cyA9IHN1Yi50cmltKCkuc3BsaXQoJy0nKS5tYXAobm9ybWFsaXplUm9hZFRva2VuKS5maWx0ZXIodCA9PiB0Lmxlbmd0aCA+IDApXG4gICAgICBpZiAocmF3UGFydHMubGVuZ3RoID09PSAwKSBjb250aW51ZVxuXG4gICAgICAvLyBFeHBhbmQgcmFuZ2Ugc2hvcnRoYW5kOiBcIjgwMC05NTAgRVwiIOKGkiBbXCI4MDBcIiwgXCI5NTAgRVwiXSDihpIgW1wiODAwIEVcIiwgXCI5NTAgRVwiXVxuICAgICAgY29uc3QgbGFzdERpciA9IHJhd1BhcnRzW3Jhd1BhcnRzLmxlbmd0aCAtIDFdLm1hdGNoKC9cXHMoW05TRVddKSQvKVxuICAgICAgY29uc3QgZXhwYW5kZWQgPSBsYXN0RGlyXG4gICAgICAgID8gcmF3UGFydHMubWFwKCh0LCBpKSA9PiAoaSA8IHJhd1BhcnRzLmxlbmd0aCAtIDEgJiYgL15cXGQrJC8udGVzdCh0KSkgPyBgJHt0fSAke2xhc3REaXJbMV19YCA6IHQpXG4gICAgICAgIDogcmF3UGFydHNcblxuICAgICAgYWxsVG9rZW5zLnB1c2goLi4uZXhwYW5kZWQpXG4gICAgfVxuXG4gICAgaWYgKGFsbFRva2Vucy5sZW5ndGggPT09IDApIGNvbnRpbnVlXG5cbiAgICBpZiAoYWxsVG9rZW5zLmV2ZXJ5KHQgPT4gaXNOdW1lcmljR3JpZFJvYWQodCkpKSB7XG4gICAgICBjb25zdCBoYXNOUyA9IGFsbFRva2Vucy5zb21lKHQgPT4gL1xcZCtcXHMrW05TXSQvLnRlc3QodCkpXG4gICAgICBjb25zdCBoYXNFVyA9IGFsbFRva2Vucy5zb21lKHQgPT4gL1xcZCtcXHMrW0VXXSQvLnRlc3QodCkpXG4gICAgICBpZiAoaGFzTlMgJiYgaGFzRVcpIHtcbiAgICAgICAgLy8gVHJ1ZSAyRCBhcmVhIOKAlCBoaWdobGlnaHQgYWxsIDQgYm91bmRhcnkgcm9hZHNcbiAgICAgICAgYWxsVG9rZW5zLmZvckVhY2godCA9PiB7IGlmICghYm91bmRhcnlSb2Fkcy5pbmNsdWRlcyh0KSkgYm91bmRhcnlSb2Fkcy5wdXNoKHQpIH0pXG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBTaW5nbGUtZGlyZWN0aW9uIHJhbmdlIChcIjQ0MDAgUy00MjAwIFNcIikg4oCUIFdPIHByb3hpbWl0eSBmb3IgdGhlIGNyb3NzIHJvYWRcbiAgICAgICAgaGFzTmFtZWRTZWN0aW9ucyA9IHRydWVcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgLy8gTmFtZWQgY3Jvc3Mgc3RyZWV0cyAoXCJNYWRpc29uLUphY2tzb25cIikg4oCUIFdPIHByb3hpbWl0eVxuICAgICAgaGFzTmFtZWRTZWN0aW9ucyA9IHRydWVcbiAgICB9XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGV4cGxpY2l0Um9hZHM6IFsuLi5uZXcgU2V0KGV4cGxpY2l0Um9hZHMpXSxcbiAgICBib3VuZGFyeVJvYWRzOiBbLi4ubmV3IFNldChib3VuZGFyeVJvYWRzKV0sXG4gICAgaGFzTmFtZWRTZWN0aW9uc1xuICB9XG59XG5cbi8vIOKUgOKUgCBXaWRnZXQg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBXaWRnZXQgKHByb3BzOiBBbGxXaWRnZXRQcm9wczx7fT4pIHtcbiAgY29uc3QgbWFwV2lkZ2V0SWQgPSBSZWFjdFJlZHV4LnVzZVNlbGVjdG9yKChzdGF0ZTogSU1TdGF0ZSkgPT4ge1xuICAgIGNvbnN0IHdpZGdldHMgPSBzdGF0ZS5hcHBDb25maWc/LndpZGdldHNcbiAgICBpZiAoIXdpZGdldHMpIHJldHVybiB1bmRlZmluZWRcbiAgICByZXR1cm4gT2JqZWN0LmtleXMod2lkZ2V0cykuZmluZChpZCA9PiB3aWRnZXRzW2lkXS51cmkgPT09ICd3aWRnZXRzL2FyY2dpcy9hcmNnaXMtbWFwLycpXG4gIH0pXG5cbiAgY29uc3QgW291dGFnZXMsIHNldE91dGFnZXNdID0gdXNlU3RhdGU8T3V0YWdlW10+KFtdKVxuICBjb25zdCBbc2VsZWN0ZWQsIHNldFNlbGVjdGVkXSA9IHVzZVN0YXRlPG51bWJlciB8IG51bGw+KG51bGwpXG4gIGNvbnN0IFtmaWx0ZXIsIHNldEZpbHRlcl0gPSB1c2VTdGF0ZTwnQUxMJyB8ICdPUEVOJyB8ICdDT01QTEVURSc+KCdBTEwnKVxuICBjb25zdCBbcm9hZFN0YXR1cywgc2V0Um9hZFN0YXR1c10gPSB1c2VTdGF0ZSgnJylcbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUodHJ1ZSlcbiAgY29uc3QgW2FwaU1vZHVsZXMsIHNldEFwaU1vZHVsZXNdID0gdXNlU3RhdGU8QXBpTW9kdWxlcyB8IG51bGw+KG51bGwpXG4gIGNvbnN0IFtqaW11TWFwVmlldywgc2V0SmltdU1hcFZpZXddID0gdXNlU3RhdGU8SmltdU1hcFZpZXcgfCBudWxsPihudWxsKVxuICBjb25zdCBqaW11TWFwVmlld1JlZiA9IHVzZVJlZjxKaW11TWFwVmlldyB8IG51bGw+KG51bGwpXG4gIGNvbnN0IGdyYXBoaWNzTGF5ZXJSZWYgPSB1c2VSZWY8YW55PihudWxsKVxuXG4gIC8vIOKUgOKUgCBMb2FkIEFyY0dJUyBtb2R1bGVzIG9uY2Ug4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgbG9hZEFyY0dJU0pTQVBJTW9kdWxlcyhbXG4gICAgICAnZXNyaS9sYXllcnMvR3JhcGhpY3NMYXllcicsXG4gICAgICAnZXNyaS9HcmFwaGljJyxcbiAgICAgICdlc3JpL3N5bWJvbHMvU2ltcGxlTGluZVN5bWJvbCdcbiAgICBdKS50aGVuKChbR3JhcGhpY3NMYXllciwgR3JhcGhpYywgU2ltcGxlTGluZVN5bWJvbF0pID0+IHtcbiAgICAgIHNldEFwaU1vZHVsZXMoeyBHcmFwaGljc0xheWVyLCBHcmFwaGljLCBTaW1wbGVMaW5lU3ltYm9sIH0pXG4gICAgfSlcbiAgfSwgW10pXG5cbiAgLy8g4pSA4pSAIEZldGNoIG91dGFnZXMg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgZmllbGRzID0gJ1dvcmtPcmRlcklkLERlc2NyaXB0aW9uLFRleHQyLFRleHQzLFdPQWRkcmVzcyxTdGF0dXNDb2RlLE9CSkVDVElEJ1xuICAgIGZldGNoKGAke09VVEFHRV9VUkx9L3F1ZXJ5P3doZXJlPTElM0QxJm91dEZpZWxkcz0ke2ZpZWxkc30mcmV0dXJuR2VvbWV0cnk9dHJ1ZSZvdXRTUj00MzI2JmY9anNvbmApXG4gICAgICAudGhlbihyID0+IHIuanNvbigpKVxuICAgICAgLnRoZW4oZGF0YSA9PiB7XG4gICAgICAgIGlmICghZGF0YS5mZWF0dXJlcykgcmV0dXJuXG4gICAgICAgIGNvbnN0IHBhcnNlZDogT3V0YWdlW10gPSBkYXRhLmZlYXR1cmVzLm1hcCgoZjogYW55KSA9PiB7XG4gICAgICAgICAgY29uc3QgYSA9IGYuYXR0cmlidXRlc1xuICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBvYmplY3RJZDogYS5PQkpFQ1RJRCxcbiAgICAgICAgICAgIHdvcmtPcmRlcklkOiBhLldvcmtPcmRlcklkLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246IGEuRGVzY3JpcHRpb24gfHwgJycsXG4gICAgICAgICAgICB0ZXh0MjogYS5UZXh0MiB8fCAnJyxcbiAgICAgICAgICAgIHRleHQzOiBhLlRleHQzIHx8ICcnLFxuICAgICAgICAgICAgYWRkcmVzczogYS5XT0FkZHJlc3MgfHwgJycsXG4gICAgICAgICAgICBzdGF0dXM6IGEuU3RhdHVzQ29kZSB8fCAnJyxcbiAgICAgICAgICAgIGxvbjogZi5nZW9tZXRyeT8ueCA/PyBudWxsLFxuICAgICAgICAgICAgbGF0OiBmLmdlb21ldHJ5Py55ID8/IG51bGxcbiAgICAgICAgICB9XG4gICAgICAgIH0pXG4gICAgICAgIHNldE91dGFnZXMocGFyc2VkKVxuICAgICAgICBzZXRMb2FkaW5nKGZhbHNlKVxuICAgICAgfSlcbiAgICAgIC5jYXRjaCgoKSA9PiBzZXRMb2FkaW5nKGZhbHNlKSlcbiAgfSwgW10pXG5cbiAgLy8g4pSA4pSAIEFkZCBncmFwaGljcyBsYXllciB3aGVuIG1hcCB2aWV3IEFORCBtb2R1bGVzIGFyZSBib3RoIHJlYWR5IOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghamltdU1hcFZpZXcgfHwgIWFwaU1vZHVsZXMpIHJldHVyblxuICAgIGNvbnN0IHsgR3JhcGhpY3NMYXllciB9ID0gYXBpTW9kdWxlc1xuICAgIGlmIChncmFwaGljc0xheWVyUmVmLmN1cnJlbnQpIHtcbiAgICAgIHRyeSB7IGppbXVNYXBWaWV3LnZpZXcubWFwLnJlbW92ZShncmFwaGljc0xheWVyUmVmLmN1cnJlbnQpIH0gY2F0Y2ggKF8pIHt9XG4gICAgfVxuICAgIGNvbnN0IGdsID0gbmV3IEdyYXBoaWNzTGF5ZXIoeyBpZDogJ291dGFnZS1yb2FkcycsIHRpdGxlOiAnQWZmZWN0ZWQgUm9hZHMnIH0pXG4gICAgamltdU1hcFZpZXcudmlldy5tYXAuYWRkKGdsKVxuICAgIGdyYXBoaWNzTGF5ZXJSZWYuY3VycmVudCA9IGdsXG4gIH0sIFtqaW11TWFwVmlldywgYXBpTW9kdWxlc10pXG5cbiAgY29uc3Qgb25BY3RpdmVWaWV3Q2hhbmdlID0gdXNlQ2FsbGJhY2soKGptdjogSmltdU1hcFZpZXcpID0+IHtcbiAgICBqaW11TWFwVmlld1JlZi5jdXJyZW50ID0gam12XG4gICAgc2V0SmltdU1hcFZpZXcoam12KVxuICB9LCBbXSlcblxuICAvLyDilIDilIAgQ2xpY2sgYSB3b3JrIG9yZGVyIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuICBhc3luYyBmdW5jdGlvbiBzZWxlY3RPdXRhZ2UgKG86IE91dGFnZSkge1xuICAgIHNldFNlbGVjdGVkKG8ub2JqZWN0SWQpXG4gICAgY29uc3Qgam12ID0gamltdU1hcFZpZXdSZWYuY3VycmVudFxuICAgIGNvbnN0IGdsID0gZ3JhcGhpY3NMYXllclJlZi5jdXJyZW50XG4gICAgaWYgKCFqbXYgfHwgIWdsIHx8ICFhcGlNb2R1bGVzKSByZXR1cm5cblxuICAgIGNvbnN0IHsgR3JhcGhpYywgU2ltcGxlTGluZVN5bWJvbCB9ID0gYXBpTW9kdWxlc1xuICAgIGdsLnJlbW92ZUFsbCgpXG4gICAgc2V0Um9hZFN0YXR1cygnJylcblxuICAgIGNvbnN0IGhhc0Nvb3JkcyA9IG8ubGF0ICE9IG51bGwgJiYgby5sb24gIT0gbnVsbFxuICAgIGNvbnN0IHZhbHZlSWRzICA9IHBhcnNlVmFsdmVJZHMoby50ZXh0MylcblxuICAgIGlmICghaGFzQ29vcmRzICYmIHZhbHZlSWRzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgc2V0Um9hZFN0YXR1cygnTm90IHBsYWNlZCBvbiBtYXAgYW5kIG5vIHZhbHZlIGRhdGEg4oCUIG9wZW4gaW4gQ2l0eXdvcmtzIHRvIGFkZCBhIGxvY2F0aW9uJylcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIC8vIOKUgOKUgCAxLiBEZXRlcm1pbmUgZ2VvZ3JhcGhpYyBzZWFyY2ggYmJveCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgICBsZXQgYmJveDogeyB4bWluOiBudW1iZXI7IHltaW46IG51bWJlcjsgeG1heDogbnVtYmVyOyB5bWF4OiBudW1iZXIgfSB8IG51bGwgPSBudWxsXG5cbiAgICBpZiAodmFsdmVJZHMubGVuZ3RoID4gMCkge1xuICAgICAgc2V0Um9hZFN0YXR1cygnRmluZGluZyB2YWx2ZXMuLi4nKVxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgd2hlcmVDbGF1c2UgPSB2YWx2ZUlkcy5tYXAoaWQgPT4gYFZhbHZlSUQgTElLRSAnJSR7aWR9JSdgKS5qb2luKCcgT1IgJylcbiAgICAgICAgY29uc3QgdmFsdmVQYXJhbXM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gICAgICAgICAgd2hlcmU6IHdoZXJlQ2xhdXNlLFxuICAgICAgICAgIG91dEZpZWxkczogJ1ZhbHZlSUQnLFxuICAgICAgICAgIHJldHVybkdlb21ldHJ5OiAndHJ1ZScsXG4gICAgICAgICAgb3V0U1I6ICc0MzI2JyxcbiAgICAgICAgICBmOiAnanNvbidcbiAgICAgICAgfVxuICAgICAgICBpZiAoaGFzQ29vcmRzKSB7XG4gICAgICAgICAgT2JqZWN0LmFzc2lnbih2YWx2ZVBhcmFtcywge1xuICAgICAgICAgICAgZ2VvbWV0cnk6IEpTT04uc3RyaW5naWZ5KHsgeDogby5sb24sIHk6IG8ubGF0IH0pLFxuICAgICAgICAgICAgZ2VvbWV0cnlUeXBlOiAnZXNyaUdlb21ldHJ5UG9pbnQnLFxuICAgICAgICAgICAgaW5TUjogJzQzMjYnLFxuICAgICAgICAgICAgc3BhdGlhbFJlbDogJ2VzcmlTcGF0aWFsUmVsSW50ZXJzZWN0cycsXG4gICAgICAgICAgICBkaXN0YW5jZTogJzEwMDAnLFxuICAgICAgICAgICAgdW5pdHM6ICdlc3JpU1JVbml0X01ldGVyJ1xuICAgICAgICAgIH0pXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCB2RGF0YSA9IGF3YWl0IGZldGNoKGAke1ZBTFZFU19VUkx9L3F1ZXJ5P2AgKyBuZXcgVVJMU2VhcmNoUGFyYW1zKHZhbHZlUGFyYW1zKSkudGhlbihyID0+IHIuanNvbigpKVxuICAgICAgICBjb25zdCBwdHM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4gPSAodkRhdGEuZmVhdHVyZXMgPz8gW10pXG4gICAgICAgICAgLm1hcCgoZjogYW55KSA9PiBmLmdlb21ldHJ5KVxuICAgICAgICAgIC5maWx0ZXIoKGc6IGFueSkgPT4gZyAmJiBnLnggIT0gbnVsbCAmJiBnLnkgIT0gbnVsbClcblxuICAgICAgICBpZiAocHRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICBjb25zdCB4cyA9IHB0cy5tYXAocCA9PiBwLngpXG4gICAgICAgICAgY29uc3QgeXMgPSBwdHMubWFwKHAgPT4gcC55KVxuICAgICAgICAgIGxldCB4bWluID0gTWF0aC5taW4oLi4ueHMpLCB4bWF4ID0gTWF0aC5tYXgoLi4ueHMpXG4gICAgICAgICAgbGV0IHltaW4gPSBNYXRoLm1pbiguLi55cyksIHltYXggPSBNYXRoLm1heCguLi55cylcbiAgICAgICAgICBjb25zdCBNSU5fU1BBTiA9IDAuMDAxXG4gICAgICAgICAgaWYgKHhtYXggLSB4bWluIDwgTUlOX1NQQU4pIHsgeG1pbiAtPSBNSU5fU1BBTiAvIDI7IHhtYXggKz0gTUlOX1NQQU4gLyAyIH1cbiAgICAgICAgICBpZiAoeW1heCAtIHltaW4gPCBNSU5fU1BBTikgeyB5bWluIC09IE1JTl9TUEFOIC8gMjsgeW1heCArPSBNSU5fU1BBTiAvIDIgfVxuICAgICAgICAgIGJib3ggPSB7IHhtaW4sIHltaW4sIHhtYXgsIHltYXggfVxuXG4gICAgICAgICAgLy8gWm9vbSB0byB2YWx2ZSBjZW50cm9pZCBpZiBubyBXTyBjb29yZHNcbiAgICAgICAgICBpZiAoIWhhc0Nvb3Jkcykge1xuICAgICAgICAgICAgY29uc3QgY3ggPSBwdHMucmVkdWNlKChzLCBwKSA9PiBzICsgcC54LCAwKSAvIHB0cy5sZW5ndGhcbiAgICAgICAgICAgIGNvbnN0IGN5ID0gcHRzLnJlZHVjZSgocywgcCkgPT4gcyArIHAueSwgMCkgLyBwdHMubGVuZ3RoXG4gICAgICAgICAgICBqbXYudmlldy5nb1RvKHsgY2VudGVyOiBbY3gsIGN5XSwgem9vbTogMTYgfSlcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKF8pIHt9XG4gICAgfVxuXG4gICAgLy8gRmFsbCBiYWNrIHRvIFdPIHBvaW50IGJib3ggaWYgdmFsdmUgbG9va3VwIGZhaWxlZCBvciBubyB2YWx2ZXNcbiAgICBpZiAoIWJib3ggJiYgaGFzQ29vcmRzKSB7XG4gICAgICBiYm94ID0ge1xuICAgICAgICB4bWluOiBvLmxvbiEgLSBGQUxMQkFDS19IQUxGLFxuICAgICAgICB5bWluOiBvLmxhdCEgLSBGQUxMQkFDS19IQUxGLFxuICAgICAgICB4bWF4OiBvLmxvbiEgKyBGQUxMQkFDS19IQUxGLFxuICAgICAgICB5bWF4OiBvLmxhdCEgKyBGQUxMQkFDS19IQUxGXG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCFiYm94KSB7XG4gICAgICBzZXRSb2FkU3RhdHVzKCdDb3VsZCBub3QgZGV0ZXJtaW5lIG91dGFnZSBsb2NhdGlvbicpXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAoaGFzQ29vcmRzKSB7XG4gICAgICBqbXYudmlldy5nb1RvKHsgY2VudGVyOiBbby5sb24hLCBvLmxhdCFdLCB6b29tOiAxNiB9KVxuICAgIH1cblxuICAgIC8vIOKUgOKUgCAyLiBGaW5kIHJvYWRzIHRvIGhpZ2hsaWdodCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgICBzZXRSb2FkU3RhdHVzKCdGaW5kaW5nIGFmZmVjdGVkIHJvYWRzLi4uJylcbiAgICB0cnkge1xuICAgICAgY29uc3QgbGluZVN5bWJvbCA9IG5ldyBTaW1wbGVMaW5lU3ltYm9sKHsgY29sb3I6IFsyNTUsIDEwMCwgMCwgMjMwXSwgd2lkdGg6IDYgfSlcbiAgICAgIGNvbnN0IHNlZW4gPSBuZXcgU2V0PG51bWJlcj4oKVxuICAgICAgbGV0IHRvdGFsRHJhd24gPSAwXG5cbiAgICAgIGNvbnN0IGRyYXdGZWF0cyA9IChmZWF0czogYW55W10pID0+IHtcbiAgICAgICAgZm9yIChjb25zdCBmZWF0IG9mIGZlYXRzKSB7XG4gICAgICAgICAgY29uc3Qgb2lkID0gZmVhdC5hdHRyaWJ1dGVzPy5PQkpFQ1RJRFxuICAgICAgICAgIGlmIChvaWQgIT0gbnVsbCAmJiBzZWVuLmhhcyhvaWQpKSBjb250aW51ZVxuICAgICAgICAgIGlmIChvaWQgIT0gbnVsbCkgc2Vlbi5hZGQob2lkKVxuICAgICAgICAgIGNvbnN0IHBhdGhzOiBudW1iZXJbXVtdW10gPSBmZWF0Lmdlb21ldHJ5Py5wYXRocyA/PyBbXVxuICAgICAgICAgIGlmICghcGF0aHMubGVuZ3RoKSBjb250aW51ZVxuICAgICAgICAgIGdsLmFkZChuZXcgR3JhcGhpYyh7XG4gICAgICAgICAgICBnZW9tZXRyeTogeyB0eXBlOiAncG9seWxpbmUnLCBwYXRocywgc3BhdGlhbFJlZmVyZW5jZTogeyB3a2lkOiA0MzI2IH0gfSBhcyBhbnksXG4gICAgICAgICAgICBzeW1ib2w6IGxpbmVTeW1ib2wsXG4gICAgICAgICAgICBhdHRyaWJ1dGVzOiBmZWF0LmF0dHJpYnV0ZXNcbiAgICAgICAgICB9KSlcbiAgICAgICAgICB0b3RhbERyYXduKytcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBCYm94LWJhc2VkIGZpbHRlciAoY2xpcHMgaGlnaGxpZ2h0cyB0byB0aGUgYWZmZWN0ZWQgdmFsdmUvV08gYXJlYSlcbiAgICAgIGNvbnN0IGJib3hQYXJhbSA9IHtcbiAgICAgICAgZ2VvbWV0cnk6IEpTT04uc3RyaW5naWZ5KGJib3gpLFxuICAgICAgICBnZW9tZXRyeVR5cGU6ICdlc3JpR2VvbWV0cnlFbnZlbG9wZScsXG4gICAgICAgIGluU1I6ICc0MzI2JyxcbiAgICAgICAgc3BhdGlhbFJlbDogJ2VzcmlTcGF0aWFsUmVsSW50ZXJzZWN0cycsXG4gICAgICAgIG91dEZpZWxkczogJ0ZVTExOQU1FLE9CSkVDVElEJyxcbiAgICAgICAgcmV0dXJuR2VvbWV0cnk6ICd0cnVlJyxcbiAgICAgICAgb3V0U1I6ICc0MzI2JyxcbiAgICAgICAgZjogJ2pzb24nXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHsgZXhwbGljaXRSb2FkcywgYm91bmRhcnlSb2FkcyB9ID0gcGFyc2VUZXh0MihvLnRleHQyKVxuXG4gICAgICAvLyDilIDilIAgQS4gRXhwbGljaXQgXCJhbG9uZyBYXCIgcm9hZHMg4oCUIGNsaXAgdG8gdmFsdmUgYmJveCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgICAgIGlmIChleHBsaWNpdFJvYWRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3Qgd2hlcmUgPSBleHBsaWNpdFJvYWRzLm1hcChuID0+IGBGVUxMTkFNRSBMSUtFICclJHtufSUnYCkuam9pbignIE9SICcpXG4gICAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBmZXRjaChgJHtST0FEU19VUkx9L3F1ZXJ5P2AgKyBuZXcgVVJMU2VhcmNoUGFyYW1zKHsgLi4uYmJveFBhcmFtLCB3aGVyZSB9KSlcbiAgICAgICAgICAudGhlbihyID0+IHIuanNvbigpKS5jYXRjaCgoKSA9PiAoeyBmZWF0dXJlczogW10gfSkpXG4gICAgICAgIGRyYXdGZWF0cyhkYXRhLmZlYXR1cmVzID8/IFtdKVxuICAgICAgfVxuXG4gICAgICAvLyDilIDilIAgQi4gQXJlYSBvdXRhZ2UgYm91bmRhcnkgcm9hZHMg4oCUIHF1ZXJ5IHdpdGhpbiAxMDAwbSBvZiBXTyDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgICAgIGlmIChib3VuZGFyeVJvYWRzLmxlbmd0aCA+IDAgJiYgaGFzQ29vcmRzKSB7XG4gICAgICAgIGNvbnN0IHdoZXJlID0gYm91bmRhcnlSb2Fkcy5tYXAobiA9PiBgRlVMTE5BTUUgTElLRSAnJSR7bn0lJ2ApLmpvaW4oJyBPUiAnKVxuICAgICAgICBjb25zdCBkYXRhID0gYXdhaXQgZmV0Y2goYCR7Uk9BRFNfVVJMfS9xdWVyeT9gICsgbmV3IFVSTFNlYXJjaFBhcmFtcyh7XG4gICAgICAgICAgZ2VvbWV0cnk6IEpTT04uc3RyaW5naWZ5KHsgeDogby5sb24sIHk6IG8ubGF0IH0pLFxuICAgICAgICAgIGdlb21ldHJ5VHlwZTogJ2VzcmlHZW9tZXRyeVBvaW50JyxcbiAgICAgICAgICBpblNSOiAnNDMyNicsXG4gICAgICAgICAgc3BhdGlhbFJlbDogJ2VzcmlTcGF0aWFsUmVsSW50ZXJzZWN0cycsXG4gICAgICAgICAgZGlzdGFuY2U6ICcxMDAwJyxcbiAgICAgICAgICB1bml0czogJ2VzcmlTUlVuaXRfTWV0ZXInLFxuICAgICAgICAgIHdoZXJlLFxuICAgICAgICAgIG91dEZpZWxkczogJ0ZVTExOQU1FLE9CSkVDVElEJyxcbiAgICAgICAgICByZXR1cm5HZW9tZXRyeTogJ3RydWUnLFxuICAgICAgICAgIG91dFNSOiAnNDMyNicsXG4gICAgICAgICAgZjogJ2pzb24nXG4gICAgICAgIH0pKS50aGVuKHIgPT4gci5qc29uKCkpLmNhdGNoKCgpID0+ICh7IGZlYXR1cmVzOiBbXSB9KSlcbiAgICAgICAgZHJhd0ZlYXRzKGRhdGEuZmVhdHVyZXMgPz8gW10pXG4gICAgICB9XG5cbiAgICAgIC8vIOKUgOKUgCBDLiBXTyBwcm94aW1pdHkg4oCUIGFsd2F5cyBydW4gYXMgcmVsaWFibGUgYmFzZWxpbmUg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4gICAgICAvLyBGaW5kcyB0aGUgcm9hZCB0aGUgV08gcG9pbnQgc2l0cyBvbiwgdGhlbiBjbGlwcyBpdCB0byB0aGUgdmFsdmUgYmJveC5cbiAgICAgIC8vIFJ1bnMgdW5jb25kaXRpb25hbGx5IHNvIHdlIGFsd2F5cyBoYXZlIHNvbWV0aGluZyBldmVuIGlmIEZVTExOQU1FXG4gICAgICAvLyBmb3JtYXQgZG9lc24ndCBtYXRjaCB3aGF0IHBhcnNlVGV4dDIgY29uc3RydWN0ZWQgZnJvbSBUZXh0Mi5cbiAgICAgIGlmIChoYXNDb29yZHMpIHtcbiAgICAgICAgY29uc3QgcHJveGltaXR5RGF0YSA9IGF3YWl0IGZldGNoKGAke1JPQURTX1VSTH0vcXVlcnk/YCArIG5ldyBVUkxTZWFyY2hQYXJhbXMoe1xuICAgICAgICAgIGdlb21ldHJ5OiBKU09OLnN0cmluZ2lmeSh7IHg6IG8ubG9uLCB5OiBvLmxhdCB9KSxcbiAgICAgICAgICBnZW9tZXRyeVR5cGU6ICdlc3JpR2VvbWV0cnlQb2ludCcsXG4gICAgICAgICAgaW5TUjogJzQzMjYnLFxuICAgICAgICAgIHNwYXRpYWxSZWw6ICdlc3JpU3BhdGlhbFJlbEludGVyc2VjdHMnLFxuICAgICAgICAgIGRpc3RhbmNlOiAnMzAnLFxuICAgICAgICAgIHVuaXRzOiAnZXNyaVNSVW5pdF9NZXRlcicsXG4gICAgICAgICAgb3V0RmllbGRzOiAnRlVMTE5BTUUsT0JKRUNUSUQnLFxuICAgICAgICAgIHJldHVybkdlb21ldHJ5OiAndHJ1ZScsXG4gICAgICAgICAgb3V0U1I6ICc0MzI2JyxcbiAgICAgICAgICBmOiAnanNvbidcbiAgICAgICAgfSkpLnRoZW4ociA9PiByLmpzb24oKSkuY2F0Y2goKCkgPT4gKHsgZmVhdHVyZXM6IFtdIH0pKVxuXG4gICAgICAgIGNvbnN0IHByb3hpbWl0eUZlYXRzOiBhbnlbXSA9IHByb3hpbWl0eURhdGEuZmVhdHVyZXMgPz8gW11cbiAgICAgICAgaWYgKHByb3hpbWl0eUZlYXRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICBjb25zdCBtYWluUm9hZE5hbWUgPSBwcm94aW1pdHlGZWF0c1swXS5hdHRyaWJ1dGVzPy5GVUxMTkFNRVxuICAgICAgICAgIGlmIChtYWluUm9hZE5hbWUpIHtcbiAgICAgICAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBmZXRjaChgJHtST0FEU19VUkx9L3F1ZXJ5P2AgKyBuZXcgVVJMU2VhcmNoUGFyYW1zKHtcbiAgICAgICAgICAgICAgLi4uYmJveFBhcmFtLFxuICAgICAgICAgICAgICB3aGVyZTogYEZVTExOQU1FID0gJyR7bWFpblJvYWROYW1lLnJlcGxhY2UoLycvZywgXCInJ1wiKX0nYFxuICAgICAgICAgICAgfSkpLnRoZW4ociA9PiByLmpzb24oKSkuY2F0Y2goKCkgPT4gKHsgZmVhdHVyZXM6IFtdIH0pKVxuICAgICAgICAgICAgZHJhd0ZlYXRzKGRhdGEuZmVhdHVyZXMgPz8gW10pXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICh0b3RhbERyYXduID09PSAwKSB7XG4gICAgICAgIHNldFJvYWRTdGF0dXMoJ05vIHJvYWRzIGZvdW5kIGluIG91dGFnZSBhcmVhJylcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHNyY1BhcnRzOiBzdHJpbmdbXSA9IFtdXG4gICAgICBpZiAoZXhwbGljaXRSb2Fkcy5sZW5ndGggPiAwKSBzcmNQYXJ0cy5wdXNoKGAke2V4cGxpY2l0Um9hZHMubGVuZ3RofSBleHBsaWNpdCByb2FkJHtleHBsaWNpdFJvYWRzLmxlbmd0aCAhPT0gMSA/ICdzJyA6ICcnfWApXG4gICAgICBpZiAoYm91bmRhcnlSb2Fkcy5sZW5ndGggPiAwKSBzcmNQYXJ0cy5wdXNoKCdhcmVhIGJvdW5kYXJ5JylcbiAgICAgIGlmIChoYXNDb29yZHMpIHNyY1BhcnRzLnB1c2goJ1dPIGxvY2F0aW9uJylcbiAgICAgIHNldFJvYWRTdGF0dXMoYCR7dG90YWxEcmF3bn0gc2VnbWVudCR7dG90YWxEcmF3biAhPT0gMSA/ICdzJyA6ICcnfSBoaWdobGlnaHRlZCAoJHtzcmNQYXJ0cy5qb2luKCcgKyAnKX0pYClcbiAgICB9IGNhdGNoIChfKSB7XG4gICAgICBzZXRSb2FkU3RhdHVzKCdSb2FkIHF1ZXJ5IGZhaWxlZCcpXG4gICAgfVxuICB9XG5cbiAgLy8g4pSA4pSAIFJlc2V0IOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuICBmdW5jdGlvbiByZXNldCAoKSB7XG4gICAgc2V0U2VsZWN0ZWQobnVsbClcbiAgICBzZXRSb2FkU3RhdHVzKCcnKVxuICAgIGdyYXBoaWNzTGF5ZXJSZWYuY3VycmVudD8ucmVtb3ZlQWxsKClcbiAgfVxuXG4gIC8vIOKUgOKUgCBSZW5kZXIg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4gIGNvbnN0IGZpbHRlcmVkID0gb3V0YWdlcy5maWx0ZXIobyA9PlxuICAgIGZpbHRlciA9PT0gJ0FMTCcgfHwgby5zdGF0dXMudG9VcHBlckNhc2UoKS5pbmNsdWRlcyhmaWx0ZXIpXG4gIClcbiAgY29uc3Qgb3BlbkNvdW50ID0gb3V0YWdlcy5maWx0ZXIobyA9PiBvLnN0YXR1cy50b1VwcGVyQ2FzZSgpLmluY2x1ZGVzKCdPUEVOJykpLmxlbmd0aFxuICBjb25zdCBkb25lQ291bnQgPSBvdXRhZ2VzLmZpbHRlcihvID0+IG8uc3RhdHVzLnRvVXBwZXJDYXNlKCkuaW5jbHVkZXMoJ0NPTVBMRVRFJykpLmxlbmd0aFxuXG4gIGNvbnN0IEMgPSB7XG4gICAgYmc6ICAgICAgICAgICcjMWExYTFhJyxcbiAgICBwYW5lbDogICAgICAgJyMyNDI0MjQnLFxuICAgIGJvcmRlcjogICAgICAnIzNhM2EzYScsXG4gICAgdGV4dFByaW1hcnk6ICcjZThlOGU4JyxcbiAgICB0ZXh0TXV0ZWQ6ICAgJyNhMGEwYTAnLFxuICAgIHRleHREaW06ICAgICAnIzY2NicsXG4gICAgc2VsQmc6ICAgICAgICcjMWUyZTFlJyxcbiAgICBzZWxCYXI6ICAgICAgJyM1MmI3ODgnLFxuICAgIGJhZGdlT3BlbjogICB7IGJnOiAnIzFhMmUxYScsIGZnOiAnIzUyYjc4OCcgfSxcbiAgICBiYWRnZURvbmU6ICAgeyBiZzogJyMyYTFhMWEnLCBmZzogJyNkMDcwNzAnIH0sXG4gICAgdGFnQmc6ICAgICAgICcjMWUyODIwJyxcbiAgICB0YWdGZzogICAgICAgJyM3ZWNmYWEnLFxuICB9XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGhlaWdodDogJzEwMCUnLCBiYWNrZ3JvdW5kOiBDLmJnLCBjb2xvcjogQy50ZXh0UHJpbWFyeSwgZm9udEZhbWlseTogJ1NlZ29lIFVJLCBzeXN0ZW0tdWksIHNhbnMtc2VyaWYnLCBvdmVyZmxvdzogJ2hpZGRlbicgfX0+XG5cbiAgICAgIHttYXBXaWRnZXRJZCAmJiAoXG4gICAgICAgIDxKaW11TWFwVmlld0NvbXBvbmVudCB1c2VNYXBXaWRnZXRJZD17bWFwV2lkZ2V0SWR9IG9uQWN0aXZlVmlld0NoYW5nZT17b25BY3RpdmVWaWV3Q2hhbmdlfSAvPlxuICAgICAgKX1cblxuICAgICAgey8qIEhlYWRlciAqL31cbiAgICAgIDxkaXYgc3R5bGU9e3sgYmFja2dyb3VuZDogQy5wYW5lbCwgYm9yZGVyQm90dG9tOiBgMXB4IHNvbGlkICR7Qy5ib3JkZXJ9YCwgcGFkZGluZzogJzlweCAxMnB4JywgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiA4LCBmbGV4U2hyaW5rOiAwIH19PlxuICAgICAgICA8c3ZnIHdpZHRoPVwiMTRcIiBoZWlnaHQ9XCIxNFwiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT17Qy5zZWxCYXJ9IHN0cm9rZVdpZHRoPVwiMi4yXCIgc3Ryb2tlTGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlTGluZWpvaW49XCJyb3VuZFwiPlxuICAgICAgICAgIDxwYXRoIGQ9XCJNMTIgMkM4LjEzIDIgNSA1LjEzIDUgOWMwIDUuMjUgNyAxMyA3IDEzczctNy43NSA3LTEzYzAtMy44Ny0zLjEzLTctNy03elwiLz5cbiAgICAgICAgICA8Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjlcIiByPVwiMi41XCIvPlxuICAgICAgICA8L3N2Zz5cbiAgICAgICAgPHNwYW4gc3R5bGU9e3sgZm9udFNpemU6IDExLCBmb250V2VpZ2h0OiA3MDAsIGNvbG9yOiBDLnRleHRQcmltYXJ5LCBsZXR0ZXJTcGFjaW5nOiAnMC4wNmVtJywgdGV4dFRyYW5zZm9ybTogJ3VwcGVyY2FzZScgfX0+QWN0aXZlIE91dGFnZXM8L3NwYW4+XG4gICAgICAgIDxzcGFuIHN0eWxlPXt7IG1hcmdpbkxlZnQ6ICdhdXRvJywgZm9udFNpemU6IDEwLCBiYWNrZ3JvdW5kOiBDLmJhZGdlT3Blbi5iZywgY29sb3I6IEMuYmFkZ2VPcGVuLmZnLCBwYWRkaW5nOiAnMnB4IDdweCcsIGJvcmRlclJhZGl1czogMTAsIGJvcmRlcjogYDFweCBzb2xpZCAke0MuYm9yZGVyfWAgfX0+e29wZW5Db3VudH0gT3Blbjwvc3Bhbj5cbiAgICAgICAgPHNwYW4gc3R5bGU9e3sgZm9udFNpemU6IDEwLCBiYWNrZ3JvdW5kOiBDLmJhZGdlRG9uZS5iZywgY29sb3I6IEMuYmFkZ2VEb25lLmZnLCBwYWRkaW5nOiAnMnB4IDdweCcsIGJvcmRlclJhZGl1czogMTAsIGJvcmRlcjogYDFweCBzb2xpZCAke0MuYm9yZGVyfWAgfX0+e2RvbmVDb3VudH0gRG9uZTwvc3Bhbj5cbiAgICAgICAge3NlbGVjdGVkICE9PSBudWxsICYmIChcbiAgICAgICAgICA8YnV0dG9uIG9uQ2xpY2s9e3Jlc2V0fSB0aXRsZT1cIkNsZWFyIHNlbGVjdGlvblwiIHN0eWxlPXt7XG4gICAgICAgICAgICBtYXJnaW5MZWZ0OiA0LCBiYWNrZ3JvdW5kOiAnbm9uZScsIGJvcmRlcjogYDFweCBzb2xpZCAke0MuYm9yZGVyfWAsIGJvcmRlclJhZGl1czogNixcbiAgICAgICAgICAgIGNvbG9yOiBDLnRleHRNdXRlZCwgY3Vyc29yOiAncG9pbnRlcicsIGZvbnRTaXplOiAxMCwgcGFkZGluZzogJzJweCA4cHgnLCBsaW5lSGVpZ2h0OiAxLjRcbiAgICAgICAgICB9fT7inJUgUmVzZXQ8L2J1dHRvbj5cbiAgICAgICAgKX1cbiAgICAgIDwvZGl2PlxuXG4gICAgICB7LyogUm9hZCBzdGF0dXMgKi99XG4gICAgICB7cm9hZFN0YXR1cyAmJiAoXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgbWFyZ2luOiAnNXB4IDEwcHggMCcsIGJhY2tncm91bmQ6IEMucGFuZWwsIGJvcmRlcjogYDFweCBzb2xpZCAke0MuYm9yZGVyfWAsIGJvcmRlclJhZGl1czogNiwgcGFkZGluZzogJzRweCAxMHB4JywgZm9udFNpemU6IDExLCBjb2xvcjogcm9hZFN0YXR1cy5pbmNsdWRlcygnZmFpbGVkJykgPyAnI2UwNzA3MCcgOiBDLnRleHRNdXRlZCwgZmxleFNocmluazogMCB9fT5cbiAgICAgICAgICB7cm9hZFN0YXR1c31cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuXG4gICAgICB7LyogRmlsdGVyIHRhYnMgKi99XG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA1LCBwYWRkaW5nOiAnN3B4IDEwcHgnLCBib3JkZXJCb3R0b206IGAxcHggc29saWQgJHtDLmJvcmRlcn1gLCBiYWNrZ3JvdW5kOiBDLnBhbmVsLCBmbGV4U2hyaW5rOiAwIH19PlxuICAgICAgICB7KFsnQUxMJywgJ09QRU4nLCAnQ09NUExFVEUnXSBhcyBjb25zdCkubWFwKGYgPT4gKFxuICAgICAgICAgIDxidXR0b24ga2V5PXtmfSBvbkNsaWNrPXsoKSA9PiBzZXRGaWx0ZXIoZil9IHN0eWxlPXt7XG4gICAgICAgICAgICBmb250U2l6ZTogMTAsIHBhZGRpbmc6ICczcHggMTBweCcsIGJvcmRlclJhZGl1czogMTAsIGJvcmRlcjogJzFweCBzb2xpZCcsXG4gICAgICAgICAgICBib3JkZXJDb2xvcjogZmlsdGVyID09PSBmID8gQy5zZWxCYXIgOiBDLmJvcmRlcixcbiAgICAgICAgICAgIGJhY2tncm91bmQ6IGZpbHRlciA9PT0gZiA/IEMuc2VsQmcgOiAndHJhbnNwYXJlbnQnLFxuICAgICAgICAgICAgY29sb3I6IGZpbHRlciA9PT0gZiA/IEMuc2VsQmFyIDogQy50ZXh0RGltLFxuICAgICAgICAgICAgY3Vyc29yOiAncG9pbnRlcicsIGZvbnRXZWlnaHQ6IGZpbHRlciA9PT0gZiA/IDYwMCA6IDQwMCwgbGV0dGVyU3BhY2luZzogJzAuMDRlbSdcbiAgICAgICAgICB9fT57Zn08L2J1dHRvbj5cbiAgICAgICAgKSl9XG4gICAgICA8L2Rpdj5cblxuICAgICAgey8qIFdvcmsgb3JkZXIgbGlzdCAqL31cbiAgICAgIDxkaXYgc3R5bGU9e3sgb3ZlcmZsb3dZOiAnYXV0bycsIGZsZXg6IDEgfX0+XG4gICAgICAgIHtsb2FkaW5nICYmIDxkaXYgc3R5bGU9e3sgcGFkZGluZzogMTYsIGNvbG9yOiBDLnRleHREaW0sIGZvbnRTaXplOiAxMiB9fT5Mb2FkaW5nIG91dGFnZXMuLi48L2Rpdj59XG4gICAgICAgIHshbG9hZGluZyAmJiBmaWx0ZXJlZC5sZW5ndGggPT09IDAgJiYgPGRpdiBzdHlsZT17eyBwYWRkaW5nOiAxNiwgY29sb3I6IEMudGV4dERpbSwgZm9udFNpemU6IDEyIH19Pk5vIHdvcmsgb3JkZXJzLjwvZGl2Pn1cbiAgICAgICAge2ZpbHRlcmVkLm1hcChvID0+IHtcbiAgICAgICAgICBjb25zdCBpc09wZW4gICA9IG8uc3RhdHVzLnRvVXBwZXJDYXNlKCkuaW5jbHVkZXMoJ09QRU4nKVxuICAgICAgICAgIGNvbnN0IGlzU2VsICAgID0gc2VsZWN0ZWQgPT09IG8ub2JqZWN0SWRcbiAgICAgICAgICBjb25zdCBub0Nvb3JkcyA9ICFvLmxhdCB8fCAhby5sb25cbiAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgPGRpdiBrZXk9e28ub2JqZWN0SWR9IG9uQ2xpY2s9eygpID0+IHsgdm9pZCBzZWxlY3RPdXRhZ2UobykgfX1cbiAgICAgICAgICAgICAgc3R5bGU9e3tcbiAgICAgICAgICAgICAgICBwYWRkaW5nOiAnOXB4IDEycHgnLCBib3JkZXJCb3R0b206IGAxcHggc29saWQgJHtDLmJvcmRlcn1gLCBjdXJzb3I6ICdwb2ludGVyJyxcbiAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiBpc1NlbCA/IEMuc2VsQmcgOiAndHJhbnNwYXJlbnQnLFxuICAgICAgICAgICAgICAgIGJvcmRlckxlZnQ6IGAzcHggc29saWQgJHtpc1NlbCA/IEMuc2VsQmFyIDogJ3RyYW5zcGFyZW50J31gLFxuICAgICAgICAgICAgICAgIG9wYWNpdHk6IG5vQ29vcmRzICYmICFvLnRleHQzID8gMC41IDogMSxcbiAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiAnYmFja2dyb3VuZCAwLjFzJ1xuICAgICAgICAgICAgICB9fT5cbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDYsIG1hcmdpbkJvdHRvbTogMyB9fT5cbiAgICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBmb250U2l6ZTogOSwgZm9udEZhbWlseTogJ21vbm9zcGFjZScsIGNvbG9yOiBDLnRleHREaW0gfX0+V08te28ud29ya09yZGVySWR9PC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICBmb250U2l6ZTogOSwgcGFkZGluZzogJzFweCA2cHgnLCBib3JkZXJSYWRpdXM6IDgsXG4gICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiBpc09wZW4gPyBDLmJhZGdlT3Blbi5iZyA6IEMuYmFkZ2VEb25lLmJnLFxuICAgICAgICAgICAgICAgICAgY29sb3I6IGlzT3BlbiA/IEMuYmFkZ2VPcGVuLmZnIDogQy5iYWRnZURvbmUuZmcsXG4gICAgICAgICAgICAgICAgICBib3JkZXI6IGAxcHggc29saWQgJHtDLmJvcmRlcn1gXG4gICAgICAgICAgICAgICAgfX0+e2lzT3BlbiA/ICdPUEVOJyA6ICdET05FJ308L3NwYW4+XG4gICAgICAgICAgICAgICAge25vQ29vcmRzICYmICFvLnRleHQzICYmIChcbiAgICAgICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiA5LCBwYWRkaW5nOiAnMXB4IDZweCcsIGJvcmRlclJhZGl1czogOCwgYmFja2dyb3VuZDogJyMyYTJhMmEnLCBjb2xvcjogQy50ZXh0RGltLCBib3JkZXI6IGAxcHggc29saWQgJHtDLmJvcmRlcn1gIH19IHRpdGxlPVwiTm90IHBsYWNlZCBvbiBtYXBcIj5ubyBsb2NhdGlvbjwvc3Bhbj5cbiAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGZvbnRXZWlnaHQ6IDUwMCwgY29sb3I6IEMudGV4dFByaW1hcnksIG1hcmdpbkJvdHRvbTogMyB9fT57by5kZXNjcmlwdGlvbiB8fCAnKG5vIGRlc2NyaXB0aW9uKSd9PC9kaXY+XG4gICAgICAgICAgICAgIHtvLnRleHQyICYmIChcbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMCwgY29sb3I6IEMudGFnRmcsIGJhY2tncm91bmQ6IEMudGFnQmcsIHBhZGRpbmc6ICcxcHggNnB4JywgYm9yZGVyUmFkaXVzOiAzLCBkaXNwbGF5OiAnaW5saW5lLWJsb2NrJywgbWF4V2lkdGg6ICcxMDAlJywgb3ZlcmZsb3c6ICdoaWRkZW4nLCB0ZXh0T3ZlcmZsb3c6ICdlbGxpcHNpcycsIHdoaXRlU3BhY2U6ICdub3dyYXAnIH19PlxuICAgICAgICAgICAgICAgICAge28udGV4dDJ9XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgIHtvLmFkZHJlc3MgJiYgKFxuICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEwLCBjb2xvcjogQy50ZXh0RGltLCBtYXJnaW5Ub3A6IDIsIHdoaXRlU3BhY2U6ICdub3dyYXAnLCBvdmVyZmxvdzogJ2hpZGRlbicsIHRleHRPdmVyZmxvdzogJ2VsbGlwc2lzJyB9fT57by5hZGRyZXNzfTwvZGl2PlxuICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgKVxuICAgICAgICB9KX1cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApXG59XG5cbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9