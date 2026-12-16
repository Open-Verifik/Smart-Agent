import * as THREE from 'three';
import {
    createAerialDottedArc,
    createDashedRoute,
    createHologramScanTexture,
    createRadarRings,
    createRoundedSlabGeometry,
    createSignTexture,
    createTeardropPin,
    DioramaSceneHandle,
    disposeObject3D,
    getStatusColor,
    SceneUpdateState,
    STAGE_COLORS,
    StageVisualStatus,
} from './scene-shared.utils';

function buildShippingContainer(colorHex: string, length = 2.45, width = 1.0, height = 1.05): THREE.Group {
    const group = new THREE.Group();
    const baseMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.62,
        metalness: 0.14,
    });
    const ribMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHex).multiplyScalar(0.88),
        roughness: 0.68,
        metalness: 0.16,
    });

    const core = new THREE.Mesh(new THREE.BoxGeometry(length, height, width), baseMat);
    core.position.y = height / 2;
    core.castShadow = true;
    core.receiveShadow = true;
    group.add(core);

    // Corrugated vertical ribs along long sides
    const ribGeom = new THREE.BoxGeometry(0.08, height - 0.12, width + 0.045);
    const ribCount = Math.floor(length / 0.24);
    for (let i = 0; i < ribCount; i++) {
        const x = -length / 2 + 0.18 + i * 0.23;
        if (x > length / 2 - 0.12) break;
        const rib = new THREE.Mesh(ribGeom, ribMat);
        rib.position.set(x, height / 2, 0);
        group.add(rib);
    }

    // End cargo door seam
    const doorMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHex).multiplyScalar(0.76),
        roughness: 0.7,
    });
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, height * 0.85, width * 0.86), doorMat);
    doorFrame.position.set(length / 2 + 0.01, height / 2, 0);
    group.add(doorFrame);

    return group;
}

function buildPalletStack(variant: 'saffron' | 'cardboard' | 'mixed'): THREE.Group {
    const group = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({ color: '#B58D63', roughness: 0.9 });
    const saffronMat = new THREE.MeshStandardMaterial({
        color: STAGE_COLORS.saffronYellow,
        roughness: 0.52,
    });
    const cardboardMat = new THREE.MeshStandardMaterial({
        color: '#D8B185',
        roughness: 0.78,
    });

    // Wooden pallet base
    const pallet = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.09, 0.84), woodMat);
    pallet.position.y = 0.045;
    pallet.castShadow = true;
    pallet.receiveShadow = true;
    group.add(pallet);

    const boxGeom = new THREE.BoxGeometry(0.36, 0.32, 0.36);
    const coords: Array<[number, number, number]> = [
        [-0.2, 0.25, -0.2],
        [0.2, 0.25, -0.2],
        [-0.2, 0.25, 0.2],
        [0.2, 0.25, 0.2],
        [-0.18, 0.57, -0.15],
        [0.18, 0.57, 0.12],
    ];
    coords.forEach(([bx, by, bz], idx) => {
        const mat =
            variant === 'saffron'
                ? saffronMat
                : variant === 'cardboard'
                  ? cardboardMat
                  : idx % 2 === 0
                    ? saffronMat
                    : cardboardMat;
        const crate = new THREE.Mesh(boxGeom, mat);
        crate.position.set(bx, by, bz);
        crate.castShadow = true;
        crate.receiveShadow = true;
        group.add(crate);
    });

    return group;
}

