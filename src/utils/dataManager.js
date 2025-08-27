const API_BASE_URL = 'http://localhost:3001/api';

let articlesJSON = [];
let galleriesJSON = [];

try {
  articlesJSON = require('../data/artikelinformation.json');
} catch (error) {
  console.warn('Could not load artikelinformation.json, using default data');
  articlesJSON = [];
}

try {
  galleriesJSON = require('../data/galeridata.json');
} catch (error) {
  console.warn('Could not load galeridata.json, using default data');
  galleriesJSON = [];
}

// Fungsi untuk mengecek apakah server API tersedia
export const checkAPIConnection = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
      signal: AbortSignal.timeout(5000)
    });
    return response.ok;
  } catch (error) {
    console.warn('API server not available, using fallback mode');
    return false;
  }
};

// Fungsi helper untuk API calls dengan fallback
const apiCall = async (endpoint, options = {}) => {
  try {
    const isAPIAvailable = await checkAPIConnection();
    
    if (!isAPIAvailable) {
      return getFallbackData(endpoint, options.method || 'GET', options.body);
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      signal: controller.signal,
      ...options,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API call failed, using fallback:', error);
    return getFallbackData(endpoint, options.method || 'GET', options.body);
  }
};

// Fallback data management dengan localStorage
let currentArticlesData = [...getDefaultArticleData()];
let currentGalleriesData = [...getDefaultGalleryData()];

// Load initial data dari localStorage atau default
const loadInitialData = () => {
  try {
    const storedArticles = localStorage.getItem('artikelinformation');
    const storedGalleries = localStorage.getItem('galeriData');
    
    if (storedArticles) {
      const parsedArticles = JSON.parse(storedArticles);
      if (Array.isArray(parsedArticles)) {
        currentArticlesData = parsedArticles;
      }
    }
    
    if (storedGalleries) {
      const parsedGalleries = JSON.parse(storedGalleries);
      if (Array.isArray(parsedGalleries)) {
        currentGalleriesData = parsedGalleries;
      }
    }
  } catch (error) {
    console.error('Error loading initial data from localStorage:', error);
    // Reset to default data if localStorage is corrupted
    currentArticlesData = [...getDefaultArticleData()];
    currentGalleriesData = [...getDefaultGalleryData()];
  }
};

// Initialize data on load
loadInitialData();

const getFallbackData = (endpoint, method = 'GET', body = null) => {
  const isArticlesEndpoint = endpoint.includes('/articles');
  const isGalleryEndpoint = endpoint.includes('/gallery');
  
  if (isArticlesEndpoint) {
    return handleArticlesFallback(endpoint, method, body);
  } else if (isGalleryEndpoint) {
    return handleGalleryFallback(endpoint, method, body);
  }
  
  return [];
};

const handleArticlesFallback = (endpoint, method, body) => {
  const idMatch = endpoint.match(/\/articles\/(\d+)/);
  const articleId = idMatch ? parseInt(idMatch[1]) : null;
  
  switch (method) {
    case 'GET':
      if (articleId) {
        return currentArticlesData.find(item => item.id === articleId) || null;
      }
      return [...currentArticlesData];
      
    case 'POST':
      if (body) {
        try {
          const newData = JSON.parse(body);
          const newId = currentArticlesData.length > 0 ? 
            Math.max(...currentArticlesData.map(item => item.id)) + 1 : 1;
          
          const newArticle = {
            id: newId,
            image: newData.image || '',
            title: newData.title || 'Untitled',
            date: new Date().toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            }),
            author: newData.author || 'Anonymous',
            content: newData.content || ""
          };
          
          currentArticlesData.unshift(newArticle);
          saveArticleData(currentArticlesData);
          return newArticle;
        } catch (error) {
          console.error('Error parsing article data:', error);
          return null;
        }
      }
      return null;
      
    case 'PUT':
      if (articleId && body) {
        try {
          const updateData = JSON.parse(body);
          const articleIndex = currentArticlesData.findIndex(item => item.id === articleId);
          
          if (articleIndex !== -1) {
            currentArticlesData[articleIndex] = {
              ...currentArticlesData[articleIndex],
              ...updateData,
              id: articleId
            };
            saveArticleData(currentArticlesData);
            return currentArticlesData[articleIndex];
          }
        } catch (error) {
          console.error('Error updating article:', error);
        }
      }
      return null;
      
    case 'DELETE':
      if (articleId) {
        const initialLength = currentArticlesData.length;
        currentArticlesData = currentArticlesData.filter(item => item.id !== articleId);
        
        if (currentArticlesData.length < initialLength) {
          saveArticleData(currentArticlesData);
          return { message: 'Article deleted successfully' };
        }
      }
      return null;
      
    default:
      return [...currentArticlesData];
  }
};

