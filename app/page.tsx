"use client";
import { useState, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Sphere, Line } from "@react-three/drei";
import * as THREE from "three";

// --- 形状データの定義 (変更なし) ---
const SHAPES: any = {
  cube: {
    name: "立方体",
    geometry: <boxGeometry args={[2, 2, 2]} />,
    edges: [
      [[-1,-1,-1], [1,-1,-1]], [[1,-1,-1], [1,1,-1]], [[1,1,-1], [-1,1,-1]], [[-1,1,-1], [-1,-1,-1]],
      [[-1,-1,1], [1,-1,1]], [[1,-1,1], [1,1,1]], [[1,1,1], [-1,1,1]], [[-1,1,1], [-1,-1,1]],
      [[-1,-1,-1], [-1,-1,1]], [[1,-1,-1], [1,-1,1]], [[1,1,-1], [1,1,1]], [[-1,1,-1], [-1,1,1]]
    ]
  },
  balk: {
    name: "直方体",
    geometry: <boxGeometry args={[1, 2, 3]} />,
    edges: [
      [[-0.5,-1,-1.5], [0.5,-1,-1.5]], [[0.5,-1,-1.5], [0.5,1,-1.5]], [[0.5,1,-1.5], [-0.5,1,-1.5]], [[-0.5,1,-1.5], [-0.5,-1,-1.5]],
      [[-0.5,-1,1.5], [0.5,-1,1.5]], [[0.5,-1,1.5], [0.5,1,1.5]], [[0.5,1,1.5], [-0.5,1,1.5]], [[-0.5,1,1.5], [-0.5,-1,1.5]],
      [[-0.5,-1,-1.5], [-0.5,-1,1.5]], [[0.5,-1,-1.5], [0.5,-1,1.5]], [[0.5,1,-1.5], [0.5,1,1.5]], [[-0.5,1,-1.5], [-0.5,1,1.5]]
    ]
  },
  tri_prism: {
    name: "三角柱",
    geometry: <cylinderGeometry args={[1.2, 1.2, 2, 3]} />,
    edges: [
      [[0, -1, 1.2], [1.04, -1, -0.6]], [[1.04, -1, -0.6], [-1.04, -1, -0.6]], [[-1.04, -1, -0.6], [0, -1, 1.2]],
      [[0, 1, 1.2], [1.04, 1, -0.6]], [[1.04, 1, -0.6], [-1.04, 1, -0.6]], [[-1.04, 1, -0.6], [0, 1, 1.2]],
      [[0, -1, 1.2], [0, 1, 1.2]], [[1.04, -1, -0.6], [1.04, 1, -0.6]], [[-1.04, -1, -0.6], [-1.04, 1, -0.6]]
    ]
  },
  pyramid: {
    name: "四角錐",
    geometry: <coneGeometry args={[1.414, 2, 4, 1, false, Math.PI/4]} />, 
    edges: [
      [[-1,-1,-1], [1,-1,-1]], [[1,-1,-1], [1,-1,1]], [[1,-1,1], [-1,-1,1]], [[-1,-1,1], [-1,-1,-1]],
      [[-1,-1,-1], [0,1,0]], [[1,-1,-1], [0,1,0]], [[1,-1,1], [0,1,0]], [[-1,-1,1], [0,1,0]]
    ]
  },
  
};