function buildForklift(): THREE.Group {
    const group = new THREE.Group();
    const yellowMat = new THREE.MeshStandardMaterial({
        color: '#F59E0B',
        roughness: 0.38,
        metalness: 0.15,
    });
    const darkMat = new THREE.MeshStandardMaterial({
        color: '#1E293B',
        roughness: 0.65,
        metalness: 0.3,
    });
    const steelMat = new THREE.MeshStandardMaterial({
        color: '#94A3B8',
        roughness: 0.35,
        metalness: 0.7,
    });

    // Main counterweighted body
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.34, 0.82), yellowMat);
    body.position.set(0, 0.28, -0.05);
    body.castShadow = true;
    group.add(body);

    // Overhead roll cage
    const postGeom = new THREE.BoxGeometry(0.05, 0.52, 0.05);
    for (const [px, pz] of [
        [-0.22, -0.28],
        [0.22, -0.28],
        [-0.22, 0.2],
        [0.22, 0.2],
    ]) {
        const post = new THREE.Mesh(postGeom, darkMat);
        post.position.set(px, 0.68, pz);
        group.add(post);
    }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.54), darkMat);
    roof.position.set(0, 0.94, -0.04);
    roof.castShadow = true;
    group.add(roof);

    // Front vertical mast & forks (+Z front)
    const mastL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.05, 0.07), darkMat);
    mastL.position.set(-0.18, 0.6, 0.44);
    const mastR = mastL.clone();
    mastR.position.x = 0.18;
    group.add(mastL, mastR);

    const forkL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.035, 0.56), steelMat);
    forkL.position.set(-0.15, 0.16, 0.72);
    const forkR = forkL.clone();
    forkR.position.x = 0.15;
    group.add(forkL, forkR);

    // Mini box carried on forks
    const cargo = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.34, 0.44),
        new THREE.MeshStandardMaterial({ color: '#D8B185', roughness: 0.75 })
    );
    cargo.position.set(0, 0.36, 0.72);
    cargo.castShadow = true;
    group.add(cargo);

    // 4 wheels
    const wheelGeom = new THREE.CylinderGeometry(0.11, 0.11, 0.08, 12);
    wheelGeom.rotateZ(Math.PI / 2);
    for (const [wx, wz] of [
        [-0.28, 0.26],
        [0.28, 0.26],
        [-0.28, -0.3],
        [0.28, -0.3],
    ]) {
        const wheel = new THREE.Mesh(wheelGeom, darkMat);
        wheel.position.set(wx, 0.11, wz);
        group.add(wheel);
    }

    return group;
}

function buildFleetSprinterVan(): THREE.Group {
    const group = new THREE.Group();

    const whiteMat = new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        roughness: 0.25,
        metalness: 0.1,
    });
    const glassMat = new THREE.MeshStandardMaterial({
        color: '#2B364A',
        roughness: 0.16,
        metalness: 0.35,
    });
    const violetMat = new THREE.MeshStandardMaterial({
        color: STAGE_COLORS.fleetViolet,
        emissive: new THREE.Color('#4C1D95'),
        emissiveIntensity: 0.2,
        roughness: 0.3,
    });
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.85 });
    const hubMat = new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.35, metalness: 0.65 });

    // Tall rear Sprinter cargo box (+Z is front of van)
    const cargoBox = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.68, 1.32), whiteMat);
    cargoBox.position.set(0, 0.5, -0.2);
    cargoBox.castShadow = true;
    cargoBox.receiveShadow = true;
    group.add(cargoBox);

    // Cab & sloped front hood
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.44, 0.48), whiteMat);
    cab.position.set(0, 0.38, 0.64);
    cab.castShadow = true;
    group.add(cab);

    // Windshield & side cab glass
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.26, 0.24), glassMat);
    windshield.position.set(0, 0.56, 0.56);
    windshield.rotation.x = -0.26;
    group.add(windshield);

    // Fleet violet side swoosh stripe + side badge
    const sideStripeL = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.11, 1.48), violetMat);
    sideStripeL.position.set(-0.385, 0.31, -0.06);
    const sideStripeR = sideStripeL.clone();
    sideStripeR.position.x = 0.385;
    group.add(sideStripeL, sideStripeR);

    const sideBadgeTex = createSignTexture('Fleet', {
        bg: '#FFFFFF',
        fg: '#7145D6',
        width: 256,
        height: 96,
        fontSize: 52,
    });
    const badgeMat = new THREE.MeshBasicMaterial({ map: sideBadgeTex });
    const badgeL = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.26), badgeMat);
    badgeL.position.set(-0.386, 0.56, -0.18);
    badgeL.rotation.y = -Math.PI / 2;
    const badgeR = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.26), badgeMat);
    badgeR.position.set(0.386, 0.56, -0.18);
    badgeR.rotation.y = Math.PI / 2;
    group.add(badgeL, badgeR);

    // Headlights & taillights
    const hlMat = new THREE.MeshBasicMaterial({ color: '#FEF9C3' });
    const tlMat = new THREE.MeshBasicMaterial({ color: '#EF4444' });
    const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.03), hlMat);
    hlL.position.set(-0.24, 0.28, 0.88);
    const hlR = hlL.clone();
    hlR.position.x = 0.24;
    const tlL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.03), tlMat);
    tlL.position.set(-0.28, 0.38, -0.865);
    const tlR = tlL.clone();
    tlR.position.x = 0.28;
    group.add(hlL, hlR, tlL, tlR);

    // 4 wheels
    const wheelGeom = new THREE.CylinderGeometry(0.14, 0.14, 0.1, 14);
    wheelGeom.rotateZ(Math.PI / 2);
    const hubGeom = new THREE.CylinderGeometry(0.07, 0.07, 0.105, 10);
    hubGeom.rotateZ(Math.PI / 2);

    for (const [wx, wz] of [
        [-0.36, 0.54],
        [0.36, 0.54],
        [-0.36, -0.52],
        [0.36, -0.52],
    ]) {
        const wheel = new THREE.Mesh(wheelGeom, wheelMat);
        wheel.position.set(wx, 0.14, wz);
        wheel.castShadow = true;
        const hub = new THREE.Mesh(hubGeom, hubMat);
        hub.position.set(wx, 0.14, wz);
        group.add(wheel, hub);
    }

    return group;
}

