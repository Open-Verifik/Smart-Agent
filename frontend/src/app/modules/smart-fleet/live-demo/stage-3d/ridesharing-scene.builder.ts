import * as THREE from 'three';
import {
    createAerialDottedArc,
    createDashedRoute,
    createFacadeWindowTexture,
    createHologramScanTexture,
    createRadarRings,
    createRoundedSlabGeometry,
    createSignTexture,
    createStylizedTree,
    createTeardropPin,
    DioramaSceneHandle,
    disposeObject3D,
    getStatusColor,
    SceneUpdateState,
    STAGE_COLORS,
    StageVisualStatus,
} from './scene-shared.utils';

function buildArchitecturalBuilding(options: {
    width: number;
    depth: number;
    height: number;
    cols: number;
    rows: number;
    tone: 'white' | 'cool' | 'amber';
    awningColor?: string;
    roofDetails?: boolean;
}): THREE.Group {
    const group = new THREE.Group();
    const { width, depth, height, cols, rows, tone } = options;

    const palette =
        tone === 'amber'
            ? {
                  wall: '#F5B841',
                  pane: '#FFF3C4',
                  paneHighlight: '#FDE68A',
                  frame: '#D9931E',
                  roof: '#E8A528',
              }
            : tone === 'cool'
              ? {
                    wall: '#E6EBF2',
                    pane: '#B8C4D6',
                    paneHighlight: '#CFD9E7',
                    frame: '#CDD5E1',
                    roof: '#DDE3EC',
                }
              : {
                    wall: '#F5F7FA',
                    pane: '#C2CDD9',
                    paneHighlight: '#D6DFEA',
                    frame: '#D5DDE8',
                    roof: '#EAEFF6',
                };

    const facadeTex = createFacadeWindowTexture(cols, rows, palette);
    const sideMat = new THREE.MeshStandardMaterial({
        map: facadeTex,
        roughness: tone === 'amber' ? 0.42 : 0.65,
        metalness: 0.04,
        emissive: tone === 'amber' ? new THREE.Color('#D97706') : new THREE.Color('#000000'),
        emissiveIntensity: tone === 'amber' ? 0.1 : 0,
    });
    const topMat = new THREE.MeshStandardMaterial({
        color: palette.roof,
        roughness: 0.72,
        metalness: 0.03,
    });
    const trimMat = new THREE.MeshStandardMaterial({
        color: tone === 'amber' ? '#E5A124' : '#E2E8F0',
        roughness: 0.6,
    });

    const bodyGeom = new THREE.BoxGeometry(width, height, depth);
    const body = new THREE.Mesh(bodyGeom, [
        sideMat,
        sideMat,
        topMat,
        topMat,
        sideMat,
        sideMat,
    ]);
    body.position.y = height / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // Subtle ground plinth band
    const plinth = new THREE.Mesh(
        new THREE.BoxGeometry(width + 0.06, 0.14, depth + 0.06),
        trimMat
    );
    plinth.position.y = 0.07;
    plinth.receiveShadow = true;
    group.add(plinth);

    // Architectural roof parapet rim
    const parapetH = 0.12;
    const parapetT = 0.08;
    const pFront = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, parapetH, parapetT), trimMat);
    pFront.position.set(0, height + parapetH / 2, depth / 2 - parapetT / 2);
    const pBack = pFront.clone();
    pBack.position.z = -depth / 2 + parapetT / 2;
    const pLeft = new THREE.Mesh(new THREE.BoxGeometry(parapetT, parapetH, depth), trimMat);
    pLeft.position.set(-width / 2 + parapetT / 2, height + parapetH / 2, 0);
    const pRight = pLeft.clone();
    pRight.position.x = width / 2 - parapetT / 2;
    group.add(pFront, pBack, pLeft, pRight);

    // Optional rooftop mechanical penthouse / HVAC
    if (options.roofDetails !== false) {
        const hvacMat = new THREE.MeshStandardMaterial({
            color: tone === 'amber' ? '#F3B848' : '#E2E8F0',
            roughness: 0.75,
        });
        const unit = new THREE.Mesh(
            new THREE.BoxGeometry(width * 0.34, 0.22, depth * 0.28),
            hvacMat
        );
        unit.position.set(-width * 0.16, height + 0.11, -depth * 0.14);
        unit.castShadow = true;
        unit.receiveShadow = true;
        group.add(unit);
    }

    // Subtle pastel entrance awning
    if (options.awningColor) {
        const awningMat = new THREE.MeshStandardMaterial({
            color: options.awningColor,
            roughness: 0.55,
        });
        const awning = new THREE.Mesh(
            new THREE.BoxGeometry(width * 0.42, 0.08, 0.34),
            awningMat
        );
        awning.position.set(0, 0.48, depth / 2 + 0.14);
        awning.rotation.x = 0.18;
        awning.castShadow = true;
        group.add(awning);
    }

    return group;
}