export default function Home() {
  const [shapeKey, setShapeKey] = useState("cube");
  const [points, setPoints] = useState<THREE.Vector3[]>([]);

  const currentShape = SHAPES[shapeKey];

  // クリックした際に「一番近い辺」を探し、その辺上の最近接点を取得する関数
  const handleCanvasClick = (e: any) => {
    e.stopPropagation();
    const clickPoint = e.point;
    let closestPointOnEdge = new THREE.Vector3();
    let minDistance = Infinity;

    currentShape.edges.forEach(([p1Arr, p2Arr]: any) => {
      const p1 = new THREE.Vector3(...p1Arr);
      const p2 = new THREE.Vector3(...p2Arr);
      const line = new THREE.Line3(p1, p2);
      
      const target = new THREE.Vector3();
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
      setPoints((prev) => [...prev, closestPointOnEdge]);
    }
  };

  const clippingPlane = useMemo(() => {
    if (points.length < 3) return new THREE.Plane(new THREE.Vector3(0, 1, 0), 10);
    const plane = new THREE.Plane();
    plane.setFromCoplanarPoints(points[0], points[1], points[2]);
    return plane;
  }, [points]);

  const fullSectionEdges = useMemo(() => {
    if (points.length < 3) return [];
    const intersects: THREE.Vector3[] = [];
    currentShape.edges.forEach(([p1, p2]: any) => {
      const line = new THREE.Line3(new THREE.Vector3(...p1), new THREE.Vector3(...p2));
      const target = new THREE.Vector3();
      if (clippingPlane.intersectLine(line, target)) {
        if (!intersects.some(p => p.distanceTo(target) < 0.01)) intersects.push(target.clone());
      }
    });
    if (intersects.length < 3) return [];
    const center = intersects.reduce((acc, p) => acc.add(p), new THREE.Vector3()).divideScalar(intersects.length);
    const normal = clippingPlane.normal;
    let refX = normal.clone().cross(new THREE.Vector3(0, 1, 0));
    if (refX.lengthSq() < 0.0001) refX = normal.clone().cross(new THREE.Vector3(1, 0, 0));
    refX.normalize();
    const refY = normal.clone().cross(refX).normalize();
    intersects.sort((a, b) => {
      const vA = a.clone().sub(center); const vB = b.clone().sub(center);
      return Math.atan2(vA.dot(refY), vA.dot(refX)) - Math.atan2(vB.dot(refY), vB.dot(refX));
    });
    const path = intersects.map(p => [p.x, p.y, p.z]);
    path.push([intersects[0].x, intersects[0].y, intersects[0].z]);
    return path;
  }, [points, clippingPlane, currentShape]);

  return (
    <main style={{ width: "100vw", height: "100vh", background: "#111", position: "relative" }}>
      <div style={{ position: "absolute", top: 20, left: 20, zIndex: 10, color: "white", background: "rgba(0,0,0,0.8)", padding: "20px", borderRadius: "10px", maxWidth: "320px" }}>
        <h3 style={{ margin: "0 0 10px 0" }}>立体切断シミュレーター</h3>
        <p style={{ fontSize: "12px", color: "#ccc", marginBottom: "10px" }}>※辺の上をクリックして点を打ってください</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "15px" }}>
          {Object.keys(SHAPES).map(key => (
            <button key={key} onClick={() => { setShapeKey(key); setPoints([]); }} style={{ padding: "5px 10px", background: shapeKey === key ? "#00ff88" : "#444", border: "none", color: "white", cursor: "pointer", borderRadius: "3px", fontSize: "12px" }}>
              {SHAPES[key].name}
            </button>
          ))}
        </div>
        <button onClick={() => setPoints([])} style={{ width: "100%", padding: "8px", background: "#ff4444", border: "none", color: "white", borderRadius: "5px", cursor: "pointer" }}>リセット</button>
      </div>

      <Canvas gl={{ localClippingEnabled: true }}>
        <PerspectiveCamera makeDefault position={[4, 4, 4]} />
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />

        {/* クリック判定用のメッシュ。
          onClick内で「辺への吸着」ロジックを通すように変更 
        */}
        <mesh onClick={handleCanvasClick}>
          {currentShape.geometry}
          <meshStandardMaterial 
            color="#00a878" 
            clippingPlanes={points.length >= 3 ? [clippingPlane] : []} 
            side={THREE.DoubleSide} 
          />
        </mesh>

        <mesh>
          {currentShape.geometry}
          <meshBasicMaterial color="white" wireframe transparent opacity={0.3} />
        </mesh>

        {points.map((p, i) => (
          <Sphere key={i} args={[0.07]} position={p} renderOrder={999}>
            <meshBasicMaterial color="#00ff88" depthTest={false} />
          </Sphere>
        ))}

        {points.length >= 3 && <Line points={fullSectionEdges as any} color="white" lineWidth={6} renderOrder={100} />}

        <OrbitControls />
      </Canvas>
    </main>
  );
}