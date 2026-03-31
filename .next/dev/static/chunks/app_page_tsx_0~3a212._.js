(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$OrbitControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/OrbitControls.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$PerspectiveCamera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/PerspectiveCamera.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$shapes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/shapes.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Line.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
// --- 形状データの定義 (変更なし) ---
const SHAPES = {
    cube: {
        name: "立方体",
        geometry: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
            args: [
                2,
                2,
                2
            ]
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 11,
            columnNumber: 15
        }, ("TURBOPACK compile-time value", void 0)),
        edges: [
            [
                [
                    -1,
                    -1,
                    -1
                ],
                [
                    1,
                    -1,
                    -1
                ]
            ],
            [
                [
                    1,
                    -1,
                    -1
                ],
                [
                    1,
                    1,
                    -1
                ]
            ],
            [
                [
                    1,
                    1,
                    -1
                ],
                [
                    -1,
                    1,
                    -1
                ]
            ],
            [
                [
                    -1,
                    1,
                    -1
                ],
                [
                    -1,
                    -1,
                    -1
                ]
            ],
            [
                [
                    -1,
                    -1,
                    1
                ],
                [
                    1,
                    -1,
                    1
                ]
            ],
            [
                [
                    1,
                    -1,
                    1
                ],
                [
                    1,
                    1,
                    1
                ]
            ],
            [
                [
                    1,
                    1,
                    1
                ],
                [
                    -1,
                    1,
                    1
                ]
            ],
            [
                [
                    -1,
                    1,
                    1
                ],
                [
                    -1,
                    -1,
                    1
                ]
            ],
            [
                [
                    -1,
                    -1,
                    -1
                ],
                [
                    -1,
                    -1,
                    1
                ]
            ],
            [
                [
                    1,
                    -1,
                    -1
                ],
                [
                    1,
                    -1,
                    1
                ]
            ],
            [
                [
                    1,
                    1,
                    -1
                ],
                [
                    1,
                    1,
                    1
                ]
            ],
            [
                [
                    -1,
                    1,
                    -1
                ],
                [
                    -1,
                    1,
                    1
                ]
            ]
        ]
    },
    balk: {
        name: "直方体",
        geometry: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
            args: [
                1,
                2,
                3
            ]
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 20,
            columnNumber: 15
        }, ("TURBOPACK compile-time value", void 0)),
        edges: [
            [
                [
                    -0.5,
                    -1,
                    -1.5
                ],
                [
                    0.5,
                    -1,
                    -1.5
                ]
            ],
            [
                [
                    0.5,
                    -1,
                    -1.5
                ],
                [
                    0.5,
                    1,
                    -1.5
                ]
            ],
            [
                [
                    0.5,
                    1,
                    -1.5
                ],
                [
                    -0.5,
                    1,
                    -1.5
                ]
            ],
            [
                [
                    -0.5,
                    1,
                    -1.5
                ],
                [
                    -0.5,
                    -1,
                    -1.5
                ]
            ],
            [
                [
                    -0.5,
                    -1,
                    1.5
                ],
                [
                    0.5,
                    -1,
                    1.5
                ]
            ],
            [
                [
                    0.5,
                    -1,
                    1.5
                ],
                [
                    0.5,
                    1,
                    1.5
                ]
            ],
            [
                [
                    0.5,
                    1,
                    1.5
                ],
                [
                    -0.5,
                    1,
                    1.5
                ]
            ],
            [
                [
                    -0.5,
                    1,
                    1.5
                ],
                [
                    -0.5,
                    -1,
                    1.5
                ]
            ],
            [
                [
                    -0.5,
                    -1,
                    -1.5
                ],
                [
                    -0.5,
                    -1,
                    1.5
                ]
            ],
            [
                [
                    0.5,
                    -1,
                    -1.5
                ],
                [
                    0.5,
                    -1,
                    1.5
                ]
            ],
            [
                [
                    0.5,
                    1,
                    -1.5
                ],
                [
                    0.5,
                    1,
                    1.5
                ]
            ],
            [
                [
                    -0.5,
                    1,
                    -1.5
                ],
                [
                    -0.5,
                    1,
                    1.5
                ]
            ]
        ]
    },
    tri_prism: {
        name: "三角柱",
        geometry: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
            args: [
                1.2,
                1.2,
                2,
                3
            ]
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 29,
            columnNumber: 15
        }, ("TURBOPACK compile-time value", void 0)),
        edges: [
            [
                [
                    0,
                    -1,
                    1.2
                ],
                [
                    1.04,
                    -1,
                    -0.6
                ]
            ],
            [
                [
                    1.04,
                    -1,
                    -0.6
                ],
                [
                    -1.04,
                    -1,
                    -0.6
                ]
            ],
            [
                [
                    -1.04,
                    -1,
                    -0.6
                ],
                [
                    0,
                    -1,
                    1.2
                ]
            ],
            [
                [
                    0,
                    1,
                    1.2
                ],
                [
                    1.04,
                    1,
                    -0.6
                ]
            ],
            [
                [
                    1.04,
                    1,
                    -0.6
                ],
                [
                    -1.04,
                    1,
                    -0.6
                ]
            ],
            [
                [
                    -1.04,
                    1,
                    -0.6
                ],
                [
                    0,
                    1,
                    1.2
                ]
            ],
            [
                [
                    0,
                    -1,
                    1.2
                ],
                [
                    0,
                    1,
                    1.2
                ]
            ],
            [
                [
                    1.04,
                    -1,
                    -0.6
                ],
                [
                    1.04,
                    1,
                    -0.6
                ]
            ],
            [
                [
                    -1.04,
                    -1,
                    -0.6
                ],
                [
                    -1.04,
                    1,
                    -0.6
                ]
            ]
        ]
    },
    pyramid: {
        name: "四角錐",
        geometry: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("coneGeometry", {
            args: [
                1.414,
                2,
                4,
                1,
                false,
                Math.PI / 4
            ]
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 38,
            columnNumber: 15
        }, ("TURBOPACK compile-time value", void 0)),
        edges: [
            [
                [
                    -1,
                    -1,
                    -1
                ],
                [
                    1,
                    -1,
                    -1
                ]
            ],
            [
                [
                    1,
                    -1,
                    -1
                ],
                [
                    1,
                    -1,
                    1
                ]
            ],
            [
                [
                    1,
                    -1,
                    1
                ],
                [
                    -1,
                    -1,
                    1
                ]
            ],
            [
                [
                    -1,
                    -1,
                    1
                ],
                [
                    -1,
                    -1,
                    -1
                ]
            ],
            [
                [
                    -1,
                    -1,
                    -1
                ],
                [
                    0,
                    1,
                    0
                ]
            ],
            [
                [
                    1,
                    -1,
                    -1
                ],
                [
                    0,
                    1,
                    0
                ]
            ],
            [
                [
                    1,
                    -1,
                    1
                ],
                [
                    0,
                    1,
                    0
                ]
            ],
            [
                [
                    -1,
                    -1,
                    1
                ],
                [
                    0,
                    1,
                    0
                ]
            ]
        ]
    }
};
function Home() {
    _s();
    const [shapeKey, setShapeKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("cube");
    const [points, setPoints] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const currentShape = SHAPES[shapeKey];
    // クリックした際に「一番近い辺」を探し、その辺上の最近接点を取得する関数
    const handleCanvasClick = (e)=>{
        e.stopPropagation();
        const clickPoint = e.point;
        let closestPointOnEdge = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
        let minDistance = Infinity;
        currentShape.edges.forEach(([p1Arr, p2Arr])=>{
            const p1 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](...p1Arr);
            const p2 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](...p2Arr);
            const line = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line3"](p1, p2);
            const target = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
            line.closestPointToPoint(clickPoint, true, target);
            const distance = clickPoint.distanceTo(target);
            // 一定の距離（遊び）以内、かつこれまでの最小距離より近ければ更新
            if (distance < minDistance) {
                minDistance = distance;
                closestPointOnEdge.copy(target);
            }
        });
        // 辺から遠すぎる場所のクリックは無視（しきい値0.3は適宜調整）
        if (minDistance < 0.3) {
            setPoints((prev)=>[
                    ...prev,
                    closestPointOnEdge
                ]);
        }
    };
    const clippingPlane = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Home.useMemo[clippingPlane]": ()=>{
            if (points.length < 3) return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Plane"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 1, 0), 10);
            const plane = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Plane"]();
            plane.setFromCoplanarPoints(points[0], points[1], points[2]);
            return plane;
        }
    }["Home.useMemo[clippingPlane]"], [
        points
    ]);
    const fullSectionEdges = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Home.useMemo[fullSectionEdges]": ()=>{
            if (points.length < 3) return [];
            const intersects = [];
            currentShape.edges.forEach({
                "Home.useMemo[fullSectionEdges]": ([p1, p2])=>{
                    const line = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line3"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](...p1), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](...p2));
                    const target = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
                    if (clippingPlane.intersectLine(line, target)) {
                        if (!intersects.some({
                            "Home.useMemo[fullSectionEdges]": (p)=>p.distanceTo(target) < 0.01
                        }["Home.useMemo[fullSectionEdges]"])) intersects.push(target.clone());
                    }
                }
            }["Home.useMemo[fullSectionEdges]"]);
            if (intersects.length < 3) return [];
            const center = intersects.reduce({
                "Home.useMemo[fullSectionEdges].center": (acc, p)=>acc.add(p)
            }["Home.useMemo[fullSectionEdges].center"], new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()).divideScalar(intersects.length);
            const normal = clippingPlane.normal;
            let refX = normal.clone().cross(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 1, 0));
            if (refX.lengthSq() < 0.0001) refX = normal.clone().cross(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](1, 0, 0));
            refX.normalize();
            const refY = normal.clone().cross(refX).normalize();
            intersects.sort({
                "Home.useMemo[fullSectionEdges]": (a, b)=>{
                    const vA = a.clone().sub(center);
                    const vB = b.clone().sub(center);
                    return Math.atan2(vA.dot(refY), vA.dot(refX)) - Math.atan2(vB.dot(refY), vB.dot(refX));
                }
            }["Home.useMemo[fullSectionEdges]"]);
            const path = intersects.map({
                "Home.useMemo[fullSectionEdges].path": (p)=>[
                        p.x,
                        p.y,
                        p.z
                    ]
            }["Home.useMemo[fullSectionEdges].path"]);
            path.push([
                intersects[0].x,
                intersects[0].y,
                intersects[0].z
            ]);
            return path;
        }
    }["Home.useMemo[fullSectionEdges]"], [
        points,
        clippingPlane,
        currentShape
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        style: {
            width: "100vw",
            height: "100vh",
            background: "#111",
            position: "relative"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "absolute",
                    top: 20,
                    left: 20,
                    zIndex: 10,
                    color: "white",
                    background: "rgba(0,0,0,0.8)",
                    padding: "20px",
                    borderRadius: "10px",
                    maxWidth: "320px"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        style: {
                            margin: "0 0 10px 0"
                        },
                        children: "立体切断シミュレーター"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontSize: "12px",
                            color: "#ccc",
                            marginBottom: "10px"
                        },
                        children: "※辺の上をクリックして点を打ってください"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "5px",
                            marginBottom: "15px"
                        },
                        children: Object.keys(SHAPES).map((key)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>{
                                    setShapeKey(key);
                                    setPoints([]);
                                },
                                style: {
                                    padding: "5px 10px",
                                    background: shapeKey === key ? "#00ff88" : "#444",
                                    border: "none",
                                    color: "white",
                                    cursor: "pointer",
                                    borderRadius: "3px",
                                    fontSize: "12px"
                                },
                                children: SHAPES[key].name
                            }, key, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 122,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setPoints([]),
                        style: {
                            width: "100%",
                            padding: "8px",
                            background: "#ff4444",
                            border: "none",
                            color: "white",
                            borderRadius: "5px",
                            cursor: "pointer"
                        },
                        children: "リセット"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
                gl: {
                    localClippingEnabled: true
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$PerspectiveCamera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"], {
                        makeDefault: true,
                        position: [
                            4,
                            4,
                            4
                        ]
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                        intensity: 1
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                        position: [
                            10,
                            10,
                            10
                        ],
                        intensity: 1.5
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        onClick: handleCanvasClick,
                        children: [
                            currentShape.geometry,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#00a878",
                                clippingPlanes: points.length >= 3 ? [
                                    clippingPlane
                                ] : [],
                                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 140,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        children: [
                            currentShape.geometry,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                                color: "white",
                                wireframe: true,
                                transparent: true,
                                opacity: 0.3
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 149,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    points.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$shapes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sphere"], {
                            args: [
                                0.07
                            ],
                            position: p,
                            renderOrder: 999,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                                color: "#00ff88",
                                depthTest: false
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 154,
                                columnNumber: 13
                            }, this)
                        }, i, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this)),
                    points.length >= 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                        points: fullSectionEdges,
                        color: "white",
                        lineWidth: 6,
                        renderOrder: 100
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 158,
                        columnNumber: 32
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$OrbitControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OrbitControls"], {}, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 160,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 116,
        columnNumber: 5
    }, this);
}
_s(Home, "PtyP6MVS9bVxPlAhCkUosMSqeGk=");
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_page_tsx_0~3a212._.js.map