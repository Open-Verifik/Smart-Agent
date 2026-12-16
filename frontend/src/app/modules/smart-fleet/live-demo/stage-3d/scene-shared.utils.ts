import * as THREE from 'three';

export type StageVisualStatus = 'verified' | 'high-watch' | 'impostor-blocked';

export interface SceneUpdateState {
    status: StageVisualStatus;
    simTime: number;
    delta: number;
    animate: boolean;
}

export interface DioramaSceneHandle {
    group: THREE.Group;
    update: (state: SceneUpdateState) => void;
    dispose: () => void;
}

export const STAGE_COLORS = {
    verified: new THREE.Color('#10B981'),
    verifiedGlow: new THREE.Color('#34D399'),
    highWatch: new THREE.Color('#F59E0B'),
    highWatchGlow: new THREE.Color('#FBBF24'),
    impostor: new THREE.Color('#F97316'),
    impostorDeep: new THREE.Color('#EF4444'),
    cyan: new THREE.Color('#38BDF8'),
    fleetViolet: new THREE.Color('#7145D6'),
    orbitalViolet: new THREE.Color('#6D4AFF'),
    slabLight: new THREE.Color('#F1F3F7'),
    slabLogistics: new THREE.Color('#EAECEF'),
    slabEdge: new THREE.Color('#DCE2EC'),
    roadAsphalt: new THREE.Color('#DCE2EC'),
    sidewalk: new THREE.Color('#EEF1F6'),
    buildingWhite: new THREE.Color('#F5F7FA'),
    buildingCool: new THREE.Color('#E6EBF2'),
    amberBuilding: new THREE.Color('#F5B841'),
    tealContainer: new THREE.Color('#3E6E85'),
    terracottaContainer: new THREE.Color('#D97B38'),
    saffronYellow: new THREE.Color('#F59E0B'),
} as const;

export function getStatusColor(status: StageVisualStatus): THREE.Color {
    if (status === 'impostor-blocked') {
        return STAGE_COLORS.impostor;
    }
    if (status === 'high-watch') {
        return STAGE_COLORS.highWatch;
    }
    return STAGE_COLORS.verified;
}

/**
 * Creates a rounded rectangular base slab with subtle top bevel matching studio diorama tiles.
 */
export function createRoundedSlabGeometry(
    width: number,
    depth: number,
    height: number,
    radius = 0.85,
    bevelSize = 0.08
): THREE.ExtrudeGeometry {
    const hw = width / 2 - bevelSize;
    const hd = depth / 2 - bevelSize;
    const r = Math.min(radius, hw, hd);

    const shape = new THREE.Shape();
    shape.moveTo(-hw + r, -hd);
    shape.lineTo(hw - r, -hd);
    shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
    shape.lineTo(hw, hd - r);
    shape.quadraticCurveTo(hw, hd, hw - r, hd);
    shape.lineTo(-hw + r, hd);
    shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
    shape.lineTo(-hw, -hd + r);
    shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

    const geom = new THREE.ExtrudeGeometry(shape, {
        depth: Math.max(0.1, height - bevelSize * 2),
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize,
        bevelThickness: bevelSize,
        curveSegments: 12,
    });

    // Rotate so extrusion lies horizontally with top surface at y = 0
    geom.rotateX(Math.PI / 2);
    geom.computeBoundingBox();
    if (geom.boundingBox) {
        const maxY = geom.boundingBox.max.y;
        geom.translate(0, -maxY, 0);
    }
    geom.computeVertexNormals();
    return geom;
}

/**
 * Generates a crisp high-DPI canvas texture for signage plaques (e.g. "Verifik HumanID", "HumanID", "01").
 */
