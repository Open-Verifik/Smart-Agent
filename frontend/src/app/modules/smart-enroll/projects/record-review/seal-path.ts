/** Twelve soft points, the seal of the Verifik passes. */
export const SEAL_PATH = `${Array.from({ length: 24 }, (_, i) => {
    const angle = (i * Math.PI) / 12;
    const radius = i % 2 ? 20 : 23;
    return `${i ? 'L' : 'M'}${(24 + radius * Math.cos(angle)).toFixed(1)} ${(24 + radius * Math.sin(angle)).toFixed(1)}`;
}).join('')}Z`;