function buildCrossDockWarehouse(): THREE.Group {
    const group = new THREE.Group();

    const wallMat = new THREE.MeshStandardMaterial({
        color: '#F6F8FC',
        roughness: 0.68,
        metalness: 0.03,
    });
    const roofMat = new THREE.MeshStandardMaterial({
        color: '#E8EDF5',
        roughness: 0.78,
    });
    const trimMat = new THREE.MeshStandardMaterial({
        color: '#D5DEE9',
        roughness: 0.6,
    });
    const amberGlowMat = new THREE.MeshStandardMaterial({
        color: '#FDE68A',
        emissive: new THREE.Color('#F59E0B'),
        emissiveIntensity: 0.85,
        roughness: 0.35,
    });

    // Main warehouse volume (width along X = 3.8, height = 2.45, depth along Z = 5.4)
    const w = 3.8;
    const h = 2.45;
    const d = 5.4;

    const mainBody = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [
        wallMat,
        wallMat,
        roofMat,
        roofMat,
        wallMat,
        wallMat,
    ]);
    mainBody.position.y = h / 2;
    mainBody.castShadow = true;
    mainBody.receiveShadow = true;
    group.add(mainBody);

    // Parapet trim around roof perimeter
    const pT = 0.12;
    const pH = 0.16;
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, pH, pT), trimMat);
    p1.position.set(0, h + pH / 2, d / 2 - pT / 2);
    const p2 = p1.clone();
    p2.position.z = -d / 2 + pT / 2;
    const p3 = new THREE.Mesh(new THREE.BoxGeometry(pT, pH, d), trimMat);
    p3.position.set(-w / 2 + pT / 2, h + pH / 2, 0);
    const p4 = p3.clone();
    p4.position.x = w / 2 - pT / 2;
    group.add(p1, p2, p3, p4);

    // Rooftop HVAC units & skylights
    const hvacMat = new THREE.MeshStandardMaterial({ color: '#DCE3EE', roughness: 0.65 });
    const hvacCoords: Array<[number, number, number, number]> = [
        [-0.9, -1.6, 0.85, 0.72],
        [-0.9, -0.4, 0.72, 0.62],
        [0.75, -1.5, 0.75, 0.55],
        [-0.75, 1.4, 0.88, 0.75],
    ];
    for (const [hx, hz, hw, hd] of hvacCoords) {
        const unit = new THREE.Mesh(new THREE.BoxGeometry(hw, 0.28, hd), hvacMat);
        unit.position.set(hx, h + 0.14, hz);
        unit.castShadow = true;
        group.add(unit);
    }

    // Upper clerestory glowing warm amber windows on +Z side wall (facing front-left)
    for (let i = 0; i < 4; i++) {
        const wx = -1.25 + i * 0.82;
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.05), amberGlowMat);
        win.position.set(wx, 1.78, d / 2 + 0.02);
        group.add(win);
    }

    // 3 Multi-Bay Glowing Warm Amber Loading Docks along +X face (facing front-right!)
    const dockDoorFrameMat = new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.5 });
    const rolledDoorMat = new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.55 });
    const bumperMat = new THREE.MeshStandardMaterial({ color: '#F59E0B', roughness: 0.6 });

    const bayZPositions = [-1.65, 0, 1.65];
    bayZPositions.forEach((bz, idx) => {
        // Glowing warm interior opening recessed slightly on +X wall
        const bayInterior = new THREE.Mesh(
            new THREE.BoxGeometry(0.18, 1.18, 1.12),
            amberGlowMat
        );
        bayInterior.position.set(w / 2 - 0.04, 0.66, bz);
        group.add(bayInterior);

        // Rolled overhead shutter at top of bay
        const shutter = new THREE.Mesh(
            new THREE.BoxGeometry(0.12, 0.24, 1.14),
            rolledDoorMat
        );
        shutter.position.set(w / 2 + 0.02, 1.16, bz);
        group.add(shutter);

        // Side framing + yellow dock bumpers
        const frameTop = new THREE.Mesh(
            new THREE.BoxGeometry(0.14, 0.08, 1.26),
            dockDoorFrameMat
        );
        frameTop.position.set(w / 2 + 0.03, 1.32, bz);
        const bumperL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.08), bumperMat);
        bumperL.position.set(w / 2 + 0.04, 0.24, bz - 0.6);
        const bumperR = bumperL.clone();
        bumperR.position.z = bz + 0.6;
        group.add(frameTop, bumperL, bumperR);

        // Bay number plaque ("01", "02", "03")
        const bayTex = createSignTexture(`0${idx + 1}`, {
            bg: '#334155',
            fg: '#F8FAFC',
            width: 128,
            height: 80,
            fontSize: 44,
        });
        const sign = new THREE.Mesh(
            new THREE.PlaneGeometry(0.42, 0.24),
            new THREE.MeshBasicMaterial({ map: bayTex })
        );
        sign.position.set(w / 2 + 0.03, 1.58, bz);
        sign.rotation.y = Math.PI / 2;
        group.add(sign);

        // Subtle overhead dock awning canopy
        const canopy = new THREE.Mesh(
            new THREE.BoxGeometry(0.55, 0.07, 1.3),
            trimMat
        );
        canopy.position.set(w / 2 + 0.25, 1.42, bz);
        canopy.castShadow = true;
        group.add(canopy);
    });

    // Warm interior ambient spill light near loading bays
    const warmSpill = new THREE.PointLight('#F59E0B', 1.4, 5.5, 1.8);
    warmSpill.position.set(w / 2 + 0.6, 1.1, 0);
    group.add(warmSpill);

    return group;
}