function buildStreetLamp(): THREE.Group {
    const group = new THREE.Group();
    const poleMat = new THREE.MeshStandardMaterial({
        color: '#94A3B8',
        roughness: 0.4,
        metalness: 0.5,
    });
    const bulbMat = new THREE.MeshBasicMaterial({ color: '#FFFBEB' });

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.038, 1.35, 8), poleMat);
    pole.position.y = 0.675;
    pole.castShadow = true;
    group.add(pole);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.035, 0.035), poleMat);
    arm.position.set(0.14, 1.33, 0);
    group.add(arm);

    const lampHead = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.045, 0.08), bulbMat);
    lampHead.position.set(0.27, 1.3, 0);
    group.add(lampHead);

    return group;
}

function buildFleetSedan(isHero: boolean): THREE.Group {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
        color: isHero ? '#FFFFFF' : '#E9EEF5',
        roughness: 0.24,
        metalness: 0.12,
    });
    const glassMat = new THREE.MeshStandardMaterial({
        color: '#2B364A',
        roughness: 0.15,
        metalness: 0.35,
    });
    const wheelMat = new THREE.MeshStandardMaterial({
        color: '#1E293B',
        roughness: 0.85,
    });
    const hubMat = new THREE.MeshStandardMaterial({
        color: '#CBD5E1',
        roughness: 0.3,
        metalness: 0.7,
    });

    // Lower chassis
    const lower = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.24, 1.36), bodyMat);
    lower.position.y = 0.22;
    lower.castShadow = true;
    lower.receiveShadow = true;
    group.add(lower);

    // Sculpted upper cabin greenhouse
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.72), bodyMat);
    cabin.position.set(0, 0.42, -0.05);
    cabin.castShadow = true;
    group.add(cabin);

    // Tinted wrap-around windshield + windows
    const glassBand = new THREE.Mesh(new THREE.BoxGeometry(0.575, 0.15, 0.64), glassMat);
    glassBand.position.set(0, 0.42, -0.05);
    group.add(glassBand);

    // Front sloped hood accent & headlights (car faces -Z by default, or +Z? Let's make front = +Z so lookAt works naturally!)
    const headlightMat = new THREE.MeshBasicMaterial({ color: '#FEF9C3' });
    const taillightMat = new THREE.MeshBasicMaterial({ color: '#EF4444' });

    const hlLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.04), headlightMat);
    hlLeft.position.set(-0.22, 0.24, 0.68);
    const hlRight = hlLeft.clone();
    hlRight.position.x = 0.22;
    group.add(hlLeft, hlRight);

    const tlLeft = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.055, 0.04), taillightMat);
    tlLeft.position.set(-0.21, 0.24, -0.68);
    const tlRight = tlLeft.clone();
    tlRight.position.x = 0.21;
    group.add(tlLeft, tlRight);

    if (isHero) {
        // Fleet violet racing stripe & side accent
        const violetMat = new THREE.MeshStandardMaterial({
            color: STAGE_COLORS.fleetViolet,
            emissive: new THREE.Color('#4C1D95'),
            emissiveIntensity: 0.22,
            roughness: 0.28,
        });

        const stripeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.075, 1.18), violetMat);
        stripeLeft.position.set(-0.33, 0.22, 0);
        const stripeRight = stripeLeft.clone();
        stripeRight.position.x = 0.33;
        group.add(stripeLeft, stripeRight);

        // Signature fleet violet roof beacon
        const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.14), violetMat);
        beacon.position.set(0, 0.565, 0.02);
        beacon.castShadow = true;
        group.add(beacon);

        // Hood violet swoosh accent
        const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.015, 0.34), violetMat);
        hoodStripe.position.set(0, 0.345, 0.45);
        group.add(hoodStripe);
    }

    // 4 wheels
    const wheelGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.09, 14);
    wheelGeom.rotateZ(Math.PI / 2);
    const hubGeom = new THREE.CylinderGeometry(0.06, 0.06, 0.095, 10);
    hubGeom.rotateZ(Math.PI / 2);

    const wheelPositions: Array<[number, number, number]> = [
        [-0.32, 0.12, 0.4],
        [0.32, 0.12, 0.4],
        [-0.32, 0.12, -0.4],
        [0.32, 0.12, -0.4],
    ];
    for (const [wx, wy, wz] of wheelPositions) {
        const wheel = new THREE.Mesh(wheelGeom, wheelMat);
        wheel.position.set(wx, wy, wz);
        wheel.castShadow = true;
        const hub = new THREE.Mesh(hubGeom, hubMat);
        hub.position.set(wx, wy, wz);
        group.add(wheel, hub);
    }

    return group;
}

