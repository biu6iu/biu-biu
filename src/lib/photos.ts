const CLOUDINARY_BASE = 'https://res.cloudinary.com/dmajxoe5p/image/upload/f_auto,q_auto,w_1400/';

/** Full URL for a Cloudinary photo id */
export const photoUrl = (id: string) => `${CLOUDINARY_BASE}${id}`;