interface ConveyorHandle {
    group: THREE.Group;
    update: (simTime: number, animate: boolean) => void;
}

function buildAnimatedConveyorBelt(): ConveyorHandle {
    const group = new THREE.Group();

    const frameMat = new THREE.MeshStandardMaterial({
        color: '#64748B',
        roughness: 0.45,
        metalness: 0.5,
    });
    const beltMat = new THREE.MeshStandardMaterial({
        color: '#334155',
        roughness: 0.82,
    });
    const scannerFrameMat = new THREE.MeshStandardMaterial({
        color: '#F8FAFC',
        roughness: 0.25,
        metalness: 0.2,
    });
    const scannerLaserMat = new THREE.MeshBasicMaterial({
        color: '#38BDF8',
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
    });

    const length = 3.2;
    // Conveyor track bed
    const bed = new THREE.Mesh(new THREE.BoxGeometry(length, 0.1, 0.58), beltMat);
    bed.position.y = 0.34;
    bed.castShadow = true;
    bed.receiveShadow = true;
    group.add(bed);

    // Side rails & support legs
    const railL = new THREE.Mesh(new THREE.BoxGeometry(length + 0.04, 0.14, 0.06), frameMat);
    railL.position.set(0, 0.37, -0.31);
    const railR = railL.clone();
    railR.position.z = 0.31;
    group.add(railL, railR);

    for (const lx of [-1.35, 0, 1.35]) {
        const legL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.32, 0.07), frameMat);
        legL.position.set(lx, 0.16, -0.26);
        const legR = legL.clone();
        legR.position.z = 0.26;
        group.add(legL, legR);
    }

    // Overhead Gantry Scanner arch midway along conveyor
    const gantryPostL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.78, 0.1), scannerFrameMat);
    gantryPostL.position.set(0.1, 0.68, -0.36);
    const gantryPostR = gantryPostL.clone();
    gantryPostR.position.z = 0.36;
    const gantryTop = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.86), scannerFrameMat);
    gantryTop.position.set(0.1, 1.08, 0);
    gantryTop.castShadow = true;
    const scanPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.56), scannerLaserMat);
    scanPlane.position.set(0.1, 0.72, 0);
    scanPlane.rotation.y = Math.PI / 2;
    group.add(gantryPostL, gantryPostR, gantryTop, scanPlane);

    // Animated cargo boxes moving smoothly along the conveyor
    const boxes: Array<{ mesh: THREE.Mesh; offset: number }> = [];
    const boxGeom = new THREE.BoxGeometry(0.32, 0.26, 0.32);
    const boxColors = ['#D8B185', '#F59E0B', '#E2C097', '#D8B185'];

    boxColors.forEach((hex, idx) => {
        const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.72 });
        const box = new THREE.Mesh(boxGeom, mat);
        box.position.y = 0.52;
        box.castShadow = true;
        group.add(box);
        boxes.push({ mesh: box, offset: idx / boxColors.length });
    });

    const update = (simTime: number, animate: boolean) => {
        const travel = length - 0.42;
        for (const item of boxes) {
            const u = ((animate ? simTime * 0.22 : 0.15) + item.offset) % 1;
            item.mesh.position.x = -travel / 2 + u * travel;
        }
        scannerLaserMat.opacity = 0.38 + 0.24 * Math.sin(simTime * 4.5);
    };

    update(0, false);

    return { group, update };
}

