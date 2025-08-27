const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Path ke file JSON
const ARTICLES_FILE = path.join(__dirname, '../src/data/artikelinformation.json');
const GALLERY_FILE = path.join(__dirname, '../src/data/galeridata.json');

// Fungsi untuk memastikan direktori exists
const ensureDirectoryExists = async (filePath) => {
  const dir = path.dirname(filePath);
  try {
    await fs.access(dir);
  } catch (error) {
    await fs.mkdir(dir, { recursive: true });
  }
};

// Fungsi helper untuk membaca file JSON
const readJSONFile = async (filePath) => {
  try {
    await ensureDirectoryExists(filePath);
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    
    // Return default data jika file tidak ada
    if (filePath.includes('artikelinformation')) {
      return getDefaultArticles();
    } else if (filePath.includes('galeridata')) {
      return getDefaultGallery();
    }
    return [];
  }
};

// Fungsi helper untuk menulis file JSON
const writeJSONFile = async (filePath, data) => {
  try {
    await ensureDirectoryExists(filePath);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
    return false;
  }
};

// Default data functions
const getDefaultArticles = () => [
  {
    id: 1,
    image: "https://jatengprov.go.id/wp-content/uploads/2020/10/IMG-20201016-WA0046.jpg",
    title: "Mbah Mujahidin, Tokoh Yang Telah Menemani Air Terjun Sekar Langit Selama 104 Tahun",
    date: "25 Juli 2025",
    author: "Maulana",
    content: "Artikel tentang tokoh legendaris Mbah Mujahidin yang telah mengabdikan hidupnya untuk menjaga kelestarian Air Terjun Sekar Langit."
  },
  {
    id: 2,
    image: "https://jatengprov.go.id/wp-content/uploads/2020/10/IMG-20201016-WA0046.jpg",
    title: "Keindahan Alam Air Terjun Sekar Langit Yang Memukau",
    date: "24 Juli 2025",
    author: "Admin",
    content: "Pesona alam yang memukau dari Air Terjun Sekar Langit dengan ketinggian yang menakjubkan."
  }
];

const getDefaultGallery = () => [
  {
    id: 1,
    title: "Air Terjun Sekar Langit",
    image: "https://jatengprov.go.id/wp-content/uploads/2020/10/IMG-20201016-WA0046.jpg",
    description: "Pemandangan indah air terjun Sekar Langit dengan ketinggian 104 meter yang memukau pengunjung.",
    date: "25 Juli 2025",
    category: "Wisata Alam",
    location: "Maulana, Semarang"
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

// ARTIKEL ROUTES
app.get('/api/articles', async (req, res) => {
  try {
    const articles = await readJSONFile(ARTICLES_FILE);
    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read articles' });
  }
});

app.get('/api/articles/:id', async (req, res) => {
  try {
    const articles = await readJSONFile(ARTICLES_FILE);
    const article = articles.find(item => item.id === parseInt(req.params.id));
    
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    
    res.json(article);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read articles' });
  }
});

app.post('/api/articles', async (req, res) => {
  try {
    const articles = await readJSONFile(ARTICLES_FILE);
    const newId = articles.length > 0 ? Math.max(...articles.map(item => item.id)) + 1 : 1;
    
    const newArticle = {
      id: newId,
      image: req.body.image,
      title: req.body.title,
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }),
      author: req.body.author,
      content: req.body.content || ""
    };
    
    const updatedArticles = [newArticle, ...articles];
    const success = await writeJSONFile(ARTICLES_FILE, updatedArticles);
    
    if (success) {
      console.log(`Article added successfully: ${newArticle.title}`);
      res.status(201).json(newArticle);
    } else {
      res.status(500).json({ error: 'Failed to save article' });
    }
  } catch (error) {
    console.error('Error creating article:', error);
    res.status(500).json({ error: 'Failed to create article' });
  }
});

app.put('/api/articles/:id', async (req, res) => {
  try {
    const articles = await readJSONFile(ARTICLES_FILE);
    const articleIndex = articles.findIndex(item => item.id === parseInt(req.params.id));
    
    if (articleIndex === -1) {
      return res.status(404).json({ error: 'Article not found' });
    }
    
    const updatedArticle = {
      ...articles[articleIndex],
      ...req.body,
      id: parseInt(req.params.id)
    };
    
    articles[articleIndex] = updatedArticle;
    const success = await writeJSONFile(ARTICLES_FILE, articles);
    
    if (success) {
      console.log(`Article updated successfully: ${updatedArticle.title}`);
      res.json(updatedArticle);
    } else {
      res.status(500).json({ error: 'Failed to update article' });
    }
  } catch (error) {
    console.error('Error updating article:', error);
    res.status(500).json({ error: 'Failed to update article' });
  }
});

