// routes/communityRoutes.js
const express = require("express");
const router = express.Router();

// GET /api/community/posts
router.get("/community/posts", (req, res) => {
  const { search, page = 1, limit = 20 } = req.query;
  
  // Mock data - replace with actual database data
  const communityPosts = [
    {
      id: '1',
      title: 'Best drought-resistant crops for summer season',
      replies: 8,
      timeAgo: '2d ago',
      
      author: {
        id: 'user_1',
        name: 'Rajesh Kumar',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        
      },
      
      
    },
    {
      id: '2',
      title: 'Tips for water conservation in arid regions',
      
      replies: 12,
      timeAgo: '4d ago',
      
      author: {
        id: 'user_2',
        name: 'Priya Sharma',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        
      },
      
      
    },
    {
      id: '3',
      title: 'Sharing my experience with organic farming methods',
      
      replies: 8,
      timeAgo: '1w ago',
     
      author: {
        id: 'user_3',
        name: 'Amit Patel',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        
      },
      
      
    },
    {
      id: '4',
      title: 'How to identify early signs of crop disease',
      
      replies: 5,
      timeAgo: '2w ago',
      
      author: {
        id: 'user_4',
        name: 'Dr. Suresh Mehta',
        avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
        
      },
      
      
    }
  ];

  // Filter by search query if provided
  let filteredPosts = communityPosts;
  if (search) {
    filteredPosts = communityPosts.filter(post => 
      post.title.toLowerCase().includes(search.toLowerCase()) 
    );
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  res.json({
    posts: paginatedPosts,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(filteredPosts.length / limit),
      totalPosts: filteredPosts.length,
      hasNext: endIndex < filteredPosts.length,
      hasPrev: page > 1
    }
  });
});

// GET /api/community/posts/:postId
router.get("/community/posts/:postId", (req, res) => {
  const { postId } = req.params;


  res.json(postDetails);
});





module.exports = router;