/** Width of the guide oval relative to its height. */
export const DEFAULT_GUIDE_ASPECT_RATIO = 0.75;

/**
 * Framing rules for the guided selfie camera.
 *
 * Every ratio is relative to the guide oval, so the same rules hold for any camera resolution and
 * any size the viewfinder is drawn at. The tolerances match the SDK's selfie step: a face that
 * looks centered inside the oval is accepted, the person does not have to hit a few pixels.
 */
export const DEFAULT_FACE_GUIDE = {
    minImageHeight: 240,
    /** The compare will not read a face box under 224 pixels. */
    minFaceBoxSide: 222,
    ssdMinConfidence: 0.18,
    /** Face box height, as a share of the oval height. */
    minFaceHeightRatio: 0.42,
    maxFaceHeightRatio: 0.98,
    /** Face box width, as a share of the oval width. */
    maxFaceWidthRatio: 1.05,
    /** How far the face box center may sit from the oval center, as a share of the oval size. */
    maxOffsetXRatio: 0.18,
    maxOffsetYRatio: 0.2,
} as const;

export type Rect = { x: number; y: number; width: number; height: number };

export type OvalGuide = {
    center: { x: number; y: number };
    radius: { x: number; y: number };
};

/** Where the face has to move, in camera-frame terms (not mirrored). */
export type FrameDirection = 'left' | 'right' | 'up' | 'down';

export type GuideVerdict =
    | { state: 'ok' }
    | { state: 'no_face' }
    | { state: 'closer' }
    | { state: 'farther' }
    | { state: 'center'; moveX: FrameDirection | null; moveY: FrameDirection | null };

export const getCenterAndRadius = (
    imageHeight: number,
    imageWidth: number,
    aspectRatio = DEFAULT_GUIDE_ASPECT_RATIO
): OvalGuide => {
    const data: OvalGuide = {
        center: { x: imageWidth / 2, y: imageHeight / 2 },
        radius: { x: 0, y: 0 },
    };

    data.radius.y = imageHeight * 0.42;
    data.radius.x = data.radius.y * aspectRatio;

    if (data.radius.x * 2 >= imageWidth) {
        data.radius.x = imageWidth * 0.48;
        data.radius.y = data.radius.x / aspectRatio;
    }

    return data;
};

/** Decides whether the detected face is sized and centered well enough to capture. */
export const evaluateGuidedFrame = (input: { oval: OvalGuide; faceBox: Rect | null }): GuideVerdict => {
    const { oval, faceBox } = input;

    if (!faceBox || faceBox.width <= 0 || faceBox.height <= 0) return { state: 'no_face' };

    const ovalWidth = oval.radius.x * 2;
    const ovalHeight = oval.radius.y * 2;
    const heightRatio = faceBox.height / ovalHeight;
    const widthRatio = faceBox.width / ovalWidth;

    if (
        heightRatio < DEFAULT_FACE_GUIDE.minFaceHeightRatio ||
        faceBox.width < DEFAULT_FACE_GUIDE.minFaceBoxSide ||
        faceBox.height < DEFAULT_FACE_GUIDE.minFaceBoxSide
    ) {
        return { state: 'closer' };
    }

    if (heightRatio > DEFAULT_FACE_GUIDE.maxFaceHeightRatio || widthRatio > DEFAULT_FACE_GUIDE.maxFaceWidthRatio) {
        return { state: 'farther' };
    }

    const offsetX = (faceBox.x + faceBox.width / 2 - oval.center.x) / ovalWidth;
    const offsetY = (faceBox.y + faceBox.height / 2 - oval.center.y) / ovalHeight;
    const offX = Math.abs(offsetX) > DEFAULT_FACE_GUIDE.maxOffsetXRatio;
    const offY = Math.abs(offsetY) > DEFAULT_FACE_GUIDE.maxOffsetYRatio;

    if (offX || offY) {
        return {
            state: 'center',
            moveX: offX ? (offsetX > 0 ? 'left' : 'right') : null,
            moveY: offY ? (offsetY > 0 ? 'up' : 'down') : null,
        };
    }

    return { state: 'ok' };
};

/**
 * The part of the camera frame to keep for the captured photo: the area around the face, with the
 * face in its middle and half a face of room on every side where the frame has it.
 *
 * The camera frame is wider than what the viewfinder shows, so the full frame can hold a face
 * that sits off to one side of it. Cutting around the face gives the API a photo where the face
 * is centered and never touches the border, whatever the camera's shape.
 */
export const faceCenteredCrop = (faceBox: Rect, imageWidth: number, imageHeight: number): Rect => {
    const centerX = faceBox.x + faceBox.width / 2;
    const centerY = faceBox.y + faceBox.height / 2;

    const halfWidth = Math.max(1, Math.min(faceBox.width, centerX, imageWidth - centerX));
    const halfHeight = Math.max(1, Math.min(faceBox.height, centerY, imageHeight - centerY));

    return {
        x: Math.round(centerX - halfWidth),
        y: Math.round(centerY - halfHeight),
        width: Math.round(halfWidth * 2),
        height: Math.round(halfHeight * 2),
    };
};

/** Maps camera-frame coordinates to the viewfinder when the video is drawn with object-fit: cover. */
export const coverLayout = (
    containerW: number,
    containerH: number,
    intrinsicW: number,
    intrinsicH: number
) => {
    const scale = Math.max(containerW / intrinsicW, containerH / intrinsicH);
    const ox = (containerW - intrinsicW * scale) / 2;
    const oy = (containerH - intrinsicH * scale) / 2;
    return { scale, ox, oy };
};
