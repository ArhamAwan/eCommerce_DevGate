/**
 * Fix Unsplash image URLs to ensure they work properly
 */
export const fixImageUrl = (url) => {
  if (!url) return null;
  
  // If it's already a valid URL, return it
  if (url.startsWith('http://') || url.startsWith('https://')) {
    // Fix Unsplash URLs - ensure they have proper parameters
    if (url.includes('unsplash.com')) {
      // Remove existing query params and add proper ones
      const baseUrl = url.split('?')[0];
      return `${baseUrl}?w=800&h=600&fit=crop&auto=format`;
    }
    return url;
  }
  
  return null;
};

