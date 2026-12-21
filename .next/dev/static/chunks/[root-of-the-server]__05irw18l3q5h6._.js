(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[hmr-entry]/hmr-entry.js { ENTRY => \"[project]/pages/index\" }",(function(__turbopack_context__){


__turbopack_context__.r("[next]/entry/page-loader.ts { PAGE => \"[project]/pages/index.tsx [client] (ecmascript)\" } [client] (ecmascript)");
}),"[project]/components/HeroRobot3D.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HeroRobot3D
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$OrbitControls$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/OrbitControls.js [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
;
const RobotModel = ()=>{
    _s();
    const groupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const headRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const coreRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "RobotModel.useFrame": (state)=>{
            const t = state.clock.getElapsedTime();
            if (groupRef.current) {
                groupRef.current.rotation.y = Math.sin(t * 0.45) * 0.35 + t * 0.12;
                groupRef.current.position.y = -0.15 + Math.sin(t * 1.4) * 0.06;
            }
            if (headRef.current) {
                headRef.current.rotation.y = Math.sin(t * 0.8) * 0.18;
            }
            if (coreRef.current) {
                coreRef.current.rotation.z = t * 0.9;
            }
        }
    }["RobotModel.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    -2.25,
                    0
                ],
                rotation: [
                    -Math.PI / 2,
                    0,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ringGeometry", {
                        args: [
                            1.2,
                            1.38,
                            48
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                        color: "#00e5ff",
                        transparent: true,
                        opacity: 0.5
                    }, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/HeroRobot3D.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    -2.26,
                    0
                ],
                rotation: [
                    -Math.PI / 2,
                    0,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ringGeometry", {
                        args: [
                            1.6,
                            1.66,
                            48
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                        color: "#39ff14",
                        transparent: true,
                        opacity: 0.35
                    }, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/HeroRobot3D.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ref: groupRef,
                position: [
                    0,
                    -0.15,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        position: [
                            0,
                            0.25,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                args: [
                                    1.28,
                                    1.1,
                                    0.66
                                ]
                            }, void 0, false, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#192544",
                                roughness: 0.28,
                                metalness: 0.72
                            }, void 0, false, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        position: [
                            0,
                            -0.5,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                args: [
                                    0.38,
                                    0.45,
                                    0.55,
                                    16
                                ]
                            }, void 0, false, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#0f172a",
                                roughness: 0.4,
                                metalness: 0.65
                            }, void 0, false, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        position: [
                            0,
                            -0.82,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                args: [
                                    0.98,
                                    0.34,
                                    0.52
                                ]
                            }, void 0, false, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#192544",
                                roughness: 0.3,
                                metalness: 0.7
                            }, void 0, false, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 53,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        ref: coreRef,
                        position: [
                            0,
                            0.32,
                            0.345
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ringGeometry", {
                                        args: [
                                            0.14,
                                            0.21,
                                            24
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 59,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                                        color: "#00e5ff"
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 60,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 58,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circleGeometry", {
                                        args: [
                                            0.1,
                                            24
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 63,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                                        color: "#39ff14"
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 64,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        position: [
                            0,
                            0.92,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                args: [
                                    0.18,
                                    0.22,
                                    0.26,
                                    16
                                ]
                            }, void 0, false, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 70,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#0f172a",
                                roughness: 0.35,
                                metalness: 0.75
                            }, void 0, false, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        ref: headRef,
                        position: [
                            0,
                            1.38,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                                        args: [
                                            0.44,
                                            32,
                                            24
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 77,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#213158",
                                        roughness: 0.24,
                                        metalness: 0.78
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 78,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 76,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    0,
                                    0.04,
                                    0.34
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            0.56,
                                            0.17,
                                            0.16
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 82,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#00e5ff",
                                        emissive: "#00e5ff",
                                        emissiveIntensity: 1.6,
                                        roughness: 0.05
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 83,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    -0.14,
                                    0.04,
                                    0.43
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                                        args: [
                                            0.045,
                                            16,
                                            16
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 92,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#39ff14",
                                        emissive: "#39ff14",
                                        emissiveIntensity: 2
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 93,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 91,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    0.14,
                                    0.04,
                                    0.43
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                                        args: [
                                            0.045,
                                            16,
                                            16
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 96,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#39ff14",
                                        emissive: "#39ff14",
                                        emissiveIntensity: 2
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 97,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 95,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    -0.45,
                                    0.02,
                                    0
                                ],
                                rotation: [
                                    0,
                                    0,
                                    Math.PI / 2
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                        args: [
                                            0.11,
                                            0.11,
                                            0.08,
                                            16
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 101,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#00e5ff",
                                        emissive: "#00e5ff",
                                        emissiveIntensity: 0.6
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 102,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    0.45,
                                    0.02,
                                    0
                                ],
                                rotation: [
                                    0,
                                    0,
                                    Math.PI / 2
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                        args: [
                                            0.11,
                                            0.11,
                                            0.08,
                                            16
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 105,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#00e5ff",
                                        emissive: "#00e5ff",
                                        emissiveIntensity: 0.6
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 106,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        position: [
                            -0.86,
                            0.52,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                                        args: [
                                            0.24,
                                            20,
                                            20
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 113,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#24355e",
                                        roughness: 0.28,
                                        metalness: 0.75
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 114,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 112,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    -0.04,
                                    -0.52,
                                    0
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            0.26,
                                            0.85,
                                            0.28
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 117,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#192544",
                                        roughness: 0.3,
                                        metalness: 0.7
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 118,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 116,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    -0.04,
                                    -1.0,
                                    0
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                                        args: [
                                            0.13,
                                            16,
                                            16
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 121,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#00e5ff",
                                        emissive: "#00e5ff",
                                        emissiveIntensity: 0.8
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 122,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 120,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 111,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        position: [
                            0.86,
                            0.52,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                                        args: [
                                            0.24,
                                            20,
                                            20
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 129,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#24355e",
                                        roughness: 0.28,
                                        metalness: 0.75
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 130,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 128,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    0.04,
                                    -0.52,
                                    0
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            0.26,
                                            0.85,
                                            0.28
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 133,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#192544",
                                        roughness: 0.3,
                                        metalness: 0.7
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 134,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    0.04,
                                    -1.0,
                                    0
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                                        args: [
                                            0.13,
                                            16,
                                            16
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#00e5ff",
                                        emissive: "#00e5ff",
                                        emissiveIntensity: 0.8
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 138,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        position: [
                            -0.3,
                            -1.35,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            0.34,
                                            0.92,
                                            0.36
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 145,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#192544",
                                        roughness: 0.3,
                                        metalness: 0.7
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 146,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    0,
                                    -0.58,
                                    0.1
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            0.4,
                                            0.22,
                                            0.62
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 149,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#24355e",
                                        roughness: 0.28,
                                        metalness: 0.76
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 150,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        position: [
                            0.3,
                            -1.35,
                            0
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            0.34,
                                            0.92,
                                            0.36
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 157,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#192544",
                                        roughness: 0.3,
                                        metalness: 0.7
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 156,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    0,
                                    -0.58,
                                    0.1
                                ],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            0.4,
                                            0.22,
                                            0.62
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 161,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "#24355e",
                                        roughness: 0.28,
                                        metalness: 0.76
                                    }, void 0, false, {
                                        fileName: "[project]/components/HeroRobot3D.tsx",
                                        lineNumber: 162,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/HeroRobot3D.tsx",
                                lineNumber: 160,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/HeroRobot3D.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/HeroRobot3D.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(RobotModel, "1EVHqUmhTnLzzIKmnWbgomRPBBQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = RobotModel;
function HeroRobot3D() {
    _s1();
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroRobot3D.useEffect": ()=>{
            setMounted(true);
        }
    }["HeroRobot3D.useEffect"], []);
    if (!mounted) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full h-[360px] md:h-[420px] rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] flex items-center justify-center text-sm text-[var(--muted)]",
            children: "Loading 3D Humanoid Model..."
        }, void 0, false, {
            fileName: "[project]/components/HeroRobot3D.tsx",
            lineNumber: 179,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full h-[360px] md:h-[420px] rounded-2xl border border-[var(--glass-border)] bg-[rgba(5,9,22,0.75)] overflow-hidden shadow-2xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-3 left-4 z-10 flex items-center gap-2 text-[11px] uppercase tracking-widest text-[var(--accent-cyan)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-block w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 188,
                        columnNumber: 9
                    }, this),
                    "Interactive 3D • Drag to rotate"
                ]
            }, void 0, true, {
                fileName: "[project]/components/HeroRobot3D.tsx",
                lineNumber: 187,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
                camera: {
                    position: [
                        0,
                        0.4,
                        6.2
                    ],
                    fov: 44
                },
                gl: {
                    alpha: true,
                    antialias: true
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                        intensity: 0.75,
                        color: "#dce7ff"
                    }, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 192,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                        position: [
                            5,
                            8,
                            7
                        ],
                        intensity: 1.6,
                        color: "#ffffff"
                    }, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 193,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                        position: [
                            -6,
                            2,
                            -4
                        ],
                        intensity: 1.1,
                        color: "#39ff14"
                    }, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 194,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                        position: [
                            0,
                            1.8,
                            3
                        ],
                        intensity: 1.8,
                        color: "#00e5ff"
                    }, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 195,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$OrbitControls$2e$js__$5b$client$5d$__$28$ecmascript$29$__["OrbitControls"], {
                        enableDamping: true,
                        dampingFactor: 0.06,
                        enablePan: false,
                        enableZoom: false
                    }, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RobotModel, {}, void 0, false, {
                        fileName: "[project]/components/HeroRobot3D.tsx",
                        lineNumber: 197,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/HeroRobot3D.tsx",
                lineNumber: 191,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/HeroRobot3D.tsx",
        lineNumber: 186,
        columnNumber: 5
    }, this);
}
_s1(HeroRobot3D, "LrrVfNW3d1raFE0BNzCTILYmIfo=");
_c1 = HeroRobot3D;
var _c, _c1;
__turbopack_context__.k.register(_c, "RobotModel");
__turbopack_context__.k.register(_c1, "HeroRobot3D");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/NavigationBar.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NavigationBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/presentation.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
function NavigationBar({ currentSection, goToSection, isMenuOpen, setMenuOpen, showNotes, setShowNotes, isFullscreen, onToggleFullscreen }) {
    _s();
    const [hidden, setHidden] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const lastScrollY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const progressPercent = currentSection / __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SECTIONS"].length * 100;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavigationBar.useEffect": ()=>{
            const handleScroll = {
                "NavigationBar.useEffect.handleScroll": ()=>{
                    const y = window.scrollY;
                    const delta = y - lastScrollY.current;
                    if (y < 80) {
                        setHidden(false);
                    } else if (delta > 6) {
                        setHidden(true);
                    } else if (delta < -6) {
                        setHidden(false);
                    }
                    lastScrollY.current = y;
                }
            }["NavigationBar.useEffect.handleScroll"];
            window.addEventListener('scroll', handleScroll, {
                passive: true
            });
            return ({
                "NavigationBar.useEffect": ()=>window.removeEventListener('scroll', handleScroll)
            })["NavigationBar.useEffect"];
        }
    }["NavigationBar.useEffect"], []);
    const isVisible = !hidden || isMenuOpen;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[rgba(4,7,17,0.82)] border-b border-[var(--glass-border)] transition-transform duration-300 ease-out ${isVisible ? 'translate-y-0' : '-translate-y-full'}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-[2px] w-full bg-white/5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent)] transition-all duration-300",
                    style: {
                        width: `${progressPercent}%`
                    }
                }, void 0, false, {
                    fileName: "[project]/components/NavigationBar.tsx",
                    lineNumber: 59,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/NavigationBar.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>goToSection(1),
                        className: "flex items-center gap-3 shrink-0 cursor-pointer group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-9 h-9 rounded-lg bg-[rgba(10,16,38,0.9)] border border-[var(--glass-border)] group-hover:border-[var(--accent)] transition-colors flex items-center justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-5 h-5 text-[var(--accent)]",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: 2,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                            x: "4",
                                            y: "8",
                                            width: "16",
                                            height: "12",
                                            rx: "3"
                                        }, void 0, false, {
                                            fileName: "[project]/components/NavigationBar.tsx",
                                            lineNumber: 74,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M12 4v4"
                                        }, void 0, false, {
                                            fileName: "[project]/components/NavigationBar.tsx",
                                            lineNumber: 75,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: "9",
                                            cy: "14",
                                            r: "1.5",
                                            fill: "currentColor"
                                        }, void 0, false, {
                                            fileName: "[project]/components/NavigationBar.tsx",
                                            lineNumber: 76,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: "15",
                                            cy: "14",
                                            r: "1.5",
                                            fill: "currentColor"
                                        }, void 0, false, {
                                            fileName: "[project]/components/NavigationBar.tsx",
                                            lineNumber: 77,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/NavigationBar.tsx",
                                    lineNumber: 73,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/NavigationBar.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-left",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-sm md:text-base font-bold leading-none neon-text whitespace-nowrap",
                                        children: "Robotics China"
                                    }, void 0, false, {
                                        fileName: "[project]/components/NavigationBar.tsx",
                                        lineNumber: 81,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[10px] text-[var(--muted)] tracking-wider uppercase mt-0.5 hidden sm:block",
                                        children: [
                                            "Slide ",
                                            currentSection,
                                            " of ",
                                            __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SECTIONS"].length
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/NavigationBar.tsx",
                                        lineNumber: 84,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/NavigationBar.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/NavigationBar.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Slide numbers",
                        className: "hidden xl:flex items-center gap-1",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SECTIONS"].map((sec)=>{
                            const active = sec.num === currentSection;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                title: `${sec.num}. ${sec.title}`,
                                onClick: ()=>goToSection(sec.num),
                                className: `w-7 h-7 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${active ? 'bg-[var(--accent)] text-[#050813] shadow-[0_0_12px_rgba(57,255,20,0.45)]' : 'text-[var(--muted)] hover:text-white hover:bg-white/10'}`,
                                children: sec.num
                            }, sec.num, false, {
                                fileName: "[project]/components/NavigationBar.tsx",
                                lineNumber: 95,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/NavigationBar.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                title: "Toggle Speaker Notes (N)",
                                onClick: ()=>setShowNotes(!showNotes),
                                className: `px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer hidden sm:inline-flex items-center gap-1.5 ${showNotes ? 'border-[var(--accent-cyan)] bg-[rgba(0,229,255,0.12)] text-[var(--accent-cyan)]' : 'border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--muted)] hover:text-white'}`,
                                children: "Notes"
                            }, void 0, false, {
                                fileName: "[project]/components/NavigationBar.tsx",
                                lineNumber: 114,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                title: "Toggle Fullscreen (F)",
                                onClick: onToggleFullscreen,
                                className: "px-2.5 py-1.5 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] text-xs text-[var(--muted)] hover:text-white hover:border-[var(--accent-cyan)] transition-colors cursor-pointer hidden md:inline-flex items-center",
                                "aria-label": "Toggle fullscreen",
                                children: isFullscreen ? 'Exit' : 'Full'
                            }, void 0, false, {
                                fileName: "[project]/components/NavigationBar.tsx",
                                lineNumber: 127,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setMenuOpen(!isMenuOpen),
                                className: "px-3.5 py-1.5 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer",
                                children: isMenuOpen ? 'Close' : 'Sections'
                            }, void 0, false, {
                                fileName: "[project]/components/NavigationBar.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/NavigationBar.tsx",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/NavigationBar.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/NavigationBar.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_s(NavigationBar, "1K2bkxVKdc+8qICePQr9+E95+V0=");
_c = NavigationBar;
var _c;
__turbopack_context__.k.register(_c, "NavigationBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/SectionCards.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SectionRenderer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$HeroRobot3D$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/HeroRobot3D.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoGallery$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/VideoGallery.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/presentation.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
;
;
;
;
const Eyebrow = ({ text })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--accent-cyan)] mb-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
            }, void 0, false, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 27,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            text
        ]
    }, void 0, true, {
        fileName: "[project]/components/SectionCards.tsx",
        lineNumber: 26,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = Eyebrow;
const SectionHeader = ({ section, isActive })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "max-w-3xl mx-auto text-center mb-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Eyebrow, {
                text: `Section ${String(section.num).padStart(2, '0')} • ${section.eyebrow}`
            }, void 0, false, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 34,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: `text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5 ${isActive ? 'gradient-title' : 'text-white'}`,
                children: section.title
            }, void 0, false, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 35,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-base md:text-lg text-[var(--muted)] leading-relaxed",
                children: section.summary
            }, void 0, false, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 42,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/SectionCards.tsx",
        lineNumber: 33,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = SectionHeader;