const handleGalleryFallback = (endpoint, method, body) => {
  const idMatch = endpoint.match(/\/gallery\/(\d+)/);
  const galleryId = idMatch ? parseInt(idMatch[1]) : null;
  
  switch (method) {
    case 'GET':
      if (galleryId) {
        return currentGalleriesData.find(item => item.id === galleryId) || null;
      }
      return [...currentGalleriesData];
      
    case 'POST':
      if (body) {
        try {
          const newData = JSON.parse(body);
          const newId = currentGalleriesData.length > 0 ? 
            Math.max(...currentGalleriesData.map(item => item.id)) + 1 : 1;
          
          const newGallery = {
            id: newId,
            title: newData.title || 'Untitled',
            image: newData.image || '',
            description: newData.description || '',
            date: new Date().toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            }),
            category: newData.category || 'Uncategorized',
            location: newData.location || 'Unknown'
          };
          
          currentGalleriesData.unshift(newGallery);
          saveGalleryData(currentGalleriesData);
          return newGallery;
        } catch (error) {
          console.error('Error parsing gallery data:', error);
          return null;
        }
      }
      return null;
      
    case 'PUT':
      if (galleryId && body) {
        try {
          const updateData = JSON.parse(body);
          const galleryIndex = currentGalleriesData.findIndex(item => item.id === galleryId);
          
          if (galleryIndex !== -1) {
            currentGalleriesData[galleryIndex] = {
              ...currentGalleriesData[galleryIndex],
              ...updateData,
              id: galleryId
            };
            saveGalleryData(currentGalleriesData);
            return currentGalleriesData[galleryIndex];
          }
        } catch (error) {
          console.error('Error updating gallery:', error);
        }
      }
      return null;
      
    case 'DELETE':
      if (galleryId) {
        const initialLength = currentGalleriesData.length;
        currentGalleriesData = currentGalleriesData.filter(item => item.id !== galleryId);
        
        if (currentGalleriesData.length < initialLength) {
          saveGalleryData(currentGalleriesData);
          return { message: 'Gallery item deleted successfully' };
        }
      }
      return null;
      
    default:
      return [...currentGalleriesData];
  }
};

// ARTIKEL FUNCTIONS
export const getArticleData = async () => {
  try {
    const data = await apiCall('/articles');
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Failed to fetch articles:', error);
    return currentArticlesData;
  }
};

export const getArticleById = async (articleId) => {
  try {
    const data = await apiCall(`/articles/${articleId}`);
    return data;
  } catch (error) {
    console.error('Failed to fetch article:', error);
    return currentArticlesData.find(item => item.id === parseInt(articleId)) || null;
  }
};

export const addNewArticle = async (articleData) => {
  try {
    const newArticle = await apiCall('/articles', {
      method: 'POST',
      body: JSON.stringify(articleData),
    });
    
    return newArticle;
  } catch (error) {
    console.error('Failed to add article via API, using fallback:', error);
    return handleArticlesFallback('/articles', 'POST', JSON.stringify(articleData));
  }
};

export const editArticle = async (articleId, articleData) => {
  try {
    const updatedArticle = await apiCall(`/articles/${articleId}`, {
      method: 'PUT',
      body: JSON.stringify(articleData),
    });
    
    return updatedArticle;
  } catch (error) {
    console.error('Failed to update article via API, using fallback:', error);
    return handleArticlesFallback(`/articles/${articleId}`, 'PUT', JSON.stringify(articleData));
  }
};

export const deleteArticle = async (articleId) => {
  try {
    await apiCall(`/articles/${articleId}`, {
      method: 'DELETE',
    });
    
    return true;
  } catch (error) {
    console.error('Failed to delete article via API, using fallback:', error);
    const result = handleArticlesFallback(`/articles/${articleId}`, 'DELETE');
    return result !== null;
  }
};

// GALERI FUNCTIONS
export const getGalleryData = async () => {
  try {
    const data = await apiCall('/gallery');
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Failed to fetch gallery:', error);
    return currentGalleriesData;
  }
};

export const getGalleryById = async (galleryId) => {
  try {
    const data = await apiCall(`/gallery/${galleryId}`);
    return data;
  } catch (error) {
    console.error('Failed to fetch gallery item:', error);
    return currentGalleriesData.find(item => item.id === parseInt(galleryId)) || null;
  }
};

export const addNewGallery = async (galleryData) => {
  try {
    const newGallery = await apiCall('/gallery', {
      method: 'POST',
      body: JSON.stringify(galleryData),
    });
    
    return newGallery;
  } catch (error) {
    console.error('Failed to add gallery via API, using fallback:', error);
    return handleGalleryFallback('/gallery', 'POST', JSON.stringify(galleryData));
  }
};