app.delete('/api/articles/:id', async (req, res) => {
  try {
    const articles = await readJSONFile(ARTICLES_FILE);
    const articleToDelete = articles.find(item => item.id === parseInt(req.params.id));
    const filteredArticles = articles.filter(item => item.id !== parseInt(req.params.id));
    
    if (filteredArticles.length === articles.length) {
      return res.status(404).json({ error: 'Article not found' });
    }
    
    const success = await writeJSONFile(ARTICLES_FILE, filteredArticles);
    
    if (success) {
      console.log(`Article deleted successfully: ${articleToDelete?.title}`);
      res.json({ message: 'Article deleted successfully' });
    } else {
      res.status(500).json({ error: 'Failed to delete article' });
    }
  } catch (error) {
    console.error('Error deleting article:', error);
    res.status(500).json({ error: 'Failed to delete article' });
  }
});

// GALERI ROUTES
app.get('/api/gallery', async (req, res) => {
  try {
    const gallery = await readJSONFile(GALLERY_FILE);
    res.json(gallery);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read gallery' });
  }
});

app.get('/api/gallery/:id', async (req, res) => {
  try {
    const gallery = await readJSONFile(GALLERY_FILE);
    const item = gallery.find(item => item.id === parseInt(req.params.id));
    
    if (!item) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }
    
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read gallery' });
  }
});

app.post('/api/gallery', async (req, res) => {
  try {
    const gallery = await readJSONFile(GALLERY_FILE);
    const newId = gallery.length > 0 ? Math.max(...gallery.map(item => item.id)) + 1 : 1;
    
    const newGallery = {
      id: newId,
      title: req.body.title,
      image: req.body.image,
      description: req.body.description,
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }),
      category: req.body.category,
      location: req.body.location
    };
    
    const updatedGallery = [newGallery, ...gallery];
    const success = await writeJSONFile(GALLERY_FILE, updatedGallery);
    
    if (success) {
      console.log(`Gallery item added successfully: ${newGallery.title}`);
      res.status(201).json(newGallery);
    } else {
      res.status(500).json({ error: 'Failed to save gallery item' });
    }
  } catch (error) {
    console.error('Error creating gallery item:', error);
    res.status(500).json({ error: 'Failed to create gallery item' });
  }
});

app.put('/api/gallery/:id', async (req, res) => {
  try {
    const gallery = await readJSONFile(GALLERY_FILE);
    const itemIndex = gallery.findIndex(item => item.id === parseInt(req.params.id));
    
    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }
    
    const updatedItem = {
      ...gallery[itemIndex],
      ...req.body,
      id: parseInt(req.params.id)
    };
    
    gallery[itemIndex] = updatedItem;
    const success = await writeJSONFile(GALLERY_FILE, gallery);
    
    if (success) {
      console.log(`Gallery item updated successfully: ${updatedItem.title}`);
      res.json(updatedItem);
    } else {
      res.status(500).json({ error: 'Failed to update gallery item' });
    }
  } catch (error) {
    console.error('Error updating gallery item:', error);
    res.status(500).json({ error: 'Failed to update gallery item' });
  }
});

app.delete('/api/gallery/:id', async (req, res) => {
  try {
    const gallery = await readJSONFile(GALLERY_FILE);
    const itemToDelete = gallery.find(item => item.id === parseInt(req.params.id));
    const filteredGallery = gallery.filter(item => item.id !== parseInt(req.params.id));
    
    if (filteredGallery.length === gallery.length) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }
    
    const success = await writeJSONFile(GALLERY_FILE, filteredGallery);
    
    if (success) {
      console.log(`Gallery item deleted successfully: ${itemToDelete?.title}`);
      res.json({ message: 'Gallery item deleted successfully' });
    } else {
      res.status(500).json({ error: 'Failed to delete gallery item' });
    }
  } catch (error) {
    console.error('Error deleting gallery item:', error);
    res.status(500).json({ error: 'Failed to delete gallery item' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    articlesFile: ARTICLES_FILE,
    galleryFile: GALLERY_FILE
  });
});

// Initialize files on startup
const initializeFiles = async () => {
  try {
    console.log('Initializing data files...');
    
    // Check and create articles file
    const articles = await readJSONFile(ARTICLES_FILE);
    await writeJSONFile(ARTICLES_FILE, articles);
    console.log(`Articles file initialized: ${ARTICLES_FILE}`);
    
    // Check and create gallery file
    const gallery = await readJSONFile(GALLERY_FILE);
    await writeJSONFile(GALLERY_FILE, gallery);
    console.log(`Gallery file initialized: ${GALLERY_FILE}`);
    
  } catch (error) {
    console.error('Error initializing files:', error);
  }
};

// Start server
app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`Articles API: http://localhost:${PORT}/api/articles`);
  console.log(`Gallery API: http://localhost:${PORT}/api/gallery`);
  
  // Initialize files
  await initializeFiles();
});

module.exports = app;