interface BiometricGateHandle {
    group: THREE.Group;
    update: (status: StageVisualStatus, simTime: number, animate: boolean) => void;
}

function buildLogisticsHumanIdGate(): BiometricGateHandle {
    const group = new THREE.Group();

    const frameMat = new THREE.MeshStandardMaterial({
        color: '#E8F2F9',
        roughness: 0.2,
        metalness: 0.28,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
        color: '#BAE6FD',
        transparent: true,
        opacity: 0.3,
        roughness: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
    });
    const neonMat = new THREE.MeshBasicMaterial({
        color: STAGE_COLORS.verified.clone(),
    });
    const scanTex = createHologramScanTexture();
    const scanMat = new THREE.MeshBasicMaterial({
        map: scanTex,
        color: STAGE_COLORS.verified.clone(),
        transparent: true,
        opacity: 0.48,
        side: THREE.DoubleSide,
        depthWrite: false,
    });

    const gateW = 2.35;
    const gateH = 2.05;

    // Sculpted glass & silver columns
    const pillarGeom = new THREE.BoxGeometry(0.22, gateH, 0.34);
    const pL = new THREE.Mesh(pillarGeom, frameMat);
    pL.position.set(-gateW / 2, gateH / 2, 0);
    pL.castShadow = true;
    const pR = pL.clone();
    pR.position.x = gateW / 2;

    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(gateW + 0.22, 0.22, 0.38), frameMat);
    topBeam.position.set(0, gateH + 0.08, 0);
    topBeam.castShadow = true;
    group.add(pL, pR, topBeam);

    // Side glass security wings
    const wingGeom = new THREE.BoxGeometry(0.06, gateH * 0.85, 0.98);
    const wL = new THREE.Mesh(wingGeom, glassMat);
    wL.position.set(-gateW / 2 - 0.16, gateH * 0.45, 0);
    const wR = wL.clone();
    wR.position.x = gateW / 2 + 0.16;
    group.add(wL, wR);

    // Glowing perimeter LED trim
    const ledL = new THREE.Mesh(new THREE.BoxGeometry(0.06, gateH - 0.1, 0.08), neonMat);
    ledL.position.set(-gateW / 2 + 0.12, gateH / 2, 0);
    const ledR = ledL.clone();
    ledR.position.x = gateW / 2 - 0.12;
    const ledTop = new THREE.Mesh(new THREE.BoxGeometry(gateW - 0.18, 0.06, 0.08), neonMat);
    ledTop.position.set(0, gateH - 0.04, 0);
    group.add(ledL, ledR, ledTop);

    // Header plaque reading "HumanID" (matching Mockup 3!)
    const signTex = createSignTexture('HumanID', {
        bg: '#1E293B',
        fg: '#F8FAFC',
        accent: '#38BDF8',
        width: 384,
        height: 112,
        fontSize: 54,
    });
    const signSideMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.4 });
    const signFaceMat = new THREE.MeshBasicMaterial({ map: signTex });
    const headerSign = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.38, 0.42), [
        signSideMat,
        signSideMat,
        signSideMat,
        signSideMat,
        signFaceMat,
        signFaceMat,
    ]);
    headerSign.position.set(0, gateH + 0.36, 0);
    headerSign.castShadow = true;
    group.add(headerSign);

    // Translucent biometric scan curtain
    const curtain = new THREE.Mesh(
        new THREE.PlaneGeometry(gateW - 0.26, gateH - 0.14),
        scanMat
    );
    curtain.position.set(0, gateH / 2 - 0.02, 0);
    group.add(curtain);

    // Sweeping scan line
    const beamMat = new THREE.MeshBasicMaterial({
        color: STAGE_COLORS.cyan.clone(),
        transparent: true,
        opacity: 0.8,
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(gateW - 0.26, 0.045, 0.05), beamMat);
    beam.position.set(0, gateH * 0.5, 0.02);
    group.add(beam);

    const update = (status: StageVisualStatus, simTime: number, animate: boolean) => {
        const targetColor = getStatusColor(status);
        neonMat.color.lerp(targetColor, 0.18);
        scanMat.color.lerp(targetColor, 0.18);
        beamMat.color.lerp(status === 'verified' ? STAGE_COLORS.cyan : targetColor, 0.18);

        if (status === 'impostor-blocked') {
            scanMat.opacity = 0.44 + 0.3 * Math.sin(simTime * 6.5);
            beam.position.y = 0.35 + (gateH - 0.55) * (0.5 + 0.5 * Math.sin(simTime * 4.2));
        } else {
            scanMat.opacity = status === 'high-watch' ? 0.46 : 0.38;
            if (animate) {
                beam.position.y = 0.25 + (0.5 + 0.5 * Math.sin(simTime * 2.3)) * (gateH - 0.45);
            }
        }
    };

    return { group, update };
}

