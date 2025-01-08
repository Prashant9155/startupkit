import sanityClient from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url"; // Import the image URL builder

// Initialize the Sanity client
const client = sanityClient({
  projectId: "0d4xeaqu", // Your Sanity project ID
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
