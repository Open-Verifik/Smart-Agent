import type { FaceLandmarker, NormalizedLandmark } from '@mediapipe/tasks-vision';
import { type HeadPose, headPoseFromMatrix } from './head-pose.util';

/** Both are served from our own domain, so no camera data or request leaves for a third party. */
const WASM_PATH = '/liveness-3d/wasm';
const MODEL_PATH = '/liveness-3d/face_landmarker.task';

export interface TrackedFace extends HeadPose {
    faceCount: number;
    landmarks: NormalizedLandmark[];
}

/** Finds the face, its 3D points and its direction in each video frame, on the device. */
export class FaceTracker {
    private constructor(private readonly _landmarker: FaceLandmarker) {}

    static async create(): Promise<FaceTracker> {
        const { FaceLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
        const files = await FilesetResolver.forVisionTasks(WASM_PATH);
        const open = (delegate: 'GPU' | 'CPU') =>
            FaceLandmarker.createFromOptions(files, {
                baseOptions: { modelAssetPath: MODEL_PATH, delegate },
                runningMode: 'VIDEO',
                numFaces: 2,
                outputFacialTransformationMatrixes: true,
            });
        return new FaceTracker(await open('GPU').catch(() => open('CPU')));
    }

    track(video: HTMLVideoElement, timeMs: number): TrackedFace {
        const result = this._landmarker.detectForVideo(video, timeMs);
        const matrix = result.facialTransformationMatrixes[0]?.data;
        return {
            faceCount: matrix ? result.faceLandmarks.length : 0,
            landmarks: result.faceLandmarks[0] ?? [],
            ...(matrix ? headPoseFromMatrix(matrix) : { yaw: 0, pitch: 0 }),
        };
    }

    close(): void {
        this._landmarker.close();
    }
}