export function buildLogisticsScene(): DioramaSceneHandle {
    const group = new THREE.Group();
    group.name = 'LogisticsZonaFrancaDiorama';

    // 1. Matte Alabaster Beveled Square Platform Tile (#EAECEF)
    const slabSize = 14.0;
    const slabGeom = createRoundedSlabGeometry(slabSize, slabSize, 0.85, 0.85, 0.09);
    const slabMat = new THREE.MeshStandardMaterial({
        color: STAGE_COLORS.slabLogistics,
        roughness: 0.82,
        metalness: 0.02,
    });
    const slab = new THREE.Mesh(slabGeom, slabMat);
    slab.receiveShadow = true;
    slab.castShadow = true;
    group.add(slab);

    // Subtle concrete apron seam lines on yard surface
    const seamMat = new THREE.MeshBasicMaterial({
        color: '#D5DCE6',
        transparent: true,
        opacity: 0.65,
    });
    for (const offset of [-3.2, 0, 3.2]) {
        const lineX = new THREE.Mesh(new THREE.BoxGeometry(slabSize - 1.4, 0.008, 0.04), seamMat);
        lineX.position.set(0, 0.006, offset);
        const lineZ = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.008, slabSize - 1.4), seamMat);
        lineZ.position.set(offset, 0.006, 0);
        group.add(lineX, lineZ);
    }

    // 2. Cross-Dock Logistics Warehouse with 3 Warm Amber Glowing Loading Bays
    const warehouse = buildCrossDockWarehouse();
    warehouse.position.set(-2.65, 0.01, -2.05);
    group.add(warehouse);

    // 3. Stacked Teal-Blue (#3E6E85) & Terracotta (#D97B38) Shipping Containers
    const tealBottom = buildShippingContainer('#3E6E85', 2.45, 0.98, 1.02);
    tealBottom.position.set(-4.75, 0.01, 2.35);
    tealBottom.rotation.y = Math.PI / 2;

    const tealTop = buildShippingContainer('#4A7E96', 2.45, 0.98, 1.02);
    tealTop.position.set(-4.75, 1.04, 2.35);
    tealTop.rotation.y = Math.PI / 2;

    const terraSide = buildShippingContainer('#D97B38', 2.45, 0.98, 1.02);
    terraSide.position.set(-3.65, 0.01, 2.35);
    terraSide.rotation.y = Math.PI / 2;

    // Back-right parked semi-trailer terracotta container
    const trailerContainer = buildShippingContainer('#D97B38', 2.65, 1.04, 1.15);
    trailerContainer.position.set(-0.6, 0.26, -5.15);
    // Trailer wheels & chassis
    const chassisMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.7 });
    const trailerChassis = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.14, 0.92), chassisMat);
    trailerChassis.position.set(-0.6, 0.2, -5.15);
    const wheelGeom = new THREE.CylinderGeometry(0.16, 0.16, 0.12, 12);
    wheelGeom.rotateX(Math.PI / 2);
    for (const [wx, wz] of [
        [-1.4, -4.68],
        [-1.0, -4.68],
        [-1.4, -5.62],
        [-1.0, -5.62],
        [0.45, -4.68],
        [0.45, -5.62],
    ]) {
        const w = new THREE.Mesh(wheelGeom, chassisMat);
        w.position.set(wx, 0.16, wz);
        group.add(w);
    }
    group.add(tealBottom, tealTop, terraSide, trailerContainer, trailerChassis);

    // 4. Yellow Forklift & Saffron-Yellow Palletized Cargo Crates
    const forklift = buildForklift();
    forklift.position.set(-2.3, 0.01, 2.45);
    forklift.rotation.y = Math.PI * 0.42;
    group.add(forklift);

    const palletCoords: Array<[number, number, 'saffron' | 'cardboard' | 'mixed']> = [
        [-1.25, 2.65, 'saffron'],
        [-0.55, 3.65, 'mixed'],
        [0.65, 1.55, 'cardboard'],
        [0.55, -3.95, 'saffron'],
    ];
    for (const [px, pz, variant] of palletCoords) {
        const stack = buildPalletStack(variant);
        stack.position.set(px, 0.01, pz);
        group.add(stack);
    }

    // 5. Animated Box-Sorting Conveyor Belt passing through Gantry Scanner
    const conveyor = buildAnimatedConveyorBelt();
    conveyor.group.position.set(-2.45, 0.01, 4.75);
    group.add(conveyor.group);

    // 6. Glass-Walled Holographic HumanID Biometric Gate on the yard exit lane
    const gatePos = new THREE.Vector3(2.35, 0.01, 2.65);
    const biometricGate = buildLogisticsHumanIdGate();
    biometricGate.group.position.copy(gatePos);
    biometricGate.group.rotation.y = Math.PI / 2; // spans across X-axis exit lane
    group.add(biometricGate.group);

    // 7. Glowing Emerald Dashed Last-Mile Routes fanning from Bays -> Gate -> Dispatch
    const mainDispatchWaypoints = [
        new THREE.Vector3(0.45, 0, -0.45),
        new THREE.Vector3(0.45, 0, 1.55),
        new THREE.Vector3(0.95, 0, 2.65),
        new THREE.Vector3(2.35, 0, 2.65), // straight through HumanID Biometric Gate!
        new THREE.Vector3(4.35, 0, 2.65),
        new THREE.Vector3(5.35, 0, 1.65),
        new THREE.Vector3(5.35, 0, -1.6),
    ];
    const mainDashedRoute = createDashedRoute(mainDispatchWaypoints, {
        dashLength: 0.36,
        gapLength: 0.22,
        width: 0.13,
        yOffset: 0.032,
    });
    group.add(mainDashedRoute.group);

    // Secondary emerald route branching from upper bays out to right lane
    const upperRouteWaypoints = [
        new THREE.Vector3(0.55, 0, -2.05),
        new THREE.Vector3(2.45, 0, -2.05),
        new THREE.Vector3(3.85, 0, -2.05),
        new THREE.Vector3(5.35, 0, -1.8),
        new THREE.Vector3(5.35, 0, -4.5),
    ];
    const upperDashedRoute = createDashedRoute(upperRouteWaypoints, {
        dashLength: 0.34,
        gapLength: 0.24,
        width: 0.11,
        yOffset: 0.03,
    });
    group.add(upperDashedRoute.group);

    // 8. Fleet Logistics Sprinter Delivery Vans
    // Docked/staging vans at bays 01 & 02
    const dockedVan1 = buildFleetSprinterVan();
    dockedVan1.position.set(0.35, 0.01, -3.65);
    dockedVan1.rotation.y = Math.PI / 2;

    const dockedVan2 = buildFleetSprinterVan();
    dockedVan2.position.set(0.45, 0.01, -2.05);
    dockedVan2.rotation.y = Math.PI / 2;

    // Hero active Sprinter van driving out of Bay 03 straight through HumanID Biometric Gate
    const heroVan = buildFleetSprinterVan();
    const heroVanCurve = new THREE.CatmullRomCurve3(
        mainDispatchWaypoints,
        false,
        'centripetal',
        0.18
    );

    // Secondary dispatched Sprinter van cruising along upper right last-mile lane
    const dispatchedVan = buildFleetSprinterVan();
    const upperVanCurve = new THREE.CatmullRomCurve3(
        upperRouteWaypoints,
        false,
        'centripetal',
        0.18
    );

    group.add(dockedVan1, dockedVan2, heroVan, dispatchedVan);

    // Concentric radar rings beneath active hero van, staging van, and warehouse rooftop
    const heroVanRadar = createRadarRings(3, 0.85, 2.2);
    const stagingVanRadar = createRadarRings(2, 0.72, 1.65);
    stagingVanRadar.group.position.set(0.45, 0.012, -2.05);
    const roofRadar = createRadarRings(3, 0.65, 1.95);
    roofRadar.group.position.set(-2.65, 2.48, -2.05);

    group.add(heroVanRadar.group, stagingVanRadar.group, roofRadar.group);

    // 9. Overhead Violet/Cobalt Master Orbital Telemetry Pin + Dotted Aerial Telemetry Arcs
    const pinAnchor = new THREE.Vector3(-2.65, 4.95, -2.05);
    const masterOrbitalPin = createTeardropPin({
        color: '#6D4AFF',
        innerColor: '#FFFFFF',
        emissive: '#4F46E5',
        scale: 1.25,
    });
    masterOrbitalPin.position.copy(pinAnchor);
    group.add(masterOrbitalPin);

    // 4 curved dotted aerial telemetry arcs down to warehouse, vans, and HumanID gate
    const arcToHeroVan = createAerialDottedArc(18, STAGE_COLORS.orbitalViolet);
    const arcToGate = createAerialDottedArc(16, STAGE_COLORS.cyan);
    const arcToDispatched = createAerialDottedArc(18, STAGE_COLORS.orbitalViolet);
    const arcToDocked = createAerialDottedArc(14, STAGE_COLORS.orbitalViolet);
    group.add(arcToHeroVan.group, arcToGate.group, arcToDispatched.group, arcToDocked.group);

    // Animation tracking
    let heroProgress = 0.34; // starts rolling right up to the HumanID Biometric Gate!
    let upperProgress = 0.42;

    const tmpPos = new THREE.Vector3();
    const tmpNext = new THREE.Vector3();
    const heroVanTop = new THREE.Vector3();
    const dispatchedVanTop = new THREE.Vector3();
    const dockedVanTop = new THREE.Vector3(0.45, 0.88, -2.05);
    const gateTop = new THREE.Vector3(gatePos.x, 2.25, gatePos.z);
    const pinTip = new THREE.Vector3();

    const placeVanOnCurve = (
        van: THREE.Group,
        curve: THREE.CatmullRomCurve3,
        u: number,
        outTop: THREE.Vector3
    ) => {
        const clamped = Math.min(0.985, Math.max(0.01, u));
        curve.getPointAt(clamped, tmpPos);
        curve.getPointAt(Math.min(0.995, clamped + 0.015), tmpNext);
        van.position.set(tmpPos.x, 0.015, tmpPos.z);
        van.lookAt(tmpNext.x, 0.015, tmpNext.z);
        outTop.set(tmpPos.x, 0.88, tmpPos.z);
    };

    const update = (state: SceneUpdateState) => {
        const { status, simTime, delta, animate } = state;

        // Hero van motion: halts at HumanID Biometric Gate if impostor alert triggered!
        if (status === 'impostor-blocked') {
            const gateStopU = 0.37;
            if (animate) {
                heroProgress += (gateStopU - heroProgress) * Math.min(1, delta * 3.5);
            } else {
                heroProgress = gateStopU;
            }
        } else if (animate) {
            const speed = status === 'high-watch' ? 0.052 : 0.075;
            heroProgress = (heroProgress + delta * speed) % 1;
        }
        placeVanOnCurve(heroVan, heroVanCurve, heroProgress, heroVanTop);
        heroVanRadar.group.position.set(heroVan.position.x, 0.012, heroVan.position.z);

        // Secondary dispatched van motion
        if (animate) {
            upperProgress = (upperProgress + delta * 0.055) % 1;
        }
        placeVanOnCurve(dispatchedVan, upperVanCurve, upperProgress, dispatchedVanTop);

        // Master orbital pin gentle hover
        masterOrbitalPin.position.y =
            pinAnchor.y + (animate ? Math.sin(simTime * 1.9) * 0.14 : 0);

        // Update animated conveyor, biometric gate, routes, radar rings, and aerial arcs
        conveyor.update(simTime, animate);
        biometricGate.update(status, simTime, animate);
        mainDashedRoute.update(status, simTime);
        upperDashedRoute.update(status === 'impostor-blocked' ? 'high-watch' : status, simTime);

        heroVanRadar.update(status, simTime, animate);
        stagingVanRadar.update(status === 'impostor-blocked' ? 'high-watch' : 'verified', simTime, animate);
        roofRadar.update(status, simTime, animate);

        pinTip.set(
            masterOrbitalPin.position.x,
            masterOrbitalPin.position.y + 0.12,
            masterOrbitalPin.position.z
        );
        arcToHeroVan.update(pinTip, heroVanTop, 0.9, status, simTime);
        arcToGate.update(pinTip, gateTop, 0.85, status, simTime);
        arcToDispatched.update(pinTip, dispatchedVanTop, 1.05, 'verified', simTime);
        arcToDocked.update(pinTip, dockedVanTop, 0.55, 'verified', simTime);
    };

    // Prime initial static frame
    update({ status: 'verified', simTime: 0, delta: 0, animate: false });

    return {
        group,
        update,
        dispose: () => disposeObject3D(group),
    };
}