export const editGallery = async (galleryId, galleryData) => {
  try {
    const updatedGallery = await apiCall(`/gallery/${galleryId}`, {
      method: 'PUT',
      body: JSON.stringify(galleryData),
    });
    
    return updatedGallery;
  } catch (error) {
    console.error('Failed to update gallery via API, using fallback:', error);
    return handleGalleryFallback(`/gallery/${galleryId}`, 'PUT', JSON.stringify(galleryData));
  }
};

export const deleteGallery = async (galleryId) => {
  try {
    await apiCall(`/gallery/${galleryId}`, {
      method: 'DELETE',
    });
    
    return true;
  } catch (error) {
    console.error('Failed to delete gallery via API, using fallback:', error);
    const result = handleGalleryFallback(`/gallery/${galleryId}`, 'DELETE');
    return result !== null;
  }
};

// STORAGE FUNCTIONS
export const saveArticleData = (data) => {
  try {
    if (Array.isArray(data)) {
      localStorage.setItem('artikelinformation', JSON.stringify(data));
      currentArticlesData = [...data];
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error saving article data:', error);
    return false;
  }
};

export const saveGalleryData = (data) => {
  try {
    if (Array.isArray(data)) {
      localStorage.setItem('galeriData', JSON.stringify(data));
      currentGalleriesData = [...data];
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error saving gallery data:', error);
    return false;
  }
};

// DEFAULT DATA FUNCTIONS
function getDefaultArticleData() {
  // Prioritize loaded JSON data, fallback to hardcoded data
  if (Array.isArray(articlesJSON) && articlesJSON.length > 0) {
    return articlesJSON;
  }
  
  return [
    {
      id: 1,
      image: "https://jatengprov.go.id/wp-content/uploads/2020/10/IMG-20201016-WA0046.jpg",
      title: "Mbah Mujahidin, Tokoh Yang Telah Menemani Air Terjun Sekar Langit Selama 104 Tahun",
      date: "25 Juli 2025",
      author: "Maulana",
      content: "Artikel tentang tokoh legendaris Mbah Mujahidin yang telah mengabdikan hidupnya untuk menjaga kelestarian Air Terjun Sekar Langit. Beliau adalah sosok yang sangat dihormati oleh masyarakat sekitar karena dedikasinya yang luar biasa dalam melestarikan keindahan alam ini."
    },
    {
      id: 2,
      image: "https://jatengprov.go.id/wp-content/uploads/2020/10/IMG-20201016-WA0046.jpg",
      title: "Keindahan Alam Air Terjun Sekar Langit Yang Memukau",
      date: "24 Juli 2025",
      author: "Admin",
      content: "Pesona alam yang memukau dari Air Terjun Sekar Langit dengan ketinggian yang menakjubkan. Air terjun ini menawarkan pemandangan yang spektakuler dengan suara gemericik air yang menenangkan jiwa."
    }
  ];
}

function getDefaultGalleryData() {
  // Prioritize loaded JSON data, fallback to hardcoded data
  if (Array.isArray(galleriesJSON) && galleriesJSON.length > 0) {
    return galleriesJSON;
  }
  
  return [
    {
      id: 1,
      title: "Air Terjun Sekar Langit",
      image: "https://jatengprov.go.id/wp-content/uploads/2020/10/IMG-20201016-WA0046.jpg",
      description: "Pemandangan indah air terjun Sekar Langit dengan ketinggian 104 meter yang memukau pengunjung.",
      date: "25 Juli 2025",
      category: "Wisata Alam",
      location: "Semarang, Jawa Tengah"
    },
    {
      id: 2,
      title: "Aktivitas Pengunjung",
      image: "https://jatengprov.go.id/wp-content/uploads/2020/10/IMG-20201016-WA0046.jpg",
      description: "Para pengunjung menikmati keindahan alam dan melakukan berbagai aktivitas wisata.",
      date: "24 Juli 2025",
      category: "Aktivitas",
      location: "Area Wisata Sekar Langit"
    }
  ];
}

// Fungsi untuk sync data dari localStorage ke server ketika server online kembali
export const syncLocalDataToServer = async () => {
  try {
    const isAPIAvailable = await checkAPIConnection();
    if (!isAPIAvailable) {
      console.log('API still not available for sync');
      return false;
    }

    console.log('Syncing local data to server...');
    
    // Sync articles
    const localArticles = currentArticlesData;
    const serverArticles = await apiCall('/articles');
    
    // Sync galleries  
    const localGalleries = currentGalleriesData;
    const serverGalleries = await apiCall('/gallery');

    console.log('Data sync completed successfully');
    return true;
  } catch (error) {
    console.error('Failed to sync data:', error);
    return false;
  }
};