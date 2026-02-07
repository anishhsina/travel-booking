const express = require("express");
const router = express.Router();

// Mock travel destinations data (in real app, this would come from database)
const destinations = [
  {
    id: 1,
    name: "Paris, France",
    description:
      "The City of Light awaits with iconic landmarks and romantic ambiance",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    price: 1299,
    duration: "7 Days",
    rating: 4.8,
    type: "City Break",
  },
  {
    id: 2,
    name: "Bali, Indonesia",
    description: "Tropical paradise with stunning beaches and ancient temples",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    price: 899,
    duration: "10 Days",
    rating: 4.9,
    type: "Beach",
  },
  {
    id: 3,
    name: "Tokyo, Japan",
    description:
      "Modern metropolis blending tradition with cutting-edge innovation",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    price: 1599,
    duration: "8 Days",
    rating: 4.7,
    type: "Cultural",
  },
  {
    id: 4,
    name: "Santorini, Greece",
    description:
      "Breathtaking sunsets and white-washed buildings on cliff edges",
    image:
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80",
    price: 1450,
    duration: "6 Days",
    rating: 4.9,
    type: "Romance",
  },
  {
    id: 5,
    name: "New York, USA",
    description:
      "The city that never sleeps with endless entertainment and culture",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    price: 1100,
    duration: "5 Days",
    rating: 4.6,
    type: "City Break",
  },
  {
    id: 6,
    name: "Maldives",
    description:
      "Ultimate luxury in overwater bungalows with crystal clear waters",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    price: 2299,
    duration: "7 Days",
    rating: 5.0,
    type: "Beach",
  },
  {
    id: 7,
    name: "Swiss Alps",
    description: "Majestic mountains perfect for adventure and scenic beauty",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80",
    price: 1799,
    duration: "9 Days",
    rating: 4.8,
    type: "Adventure",
  },
  {
    id: 8,
    name: "Dubai, UAE",
    description:
      "Futuristic skyline meets desert adventures and luxury shopping",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    price: 1350,
    duration: "6 Days",
    rating: 4.7,
    type: "Luxury",
  },
];

// @desc    Get all destinations
// @route   GET /api/destinations
// @access  Public
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    count: destinations.length,
    data: destinations,
  });
});

// @desc    Get single destination
// @route   GET /api/destinations/:id
// @access  Public
router.get("/:id", (req, res) => {
  const destination = destinations.find(
    (d) => d.id === parseInt(req.params.id),
  );

  if (!destination) {
    return res.status(404).json({
      success: false,
      message: "Destination not found",
    });
  }

  res.status(200).json({
    success: true,
    data: destination,
  });
});

module.exports = router;