export function createSignTexture(
    text: string,
    options: {
        bg?: string;
        fg?: string;
        accent?: string;
        width?: number;
        height?: number;
        fontSize?: number;
        border?: boolean;
    } = {}
): THREE.CanvasTexture {
    const width = options.width ?? 512;
    const height = options.height ?? 128;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (ctx) {
        ctx.fillStyle = options.bg ?? '#1E293B';
        ctx.fillRect(0, 0, width, height);

        if (options.border) {
            ctx.strokeStyle = options.accent ?? '#38BDF8';
            ctx.lineWidth = 6;
            ctx.strokeRect(4, 4, width - 8, height - 8);
        }

        if (options.accent && !options.border) {
            ctx.fillStyle = options.accent;
            ctx.fillRect(0, height - 8, width, 8);
        }

        ctx.fillStyle = options.fg ?? '#FFFFFF';
        ctx.font = `700 ${options.fontSize ?? 48}px "Inter", system-ui, -apple-system, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, width / 2, height / 2);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    return texture;
}

/**
 * Generates a translucent holographic biometric scan curtain texture with fingerprint/reticle rings and horizontal scanlines.
 */
export function createHologramScanTexture(): THREE.CanvasTexture {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    if (ctx) {
        ctx.clearRect(0, 0, size, size);

        // Soft vertical gradient backdrop
        const grad = ctx.createLinearGradient(0, 0, 0, size);
        grad.addColorStop(0, 'rgba(255,255,255,0.45)');
        grad.addColorStop(0.5, 'rgba(255,255,255,0.18)');
        grad.addColorStop(1, 'rgba(255,255,255,0.38)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);

        // Subtle horizontal scanlines
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        for (let y = 0; y < size; y += 8) {
            ctx.fillRect(0, y, size, 2);
        }

        // Center concentric biometric fingerprint arcs
        const cx = size / 2;
        const cy = size / 2;
        ctx.strokeStyle = 'rgba(255,255,255,0.82)';
        ctx.lineWidth = 3;
        for (let r = 18; r <= 78; r += 12) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, -Math.PI * 0.75, Math.PI * 0.65);
            ctx.stroke();
        }

        // Crisp center reticle corners
        ctx.strokeStyle = 'rgba(255,255,255,0.95)';
        ctx.lineWidth = 4;
        const b = 88;
        const l = 20;
        const corners: Array<[number, number, number, number]> = [
            [cx - b, cy - b, 1, 1],
            [cx + b, cy - b, -1, 1],
            [cx - b, cy + b, 1, -1],
            [cx + b, cy + b, -1, -1],
        ];
        for (const [x, y, dx, dy] of corners) {
            ctx.beginPath();
            ctx.moveTo(x, y + dy * l);
            ctx.lineTo(x, y);
            ctx.lineTo(x + dx * l, y);
            ctx.stroke();
        }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
}

/**
 * Generates an architectural gridded window facade texture for matte-white or warm-amber buildings.
 */
export function createFacadeWindowTexture(
    cols: number,
    rows: number,
    palette: {
        wall: string;
        pane: string;
        paneHighlight: string;
        frame: string;
    }
): THREE.CanvasTexture {
    const w = 256;
    const h = 256;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    if (ctx) {
        ctx.fillStyle = palette.wall;
        ctx.fillRect(0, 0, w, h);

        const padX = 20;
        const padY = 22;
        const cellW = (w - padX * 2) / cols;
        const cellH = (h - padY * 2) / rows;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const wx = padX + c * cellW + cellW * 0.16;
                const wy = padY + r * cellH + cellH * 0.16;
                const ww = cellW * 0.68;
                const wh = cellH * 0.68;

                // Recessed sill shadow
                ctx.fillStyle = palette.frame;
                ctx.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);

                // Glass pane
                ctx.fillStyle = (r + c) % 3 === 0 ? palette.paneHighlight : palette.pane;
                ctx.fillRect(wx, wy, ww, wh);

                // Subtle diagonal specular reflection
                ctx.fillStyle = 'rgba(255,255,255,0.22)';
                ctx.beginPath();
                ctx.moveTo(wx, wy + wh * 0.45);
                ctx.lineTo(wx + ww * 0.45, wy);
                ctx.lineTo(wx + ww * 0.72, wy);
                ctx.lineTo(wx, wy + wh * 0.72);
                ctx.closePath();
                ctx.fill();
            }
        }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    return texture;
}

/**
 * Creates a procedural dashed glowing route made of rounded capsules / flat dash pills along a 3D polyline.
 */
export interface DashedRouteHandle {
    group: THREE.Group;
    material: THREE.MeshBasicMaterial;
    dashMeshes: THREE.Mesh[];
    update: (status: StageVisualStatus, simTime: number) => void;
}

export function createDashedRoute(
    waypoints: THREE.Vector3[],
    options: {
        dashLength?: number;
        gapLength?: number;
        width?: number;
        yOffset?: number;
    } = {}
): DashedRouteHandle {
    const group = new THREE.Group();
    const dashLength = options.dashLength ?? 0.38;
    const gapLength = options.gapLength ?? 0.24;
    const width = options.width ?? 0.14;
    const yOffset = options.yOffset ?? 0.045;

    const curve = new THREE.CatmullRomCurve3(waypoints, false, 'centripetal', 0.15);
    const totalLength = curve.getLength();
    const step = dashLength + gapLength;
    const count = Math.max(4, Math.floor(totalLength / step));

    const dashGeom = new THREE.BoxGeometry(width, 0.024, dashLength);
    const material = new THREE.MeshBasicMaterial({
        color: STAGE_COLORS.verified.clone(),
        transparent: true,
        opacity: 0.92,
    });

    const dashMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < count; i++) {
        const u = Math.min(0.995, (i * step + dashLength * 0.5) / totalLength);
        const pt = curve.getPointAt(u);
        const tangent = curve.getTangentAt(u);

        const mesh = new THREE.Mesh(dashGeom, material);
        mesh.position.set(pt.x, pt.y + yOffset, pt.z);
        mesh.rotation.y = Math.atan2(tangent.x, tangent.z);
        group.add(mesh);
        dashMeshes.push(mesh);
    }

    const update = (status: StageVisualStatus, simTime: number) => {
        const targetColor = getStatusColor(status);
        material.color.lerp(targetColor, 0.18);

        if (status === 'impostor-blocked') {
            // Calm warning pulse (~1.1Hz, WCAG safe)
            const pulse = 0.52 + 0.38 * Math.sin(simTime * 6.5);
            material.opacity = pulse;
            for (let i = 0; i < dashMeshes.length; i++) {
                // Show broken route past halfway
                dashMeshes[i].visible = i % 2 === 0;
            }
        } else {
            material.opacity = 0.88 + 0.1 * Math.sin(simTime * 3.0);
            for (let i = 0; i < dashMeshes.length; i++) {
                dashMeshes[i].visible = true;
            }
        }
    };

    return { group, material, dashMeshes, update };
}

/**
 * Creates expanding concentric radar rings on the ground plane around a tracked vehicle or building.
 */
export interface RadarRingsHandle {
    group: THREE.Group;
    update: (status: StageVisualStatus, simTime: number, animate: boolean) => void;
}

export function createRadarRings(
    ringCount = 3,
    baseRadius = 0.72,
    maxScale = 2.05
): RadarRingsHandle {
    const group = new THREE.Group();
    const rings: Array<{ mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; phase: number }> = [];

    const ringGeom = new THREE.RingGeometry(baseRadius * 0.88, baseRadius, 48);
    ringGeom.rotateX(-Math.PI / 2);

    // Subtle static inner glow disc
    const baseDiscGeom = new THREE.CircleGeometry(baseRadius * 0.92, 40);
    baseDiscGeom.rotateX(-Math.PI / 2);
    const baseDiscMat = new THREE.MeshBasicMaterial({
        color: STAGE_COLORS.verified.clone(),
        transparent: true,
        opacity: 0.12,
        depthWrite: false,
    });
    const baseDisc = new THREE.Mesh(baseDiscGeom, baseDiscMat);
    baseDisc.position.y = 0.025;
    group.add(baseDisc);

    for (let i = 0; i < ringCount; i++) {
        const material = new THREE.MeshBasicMaterial({
            color: STAGE_COLORS.verified.clone(),
            transparent: true,
            opacity: 0.5,
            side: THREE.DoubleSide,
            depthWrite: false,
        });
        const mesh = new THREE.Mesh(ringGeom, material);
        mesh.position.y = 0.032 + i * 0.002;
        group.add(mesh);
        rings.push({ mesh, material, phase: i / ringCount });
    }

    const update = (status: StageVisualStatus, simTime: number, animate: boolean) => {
        const color =
            status === 'impostor-blocked'
                ? STAGE_COLORS.impostor
                : status === 'high-watch'
                  ? STAGE_COLORS.highWatch
                  : STAGE_COLORS.verified;

        baseDiscMat.color.lerp(color, 0.2);
        baseDiscMat.opacity = status === 'impostor-blocked' ? 0.2 : 0.11;

        const speed = status === 'impostor-blocked' ? 0.65 : 0.42;
        for (const ring of rings) {
            ring.material.color.lerp(color, 0.2);
            const t = animate
                ? (simTime * speed + ring.phase) % 1
                : ring.phase;
            const scale = 0.78 + t * (maxScale - 0.78);
            ring.mesh.scale.set(scale, 1, scale);
            ring.material.opacity = (1 - t) * (status === 'impostor-blocked' ? 0.78 : 0.55);
        }
    };

    return { group, update };
}

/**
 * Creates a dotted curved aerial telemetry arc between two 3D points (e.g. overhead orbital pin down to vehicles/gate).
 */
export interface AerialArcHandle {
    group: THREE.Group;
    dots: THREE.Mesh[];
    material: THREE.MeshBasicMaterial;
    curve: THREE.QuadraticBezierCurve3;
    update: (
        start: THREE.Vector3,
        end: THREE.Vector3,
        arcHeight: number,
        status: StageVisualStatus,
        simTime: number
    ) => void;
}

export function createAerialDottedArc(
    dotCount = 16,
    initialColor: THREE.Color = STAGE_COLORS.orbitalViolet
): AerialArcHandle {
    const group = new THREE.Group();
    const dotGeom = new THREE.SphereGeometry(0.042, 8, 8);
    const material = new THREE.MeshBasicMaterial({
        color: initialColor.clone(),
        transparent: true,
        opacity: 0.68,
    });

    const dots: THREE.Mesh[] = [];
    for (let i = 0; i < dotCount; i++) {
        const dot = new THREE.Mesh(dotGeom, material);
        group.add(dot);
        dots.push(dot);
    }

    const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3()
    );
    const mid = new THREE.Vector3();

    const update = (
        start: THREE.Vector3,
        end: THREE.Vector3,
        arcHeight: number,
        status: StageVisualStatus,
        simTime: number
    ) => {
        mid.addVectors(start, end).multiplyScalar(0.5);
        mid.y = Math.max(start.y, end.y) + arcHeight;

        curve.v0.copy(start);
        curve.v1.copy(mid);
        curve.v2.copy(end);

        const targetColor =
            status === 'impostor-blocked'
                ? STAGE_COLORS.impostor
                : status === 'high-watch'
                  ? STAGE_COLORS.highWatch
                  : initialColor;
        material.color.lerp(targetColor, 0.16);

        const flowOffset = (simTime * 0.25) % (1 / dotCount);
        for (let i = 0; i < dotCount; i++) {
            const u = Math.min(0.98, Math.max(0.02, i / dotCount + flowOffset));
            const pt = curve.getPoint(u);
            dots[i].position.copy(pt);
            const scale = 0.75 + 0.35 * Math.sin(u * Math.PI);
            dots[i].scale.setScalar(scale);
        }
    };

    return { group, dots, material, curve, update };
}

/**
 * Builds a floating architectural teardrop map pin (charcoal for Mockup 1 destination or violet/cobalt orbital pin for Mockup 3).
 */
export function createTeardropPin(options: {
    color: string;
    innerColor?: string;
    scale?: number;
    emissive?: string;
}): THREE.Group {
    const group = new THREE.Group();
    const scale = options.scale ?? 1;

    const pinMat = new THREE.MeshStandardMaterial({
        color: options.color,
        emissive: options.emissive ?? '#000000',
        emissiveIntensity: options.emissive ? 0.35 : 0,
        roughness: 0.28,
        metalness: 0.12,
    });

    // Upper sphere head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 20), pinMat);
    head.position.y = 0.72;
    head.castShadow = true;
    group.add(head);

    // Lower inverted cone tip
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.37, 0.72, 24), pinMat);
    cone.rotation.x = Math.PI;
    cone.position.y = 0.28;
    cone.castShadow = true;
    group.add(cone);

    // Inner bright disc emblem on both front/back sides so it's readable from any orbit angle
    const innerMat = new THREE.MeshBasicMaterial({
        color: options.innerColor ?? '#FFFFFF',
    });
    const dotFront = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), innerMat);
    dotFront.position.set(0, 0.72, 0.33);
    dotFront.scale.set(1, 1, 0.45);
    group.add(dotFront);

    const dotRight = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), innerMat);
    dotRight.position.set(0.33, 0.72, 0);
    dotRight.scale.set(0.45, 1, 1);
    group.add(dotRight);

    group.scale.setScalar(scale);
    return group;
}

/**
 * Builds a stylized studio low-poly tree (square concrete planter, slender trunk, clustered sage foliage).
 */
export function createStylizedTree(scale = 1): THREE.Group {
    const group = new THREE.Group();

    const planterMat = new THREE.MeshStandardMaterial({
        color: '#DDE3EC',
        roughness: 0.85,
    });
    const planter = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.46), planterMat);
    planter.position.y = 0.06;
    planter.receiveShadow = true;
    planter.castShadow = true;
    group.add(planter);

    const trunkMat = new THREE.MeshStandardMaterial({
        color: '#8D7B6C',
        roughness: 0.9,
    });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.5, 8), trunkMat);
    trunk.position.y = 0.32;
    trunk.castShadow = true;
    group.add(trunk);

    const foliageMat1 = new THREE.MeshStandardMaterial({
        color: '#88BC7C',
        roughness: 0.75,
    });
    const foliageMat2 = new THREE.MeshStandardMaterial({
        color: '#73AC69',
        roughness: 0.78,
    });

    const crownMain = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), foliageMat1);
    crownMain.position.set(0, 0.76, 0);
    crownMain.scale.set(1, 1.15, 1);
    crownMain.castShadow = true;
    crownMain.receiveShadow = true;
    group.add(crownMain);

    const crownSide = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 1), foliageMat2);
    crownSide.position.set(0.16, 0.64, 0.1);
    crownSide.castShadow = true;
    group.add(crownSide);

    group.scale.setScalar(scale);
    return group;
}

/**
 * Recursively disposes every BufferGeometry, Material, and Texture inside an Object3D subtree.
 */
export function disposeObject3D(root: THREE.Object3D): void {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();

    root.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
            if (obj.geometry) {
                geometries.add(obj.geometry);
            }
            const matList = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const mat of matList) {
                if (!mat) continue;
                materials.add(mat);
                const record = mat as unknown as Record<string, unknown>;
                for (const key of [
                    'map',
                    'alphaMap',
                    'emissiveMap',
                    'roughnessMap',
                    'metalnessMap',
                    'normalMap',
                    'bumpMap',
                ]) {
                    const tex = record[key];
                    if (tex instanceof THREE.Texture) {
                        textures.add(tex);
                    }
                }
            }
        }
    });

    for (const tex of textures) {
        tex.dispose();
    }
    for (const mat of materials) {
        mat.dispose();
    }
    for (const geom of geometries) {
        geom.dispose();
    }
}