interface ArchHandle {
    group: THREE.Group;
    update: (status: StageVisualStatus, simTime: number, animate: boolean) => void;
}

function buildHumanIdArch(): ArchHandle {
    const group = new THREE.Group();

    const frameMat = new THREE.MeshStandardMaterial({
        color: '#E8F4FA',
        roughness: 0.2,
        metalness: 0.25,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
        color: '#BAE6FD',
        transparent: true,
        opacity: 0.32,
        roughness: 0.08,
        metalness: 0.05,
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
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
    });

    const archWidth = 2.65;
    const archHeight = 2.05;

    // Left & right sculpted pillars
    const pillarGeom = new THREE.BoxGeometry(0.24, archHeight, 0.36);
    const leftPillar = new THREE.Mesh(pillarGeom, frameMat);
    leftPillar.position.set(-archWidth / 2, archHeight / 2, 0);
    leftPillar.castShadow = true;
    leftPillar.receiveShadow = true;

    const rightPillar = leftPillar.clone();
    rightPillar.position.x = archWidth / 2;

    // Top arch bridge beam
    const topBeam = new THREE.Mesh(
        new THREE.BoxGeometry(archWidth + 0.24, 0.24, 0.4),
        frameMat
    );
    topBeam.position.set(0, archHeight + 0.08, 0);
    topBeam.castShadow = true;
    group.add(leftPillar, rightPillar, topBeam);

    // Translucent glass side wings
    const wingGeom = new THREE.BoxGeometry(0.06, archHeight * 0.86, 0.92);
    const leftWing = new THREE.Mesh(wingGeom, glassMat);
    leftWing.position.set(-archWidth / 2 - 0.16, archHeight * 0.45, 0);
    const rightWing = leftWing.clone();
    rightWing.position.x = archWidth / 2 + 0.16;
    group.add(leftWing, rightWing);

    // Glowing inner LED perimeter strip
    const innerLeft = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, archHeight - 0.1, 0.1),
        neonMat
    );
    innerLeft.position.set(-archWidth / 2 + 0.13, archHeight / 2, 0);
    const innerRight = innerLeft.clone();
    innerRight.position.x = archWidth / 2 - 0.13;
    const innerTop = new THREE.Mesh(
        new THREE.BoxGeometry(archWidth - 0.2, 0.065, 0.1),
        neonMat
    );
    innerTop.position.set(0, archHeight - 0.04, 0);
    group.add(innerLeft, innerRight, innerTop);

    // Dark obsidian signage plaque on top beam ("Verifik HumanID")
    const signTex = createSignTexture('Verifik HumanID', {
        bg: '#1E293B',
        fg: '#F8FAFC',
        accent: '#10B981',
        fontSize: 44,
    });
    const signSideMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.4 });
    const signFrontMat = new THREE.MeshBasicMaterial({ map: signTex });
    const signBox = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.34, 0.44), [
        signSideMat,
        signSideMat,
        signSideMat,
        signSideMat,
        signFrontMat,
        signFrontMat,
    ]);
    signBox.position.set(0, archHeight + 0.34, 0);
    signBox.castShadow = true;
    group.add(signBox);

    // Holographic vertical scan curtain plane
    const scanPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(archWidth - 0.3, archHeight - 0.15),
        scanMat
    );
    scanPlane.position.set(0, archHeight / 2 - 0.02, 0);
    group.add(scanPlane);

    // Sweeping horizontal laser beam inside the arch
    const beamMat = new THREE.MeshBasicMaterial({
        color: STAGE_COLORS.cyan.clone(),
        transparent: true,
        opacity: 0.78,
    });
    const scanBeam = new THREE.Mesh(
        new THREE.BoxGeometry(archWidth - 0.28, 0.045, 0.06),
        beamMat
    );
    scanBeam.position.set(0, archHeight * 0.5, 0.02);
    group.add(scanBeam);

    const update = (status: StageVisualStatus, simTime: number, animate: boolean) => {
        const targetColor = getStatusColor(status);
        neonMat.color.lerp(targetColor, 0.18);
        scanMat.color.lerp(targetColor, 0.18);
        beamMat.color.lerp(
            status === 'verified' ? STAGE_COLORS.cyan : targetColor,
            0.18
        );

        if (status === 'impostor-blocked') {
            // Calm WCAG-safe pulse (~1.1Hz)
            const pulse = 0.42 + 0.32 * Math.sin(simTime * 6.8);
            scanMat.opacity = pulse;
            beamMat.opacity = 0.85;
            scanBeam.position.y =
                0.35 + (archHeight - 0.55) * (0.5 + 0.5 * Math.sin(simTime * 4.2));
        } else {
            scanMat.opacity = status === 'high-watch' ? 0.44 : 0.34;
            if (animate) {
                const sweep = 0.5 + 0.5 * Math.sin(simTime * 2.2);
                scanBeam.position.y = 0.25 + sweep * (archHeight - 0.45);
                beamMat.opacity = 0.55 + 0.3 * Math.sin(simTime * 3.1);
            }
        }
    };

    return { group, update };
}

