import { Client, Databases, Account, Storage, OAuthProvider, Query, ID } from 'appwrite';

const client = new Client()
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export { client };

// Some file links stored in documents were copied from the Appwrite console
// and carry `mode=admin`. Appwrite answers those with 403 unless the browser
// is logged into the console, so visitors saw no image and card downloads
// (html-to-image re-fetches every image) failed. Every document read through
// `databases` gets those links back without `mode=admin`.
function cleanFileUrls(value) {
    if (typeof value === 'string') {
        if (!value.includes('mode=admin') || !value.includes('/storage/buckets/')) return value;
        try {
            const url = new URL(value);
            url.searchParams.delete('mode');
            return url.href;
        } catch {
            return value;
        }
    }
    if (Array.isArray(value)) return value.map(cleanFileUrls);
    if (value && typeof value === 'object') {
        for (const key of Object.keys(value)) value[key] = cleanFileUrls(value[key]);
    }
    return value;
}

class CleanDatabases extends Databases {
    async getDocument(...args) { return cleanFileUrls(await super.getDocument(...args)); }
    async listDocuments(...args) { return cleanFileUrls(await super.listDocuments(...args)); }
}

export const databases = new CleanDatabases(client);
export const account = new Account(client);
export const storage = new Storage(client);
export { OAuthProvider };
export const ENDPOINT = import.meta.env.VITE_APPWRITE_ENDPOINT;
export const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
export const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
export const PROPERTIES_COLLECTION_ID = import.meta.env.VITE_APPWRITE_PROPERTIES_COLLECTION_ID;
export const AGENTS_COLLECTION_ID = import.meta.env.VITE_APPWRITE_AGENTS_COLLECTION_ID;
export const FAVORITES_COLLECTION_ID = import.meta.env.VITE_APPWRITE_FAVORITES_COLLECTION_ID;
export const LIKES_COLLECTION_ID = import.meta.env.VITE_APPWRITE_LIKES_COLLECTION_ID;
export const REVIEWS_COLLECTION_ID = import.meta.env.VITE_APPWRITE_REVIEWS_COLLECTION_ID;
export const MG_SELECTS_COLLECTION_ID = import.meta.env.VITE_APPWRITE_MG_SELECTS_COLLECTION_ID;
export const AVATARS_BUCKET_ID = import.meta.env.VITE_APPWRITE_AVATARS_BUCKET_ID;
export const GIFTCODES_COLLECTION_ID = import.meta.env.VITE_APPWRITE_GIFTCODES_COLLECTION_ID;
export { Query, ID };
