// // src/sanityClient.js
// import { createClient } from "@sanity/client";
// import imageUrlBuilder from "@sanity/image-url";

// /** Read env from CRA / Vite / Next (front-end safe prefixes) */
// function readEnv(key) {
//   // CRA
//   if (typeof process !== "undefined" && process.env?.[`REACT_APP_${key}`]) {
//     return process.env[`REACT_APP_${key}`];
//   }
//   return undefined;
// }

// /** ---- HARD FALLBACKS (keeps app running even if envs fail) ---- */
// const FALLBACKS = {
//   projectId: "3rdqg85t",
//   dataset: "production",
//   apiVersion: "2023-01-01",
//   token: undefined, // public reads by default
// };

// // Resolve config (env first, then fallback)
// let projectId  = readEnv("SANITY_PROJECT_ID")  || FALLBACKS.projectId;
// let dataset    = readEnv("SANITY_DATASET")     || FALLBACKS.dataset;
// let apiVersion = readEnv("SANITY_API_VERSION") || FALLBACKS.apiVersion;
// let token      = readEnv("SANITY_READ_TOKEN")  || FALLBACKS.token;

// function siteFromHost(h) {
//   if (!h) return 'ae';
//   if (h === 'localhost' || h === '127.0.0.1') return readEnv('SITE') || 'ae';
//   const host = h.toLowerCase().replace(/^www\./, '');
//   if (host === 'indicstartupkit.com') return 'global';
//   if (host.endsWith('.indicstartupkit.com')) {
//     const sub = host.split('.')[0];
//     return sub || 'ae';
//   }
//   // Any other domain → use defaults
//   return 'ae';
// }


// const HOST =
//   typeof window !== "undefined"
//     ? window.location.hostname
//     : (readEnv("SITE_HOST") || "localhost");

// export const CURRENT_SITE = siteFromHost(HOST);

// // One-time debug (remove if you want)
// if (typeof window !== "undefined") {
//   // eslint-disable-next-line no-console
//   console.log("[sanity client]", { projectId, dataset, apiVersion, site: CURRENT_SITE, host: HOST });
// }

// /** Create the Sanity client (with a retry using hard fallbacks if needed) */
// let _client;
// try {
//   if (!projectId) projectId = FALLBACKS.projectId;
//   _client = createClient({
//     projectId,
//     dataset,
//     apiVersion,
//     useCdn: !token, // CDN for published; disable if token present (drafts/preview)
//     token: token || undefined,
//     perspective: token ? "previewDrafts" : "published",
//   });
// } catch (err) {
//   // eslint-disable-next-line no-console
//   console.error("[sanity] createClient failed, retrying with fallbacks:", err);
//   _client = createClient({
//     projectId: FALLBACKS.projectId,
//     dataset: FALLBACKS.dataset,
//     apiVersion: FALLBACKS.apiVersion,
//     useCdn: true,
//     perspective: "published",
//   });
// }

// export const client = _client;

// // Image URL builder
// const builder = imageUrlBuilder(client);
// export const urlFor = (source) => builder.image(source);

// /** Site-aware fetch: ALWAYS injects { site: CURRENT_SITE } */
// export function fetchSite(query, params = {}, options = {}) {
//   return client.fetch(query, { site: CURRENT_SITE, ...params }, options);
// }

// export default client;




import sanityClient from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url"; // Import the image URL builder

// Initialize the Sanity client
const client = sanityClient({
  projectId: "3rdqg85t", // Your Sanity project ID
  dataset: "production", // The dataset you're using
  apiVersion: "2023-01-01", // Sanity API version
  useCdn: false, // Set to true for faster response with cached data
});

// Create an instance of the URL builder
const builder = imageUrlBuilder(client);

// Helper function to build image URLs
export const urlFor = (source) => builder.image(source);

// Export the client and the URL builder function
export default client;
