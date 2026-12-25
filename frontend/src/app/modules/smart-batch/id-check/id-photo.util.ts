import { computeScaledDimensions } from '../../chat/utils/chat-image-prepare.util';

/** Large enough for small print and for the marks a screen or a printer leaves in a photo. */
const LONG_EDGE = 2400;
const QUALITY = 0.92;
const MAX_FILE_BYTES = 25 * 1024 * 1024;

/** A photo of an ID as a JPEG data URL that fits in one request. Fails when it isn't a photo the browser can open. */
export async function readIdPhoto(file: File): Promise<string> {
    if (!file.type.startsWith('image/') || file.type === 'image/svg+xml' || file.size > MAX_FILE_BYTES) throw new Error('photo');
    const url = URL.createObjectURL(file);
    try {
        const image = new Image();
        image.src = url;
        await image.decode();
        const { drawWidth, drawHeight } = computeScaledDimensions(image.naturalWidth, image.naturalHeight, LONG_EDGE);
        const canvas = document.createElement('canvas');
        canvas.width = drawWidth;
        canvas.height = drawHeight;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('photo');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, drawWidth, drawHeight);
        context.drawImage(image, 0, 0, drawWidth, drawHeight);
        return canvas.toDataURL('image/jpeg', QUALITY);
    } finally {
        URL.revokeObjectURL(url);
    }
}