export function buildRidesharingScene(): DioramaSceneHandle {
    const group = new THREE.Group();
    group.name = 'RidesharingBogotaDiorama';

    // 1. Rounded Matte Alabaster Base Slab (#F1F3F7)
    const slabSize = 13.6;
    const slabGeom = createRoundedSlabGeometry(slabSize, slabSize, 0.85, 0.95, 0.09);
    const slabMat = new THREE.MeshStandardMaterial({
        color: STAGE_COLORS.slabLight,
        roughness: 0.78,
        metalness: 0.02,
    });
    const slab = new THREE.Mesh(slabGeom, slabMat);
    slab.receiveShadow = true;
    slab.castShadow = true;
    group.add(slab);

    // 2. Clean 4-Way Intersection Asphalt Roads (#DCE2EC) & Sidewalks
    const roadMat = new THREE.MeshStandardMaterial({
        color: STAGE_COLORS.roadAsphalt,
        roughness: 0.88,
        metalness: 0.02,
    });
    const roadWidth = 2.6;
    const roadLength = slabSize - 0.9;

    const roadNS = new THREE.Mesh(new THREE.BoxGeometry(roadWidth, 0.03, roadLength), roadMat);
    roadNS.position.y = 0.015;
    roadNS.receiveShadow = true;

    const roadEW = new THREE.Mesh(new THREE.BoxGeometry(roadLength, 0.03, roadWidth), roadMat);
    roadEW.position.y = 0.014;
    roadEW.receiveShadow = true;
    group.add(roadNS, roadEW);

    // Raised quadrant sidewalks
    const sidewalkMat = new THREE.MeshStandardMaterial({
        color: STAGE_COLORS.sidewalk,
        roughness: 0.82,
    });
    const quadSize = 4.55;
    const quadOffset = roadWidth / 2 + quadSize / 2 + 0.04;
    const quadPositions: Array<[number, number]> = [
        [-quadOffset, -quadOffset],
        [quadOffset, -quadOffset],
        [-quadOffset, quadOffset],
        [quadOffset, quadOffset],
    ];
    for (const [qx, qz] of quadPositions) {
        const sw = new THREE.Mesh(new THREE.BoxGeometry(quadSize, 0.075, quadSize), sidewalkMat);
        sw.position.set(qx, 0.0375, qz);
        sw.receiveShadow = true;
        sw.castShadow = true;
        group.add(sw);
    }

    // Crisp White Zebra Crosswalks on all 4 arms
    const stripeMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
    const stripeGeomNS = new THREE.BoxGeometry(0.19, 0.012, 0.62);
    const stripeGeomEW = new THREE.BoxGeometry(0.62, 0.012, 0.19);
    const crosswalkOffset = roadWidth / 2 + 0.42;

    for (let i = -3; i <= 3; i++) {
        const offset = i * 0.32;
        // North & South crosswalks (across x = 0 avenue)
        const sNorth = new THREE.Mesh(stripeGeomNS, stripeMat);
        sNorth.position.set(offset, 0.035, -crosswalkOffset);
        const sSouth = new THREE.Mesh(stripeGeomNS, stripeMat);
        sSouth.position.set(offset, 0.035, crosswalkOffset);
        // West & East crosswalks (across z = 0 avenue)
        const sWest = new THREE.Mesh(stripeGeomEW, stripeMat);
        sWest.position.set(-crosswalkOffset, 0.035, offset);
        const sEast = new THREE.Mesh(stripeGeomEW, stripeMat);
        sEast.position.set(crosswalkOffset, 0.035, offset);
        group.add(sNorth, sSouth, sWest, sEast);
    }

    // Subtle white dashed center lane dividers
    const laneDashNS = new THREE.BoxGeometry(0.07, 0.012, 0.44);
    const laneDashEW = new THREE.BoxGeometry(0.44, 0.012, 0.07);
    for (const pos of [-5.2, -4.1, -3.0, 3.0, 4.1, 5.2]) {
        const d1 = new THREE.Mesh(laneDashNS, stripeMat);
        d1.position.set(0, 0.034, pos);
        const d2 = new THREE.Mesh(laneDashEW, stripeMat);
        d2.position.set(pos, 0.034, 0);
        group.add(d1, d2);
    }

    // 3. Architectural City Blocks (Matte White, Cool Grey, and Warm Amber-Gold Destination!)
    const buildingsGroup = new THREE.Group();

    // Back-center quadrant (-X, -Z): iconic stepped white corner block + tall back building + Amber-Gold Destination!
    const whiteCorner = buildArchitecturalBuilding({
        width: 2.2,
        depth: 2.0,
        height: 1.95,
        cols: 3,
        rows: 3,
        tone: 'white',
        awningColor: '#C4B5FD',
    });
    whiteCorner.position.set(-2.75, 0.075, -2.55);
    buildingsGroup.add(whiteCorner);

    const backTall = buildArchitecturalBuilding({
        width: 1.85,
        depth: 1.85,
        height: 2.65,
        cols: 3,
        rows: 4,
        tone: 'cool',
    });
    backTall.position.set(-4.95, 0.075, -3.55);
    buildingsGroup.add(backTall);

    // Highlighted Warm Amber-Gold Destination Building (#F5B841) along upper-right avenue!
    const destinationPos = new THREE.Vector3(-2.65, 0.075, -4.85);
    const destinationBuilding = buildArchitecturalBuilding({
        width: 2.05,
        depth: 1.85,
        height: 2.35,
        cols: 3,
        rows: 3,
        tone: 'amber',
        awningColor: '#FDE68A',
        roofDetails: false,
    });
    destinationBuilding.position.copy(destinationPos);
    buildingsGroup.add(destinationBuilding);

    // Floating charcoal teardrop map pin above Destination Building
    const destinationPin = createTeardropPin({
        color: '#252C3A',
        innerColor: '#FFFFFF',
        scale: 0.92,
    });
    const pinBaseY = destinationPos.y + 2.68;
    destinationPin.position.set(destinationPos.x, pinBaseY, destinationPos.z);
    buildingsGroup.add(destinationPin);

    // Left quadrant (-X, +Z): stepped architectural row framing the incoming avenue
    const leftBlock1 = buildArchitecturalBuilding({
        width: 1.95,
        depth: 1.8,
        height: 2.15,
        cols: 3,
        rows: 3,
        tone: 'white',
        awningColor: '#A7F3D0',
    });
    leftBlock1.position.set(-3.0, 0.075, 2.75);
    buildingsGroup.add(leftBlock1);

    const leftBlock2 = buildArchitecturalBuilding({
        width: 1.75,
        depth: 1.65,
        height: 1.7,
        cols: 3,
        rows: 2,
        tone: 'cool',
    });
    leftBlock2.position.set(-5.0, 0.075, 3.85);
    buildingsGroup.add(leftBlock2);

    const leftBlock3 = buildArchitecturalBuilding({
        width: 1.65,
        depth: 1.5,
        height: 1.45,
        cols: 2,
        rows: 2,
        tone: 'white',
    });
    leftBlock3.position.set(-2.95, 0.075, 4.9);
    buildingsGroup.add(leftBlock3);

    // Far-right quadrant (+X, -Z): airy office blocks framing upper-right avenue
    const rightBack1 = buildArchitecturalBuilding({
        width: 2.0,
        depth: 1.9,
        height: 2.1,
        cols: 3,
        rows: 3,
        tone: 'cool',
        awningColor: '#BAE6FD',
    });
    rightBack1.position.set(2.9, 0.075, -2.75);
    buildingsGroup.add(rightBack1);

    const rightBack2 = buildArchitecturalBuilding({
        width: 1.85,
        depth: 1.7,
        height: 1.65,
        cols: 3,
        rows: 2,
        tone: 'white',
    });
    rightBack2.position.set(4.95, 0.075, -4.35);
    buildingsGroup.add(rightBack2);

    // Front-right quadrant (+X, +Z): lower architectural profile so road & arch stay wide open
    const frontRight1 = buildArchitecturalBuilding({
        width: 1.9,
        depth: 1.75,
        height: 1.38,
        cols: 3,
        rows: 2,
        tone: 'white',
        awningColor: '#DDD6FE',
    });
    frontRight1.position.set(3.45, 0.075, 3.15);
    buildingsGroup.add(frontRight1);

    const frontRight2 = buildArchitecturalBuilding({
        width: 1.65,
        depth: 1.65,
        height: 1.75,
        cols: 2,
        rows: 3,
        tone: 'cool',
    });
    frontRight2.position.set(5.1, 0.075, 2.25);
    buildingsGroup.add(frontRight2);

    group.add(buildingsGroup);

    // 4. Stylized Low-Poly Trees & Streetlamps
    const treeCoords: Array<[number, number, number]> = [
        [-1.85, 0.075, 5.55],
        [-5.35, 0.075, 1.85],
        [-1.65, 0.075, -3.7],
        [1.85, 0.075, -4.85],
        [5.25, 0.075, -1.95],
        [1.95, 0.075, 4.95],
        [4.95, 0.075, 4.85],
    ];
    for (const [tx, ty, tz] of treeCoords) {
        const tree = createStylizedTree(0.95);
        tree.position.set(tx, ty, tz);
        group.add(tree);
    }

    const lampConfigs: Array<[number, number, number]> = [
        [-1.55, 0.075, 1.75],
        [1.55, 0.075, -1.75],
        [-1.55, 0.075, -1.75],
        [1.55, 0.075, 4.1],
    ];
    for (const [lx, ly, lz] of lampConfigs) {
        const lamp = buildStreetLamp();
        lamp.position.set(lx, ly, lz);
        lamp.rotation.y = lx < 0 ? 0 : Math.PI;
        group.add(lamp);
    }

    // 5. Glass-Walled Holographic HumanID Verification Arch spanning Carrera 7 (x = 0, z = +2.85)
    const archPosition = new THREE.Vector3(0, 0.03, 2.85);
    const arch = buildHumanIdArch();
    arch.group.position.copy(archPosition);
    group.add(arch.group);

    // 6. Glowing Emerald Dashed Route Path (from arch → through intersection → curving to Destination Building)
    const routeWaypoints = [
        new THREE.Vector3(0.58, 0, 5.4),
        new THREE.Vector3(0.58, 0, 2.85),
        new THREE.Vector3(0.58, 0, 0.6),
        new THREE.Vector3(0.52, 0, -1.6),
        new THREE.Vector3(0.35, 0, -3.95),
        new THREE.Vector3(-0.35, 0, -4.75),
        new THREE.Vector3(-1.45, 0, -4.85),
    ];
    const dashedRoute = createDashedRoute(routeWaypoints, {
        dashLength: 0.36,
        gapLength: 0.22,
        width: 0.14,
        yOffset: 0.048,
    });
    group.add(dashedRoute.group);

    // Smooth driving curve for Hero Fleet Sedan
    const heroCurve = new THREE.CatmullRomCurve3(routeWaypoints, false, 'centripetal', 0.2);

    // 7. Hero Fleet White-and-Violet Sedan + Expanding Concentric Radar Rings
    const heroCar = buildFleetSedan(true);
    group.add(heroCar);

    const heroRadar = createRadarRings(3, 0.78, 2.15);
    group.add(heroRadar.group);

    // Ambient background city sedans cruising gently along cross-street (z = ±0.58)
    const ambientCar1 = buildFleetSedan(false);
    const ambientCar2 = buildFleetSedan(false);
    group.add(ambientCar1, ambientCar2);

    // 8. Floating Master Verifik HumanID Orbital Node overhead + Dotted Aerial Telemetry Arcs
    const orbitalAnchor = new THREE.Vector3(-1.75, 4.35, -1.65);
    const orbitalNode = new THREE.Group();
    orbitalNode.position.copy(orbitalAnchor);

    const orbCoreMat = new THREE.MeshStandardMaterial({
        color: '#10B981',
        emissive: '#059669',
        emissiveIntensity: 0.45,
        roughness: 0.22,
    });
    const orbCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 1), orbCoreMat);
    const orbRingMat = new THREE.MeshBasicMaterial({
        color: '#38BDF8',
        transparent: true,
        opacity: 0.72,
    });
    const orbRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.032, 12, 36), orbRingMat);
    orbRing.rotation.x = Math.PI / 2;
    const orbOuterRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.018, 10, 36),
        orbRingMat
    );
    orbOuterRing.rotation.x = Math.PI / 2.4;
    orbitalNode.add(orbCore, orbRing, orbOuterRing);
    group.add(orbitalNode);

    const arcToArch = createAerialDottedArc(14, STAGE_COLORS.verified);
    const arcToCar = createAerialDottedArc(16, STAGE_COLORS.cyan);
    group.add(arcToArch.group, arcToCar.group);

    // Animation state
    let heroProgress = 0.24; // starts approaching the HumanID arch just like Mockup 1!
    const tmpPos = new THREE.Vector3();
    const tmpNext = new THREE.Vector3();
    const archTopTarget = new THREE.Vector3(archPosition.x, 2.25, archPosition.z);
    const carTopTarget = new THREE.Vector3();

    const positionHero = (u: number) => {
        const clamped = Math.min(0.985, Math.max(0.01, u));
        heroCurve.getPointAt(clamped, tmpPos);
        heroCurve.getPointAt(Math.min(0.995, clamped + 0.015), tmpNext);
        heroCar.position.set(tmpPos.x, 0.035, tmpPos.z);
        heroCar.lookAt(tmpNext.x, 0.035, tmpNext.z);
        heroRadar.group.position.set(tmpPos.x, 0.015, tmpPos.z);
        carTopTarget.set(tmpPos.x, 0.65, tmpPos.z);
    };

    // Initial placement
    positionHero(heroProgress);

    const update = (state: SceneUpdateState) => {
        const { status, simTime, delta, animate } = state;

        // 1. Update hero vehicle motion
        if (status === 'impostor-blocked') {
            // Smoothly pull right up to the HumanID Arch (~u = 0.22) and halt!
            const archStopU = 0.21;
            if (animate) {
                heroProgress += (archStopU - heroProgress) * Math.min(1, delta * 3.5);
            } else {
                heroProgress = archStopU;
            }
        } else if (animate) {
            const speed = status === 'high-watch' ? 0.055 : 0.082;
            heroProgress = (heroProgress + delta * speed) % 1;
        }
        positionHero(heroProgress);

        // 2. Ambient cross-street sedans
        const t1 = ((simTime * 0.14 + 0.18) % 1) * 11.4 - 5.7;
        ambientCar1.position.set(t1, 0.035, 0.58);
        ambientCar1.rotation.y = Math.PI / 2;

        const t2 = 5.7 - ((simTime * 0.11 + 0.62) % 1) * 11.4;
        ambientCar2.position.set(t2, 0.035, -0.58);
        ambientCar2.rotation.y = -Math.PI / 2;

        // 3. Destination pin gentle float
        destinationPin.position.y =
            pinBaseY + (animate ? Math.sin(simTime * 2.1) * 0.12 : 0);

        // 4. Orbital node gentle rotation + status tint
        const targetOrbColor = getStatusColor(status);
        orbCoreMat.color.lerp(targetOrbColor, 0.16);
        orbCoreMat.emissive.lerp(targetOrbColor, 0.16);
        orbRingMat.color.lerp(
            status === 'verified' ? STAGE_COLORS.cyan : targetOrbColor,
            0.16
        );
        orbitalNode.position.y =
            orbitalAnchor.y + (animate ? Math.sin(simTime * 1.7) * 0.1 : 0);
        if (animate) {
            orbCore.rotation.y = simTime * 0.8;
            orbOuterRing.rotation.z = simTime * 0.5;
        }

        // 5. Update Arch, Dashed Route, Radar Rings, and Aerial Arcs
        arch.update(status, simTime, animate);
        dashedRoute.update(status, simTime);
        heroRadar.update(status, simTime, animate);
        arcToArch.update(orbitalNode.position, archTopTarget, 0.75, status, simTime);
        arcToCar.update(orbitalNode.position, carTopTarget, 0.9, status, simTime);
    };

    // Prime one static frame
    update({ status: 'verified', simTime: 0, delta: 0, animate: false });

    return {
        group,
        update,
        dispose: () => disposeObject3D(group),
    };
}