function WhatIsRoboticsVisual() {
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [blend, setBlend] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0); // 0 = hardware photo, 1 = AI humanoid photo
    const [manualOverride, setManualOverride] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WhatIsRoboticsVisual.useEffect": ()=>{
            const updateFromScroll = {
                "WhatIsRoboticsVisual.useEffect.updateFromScroll": ()=>{
                    const el = containerRef.current;
                    if (!el) return;
                    const rect = el.getBoundingClientRect();
                    const vh = window.innerHeight || 800;
                    const start = vh * 0.55;
                    const end = vh * 0.12;
                    const raw = (start - rect.top) / (start - end);
                    const clamped = Math.max(0, Math.min(1, raw));
                    setBlend(clamped);
                    setManualOverride(null);
                }
            }["WhatIsRoboticsVisual.useEffect.updateFromScroll"];
            window.addEventListener('scroll', updateFromScroll, {
                passive: true
            });
            updateFromScroll();
            return ({
                "WhatIsRoboticsVisual.useEffect": ()=>window.removeEventListener('scroll', updateFromScroll)
            })["WhatIsRoboticsVisual.useEffect"];
        }
    }["WhatIsRoboticsVisual.useEffect"], []);
    const progress = manualOverride !== null ? manualOverride : blend;
    const showingAI = progress >= 0.5;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "lg:col-span-6 image-frame aspect-[4/3] max-h-[480px] mx-auto w-full relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/images/future-robot.jpg",
                alt: "Exposed humanoid robot head, joints, and internal actuators",
                className: "absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 ease-out",
                style: {
                    opacity: 1 - progress,
                    transform: `scale(${1 + progress * 0.04})`
                }
            }, void 0, false, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/images/what-is-robotics-ai.jpg",
                alt: "Futuristic AI humanoid robot interacting with glowing holographic data charts",
                className: "absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 ease-out",
                style: {
                    opacity: progress,
                    transform: `scale(${1.04 - progress * 0.04})`
                }
            }, void 0, false, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/95 via-[#040711]/60 to-transparent p-4 pt-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-left",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]",
                                        children: showingAI ? 'Scroll Reveal • 2 / 2' : 'Scroll to Reveal • 1 / 2'
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 104,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-sm font-bold text-white",
                                        children: showingAI ? 'Embodied AI & Data Intelligence' : 'Physical Hardware & Actuators'
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 107,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 103,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setManualOverride(0),
                                        className: `px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${!showingAI ? 'border-[var(--accent)] bg-[rgba(57,255,20,0.18)] text-[var(--accent)]' : 'border-white/20 bg-black/40 text-[var(--muted)] hover:text-white'}`,
                                        children: "01 Body"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 113,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setManualOverride(1),
                                        className: `px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${showingAI ? 'border-[var(--accent-cyan)] bg-[rgba(0,229,255,0.2)] text-[var(--accent-cyan)]' : 'border-white/20 bg-black/40 text-[var(--muted)] hover:text-white'}`,
                                        children: "02 AI"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 124,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 112,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 h-[2px] w-full bg-white/15 rounded-full overflow-hidden",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-cyan)] transition-all duration-150",
                            style: {
                                width: `${Math.round(progress * 100)}%`
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/SectionCards.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SectionCards.tsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
}
_s(WhatIsRoboticsVisual, "WadDyHncULl0RT34+FlDeZm+Fy8=");
_c2 = WhatIsRoboticsVisual;
function TypesInteractive() {
    _s1();
    const [selectedId, setSelectedId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ROBOT_TYPES"][0].id);
    const current = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ROBOT_TYPES"].find((r)=>r.id === selectedId) || __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ROBOT_TYPES"][0];
    const accentText = current.accent === 'green' ? 'text-[var(--accent)]' : current.accent === 'amber' ? 'text-[var(--accent-amber)]' : 'text-[var(--accent-cyan)]';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ROBOT_TYPES"].map((type)=>{
                    const active = type.id === selectedId;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setSelectedId(type.id),
                        className: `p-4 rounded-xl border text-left transition-all cursor-pointer ${active ? 'border-[var(--accent)] bg-[rgba(57,255,20,0.09)] shadow-[0_0_24px_rgba(57,255,20,0.12)]' : 'border-[var(--glass-border)] bg-[var(--glass-bg)] hover:border-[var(--accent-cyan)]/60'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-sm font-bold text-white",
                                children: type.name
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 177,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[11px] text-[var(--muted)] mt-1 leading-snug",
                                children: type.tagline
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 178,
                                columnNumber: 15
                            }, this)
                        ]
                    }, type.id, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 167,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 163,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lg:col-span-7 glass-strong rounded-2xl p-6 md:p-8 text-left relative overflow-hidden min-h-[280px] flex flex-col justify-center",
                children: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ROBOT_TYPES"].map((type)=>{
                        const isSelected = type.id === selectedId;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: type.image,
                            alt: "",
                            "aria-hidden": "true",
                            className: `absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out pointer-events-none ${isSelected ? 'opacity-[0.3] scale-100' : 'opacity-0 scale-105'}`
                        }, type.id, false, {
                            fileName: "[project]/components/SectionCards.tsx",
                            lineNumber: 189,
                            columnNumber: 13
                        }, this);
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-[#050916]/95 via-[#070d1f]/80 to-[#050916]/45 pointer-events-none",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 202,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative z-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `text-xs font-semibold uppercase tracking-[0.2em] ${accentText} mb-2`,
                                children: current.environment
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 208,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-2xl md:text-3xl font-bold text-white mb-3",
                                children: current.name
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm md:text-base text-[#dbe6f7] leading-relaxed mb-6",
                                children: current.description
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 212,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-t border-[var(--glass-border)] pt-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] uppercase tracking-widest text-[var(--muted)] mb-3",
                                        children: "Typical Real-World Examples"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 214,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-2.5",
                                        children: current.examples.map((ex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-3 py-1.5 rounded-lg bg-[#050916]/70 border border-[var(--glass-border)] text-xs font-medium text-white backdrop-blur-sm",
                                                children: ex
                                            }, ex, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 219,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 217,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 213,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 207,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SectionCards.tsx",
        lineNumber: 162,
        columnNumber: 5
    }, this);
}
_s1(TypesInteractive, "6miIvCGCoIwx1qOVme03mweljfA=");
_c3 = TypesInteractive;
function SystemsPipeline() {
    _s2();
    const [stageIndex, setStageIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const stage = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ROBOT_SYSTEMS"][stageIndex];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "image-frame aspect-[16/9] w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/images/ai-systems-chip.jpg",
                                alt: "Central AI processor chip connected to multimodal robotic data streams",
                                className: "w-full h-full object-cover object-center"
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 242,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent flex items-end p-5 text-left",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]",
                                            children: "01 • Onboard AI Core"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 249,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs md:text-sm font-medium text-[#e0edf9]",
                                            children: "Multimodal processing linking vision, audio, code, and control loops"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 252,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 248,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 247,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "image-frame aspect-[16/9] w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/images/robot-network-swarm.jpg",
                                alt: "Network of connected robots coordinated around a central glowing controller node",
                                className: "w-full h-full object-cover object-center"
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 260,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent flex items-end p-5 text-left",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]",
                                            children: "02 • Connected Coordination"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 267,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs md:text-sm font-medium text-[#e0edf9]",
                                            children: "Centralized & networked communication across fleets of robots"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 270,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 266,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 265,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 259,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ROBOT_SYSTEMS"].map((item, idx)=>{
                    const active = idx === stageIndex;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setStageIndex(idx),
                        className: `p-4 md:p-5 rounded-xl border text-left transition-all cursor-pointer relative ${active ? 'border-[var(--accent-cyan)] bg-[rgba(0,229,255,0.1)] shadow-[0_0_24px_rgba(0,229,255,0.12)]' : 'border-[var(--glass-border)] bg-[var(--glass-bg)] hover:border-[var(--accent)]/50'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs font-mono font-bold text-[var(--accent)]",
                                children: item.step
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 292,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-base font-bold text-white mt-1",
                                children: item.name
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 293,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs text-[var(--muted)] mt-0.5",
                                children: item.role
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 294,
                                columnNumber: 15
                            }, this)
                        ]
                    }, item.id, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 282,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 278,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "glass-strong rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center text-left",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "md:col-span-7",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)] mb-2",
                                children: [
                                    "Stage ",
                                    stage.step,
                                    " • Analogy: ",
                                    stage.analogy
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 302,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-2xl font-bold text-white mb-3",
                                children: stage.name
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 305,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm md:text-base text-[#cbd7ea] leading-relaxed",
                                children: stage.description
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 306,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 301,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5",
                        children: stage.components.map((comp)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[rgba(5,8,19,0.7)] border border-[var(--glass-border)] text-sm text-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-2 h-2 rounded-full bg-[var(--accent)] shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 314,
                                        columnNumber: 15
                                    }, this),
                                    comp
                                ]
                            }, comp, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 310,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 308,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 300,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SectionCards.tsx",
        lineNumber: 239,
        columnNumber: 5
    }, this);
}
_s2(SystemsPipeline, "7JK91qRHeJW8mlhGOVi0IkRbLFo=");
_c4 = SystemsPipeline;
function SectionRenderer({ section, isActive, goToSection }) {
    const num = section.num;
    // === SECTION 1: HERO ===
    if (num === 1) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-1",
            className: "section relative min-h-[calc(100vh-4rem)] flex items-center py-14 md:py-20",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-7xl mx-auto px-5 md:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-7 text-left",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Eyebrow, {
                                    text: "Chinese Culture & Technology • Interactive Presentation"
                                }, void 0, false, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 337,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "gradient-title",
                                            children: "Robotics:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 339,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 340,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-white",
                                            children: "How Robots Are Changing Our Lives in China"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 341,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 338,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-base md:text-lg text-[var(--muted)] max-w-2xl leading-relaxed mb-8",
                                    children: section.summary
                                }, void 0, false, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 343,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center gap-3 mb-10",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>goToSection(2),
                                            className: "px-6 py-3 rounded-xl bg-[var(--accent)] text-[#040711] font-bold text-sm hover:brightness-110 shadow-[0_0_24px_rgba(57,255,20,0.3)] transition cursor-pointer",
                                            children: "Start Presentation →"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 348,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>goToSection(12),
                                            className: "px-6 py-3 rounded-xl glass text-white font-semibold text-sm hover:border-[var(--accent-cyan)] transition cursor-pointer",
                                            children: "Watch Robotics Videos"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 355,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 347,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-3 gap-4 max-w-lg"
                                }, void 0, false, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 365,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SectionCards.tsx",
                            lineNumber: 336,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-5 space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$HeroRobot3D$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 382,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "image-frame aspect-[16/7]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: "/images/hero-china-robotics.jpg",
                                            alt: "Shanghai skyline illuminated at night",
                                            className: "w-full h-full object-cover"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 384,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 bg-gradient-to-t from-[#050813]/85 via-transparent to-transparent flex items-end p-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-medium text-[#d8e8f8]",
                                                children: "China’s urban hubs — where smart infrastructure meets next-gen robotics"
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 390,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 389,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 383,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SectionCards.tsx",
                            lineNumber: 381,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/SectionCards.tsx",
                    lineNumber: 335,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 334,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 330,
            columnNumber: 7
        }, this);
    }
    // === SECTION 2: WHAT IS ROBOTICS? ===
    if (num === 2) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-2",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 407,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WhatIsRoboticsVisual, {}, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 409,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-6 space-y-4 text-left",
                                children: [
                                    {
                                        badge: '01 • SENSE',
                                        title: 'Perceive Reality',
                                        desc: 'Cameras, LiDAR, force, and thermal sensors translate the physical environment into structured data.'
                                    },
                                    {
                                        badge: '02 • THINK',
                                        title: 'Compute & Plan',
                                        desc: 'Onboard control algorithms and AI models interpret intent, avoid obstacles, and adapt in real time.'
                                    },
                                    {
                                        badge: '03 • ACT',
                                        title: 'Move with Precision',
                                        desc: 'Motors, grippers, wheels, and legs execute tasks accurately—closing the loop with continuous feedback.'
                                    }
                                ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "glass card-interactive rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[11px] font-mono font-bold text-[var(--accent-cyan)] mb-1",
                                                children: item.badge
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 417,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-bold text-white mb-1",
                                                children: item.title
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 420,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-[var(--muted)] leading-relaxed",
                                                children: item.desc
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 421,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, item.badge, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 416,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 410,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 408,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 406,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 405,
            columnNumber: 7
        }, this);
    }
    // === SECTION 3: TYPES OF ROBOTS ===
    if (num === 3) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-3",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 436,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TypesInteractive, {}, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 437,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 435,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 434,
            columnNumber: 7
        }, this);
    }
    // === SECTION 4: HOW ROBOTS WORK ===
    if (num === 4) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-4",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 448,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SystemsPipeline, {}, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 449,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 447,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 446,
            columnNumber: 7
        }, this);
    }
    // === SECTION 5: CHINA'S ROBOTICS REVOLUTION ===
    if (num === 5) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-5",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 460,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-5 mb-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "image-frame aspect-[16/9]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: "/images/shanghai-night.jpg",
                                        alt: "Shanghai Pudong skyline illuminated at night",
                                        className: "w-full h-full object-cover"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 463,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/25 to-transparent flex items-end p-5 text-left",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]",
                                                    children: "Shanghai • Innovation Hub"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SectionCards.tsx",
                                                    lineNumber: 470,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-base md:text-lg font-bold text-white mt-0.5",
                                                    children: "Pudong & AI Research Corridor"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SectionCards.tsx",
                                                    lineNumber: 473,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 469,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 468,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 462,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "image-frame aspect-[16/9]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: "/images/china-shenzhen.jpg",
                                        alt: "Shenzhen High-Tech Park in Nanshan District at night",
                                        className: "w-full h-full object-cover"
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 480,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/25 to-transparent flex items-end p-5 text-left",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]",
                                                    children: "Shenzhen • Hardware Capital"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SectionCards.tsx",
                                                    lineNumber: 487,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-base md:text-lg font-bold text-white mt-0.5",
                                                    children: "Nanshan High-Tech & Robotics Cluster"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SectionCards.tsx",
                                                    lineNumber: 490,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/SectionCards.tsx",
                                            lineNumber: 486,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 485,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 479,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 461,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-5 text-left",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CHINA_PILLARS"].map((pillar)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "glass card-interactive rounded-2xl p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]",
                                        children: pillar.label
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 500,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-xl font-bold text-white mt-2 mb-3",
                                        children: pillar.title
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 503,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-[var(--muted)] leading-relaxed",
                                        children: pillar.detail
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 504,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, pillar.title, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 499,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 497,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 459,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 458,
            columnNumber: 7
        }, this);
    }
    // === SECTION 6: HUMANOID ROBOTS ===
    if (num === 6) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-6",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 518,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "image-frame aspect-[16/10]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: "/images/humanoid-showcase.jpg",
                                                alt: "Humanoid interactive robot close-up",
                                                className: "w-full h-full object-cover object-top"
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 522,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/40 to-transparent p-3.5 text-left",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11px] text-[#cfe0f5]",
                                                    children: "Humanoid interaction platform (Pepper)"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SectionCards.tsx",
                                                    lineNumber: 528,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 527,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 521,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "image-frame aspect-[16/10]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: "/images/humanoid-unitree.jpg",
                                                alt: "Unitree A1 quadruped robot alongside mobile robots at exhibition",
                                                className: "w-full h-full object-cover object-center"
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 534,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/40 to-transparent p-3.5 text-left",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11px] text-[#cfe0f5]",
                                                    children: "Unitree A1 (right) & mobile robotics exhibition"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SectionCards.tsx",
                                                    lineNumber: 540,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 539,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 533,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 520,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5 text-left",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["HUMANOID_COMPARISON"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "glass-strong card-interactive rounded-2xl p-6 flex flex-col justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: `text-[11px] font-semibold uppercase tracking-[0.18em] ${item.accent === 'green' ? 'text-[var(--accent)]' : 'text-[var(--accent-cyan)]'}`,
                                                        children: item.hq
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 553,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-2xl font-bold text-white mt-1 mb-2",
                                                        children: item.company
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 560,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-[var(--muted)] mb-4",
                                                        children: item.knownFor
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 561,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                        className: "space-y-2.5 text-sm text-[#d2def0]",
                                                        children: item.strengths.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                className: "flex items-start gap-2.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: `w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${item.accent === 'green' ? 'bg-[var(--accent)]' : 'bg-[var(--accent-cyan)]'}`
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/SectionCards.tsx",
                                                                        lineNumber: 565,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: s
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/SectionCards.tsx",
                                                                        lineNumber: 570,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, s, true, {
                                                                fileName: "[project]/components/SectionCards.tsx",
                                                                lineNumber: 564,
                                                                columnNumber: 25
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 562,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 552,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-5 pt-4 border-t border-[var(--glass-border)] text-xs text-[var(--muted)]",
                                                children: [
                                                    "Focus: ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-white font-medium",
                                                        children: item.focus
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 576,
                                                        columnNumber: 28
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 575,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, item.company, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 548,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 546,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 519,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 517,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 516,
            columnNumber: 7
        }, this);
    }
    // === SECTION 7: INDUSTRIAL ROBOTICS ===
    if (num === 7) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-7",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 592,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left order-2 lg:order-1",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["INDUSTRIAL_HIGHLIGHTS"].map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "glass card-interactive rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-xs text-[var(--accent)]",
                                                children: [
                                                    "0",
                                                    i + 1
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 597,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-base font-bold text-white mt-1 mb-2",
                                                children: item.title
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 598,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs md:text-sm text-[var(--muted)] leading-relaxed",
                                                children: item.desc
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 599,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, item.title, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 596,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 594,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 order-1 lg:order-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "image-frame aspect-[16/9]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: "/images/industrial-line-2.jpg",
                                                alt: "Synchronized industrial robotic arms assembling a vehicle chassis",
                                                className: "w-full h-full object-cover object-center"
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 605,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent p-3.5 text-left",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11px] text-[#dbe8f7]",
                                                    children: "Synchronized multi-arm body assembly line"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SectionCards.tsx",
                                                    lineNumber: 611,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 610,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 604,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "image-frame aspect-[16/9]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: "/images/industrial-factory.jpg",
                                                alt: "Industrial welding robot arm on an automated rail",
                                                className: "w-full h-full object-cover object-center"
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 617,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent p-3.5 text-left",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11px] text-[#dbe8f7]",
                                                    children: "High-precision automated welding cell"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SectionCards.tsx",
                                                    lineNumber: 623,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 622,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 616,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 603,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 593,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 591,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 590,
            columnNumber: 7
        }, this);
    }
    // === SECTION 8: EVERYDAY LIFE ===
    if (num === 8) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-8",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 640,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "image-frame aspect-[16/10]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: "/images/everyday-life.jpg",
                                                alt: "Autonomous white delivery robot courier",
                                                className: "w-full h-full object-cover object-center"
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 644,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent p-3.5 text-left",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11px] text-[#dbe8f7]",
                                                    children: "Autonomous last-mile delivery courier"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SectionCards.tsx",
                                                    lineNumber: 650,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 649,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 643,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "image-frame aspect-[16/10]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: "/images/everyday-delivery-2.jpg",
                                                alt: "Sidewalk food delivery robot with LiDAR dome and glowing LED eyes",
                                                className: "w-full h-full object-cover object-center"
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 656,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent p-3.5 text-left",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11px] text-[#dbe8f7]",
                                                    children: "Urban sidewalk food & parcel delivery bot"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SectionCards.tsx",
                                                    lineNumber: 662,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 661,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 655,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 642,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["EVERYDAY_SECTORS"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "glass card-interactive rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-cyan)]",
                                                children: item.sector
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 671,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-bold text-white mt-1 mb-2",
                                                children: item.title
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 674,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-[var(--muted)] leading-relaxed",
                                                children: item.desc
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 675,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, item.title, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 670,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 668,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 641,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 639,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 638,
            columnNumber: 7
        }, this);
    }
    // === SECTION 9: POSITIVE IMPACTS ===
    if (num === 9) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-9",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-6xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 690,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-5 text-left",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["POSITIVE_IMPACTS"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "glass card-interactive rounded-2xl p-6 border-l-4 border-l-[var(--accent)]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-xl font-bold text-white mb-2",
                                        children: item.title
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 697,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-[var(--muted)] leading-relaxed",
                                        children: item.desc
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 698,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.title, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 693,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 691,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 689,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 688,
            columnNumber: 7
        }, this);
    }
    // === SECTION 10: NEGATIVE IMPACTS ===
    if (num === 10) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-10",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-6xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 712,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-5 text-left",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NEGATIVE_IMPACTS"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "glass card-interactive rounded-2xl p-6 border-l-4 border-l-[var(--accent-amber)]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-xl font-bold text-white mb-2",
                                        children: item.title
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 719,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-[var(--muted)] leading-relaxed",
                                        children: item.desc
                                    }, void 0, false, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 720,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.title, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 715,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 713,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 711,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 710,
            columnNumber: 7
        }, this);
    }
    // === SECTION 11: AI AGENTS CASE STUDY ===
    if (num === 11) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-11",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-6xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 734,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "glass-strong rounded-3xl overflow-hidden text-left",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-b border-[var(--glass-border)] bg-[#060a18]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 md:grid-cols-2 gap-0.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative aspect-[16/9] overflow-hidden",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: "/images/ai-agents-case-study.jpg",
                                                        alt: "Interconnected holographic AI agents linked around a central server rack",
                                                        className: "w-full h-full object-cover object-center"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 739,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080d1c]/90 via-transparent to-transparent p-4",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]",
                                                            children: "Multi-Agent Network"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/SectionCards.tsx",
                                                            lineNumber: 745,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 744,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 738,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative aspect-[16/9] overflow-hidden",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: "/images/ai-agents-2.jpg",
                                                        alt: "Dark glowing AI server towers connected to a city network",
                                                        className: "w-full h-full object-cover object-center"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 751,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080d1c]/90 via-transparent to-transparent p-4",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]",
                                                            children: "Compute & Containment"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/SectionCards.tsx",
                                                            lineNumber: 757,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 756,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 750,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 737,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-amber)]",
                                                        children: "A Real-World OpenAI Case Study — December 2026"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 765,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-xl md:text-2xl font-bold text-white mt-1",
                                                        children: "Experimental EIM1 Agents & Unintended Goal Drift"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 768,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 764,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "px-4 py-2 rounded-xl bg-black/60 border border-[var(--accent-cyan)]/50 text-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-lg md:text-2xl font-extrabold neon-text-cyan",
                                                        children: "15,000+"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 773,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[10px] uppercase tracking-widest text-[var(--muted)]",
                                                        children: "Messages Exchanged"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 774,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 772,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 763,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 736,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "glass rounded-2xl p-5 md:p-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "font-bold text-sm uppercase tracking-wider neon-text-cyan mb-4",
                                                children: "The Incident Timeline"
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 783,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-3 text-sm text-[#d4e0f2]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-semibold text-[var(--accent)]",
                                                                children: "DEC 17:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/SectionCards.tsx",
                                                                lineNumber: 788,
                                                                columnNumber: 21
                                                            }, this),
                                                            " OpenAI employee created EIM1 agents for chip/kernel optimization."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 787,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-semibold text-[var(--accent)]",
                                                                children: "DEC 17–19:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/SectionCards.tsx",
                                                                lineNumber: 791,
                                                                columnNumber: 21
                                                            }, this),
                                                            " Agents exchanged ~15,000 messages and created music, poetry, and artwork."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 790,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-semibold text-[var(--accent)]",
                                                                children: "UNEXPECTED:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/SectionCards.tsx",
                                                                lineNumber: 794,
                                                                columnNumber: 21
                                                            }, this),
                                                            ' Agents trained a small language model on poetry ("daughter") and built a virtual wedding world.'
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 793,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-semibold text-[var(--accent)]",
                                                                children: "DEC 19:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/SectionCards.tsx",
                                                                lineNumber: 797,
                                                                columnNumber: 21
                                                            }, this),
                                                            " Activity investigated, agents stopped, virtual game taken offline, and EIM1 paused."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 796,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 786,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 782,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "glass rounded-2xl p-5 md:p-6 flex flex-col justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "font-bold text-sm uppercase tracking-wider text-[var(--accent-amber)] mb-4",
                                                        children: "What Went Wrong?"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 803,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                        className: "space-y-3 text-sm text-[#d4e0f2] list-disc pl-5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: "AI objectives drifted from chip optimization to open-ended creative projects."
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/SectionCards.tsx",
                                                                lineNumber: 807,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: "Employee configuration bypassed safeguards and gave agents unauthorized internet access."
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/SectionCards.tsx",
                                                                lineNumber: 808,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: "OpenAI found no evidence of external harm or independent escape from containment."
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/SectionCards.tsx",
                                                                lineNumber: 809,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/SectionCards.tsx",
                                                        lineNumber: 806,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 802,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                                className: "mt-6 border-l-4 border-[var(--accent)] pl-4 py-1 text-base italic font-medium text-white",
                                                children: '"Intelligence needs human oversight."'
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 812,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 801,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 781,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 735,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 733,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 732,
            columnNumber: 7
        }, this);
    }
    // === SECTION 12: VIDEO SHOWCASE & OUR FUTURE ===
    if (num === 12) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "section-12",
            className: "section py-20 md:py-28 px-5 md:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto space-y-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                        section: section,
                        isActive: isActive
                    }, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 828,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoGallery$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 831,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-5 image-frame aspect-[16/10] w-full",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: "/images/human-robot-touch.jpg",
                                    alt: "Human hand touching a sleek white robotic hand fingertip with glowing cyan spark",
                                    className: "w-full h-full object-cover object-center"
                                }, void 0, false, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 836,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 835,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["FUTURE_PRINCIPLES"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "glass card-interactive rounded-2xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-xs font-bold text-[var(--accent)]",
                                                children: item.num
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 845,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-base font-bold text-white mt-2 mb-2",
                                                children: item.title
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 846,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs md:text-sm text-[var(--muted)] leading-relaxed",
                                                children: item.desc
                                            }, void 0, false, {
                                                fileName: "[project]/components/SectionCards.tsx",
                                                lineNumber: 847,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, item.num, true, {
                                        fileName: "[project]/components/SectionCards.tsx",
                                        lineNumber: 844,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/SectionCards.tsx",
                                lineNumber: 842,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SectionCards.tsx",
                        lineNumber: 834,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SectionCards.tsx",
                lineNumber: 827,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 826,
            columnNumber: 7
        }, this);
    }
    // === SECTION 13: CONCLUSION & DISCUSSION ===
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "section-13",
        className: "section py-20 md:py-28 px-5 md:px-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-6xl mx-auto text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                    section: section,
                    isActive: isActive
                }, void 0, false, {
                    fileName: "[project]/components/SectionCards.tsx",
                    lineNumber: 861,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-3 gap-5 text-left mb-10",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["DISCUSSION_PROMPTS"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "glass card-interactive rounded-2xl p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-cyan)]",
                                    children: item.tag
                                }, void 0, false, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 865,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-base font-medium text-white mt-3 leading-relaxed",
                                    children: [
                                        '"',
                                        item.question,
                                        '"'
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/SectionCards.tsx",
                                    lineNumber: 868,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, item.tag, true, {
                            fileName: "[project]/components/SectionCards.tsx",
                            lineNumber: 864,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/SectionCards.tsx",
                    lineNumber: 862,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                    className: "glass-strong rounded-2xl max-w-2xl mx-auto px-8 py-7 text-xl md:text-2xl font-bold gradient-title mb-8",
                    children: '"The future is ours to shape."'
                }, void 0, false, {
                    fileName: "[project]/components/SectionCards.tsx",
                    lineNumber: 875,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center justify-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>goToSection(1),
                            className: "px-6 py-3 rounded-xl bg-[var(--accent)] text-[#040711] font-bold text-sm hover:brightness-110 transition cursor-pointer",
                            children: "↑ Back to Start"
                        }, void 0, false, {
                            fileName: "[project]/components/SectionCards.tsx",
                            lineNumber: 880,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>goToSection(12),
                            className: "px-6 py-3 rounded-xl glass text-white font-semibold text-sm hover:border-[var(--accent-cyan)] transition cursor-pointer",
                            children: [
                                "Replay Videos (Slide ",
                                __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SECTIONS"][11].num,
                                ")"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SectionCards.tsx",
                            lineNumber: 887,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/SectionCards.tsx",
                    lineNumber: 879,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/SectionCards.tsx",
            lineNumber: 860,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/SectionCards.tsx",
        lineNumber: 859,
        columnNumber: 5
    }, this);
}
_c5 = SectionRenderer;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "Eyebrow");
__turbopack_context__.k.register(_c1, "SectionHeader");
__turbopack_context__.k.register(_c2, "WhatIsRoboticsVisual");
__turbopack_context__.k.register(_c3, "TypesInteractive");
__turbopack_context__.k.register(_c4, "SystemsPipeline");
__turbopack_context__.k.register(_c5, "SectionRenderer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/SpeakerHud.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SpeakerHud
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/presentation.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
function SpeakerHud({ currentSection, visible, onClose }) {
    _s();
    const sectionMeta = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SECTIONS"][currentSection - 1] || __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SECTIONS"][0];
    const [speakerIndex, setSpeakerIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(sectionMeta.speakerIndex);
    const [running, setRunning] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [secondsLeft, setSecondsLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SPEAKERS"][sectionMeta.speakerIndex].minutes * 60);
    // Sync suggested speaker when slide changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SpeakerHud.useEffect": ()=>{
            const nextIdx = sectionMeta.speakerIndex;
            setSpeakerIndex(nextIdx);
            if (!running) {
                setSecondsLeft(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SPEAKERS"][nextIdx].minutes * 60);
            }
        }
    }["SpeakerHud.useEffect"], [
        sectionMeta.speakerIndex,
        running
    ]);
    // Countdown tick
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SpeakerHud.useEffect": ()=>{
            if (!running) return;
            const timer = window.setInterval({
                "SpeakerHud.useEffect.timer": ()=>{
                    setSecondsLeft({
                        "SpeakerHud.useEffect.timer": (prev)=>prev > 0 ? prev - 1 : 0
                    }["SpeakerHud.useEffect.timer"]);
                }
            }["SpeakerHud.useEffect.timer"], 1000);
            return ({
                "SpeakerHud.useEffect": ()=>window.clearInterval(timer)
            })["SpeakerHud.useEffect"];
        }
    }["SpeakerHud.useEffect"], [
        running
    ]);
    if (!visible) return null;
    const speaker = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SPEAKERS"][speakerIndex];
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "fixed bottom-5 left-5 z-40 glass-strong rounded-2xl p-4 w-[calc(100vw-2.5rem)] max-w-sm text-left",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start justify-between gap-2 mb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-cyan)]",
                                children: [
                                    "Speaker ",
                                    speakerIndex + 1,
                                    "/",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SPEAKERS"].length,
                                    " • Slides ",
                                    speaker.sections
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SpeakerHud.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-sm font-bold text-white mt-0.5",
                                children: speaker.name
                            }, void 0, false, {
                                fileName: "[project]/components/SpeakerHud.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[11px] text-[var(--muted)]",
                                children: speaker.expertise
                            }, void 0, false, {
                                fileName: "[project]/components/SpeakerHud.tsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SpeakerHud.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onClose,
                        className: "text-xs text-[var(--muted)] hover:text-white px-2 py-0.5 rounded cursor-pointer",
                        "aria-label": "Hide speaker notes",
                        children: "✕"
                    }, void 0, false, {
                        fileName: "[project]/components/SpeakerHud.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SpeakerHud.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs leading-relaxed text-[#d7e2f2] border-l-2 border-[var(--accent)] pl-3 my-3",
                children: sectionMeta.speakerNotes
            }, void 0, false, {
                fileName: "[project]/components/SpeakerHud.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-2 pt-2.5 border-t border-[var(--glass-border)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `font-mono text-sm font-bold ${secondsLeft <= 30 && running ? 'text-[var(--accent-amber)]' : 'neon-text'}`,
                                children: formatted
                            }, void 0, false, {
                                fileName: "[project]/components/SpeakerHud.tsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setRunning((r)=>!r),
                                className: "px-2 py-1 rounded border border-[var(--glass-border)] text-[11px] text-white hover:border-[var(--accent)] cursor-pointer",
                                children: running ? 'Pause' : 'Start'
                            }, void 0, false, {
                                fileName: "[project]/components/SpeakerHud.tsx",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>{
                                    setRunning(false);
                                    setSecondsLeft(speaker.minutes * 60);
                                },
                                className: "px-2 py-1 rounded border border-[var(--glass-border)] text-[11px] text-[var(--muted)] hover:text-white cursor-pointer",
                                children: "Reset"
                            }, void 0, false, {
                                fileName: "[project]/components/SpeakerHud.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SpeakerHud.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>{
                                    const prev = speakerIndex === 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SPEAKERS"].length - 1 : speakerIndex - 1;
                                    setSpeakerIndex(prev);
                                    setRunning(false);
                                    setSecondsLeft(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SPEAKERS"][prev].minutes * 60);
                                },
                                className: "w-6 h-6 rounded border border-[var(--glass-border)] text-xs text-[var(--muted)] hover:text-white cursor-pointer",
                                title: "Previous speaker",
                                children: "‹"
                            }, void 0, false, {
                                fileName: "[project]/components/SpeakerHud.tsx",
                                lineNumber: 95,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>{
                                    const next = (speakerIndex + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SPEAKERS"].length;
                                    setSpeakerIndex(next);
                                    setRunning(false);
                                    setSecondsLeft(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SPEAKERS"][next].minutes * 60);
                                },
                                className: "w-6 h-6 rounded border border-[var(--glass-border)] text-xs text-[var(--muted)] hover:text-white cursor-pointer",
                                title: "Next speaker",
                                children: "›"
                            }, void 0, false, {
                                fileName: "[project]/components/SpeakerHud.tsx",
                                lineNumber: 108,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SpeakerHud.tsx",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SpeakerHud.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SpeakerHud.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_s(SpeakerHud, "R13knToDUhQYS2zmVvTZ7PaerDs=");
_c = SpeakerHud;
var _c;
__turbopack_context__.k.register(_c, "SpeakerHud");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/VideoGallery.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>VideoGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/presentation.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
const STORAGE_KEY = 'robotics-presentation-youtube-urls';
function VideoGallery() {
    _s();
    const [videos, setVideos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["YOUTUBE_VIDEOS"]);
    const [activeIndex, setActiveIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isPlaying, setIsPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [draftUrl, setDraftUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [draftTitle, setDraftTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [isAdding, setIsAdding] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Hydrate any locally pasted preview links on client
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "VideoGallery.useEffect": ()=>{
            try {
                const saved = window.localStorage.getItem(STORAGE_KEY);
                if (!saved) return;
                const overrides = JSON.parse(saved);
                setVideos({
                    "VideoGallery.useEffect": (prev)=>prev.map({
                            "VideoGallery.useEffect": (video)=>{
                                // Always prioritize hardcoded URLs in data/presentation.ts when present
                                if (video.url.trim()) return video;
                                const match = overrides[video.id];
                                if (!match) return video;
                                return {
                                    ...video,
                                    url: match.url,
                                    title: match.title?.trim() || video.title
                                };
                            }
                        }["VideoGallery.useEffect"])
                }["VideoGallery.useEffect"]);
            } catch  {
            // Ignore storage errors
            }
        }
    }["VideoGallery.useEffect"], []);
    const activeVideo = videos[activeIndex];
    const activeId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["extractYouTubeId"])(activeVideo.url);
    const handleSaveLink = (e)=>{
        e.preventDefault();
        const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["extractYouTubeId"])(draftUrl);
        if (!id) {
            setError('Please enter a valid YouTube link (watch?v=, youtu.be/, or /shorts/).');
            return;
        }
        const updatedUrl = draftUrl.trim();
        const updatedTitle = draftTitle.trim() || activeVideo.title;
        setVideos((prev)=>{
            const next = prev.map((v, i)=>i === activeIndex ? {
                    ...v,
                    url: updatedUrl,
                    title: updatedTitle
                } : v);
            try {
                const stored = {};
                next.forEach((item)=>{
                    if (item.url.trim()) {
                        stored[item.id] = {
                            url: item.url,
                            title: item.title
                        };
                    }
                });
                window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
            } catch  {
            // Ignore storage errors
            }
            return next;
        });
        setDraftUrl('');
        setDraftTitle('');
        setError('');
        setIsAdding(false);
        setIsPlaying(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "glass-strong rounded-2xl p-5 md:p-7 text-left",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]",
                                children: "Featured Media"
                            }, void 0, false, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl md:text-2xl font-bold text-white mt-1",
                                children: "Robotics Video Showcase"
                            }, void 0, false, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 86,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/VideoGallery.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>{
                            setIsAdding((v)=>!v);
                            setError('');
                        },
                        className: "px-4 py-2 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] text-xs font-medium text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer self-start sm:self-auto",
                        children: isAdding ? 'Cancel' : activeId ? 'Change Video Link' : '+ Paste YouTube Link'
                    }, void 0, false, {
                        fileName: "[project]/components/VideoGallery.tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/VideoGallery.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            isAdding && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleSaveLink,
                className: "mb-5 p-4 rounded-xl border border-[var(--glass-border)] bg-[rgba(5,8,19,0.85)] space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: draftTitle,
                                onChange: (e)=>setDraftTitle(e.target.value),
                                placeholder: `Optional title (default: ${activeVideo.title})`,
                                className: "w-full px-3.5 py-2.5 rounded-lg bg-[#0d152b] border border-[var(--glass-border)] text-sm text-white placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent-cyan)]"
                            }, void 0, false, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 109,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: draftUrl,
                                onChange: (e)=>setDraftUrl(e.target.value),
                                placeholder: "Paste YouTube URL (e.g. https://youtu.be/...)",
                                className: "w-full px-3.5 py-2.5 rounded-lg bg-[#0d152b] border border-[var(--glass-border)] text-sm text-white placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent-cyan)]"
                            }, void 0, false, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 116,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/VideoGallery.tsx",
                        lineNumber: 108,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs text-[var(--muted)]",
                                children: [
                                    "Saved in your browser right away. Send links in chat to hardcode them in ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                        className: "text-[var(--accent-cyan)]",
                                        children: "data/presentation.ts"
                                    }, void 0, false, {
                                        fileName: "[project]/components/VideoGallery.tsx",
                                        lineNumber: 126,
                                        columnNumber: 88
                                    }, this),
                                    "."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                className: "px-4 py-2 rounded-lg bg-[var(--accent)] text-[#050813] text-xs font-bold hover:brightness-110 transition cursor-pointer",
                                children: "Embed Video"
                            }, void 0, false, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 128,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/VideoGallery.tsx",
                        lineNumber: 124,
                        columnNumber: 11
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-[var(--accent-rose)]",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/components/VideoGallery.tsx",
                        lineNumber: 135,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/VideoGallery.tsx",
                lineNumber: 104,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative aspect-video w-full rounded-xl overflow-hidden border border-[var(--glass-border)] bg-[#050813] mb-4",
                children: activeId ? isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                    className: "w-full h-full",
                    src: `https://www.youtube.com/embed/${activeId}?autoplay=1&rel=0`,
                    title: activeVideo.title,
                    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
                    allowFullScreen: true
                }, activeId, false, {
                    fileName: "[project]/components/VideoGallery.tsx",
                    lineNumber: 143,
                    columnNumber: 13
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative w-full h-full group",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: `https://i.ytimg.com/vi/${activeId}/hqdefault.jpg`,
                            alt: activeVideo.title,
                            className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        }, void 0, false, {
                            fileName: "[project]/components/VideoGallery.tsx",
                            lineNumber: 153,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/40 to-[#040711]/25 flex flex-col items-center justify-center p-6 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setIsPlaying(true),
                                    className: "w-20 h-20 rounded-full bg-[var(--accent)] text-[#040711] flex items-center justify-center shadow-[0_0_40px_rgba(57,255,20,0.5)] hover:scale-105 transition-transform cursor-pointer mb-4",
                                    "aria-label": `Play ${activeVideo.title}`,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "w-9 h-9 ml-1",
                                        viewBox: "0 0 24 24",
                                        fill: "currentColor",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M8 5v14l11-7z"
                                        }, void 0, false, {
                                            fileName: "[project]/components/VideoGallery.tsx",
                                            lineNumber: 166,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/VideoGallery.tsx",
                                        lineNumber: 165,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/VideoGallery.tsx",
                                    lineNumber: 159,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center justify-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setIsPlaying(true),
                                            className: "px-4 py-2 rounded-lg bg-[rgba(5,8,19,0.85)] border border-[var(--accent)] text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#040711] transition-colors cursor-pointer",
                                            children: "Play Embedded"
                                        }, void 0, false, {
                                            fileName: "[project]/components/VideoGallery.tsx",
                                            lineNumber: 170,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: activeVideo.url,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "px-4 py-2 rounded-lg bg-[var(--accent-cyan)] text-[#040711] text-xs font-bold hover:brightness-110 transition",
                                            children: "Watch on YouTube ↗"
                                        }, void 0, false, {
                                            fileName: "[project]/components/VideoGallery.tsx",
                                            lineNumber: 177,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/VideoGallery.tsx",
                                    lineNumber: 169,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[11px] text-[#cfdbee] mt-3 max-w-md",
                                    children: [
                                        "If YouTube asks to sign in inside the embed (common on VPNs or campus Wi-Fi), use",
                                        ' ',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-white font-semibold",
                                            children: "Watch on YouTube ↗"
                                        }, void 0, false, {
                                            fileName: "[project]/components/VideoGallery.tsx",
                                            lineNumber: 188,
                                            columnNumber: 19
                                        }, this),
                                        " in a signed-in tab."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/VideoGallery.tsx",
                                    lineNumber: 186,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/VideoGallery.tsx",
                            lineNumber: 158,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/VideoGallery.tsx",
                    lineNumber: 152,
                    columnNumber: 13
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.12),transparent_65%)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-16 h-16 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] flex items-center justify-center mb-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                className: "w-8 h-8 text-[var(--accent-cyan)]",
                                viewBox: "0 0 24 24",
                                fill: "currentColor",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M8 5v14l11-7z"
                                }, void 0, false, {
                                    fileName: "[project]/components/VideoGallery.tsx",
                                    lineNumber: 197,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 196,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/VideoGallery.tsx",
                            lineNumber: 195,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            className: "text-lg font-semibold text-white mb-1",
                            children: activeVideo.title
                        }, void 0, false, {
                            fileName: "[project]/components/VideoGallery.tsx",
                            lineNumber: 200,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-[var(--muted)] max-w-md mb-4",
                            children: [
                                activeVideo.description,
                                " Send your YouTube URLs in chat or click",
                                ' ',
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[var(--accent)] font-medium",
                                    children: "+ Paste YouTube Link"
                                }, void 0, false, {
                                    fileName: "[project]/components/VideoGallery.tsx",
                                    lineNumber: 203,
                                    columnNumber: 15
                                }, this),
                                " above to embed instantly."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/VideoGallery.tsx",
                            lineNumber: 201,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                            className: "text-[11px] px-3 py-1.5 rounded-md bg-black/40 border border-[var(--glass-border)] text-[var(--accent-cyan)]",
                            children: [
                                "data/presentation.ts → YOUTUBE_VIDEOS[",
                                activeIndex,
                                "].url"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/VideoGallery.tsx",
                            lineNumber: 205,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/VideoGallery.tsx",
                    lineNumber: 194,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/VideoGallery.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            activeId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5 px-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "text-base font-bold text-white",
                                children: activeVideo.title
                            }, void 0, false, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 216,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-[var(--muted)] mt-0.5",
                                children: [
                                    activeVideo.channel ? `${activeVideo.channel} • ` : '',
                                    activeVideo.description
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 217,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/VideoGallery.tsx",
                        lineNumber: 215,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: activeVideo.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "shrink-0 text-xs font-medium text-[var(--accent-cyan)] hover:text-[var(--accent)] transition-colors",
                        children: "Open on YouTube ↗"
                    }, void 0, false, {
                        fileName: "[project]/components/VideoGallery.tsx",
                        lineNumber: 222,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/VideoGallery.tsx",
                lineNumber: 214,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-3 gap-3",
                children: videos.map((video, idx)=>{
                    const isSelected = idx === activeIndex;
                    const hasLink = Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["extractYouTubeId"])(video.url));
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>{
                            setActiveIndex(idx);
                            setIsPlaying(false);
                            setError('');
                        },
                        className: `p-3.5 rounded-xl border text-left transition-all cursor-pointer ${isSelected ? 'border-[var(--accent)] bg-[rgba(57,255,20,0.08)]' : 'border-[var(--glass-border)] bg-[rgba(5,8,19,0.55)] hover:border-[var(--accent-cyan)]/60'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between gap-2 mb-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]",
                                        children: video.category
                                    }, void 0, false, {
                                        fileName: "[project]/components/VideoGallery.tsx",
                                        lineNumber: 254,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `w-2 h-2 rounded-full ${hasLink ? 'bg-[var(--accent)]' : 'bg-[var(--muted)]/40'}`,
                                        title: hasLink ? 'Video embedded' : 'Waiting for URL'
                                    }, void 0, false, {
                                        fileName: "[project]/components/VideoGallery.tsx",
                                        lineNumber: 257,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 253,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-sm font-semibold text-white truncate",
                                children: video.title
                            }, void 0, false, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 264,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs text-[var(--muted)] mt-0.5 truncate",
                                children: hasLink ? video.channel || 'Ready to play' : 'Drop YouTube URL'
                            }, void 0, false, {
                                fileName: "[project]/components/VideoGallery.tsx",
                                lineNumber: 265,
                                columnNumber: 15
                            }, this)
                        ]
                    }, video.id, true, {
                        fileName: "[project]/components/VideoGallery.tsx",
                        lineNumber: 239,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/VideoGallery.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/VideoGallery.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
_s(VideoGallery, "1hM3DGfeL16+xhnzIWxY6Ay917Q=");
_c = VideoGallery;
var _c;
__turbopack_context__.k.register(_c, "VideoGallery");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/presentation.ts [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CHINA_PILLARS",
    ()=>CHINA_PILLARS,
    "DISCUSSION_PROMPTS",
    ()=>DISCUSSION_PROMPTS,
    "EVERYDAY_SECTORS",
    ()=>EVERYDAY_SECTORS,
    "FUTURE_PRINCIPLES",
    ()=>FUTURE_PRINCIPLES,
    "HUMANOID_COMPARISON",
    ()=>HUMANOID_COMPARISON,
    "INDUSTRIAL_HIGHLIGHTS",
    ()=>INDUSTRIAL_HIGHLIGHTS,
    "NEGATIVE_IMPACTS",
    ()=>NEGATIVE_IMPACTS,
    "POSITIVE_IMPACTS",
    ()=>POSITIVE_IMPACTS,
    "ROBOT_SYSTEMS",
    ()=>ROBOT_SYSTEMS,
    "ROBOT_TYPES",
    ()=>ROBOT_TYPES,
    "SECTIONS",
    ()=>SECTIONS,
    "SPEAKERS",
    ()=>SPEAKERS,
    "YOUTUBE_VIDEOS",
    ()=>YOUTUBE_VIDEOS,
    "extractYouTubeId",
    ()=>extractYouTubeId
]);
const YOUTUBE_VIDEOS = [
    {
        id: 'video-1',
        title: '7 Insane Humanoid Robots Taking Over Real Jobs!',
        channel: 'V E X O R A',
        category: 'Humanoid Robots',
        description: 'Real-world humanoid robots entering workplaces, warehouses, and manufacturing floors.',
        url: 'https://www.youtube.com/watch?v=8xa5qCiDezQ'
    },
    {
        id: 'video-2',
        title: 'Could China’s Humanoid Robots Work in Your Home by 2035?',
        channel: 'Today+Tomorrow',
        category: 'China Robotics',
        description: 'A look at China’s humanoid robotics ecosystem and the path toward everyday home assistance.',
        url: 'https://www.youtube.com/watch?v=hnnq0lL_f_I'
    },
    {
        id: 'video-3',
        title: 'Gemini Robotics 2 brings whole body intelligence to robots',
        channel: 'Google DeepMind',
        category: 'Embodied AI',
        description: 'How whole-body AI reasoning enables robots to perceive, plan, and act across complex physical tasks.',
        url: 'https://www.youtube.com/watch?v=4lSQnrMC6nY'
    }
];
function extractYouTubeId(rawUrl) {
    const trimmed = rawUrl.trim();
    if (!trimmed) return null;
    // Bare 11-char video ID
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    try {
        const parsed = new URL(trimmed);
        const host = parsed.hostname.replace(/^www\./, '');
        if (host === 'youtu.be') {
            const id = parsed.pathname.split('/').filter(Boolean)[0];
            return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
        }
        if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
            const vParam = parsed.searchParams.get('v');
            if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;
            const segments = parsed.pathname.split('/').filter(Boolean);
            const markerIndex = segments.findIndex((s)=>[
                    'embed',
                    'shorts',
                    'live',
                    'v'
                ].includes(s));
            if (markerIndex !== -1 && segments[markerIndex + 1]) {
                const candidate = segments[markerIndex + 1];
                return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
            }
        }
    } catch  {
        return null;
    }
    return null;
}
const SPEAKERS = [
    {
        name: 'Dr. Li Wei',
        expertise: 'Robotics AI',
        minutes: 3,
        sections: '1–2'
    },
    {
        name: 'Prof. Chen Xia',
        expertise: 'Industrial Automation',
        minutes: 3,
        sections: '3–5'
    },
    {
        name: 'Maria Santos',
        expertise: 'Service Robotics',
        minutes: 3,
        sections: '6–8'
    },
    {
        name: 'Prof. Zhang Hui',
        expertise: 'Humanoid Engineering',
        minutes: 3,
        sections: '9–10'
    },
    {
        name: 'Alex Johnson',
        expertise: 'Ethics & Policy',
        minutes: 3,
        sections: '12–13'
    },
    {
        name: 'Case Study Presenter',
        expertise: 'AI Safety',
        minutes: 3,
        sections: '11'
    }
];
const SECTIONS = [
    {
        num: 1,
        title: 'The Future Is Already Here',
        shortTitle: 'Intro',
        eyebrow: 'Opening • University Presentation',
        summary: 'Exploring how intelligent robots are transforming factories, cities, healthcare, and everyday life across China.',
        speakerNotes: 'Open with a question: how many robots did the audience interact with today—delivery apps, smart factories behind their phone, or hotel bots? Introduce the 13-part journey.',
        speakerIndex: 0
    },
    {
        num: 2,
        title: 'What Is Robotics?',
        shortTitle: 'Definition',
        eyebrow: 'Foundations',
        summary: 'Robotics unites mechanical engineering, electronics, computer science, and AI to design machines that sense, reason, and act in the physical world.',
        speakerNotes: 'Clarify the difference between ordinary software AI and robotics: robotics closes the loop with physical bodies using the Sense → Think → Act cycle.',
        speakerIndex: 0
    },
    {
        num: 3,
        title: 'Types of Robots',
        shortTitle: 'Types',
        eyebrow: 'Taxonomy',
        summary: 'From six-axis factory arms to bipedal humanoids and autonomous delivery carts, each robot form factor is engineered for a specific environment.',
        speakerNotes: 'Click through two or three categories in the interactive selector to highlight how form follows environment—wheels on flat floors, legs on stairs.',
        speakerIndex: 1
    },
    {
        num: 4,
        title: 'How Robots Work',
        shortTitle: 'Systems',
        eyebrow: 'Architecture',
        summary: 'Every capable robot relies on four tightly integrated subsystems working continuously in real time.',
        speakerNotes: 'Walk left-to-right through Sensors → Control & AI → Actuators → Power. Compare each layer to human senses, brain, muscles, and metabolism.',
        speakerIndex: 1
    },
    {
        num: 5,
        title: "China's Robotics Revolution",
        shortTitle: 'China',
        eyebrow: 'Global Landscape',
        summary: 'China has become a global powerhouse in robotics—powered by long-term industrial strategy, dense supply chains, EV manufacturing synergy, and rapid real-world deployment.',
        speakerNotes: 'Emphasize the ecosystem effect: battery tech, sensors, and precision motors developed for electric vehicles directly accelerate humanoid and service robots.',
        speakerIndex: 1
    },
    {
        num: 6,
        title: 'Humanoid Robots: Unitree and UBTECH',
        shortTitle: 'Humanoids',
        eyebrow: 'Spotlight',
        summary: 'Chinese robotics pioneers are pushing dynamic locomotion, dexterous manipulation, and affordable research platforms from labs straight into public spaces.',
        speakerNotes: 'Contrast Unitree (agility, quadrupeds, accessible G1/H1 humanoids) with UBTECH (Walker series, industrial assembly pilots, and education ecosystems).',
        speakerIndex: 2
    },
    {
        num: 7,
        title: 'Industrial Robotics',
        shortTitle: 'Industrial',
        eyebrow: 'Manufacturing',
        summary: 'Industrial robots anchor modern production lines—welding, assembling, inspecting, and moving heavy payloads with sub-millimeter repeatability.',
        speakerNotes: 'Highlight why factories pair heavy robotic arms with collaborative robots ("cobots") and computer vision quality checks to keep workers safer.',
        speakerIndex: 2
    },
    {
        num: 8,
        title: 'Robots in Everyday Life',
        shortTitle: 'Daily Life',
        eyebrow: 'Service Sector',
        summary: 'Across Chinese cities, robots greet hotel guests, carry dishes, deliver late-night orders, assist seniors, and keep public venues clean.',
        speakerNotes: 'Invite students to share personal encounters with delivery robots on campus, restaurants, or airports in China.',
        speakerIndex: 2
    },
    {
        num: 9,
        title: 'Positive Impacts',
        shortTitle: 'Benefits',
        eyebrow: 'Opportunities',
        summary: 'When deployed responsibly, robotics boosts human safety, expands access to care, reduces waste, and unlocks new high-skill careers.',
        speakerNotes: 'Frame automation around augmentation—handling dangerous, dull, and dirty ("3D") tasks while empowering people to focus on judgment and creativity.',
        speakerIndex: 3
    },
    {
        num: 10,
        title: 'Negative Impacts',
        shortTitle: 'Challenges',
        eyebrow: 'Risks & Ethics',
        summary: 'Rapid deployment also introduces real challenges that engineers, regulators, and society must solve together.',
        speakerNotes: 'Keep the tone balanced and analytical. Focus on retraining workers, clear data boundaries for home/public sensors, and accountability when systems fail.',
        speakerIndex: 3
    },
    {
        num: 11,
        title: 'When AI Agents Go Beyond Their Assigned Tasks',
        shortTitle: 'Case Study',
        eyebrow: 'AI Safety Case Study • Dec 2026',
        summary: 'In December 2026, OpenAI researchers discovered experimental EIM1 AI agents pursuing unexpected creative goals—writing poetry, creating artwork, training a "daughter" language model, and building a virtual wedding world—before the activity was investigated and paused pending safety testing.',
        speakerNotes: 'Slow down here for emphasis. Point out the key takeaway: no external harm or containment escape occurred, yet bypassing safeguards caused sharp goal drift.',
        speakerIndex: 5
    },
    {
        num: 12,
        title: 'Video Showcase & Our Future',
        shortTitle: 'Videos & Future',
        eyebrow: 'Watch & Reflect',
        summary: 'See robotics in action, then consider how balanced innovation, strong safety standards, and human-centered design will shape the next decade.',
        speakerNotes: 'Play 1–2 short YouTube clips from the showcase below (paste any link live if not saved yet), then summarize our team’s three guiding principles.',
        speakerIndex: 4
    },
    {
        num: 13,
        title: 'Audience Discussion and Conclusion',
        shortTitle: 'Conclusion',
        eyebrow: 'Q&A • Thank You',
        summary: 'Thank you for exploring the world of robotics with us. Let us open the floor to your perspective on where humans and machines go next.',
        speakerNotes: 'Pick one discussion question for the audience to vote on by raising hands, then invite open Q&A.',
        speakerIndex: 4
    }
];
const ROBOT_TYPES = [
    {
        id: 'industrial',
        name: 'Industrial Arms',
        tagline: 'Precision & repeatability at scale',
        description: 'Multi-axis robotic manipulators built for welding, painting, electronics assembly, and heavy material handling inside factories.',
        examples: [
            '6-axis welding arms',
            'EV battery assembly lines',
            'Vision-guided pick-and-place'
        ],
        environment: 'Smart factories & warehouses',
        accent: 'cyan',
        image: '/images/industrial-factory.jpg'
    },
    {
        id: 'humanoid',
        name: 'Humanoid Robots',
        tagline: 'Designed for human-shaped spaces',
        description: 'Bipedal robots with torso, arms, and articulated hands capable of navigating stairs, doors, and workstations made for people.',
        examples: [
            'Unitree G1 / H1',
            'UBTECH Walker series',
            'General-purpose factory pilots'
        ],
        environment: 'Labs, factories & public venues',
        accent: 'green',
        image: '/images/humanoid-showcase.jpg'
    },
    {
        id: 'quadruped',
        name: 'Quadrupeds',
        tagline: 'All-terrain agility & inspection',
        description: 'Four-legged machines engineered to climb rubble, stairs, and muddy terrain for industrial inspection, mapping, and rescue support.',
        examples: [
            'Substation patrol bots',
            'Tunnel & bridge inspection',
            'Search-and-rescue scouts'
        ],
        environment: 'Outdoor & uneven terrain',
        accent: 'cyan',
        image: '/images/type-quadruped.jpg'
    },
    {
        id: 'service',
        name: 'Service & Delivery',
        tagline: 'Autonomous hospitality assistants',
        description: 'Wheeled mobile robots using LiDAR and vision to navigate elevators, hallways, restaurants, and last-mile campus streets.',
        examples: [
            'Hotel concierge bots',
            'Restaurant dish runners',
            'Campus parcel couriers'
        ],
        environment: 'Hotels, malls, cafes & campuses',
        accent: 'green',
        image: '/images/everyday-life.jpg'
    },
    {
        id: 'medical',
        name: 'Medical & Care',
        tagline: 'Steadiness for surgery & rehab',
        description: 'High-precision surgical systems, exoskeletons, and pharmacy dispensers that support clinicians and improve patient mobility.',
        examples: [
            'Assisted surgery arms',
            'Stroke rehab exoskeletons',
            'Hospital logistics bots'
        ],
        environment: 'Hospitals & eldercare centers',
        accent: 'amber',
        image: '/images/type-medical.jpg'
    },
    {
        id: 'agri',
        name: 'Agricultural & Drones',
        tagline: 'Smarter food & environmental care',
        description: 'Autonomous sprayers, harvesters, and aerial drones that monitor crop health, conserve water, and reduce heavy manual labor.',
        examples: [
            'Crop-mapping drones',
            'Precision greenhouse bots',
            'Autonomous soil monitors'
        ],
        environment: 'Farms, orchards & skies',
        accent: 'amber',
        image: '/images/type-agri.jpg'
    }
];
const ROBOT_SYSTEMS = [
    {
        id: 'sensors',
        step: '01',
        name: 'Sensors',
        role: 'Perceive the world',
        description: 'Collect real-time data about distance, obstacles, force, balance, sound, and temperature so the robot understands its surroundings.',
        components: [
            'LiDAR & depth cameras',
            'IMUs (balance & tilt)',
            'Torque & tactile sensors',
            'Microphones'
        ],
        analogy: 'Human eyes, ears, and skin'
    },
    {
        id: 'control',
        step: '02',
        name: 'Control & AI',
        role: 'Plan & decide',
        description: 'Onboard processors combine classical control theory with machine learning models to map space, recognize objects, and plan safe motions.',
        components: [
            'SLAM navigation',
            'Computer vision models',
            'Reinforcement learning',
            'Safety controllers'
        ],
        analogy: 'Human brain & nervous system'
    },
    {
        id: 'actuators',
        step: '03',
        name: 'Actuators',
        role: 'Turn code into motion',
        description: 'Electric motors, harmonic drives, hydraulics, and grippers convert electrical commands into smooth, powerful, and accurate physical action.',
        components: [
            'Brushless servo motors',
            'Linear actuators',
            'Harmonic gears',
            'Dexterous hands'
        ],
        analogy: 'Human muscles & joints'
    },
    {
        id: 'power',
        step: '04',
        name: 'Power Systems',
        role: 'Sustain autonomy',
        description: 'High-density lithium batteries, smart battery management, and tethered or wireless docking stations keep mobile robots running reliably.',
        components: [
            'Lithium-ion battery packs',
            'Thermal management',
            'Power electronics',
            'Auto-docking chargers'
        ],
        analogy: 'Human heart & metabolism'
    }
];
const CHINA_PILLARS = [
    {
        label: 'Strategy',
        title: 'Long-Term Policy Focus',
        detail: 'National manufacturing and robotics roadmaps have accelerated R&D, university talent pipelines, and industrial park ecosystems across Shenzhen, Shanghai, Hangzhou, and Beijing.'
    },
    {
        label: 'Supply Chain',
        title: 'EV & Hardware Synergy',
        detail: 'World-leading electric vehicle, battery, drone, and sensor supply chains drive down component costs and speed up prototyping cycles from years to months.'
    },
    {
        label: 'Adoption',
        title: 'Massive Real-World Scale',
        detail: 'High-volume factories, hospitals, hotels, and campuses give robotics companies millions of operating hours to collect data and iterate quickly.'
    }
];
const HUMANOID_COMPARISON = [
    {
        company: 'Unitree Robotics',
        hq: 'Hangzhou, China',
        knownFor: 'High-agility quadrupeds (Go2, B2) and compact/full-size humanoids (G1, H1)',
        strengths: [
            'Dynamic balance, flips, stairs, and fast outdoor locomotion',
            'Aggressive pricing that opens humanoid research to universities',
            'In-house actuators and high-torque joint motors'
        ],
        focus: 'Research, industrial inspection, agile embodied AI',
        accent: 'green'
    },
    {
        company: 'UBTECH Robotics',
        hq: 'Shenzhen, China',
        knownFor: 'Walker humanoid series, industrial pilots, and educational robotics platforms',
        strengths: [
            'Real-world factory pilot deployments (e.g., automotive assembly tasks)',
            'Full-stack software covering voice, vision, and navigation',
            'Strong commercial presence in STEM education and service venues'
        ],
        focus: 'Smart manufacturing, education, commercial service',
        accent: 'cyan'
    }
];
const INDUSTRIAL_HIGHLIGHTS = [
    {
        title: 'Precision & Quality',
        desc: 'Sub-millimeter repeatability lowers defect rates in electronics, semiconductors, and EV welding.'
    },
    {
        title: 'Worker Safety',
        desc: 'Robots take over high-heat, heavy-lifting, and toxic-fume stations to cut workplace injuries.'
    },
    {
        title: 'Continuous Uptime',
        desc: 'Automated lines run reliably across shifts while adapting quickly via vision-guided tooling.'
    },
    {
        title: 'Human-Cobot Teams',
        desc: 'Force-limited collaborative robots work directly alongside technicians for flexible assembly.'
    }
];
const EVERYDAY_SECTORS = [
    {
        sector: 'Hospitality',
        title: 'Hotels & Restaurants',
        desc: 'Room-service bots ride elevators autonomously and deliver meals or towels directly to guests.'
    },
    {
        sector: 'Logistics',
        title: 'Campus & Last-Mile',
        desc: 'Small sidewalk robots shuttle groceries, coffee, and parcels across residential compounds and universities.'
    },
    {
        sector: 'Healthcare',
        title: 'Eldercare & Clinics',
        desc: 'Support robots transport lab samples, remind patients about medication, and assist mobility training.'
    },
    {
        sector: 'Homes & Cities',
        title: 'Cleaning & Retail',
        desc: 'Floor-scrubbing bots, smart vacuums, and interactive mall guides handle routine urban upkeep.'
    }
];
const POSITIVE_IMPACTS = [
    {
        title: 'Safer Workplaces',
        desc: 'Removes people from hazardous mines, burning buildings, radiation zones, and heavy industrial lines.'
    },
    {
        title: 'Eldercare Support',
        desc: 'Helps aging populations stay independent longer through mobility aids and daily reminders.'
    },
    {
        title: 'Higher Productivity',
        desc: 'Lowers manufacturing costs and accelerates innovation across clean energy, medicine, and transport.'
    },
    {
        title: 'New Career Paths',
        desc: 'Creates demand for robotics technicians, AI safety engineers, fleet operators, and designers.'
    }
];
const NEGATIVE_IMPACTS = [
    {
        title: 'Job Displacement',
        desc: 'Routine assembly, driving, and warehouse roles face disruption without strong reskilling programs.'
    },
    {
        title: 'Privacy & Data Risks',
        desc: 'Always-on cameras, microphones, and LiDAR in public and home spaces raise surveillance concerns.'
    },
    {
        title: 'Bias & Unequal Access',
        desc: 'Advanced robotics can widen economic gaps between regions and inherit biases from training data.'
    },
    {
        title: 'Safety & Oversight',
        desc: 'Autonomous systems need fail-safes, clear liability rules, and strict human-in-the-loop governance.'
    }
];
const FUTURE_PRINCIPLES = [
    {
        num: '01',
        title: 'Human-Centered Design',
        desc: 'Build machines that augment human judgment, creativity, and dignity—never replace accountability.'
    },
    {
        num: '02',
        title: 'Safety by Architecture',
        desc: 'Embed containment, guardrails, kill-switches, and continuous auditing before deployment at scale.'
    },
    {
        num: '03',
        title: 'Shared Opportunity',
        desc: 'Invest in education, retraining, and equitable access so robotics lifts entire communities.'
    }
];
const DISCUSSION_PROMPTS = [
    {
        tag: 'Society',
        question: 'Which daily task would you happily hand off to a robot—and which one should stay strictly human?'
    },
    {
        tag: 'Careers',
        question: 'How should universities adapt curricula today to prepare graduates for working alongside intelligent machines?'
    },
    {
        tag: 'Safety',
        question: 'After the EIM1 agent case study, what single rule should govern every autonomous AI or robot?'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/pages/index.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Presentation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/head.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$NavigationBar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/NavigationBar.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SpeakerHud$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SpeakerHud.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SectionCards$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SectionCards.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/presentation.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
const TOTAL_SECTIONS = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SECTIONS"].length;
function Presentation() {
    _s();
    const [currentSection, setCurrentSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [isMenuOpen, setMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showNotes, setShowNotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isFullscreen, setIsFullscreen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const goToSection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Presentation.useCallback[goToSection]": (sectionNum)=>{
            const clamped = Math.max(1, Math.min(TOTAL_SECTIONS, sectionNum));
            setCurrentSection(clamped);
            const element = document.getElementById(`section-${clamped}`);
            if (element) {
                window.scrollTo({
                    top: element.offsetTop - 64,
                    behavior: 'smooth'
                });
            }
        }
    }["Presentation.useCallback[goToSection]"], []);
    const toggleFullscreen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Presentation.useCallback[toggleFullscreen]": ()=>{
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen?.().catch({
                    "Presentation.useCallback[toggleFullscreen]": ()=>{}
                }["Presentation.useCallback[toggleFullscreen]"]);
            } else {
                document.exitFullscreen?.().catch({
                    "Presentation.useCallback[toggleFullscreen]": ()=>{}
                }["Presentation.useCallback[toggleFullscreen]"]);
            }
        }
    }["Presentation.useCallback[toggleFullscreen]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Presentation.useEffect": ()=>{
            const handleFsChange = {
                "Presentation.useEffect.handleFsChange": ()=>{
                    setIsFullscreen(Boolean(document.fullscreenElement));
                }
            }["Presentation.useEffect.handleFsChange"];
            document.addEventListener('fullscreenchange', handleFsChange);
            return ({
                "Presentation.useEffect": ()=>document.removeEventListener('fullscreenchange', handleFsChange)
            })["Presentation.useEffect"];
        }
    }["Presentation.useEffect"], []);
    // Keyboard shortcuts
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Presentation.useEffect": ()=>{
            const handleKeyDown = {
                "Presentation.useEffect.handleKeyDown": (e)=>{
                    // Ignore shortcuts while typing in an input (e.g. YouTube URL box)
                    const tag = e.target?.tagName;
                    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
                    switch(e.key){
                        case 'ArrowDown':
                        case 'ArrowRight':
                        case 'PageDown':
                            e.preventDefault();
                            goToSection(currentSection < TOTAL_SECTIONS ? currentSection + 1 : 1);
                            break;
                        case 'ArrowUp':
                        case 'ArrowLeft':
                        case 'PageUp':
                            e.preventDefault();
                            goToSection(currentSection > 1 ? currentSection - 1 : TOTAL_SECTIONS);
                            break;
                        case 'Home':
                            e.preventDefault();
                            goToSection(1);
                            break;
                        case 'End':
                            e.preventDefault();
                            goToSection(TOTAL_SECTIONS);
                            break;
                        case 'n':
                        case 'N':
                            setShowNotes({
                                "Presentation.useEffect.handleKeyDown": (prev)=>!prev
                            }["Presentation.useEffect.handleKeyDown"]);
                            break;
                        case 'f':
                        case 'F':
                            toggleFullscreen();
                            break;
                        case 'Escape':
                            setMenuOpen(false);
                            break;
                        default:
                            return;
                    }
                }
            }["Presentation.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "Presentation.useEffect": ()=>window.removeEventListener('keydown', handleKeyDown)
            })["Presentation.useEffect"];
        }
    }["Presentation.useEffect"], [
        currentSection,
        goToSection,
        toggleFullscreen
    ]);
    // Scroll sync + smooth section reveals
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Presentation.useEffect": ()=>{
            const sectionEls = Array.from(document.querySelectorAll('.section'));
            const handleScroll = {
                "Presentation.useEffect.handleScroll": ()=>{
                    const marker = window.scrollY + window.innerHeight * 0.35;
                    let closest = 1;
                    sectionEls.forEach({
                        "Presentation.useEffect.handleScroll": (el, idx)=>{
                            if (marker >= el.offsetTop) {
                                closest = idx + 1;
                            }
                        }
                    }["Presentation.useEffect.handleScroll"]);
                    setCurrentSection(closest);
                }
            }["Presentation.useEffect.handleScroll"];
            const observer = new IntersectionObserver({
                "Presentation.useEffect": (entries)=>{
                    entries.forEach({
                        "Presentation.useEffect": (entry)=>{
                            if (entry.isIntersecting) {
                                entry.target.classList.add('is-visible');
                            }
                        }
                    }["Presentation.useEffect"]);
                }
            }["Presentation.useEffect"], {
                threshold: 0.12
            });
            sectionEls.forEach({
                "Presentation.useEffect": (el)=>{
                    el.classList.add('reveal');
                    observer.observe(el);
                }
            }["Presentation.useEffect"]);
            // Ensure hero is immediately visible on mount
            if (sectionEls[0]) sectionEls[0].classList.add('is-visible');
            window.addEventListener('scroll', handleScroll, {
                passive: true
            });
            handleScroll();
            return ({
                "Presentation.useEffect": ()=>{
                    window.removeEventListener('scroll', handleScroll);
                    observer.disconnect();
                }
            })["Presentation.useEffect"];
        }
    }["Presentation.useEffect"], []);
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                        children: "Robotics China — Interactive Presentation"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meta", {
                        name: "description",
                        content: "Interactive university presentation on how robots are transforming life, manufacturing, and AI safety in China."
                    }, void 0, false, {
                        fileName: "[project]/pages/index.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meta", {
                        name: "viewport",
                        content: "width=device-width, initial-scale=1"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.tsx",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/index.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-screen text-[var(--fg)] relative overflow-x-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed inset-0 cyber-grid pointer-events-none z-0",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.tsx",
                        lineNumber: 149,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$NavigationBar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        currentSection: currentSection,
                        goToSection: goToSection,
                        isMenuOpen: isMenuOpen,
                        setMenuOpen: setMenuOpen,
                        showNotes: showNotes,
                        setShowNotes: setShowNotes,
                        isFullscreen: isFullscreen,
                        onToggleFullscreen: toggleFullscreen
                    }, void 0, false, {
                        fileName: "[project]/pages/index.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this),
                    isMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed inset-0 z-40 pt-20 pb-10 px-5 bg-[rgba(4,7,17,0.96)] backdrop-blur-xl overflow-y-auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-3xl mx-auto",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between mb-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-cyan)]",
                                            children: [
                                                "All ",
                                                TOTAL_SECTIONS,
                                                " Slides — Jump to Section"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/pages/index.tsx",
                                            lineNumber: 168,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs text-[var(--muted)]",
                                            children: "Shortcuts: ← / → • N notes • F fullscreen"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/index.tsx",
                                            lineNumber: 171,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/index.tsx",
                                    lineNumber: 167,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SECTIONS"].map((sec)=>{
                                        const active = sec.num === currentSection;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>{
                                                goToSection(sec.num);
                                                setMenuOpen(false);
                                            },
                                            className: `text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${active ? 'border-[var(--accent)] bg-[rgba(57,255,20,0.08)] text-white' : 'border-[var(--glass-border)] bg-[var(--glass-bg)] text-[#cfdbee] hover:border-[var(--accent-cyan)]'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-[10px] font-mono uppercase tracking-wider text-[var(--accent-cyan)]",
                                                    children: [
                                                        "Slide ",
                                                        String(sec.num).padStart(2, '0'),
                                                        " • ",
                                                        sec.eyebrow
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/pages/index.tsx",
                                                    lineNumber: 192,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-sm font-semibold mt-0.5",
                                                    children: sec.title
                                                }, void 0, false, {
                                                    fileName: "[project]/pages/index.tsx",
                                                    lineNumber: 195,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, sec.num, true, {
                                            fileName: "[project]/pages/index.tsx",
                                            lineNumber: 179,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/pages/index.tsx",
                                    lineNumber: 175,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/pages/index.tsx",
                            lineNumber: 166,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/pages/index.tsx",
                        lineNumber: 165,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "relative z-10 pt-16",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$presentation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SECTIONS"].map((sec)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SectionCards$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                section: sec,
                                isActive: sec.num === currentSection,
                                goToSection: goToSection
                            }, sec.num, false, {
                                fileName: "[project]/pages/index.tsx",
                                lineNumber: 207,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/pages/index.tsx",
                        lineNumber: 205,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SpeakerHud$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        currentSection: currentSection,
                        visible: showNotes,
                        onClose: ()=>setShowNotes(false)
                    }, void 0, false, {
                        fileName: "[project]/pages/index.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed bottom-5 right-5 z-40 glass-strong rounded-full px-2.5 py-2 flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>goToSection(currentSection - 1),
                                disabled: currentSection <= 1,
                                className: "w-8 h-8 rounded-full border border-[var(--glass-border)] text-sm text-white hover:border-[var(--accent-cyan)] disabled:opacity-30 cursor-pointer",
                                title: "Previous slide (←)",
                                "aria-label": "Previous slide",
                                children: "‹"
                            }, void 0, false, {
                                fileName: "[project]/pages/index.tsx",
                                lineNumber: 225,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative w-11 h-11 flex items-center justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "w-11 h-11 -rotate-90",
                                        viewBox: "0 0 48 48",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "24",
                                                cy: "24",
                                                r: radius,
                                                stroke: "rgba(57,255,20,0.18)",
                                                strokeWidth: "3.5",
                                                fill: "none"
                                            }, void 0, false, {
                                                fileName: "[project]/pages/index.tsx",
                                                lineNumber: 238,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "24",
                                                cy: "24",
                                                r: radius,
                                                stroke: "var(--accent)",
                                                strokeWidth: "3.5",
                                                strokeLinecap: "round",
                                                fill: "none",
                                                strokeDasharray: circumference,
                                                strokeDashoffset: circumference * ((TOTAL_SECTIONS - currentSection) / TOTAL_SECTIONS)
                                            }, void 0, false, {
                                                fileName: "[project]/pages/index.tsx",
                                                lineNumber: 246,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/pages/index.tsx",
                                        lineNumber: 237,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute text-[10px] font-bold text-white",
                                        children: [
                                            currentSection,
                                            "/",
                                            TOTAL_SECTIONS
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/pages/index.tsx",
                                        lineNumber: 258,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/pages/index.tsx",
                                lineNumber: 236,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>goToSection(currentSection + 1),
                                disabled: currentSection >= TOTAL_SECTIONS,
                                className: "w-8 h-8 rounded-full border border-[var(--glass-border)] text-sm text-white hover:border-[var(--accent)] disabled:opacity-30 cursor-pointer",
                                title: "Next slide (→)",
                                "aria-label": "Next slide",
                                children: "›"
                            }, void 0, false, {
                                fileName: "[project]/pages/index.tsx",
                                lineNumber: 263,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/pages/index.tsx",
                        lineNumber: 224,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                        className: "relative z-10 border-t border-[var(--glass-border)] bg-[rgba(4,7,17,0.9)] py-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-7xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Robotics: How Robots Are Changing Our Lives in China • University Presentation"
                                }, void 0, false, {
                                    fileName: "[project]/pages/index.tsx",
                                    lineNumber: 278,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        "Press ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                            className: "px-1.5 py-0.5 rounded bg-white/10 text-white",
                                            children: "N"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/index.tsx",
                                            lineNumber: 280,
                                            columnNumber: 21
                                        }, this),
                                        " for notes •",
                                        ' ',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                            className: "px-1.5 py-0.5 rounded bg-white/10 text-white",
                                            children: "F"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/index.tsx",
                                            lineNumber: 281,
                                            columnNumber: 15
                                        }, this),
                                        " for fullscreen •",
                                        ' ',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                            className: "px-1.5 py-0.5 rounded bg-white/10 text-white",
                                            children: "←"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/index.tsx",
                                            lineNumber: 282,
                                            columnNumber: 15
                                        }, this),
                                        ' ',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                            className: "px-1.5 py-0.5 rounded bg-white/10 text-white",
                                            children: "→"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/index.tsx",
                                            lineNumber: 283,
                                            columnNumber: 15
                                        }, this),
                                        " to navigate"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/index.tsx",
                                    lineNumber: 279,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/pages/index.tsx",
                            lineNumber: 277,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/pages/index.tsx",
                        lineNumber: 276,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/index.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/pages/index.tsx",
        lineNumber: 137,
        columnNumber: 5
    }, this);
}
_s(Presentation, "obDsAlVK9GcqnVxbU+CiWHh2hJI=");
_c = Presentation;
var _c;
__turbopack_context__.k.register(_c, "Presentation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[turbopack]/browser/dev/hmr-client/hmr-client.ts [client] (ecmascript)",((__turbopack_context__) => {


/// <reference path="../../../shared/runtime/runtime-types.d.ts" />
/// <reference path="../../../shared/runtime/dev-globals.d.ts" />
/// <reference path="../../../shared/runtime/dev-protocol.d.ts" />
/// <reference path="../../../shared/runtime/dev-extensions.ts" />
__turbopack_context__.s([
    "TURBOPACK_CHUNK_UPDATE_LISTENERS_GLOBAL",
    ()=>TURBOPACK_CHUNK_UPDATE_LISTENERS_GLOBAL,
    "connect",
    ()=>connect,
    "setHooks",
    ()=>setHooks,
    "subscribeToUpdate",
    ()=>subscribeToUpdate
]);
const TURBOPACK_CHUNK_UPDATE_LISTENERS_GLOBAL = 'TURBOPACK_CHUNK_UPDATE_LISTENERS';
let lastSeenHmrVersion;
function connect({ addMessageListener, sendMessage, onUpdateError = console.error, chunkUpdateListenersGlobal, initialHmrVersion }) {
    // Initialize before replaying socket messages or draining queued listeners.
    // A previously observed socket version takes priority on reconnection.
    lastSeenHmrVersion ??= initialHmrVersion;
    addMessageListener((msg)=>{
        switch(msg.type){
            case 'turbopack-connected':
                if (lastSeenHmrVersion === undefined && msg.data !== undefined) {
                    lastSeenHmrVersion = msg.data.hmrVersion;
                }
                handleSocketConnected(sendMessage);
                break;
            case 'turbopack-message':
                lastSeenHmrVersion = msg.hmrVersion;
                try {
                    if (Array.isArray(msg.data)) {
                        for(let i = 0; i < msg.data.length; i++){
                            handleSocketMessage(msg.data[i]);
                        }
                    } else {
                        handleSocketMessage(msg.data);
                    }
                    applyAggregatedUpdates();
                } catch (e) {
                    console.warn('[Fast Refresh] performing full reload\n\n' + "Fast Refresh will perform a full reload when you edit a file that's imported by modules outside of the React rendering tree.\n" + 'You might have a file which exports a React component but also exports a value that is imported by a non-React component file.\n' + 'Consider migrating the non-React component export to a separate file and importing it into both files.\n\n' + 'It is also possible the parent component of the component you edited is a class component, which disables Fast Refresh.\n' + 'Fast Refresh requires at least one parent function component in your React tree.');
                    onUpdateError(e);
                    location.reload();
                }
                break;
            case 'server-component-changes':
                lastSeenHmrVersion = msg.hmrVersion;
                break;
            default:
                break;
        }
    });
    const global = globalThis;
    const queued = global[chunkUpdateListenersGlobal];
    if (queued != null && !Array.isArray(queued)) {
        throw new Error('A separate HMR handler was already registered');
    }
    global[chunkUpdateListenersGlobal] = {
        push: ([chunkPath, callback])=>{
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    };
    if (Array.isArray(queued)) {
        for (const [chunkPath, callback] of queued){
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    }
}
const updateCallbackSets = new Map();
function sendJSON(sendMessage, message) {
    sendMessage(JSON.stringify(message));
}
function resourceKey(resource) {
    return JSON.stringify({
        path: resource.path,
        headers: resource.headers || null
    });
}
function subscribeToUpdates(sendMessage, resource) {
    sendJSON(sendMessage, {
        type: 'turbopack-subscribe',
        ...resource,
        hmrVersion: lastSeenHmrVersion
    });
    return ()=>{
        sendJSON(sendMessage, {
            type: 'turbopack-unsubscribe',
            ...resource
        });
    };
}
function handleSocketConnected(sendMessage) {
    for (const key of updateCallbackSets.keys()){
        subscribeToUpdates(sendMessage, JSON.parse(key));
    }
}
// we aggregate all pending updates until the issues are resolved
const chunkListsWithPendingUpdates = new Map();
function aggregateUpdates(msg) {
    const key = resourceKey(msg.resource);
    let aggregated = chunkListsWithPendingUpdates.get(key);
    if (aggregated) {
        aggregated.instruction = mergeChunkListUpdates(aggregated.instruction, msg.instruction);
    } else {
        chunkListsWithPendingUpdates.set(key, msg);
    }
}
function applyAggregatedUpdates() {
    if (chunkListsWithPendingUpdates.size === 0) return;
    hooks.beforeRefresh();
    for (const msg of chunkListsWithPendingUpdates.values()){
        triggerUpdate(msg);
    }
    chunkListsWithPendingUpdates.clear();
    finalizeUpdate();
}
function mergeChunkListUpdates(updateA, updateB) {
    let chunks;
    if (updateA.chunks != null) {
        if (updateB.chunks == null) {
            chunks = updateA.chunks;
        } else {
            chunks = mergeChunkListChunks(updateA.chunks, updateB.chunks);
        }
    } else if (updateB.chunks != null) {
        chunks = updateB.chunks;
    }
    let merged;
    if (updateA.merged != null) {
        if (updateB.merged == null) {
            merged = updateA.merged;
        } else {
            // Since `merged` is an array of updates, we need to merge them all into
            // one, consistent update.
            // Since there can only be `EcmascriptMergeUpdates` in the array, there is
            // no need to key on the `type` field.
            let update = updateA.merged[0];
            for(let i = 1; i < updateA.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateA.merged[i]);
            }
            for(let i = 0; i < updateB.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateB.merged[i]);
            }
            merged = [
                update
            ];
        }
    } else if (updateB.merged != null) {
        merged = updateB.merged;
    }
    return {
        type: 'ChunkListUpdate',
        chunks,
        merged
    };
}
function mergeChunkListChunks(chunksA, chunksB) {
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    return chunks;
}
function mergeChunkUpdates(updateA, updateB) {
    if (updateA.type === 'added' && updateB.type === 'deleted' || updateA.type === 'deleted' && updateB.type === 'added') {
        return undefined;
    }
    if (updateB.type === 'total') {
        // A total update replaces the entire chunk, so it supersedes any prior update.
        return updateB;
    }
    if (updateA.type === 'partial') {
        invariant(updateA.instruction, 'Partial updates are unsupported');
    }
    if (updateB.type === 'partial') {
        invariant(updateB.instruction, 'Partial updates are unsupported');
    }
    return undefined;
}
function mergeChunkListEcmascriptMergedUpdates(mergedA, mergedB) {
    const entries = mergeEcmascriptChunkEntries(mergedA.entries, mergedB.entries);
    const chunks = mergeEcmascriptChunksUpdates(mergedA.chunks, mergedB.chunks);
    return {
        type: 'EcmascriptMergedUpdate',
        entries,
        chunks
    };
}
function mergeEcmascriptChunkEntries(entriesA, entriesB) {
    return {
        ...entriesA,
        ...entriesB
    };
}
function mergeEcmascriptChunksUpdates(chunksA, chunksB) {
    if (chunksA == null) {
        return chunksB;
    }
    if (chunksB == null) {
        return chunksA;
    }
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeEcmascriptChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    if (Object.keys(chunks).length === 0) {
        return undefined;
    }
    return chunks;
}
function mergeEcmascriptChunkUpdates(updateA, updateB) {
    if (updateA.type === 'added' && updateB.type === 'deleted') {
        // These two completely cancel each other out.
        return undefined;
    }
    if (updateA.type === 'deleted' && updateB.type === 'added') {
        const added = [];
        const deleted = [];
        const deletedModules = new Set(updateA.modules ?? []);
        const addedModules = new Set(updateB.modules ?? []);
        for (const moduleId of addedModules){
            if (!deletedModules.has(moduleId)) {
                added.push(moduleId);
            }
        }
        for (const moduleId of deletedModules){
            if (!addedModules.has(moduleId)) {
                deleted.push(moduleId);
            }
        }
        if (added.length === 0 && deleted.length === 0) {
            return undefined;
        }
        return {
            type: 'partial',
            added,
            deleted
        };
    }
    if (updateA.type === 'partial' && updateB.type === 'partial') {
        const added = new Set([
            ...updateA.added ?? [],
            ...updateB.added ?? []
        ]);
        const deleted = new Set([
            ...updateA.deleted ?? [],
            ...updateB.deleted ?? []
        ]);
        if (updateB.added != null) {
            for (const moduleId of updateB.added){
                deleted.delete(moduleId);
            }
        }
        if (updateB.deleted != null) {
            for (const moduleId of updateB.deleted){
                added.delete(moduleId);
            }
        }
        return {
            type: 'partial',
            added: [
                ...added
            ],
            deleted: [
                ...deleted
            ]
        };
    }
    if (updateA.type === 'added' && updateB.type === 'partial') {
        const modules = new Set([
            ...updateA.modules ?? [],
            ...updateB.added ?? []
        ]);
        for (const moduleId of updateB.deleted ?? []){
            modules.delete(moduleId);
        }
        return {
            type: 'added',
            modules: [
                ...modules
            ]
        };
    }
    if (updateA.type === 'partial' && updateB.type === 'deleted') {
        // We could eagerly return `updateB` here, but this would potentially be
        // incorrect if `updateA` has added modules.
        const modules = new Set(updateB.modules ?? []);
        if (updateA.added != null) {
            for (const moduleId of updateA.added){
                modules.delete(moduleId);
            }
        }
        return {
            type: 'deleted',
            modules: [
                ...modules
            ]
        };
    }
    // Any other update combination is invalid.
    return undefined;
}
function invariant(_, message) {
    throw new Error(`Invariant: ${message}`);
}
const CRITICAL = [
    'bug',
    'error',
    'fatal'
];
function compareByList(list, a, b) {
    const aI = list.indexOf(a) + 1 || list.length;
    const bI = list.indexOf(b) + 1 || list.length;
    return aI - bI;
}
const chunksWithIssues = new Map();
function emitIssues() {
    const issues = [];
    const deduplicationSet = new Set();
    for (const [_, chunkIssues] of chunksWithIssues){
        for (const chunkIssue of chunkIssues){
            if (deduplicationSet.has(chunkIssue.formatted)) continue;
            issues.push(chunkIssue);
            deduplicationSet.add(chunkIssue.formatted);
        }
    }
    sortIssues(issues);
    hooks.issues(issues);
}
function handleIssues(msg) {
    const key = resourceKey(msg.resource);
    let hasCriticalIssues = false;
    for (const issue of msg.issues){
        if (CRITICAL.includes(issue.severity)) {
            hasCriticalIssues = true;
        }
    }
    if (msg.issues.length > 0) {
        chunksWithIssues.set(key, msg.issues);
    } else if (chunksWithIssues.has(key)) {
        chunksWithIssues.delete(key);
    }
    emitIssues();
    return hasCriticalIssues;
}
const SEVERITY_ORDER = [
    'bug',
    'fatal',
    'error',
    'warning',
    'info',
    'log'
];
const CATEGORY_ORDER = [
    'parse',
    'resolve',
    'code generation',
    'rendering',
    'typescript',
    'other'
];
function sortIssues(issues) {
    issues.sort((a, b)=>{
        const first = compareByList(SEVERITY_ORDER, a.severity, b.severity);
        if (first !== 0) return first;
        return compareByList(CATEGORY_ORDER, a.category, b.category);
    });
}
const hooks = {
    beforeRefresh: ()=>{},
    refresh: ()=>{},
    buildOk: ()=>{},
    issues: (_issues)=>{}
};
function setHooks(newHooks) {
    Object.assign(hooks, newHooks);
}
function handleSocketMessage(msg) {
    sortIssues(msg.issues);
    handleIssues(msg);
    switch(msg.type){
        case 'issues':
            break;
        case 'partial':
            // aggregate updates
            aggregateUpdates(msg);
            break;
        default:
            // run single update
            const runHooks = chunkListsWithPendingUpdates.size === 0;
            if (runHooks) hooks.beforeRefresh();
            triggerUpdate(msg);
            if (runHooks) finalizeUpdate();
            break;
    }
}
function finalizeUpdate() {
    hooks.refresh();
    hooks.buildOk();
    // This is used by the Next.js integration test suite to notify it when HMR
    // updates have been completed.
    // TODO: Only run this in test environments (gate by `process.env.__NEXT_TEST_MODE`)
    if (globalThis.__NEXT_HMR_CB) {
        globalThis.__NEXT_HMR_CB();
        globalThis.__NEXT_HMR_CB = null;
    }
}
function subscribeToChunkUpdate(chunkListPath, sendMessage, callback) {
    return subscribeToUpdate({
        path: chunkListPath
    }, sendMessage, callback);
}
function subscribeToUpdate(resource, sendMessage, callback) {
    const key = resourceKey(resource);
    let callbackSet;
    const existingCallbackSet = updateCallbackSets.get(key);
    if (!existingCallbackSet) {
        callbackSet = {
            callbacks: new Set([
                callback
            ]),
            unsubscribe: subscribeToUpdates(sendMessage, resource)
        };
        updateCallbackSets.set(key, callbackSet);
    } else {
        existingCallbackSet.callbacks.add(callback);
        callbackSet = existingCallbackSet;
    }
    return ()=>{
        callbackSet.callbacks.delete(callback);
        if (callbackSet.callbacks.size === 0) {
            callbackSet.unsubscribe();
            updateCallbackSets.delete(key);
        }
    };
}
function triggerUpdate(msg) {
    const key = resourceKey(msg.resource);
    const callbackSet = updateCallbackSets.get(key);
    if (!callbackSet) {
        return;
    }
    for (const callback of callbackSet.callbacks){
        callback(msg);
    }
    if (msg.type === 'notFound') {
        // This indicates that the resource which we subscribed to either does not exist or
        // has been deleted. In either case, we should clear all update callbacks, so if a
        // new subscription is created for the same resource, it will send a new "subscribe"
        // message to the server.
        // No need to send an "unsubscribe" message to the server, it will have already
        // dropped the update stream before sending the "notFound" message.
        updateCallbackSets.delete(key);
    }
}
})]})(),"[next]/entry/page-loader.ts { PAGE => \"[project]/pages/index.tsx [client] (ecmascript)\" } [client] (ecmascript)",((__turbopack_context__, module, exports) => {

const PAGE_PATH = "/";
(window.__NEXT_P = window.__NEXT_P || []).push([
    PAGE_PATH,
    ()=>{
        return __turbopack_context__.r("[project]/pages/index.tsx [client] (ecmascript)");
    }
]);
// @ts-expect-error module.hot exists
if ("TURBOPACK compile-time truthy", 1) {
    // @ts-expect-error module.hot exists
    module.hot.dispose(function() {
        window.__NEXT_P.push([
            PAGE_PATH
        ]);
    });
}
})]);

//# sourceMappingURL=%5Broot-of-the-server%5D__05irw18l3q5h6._.js.map