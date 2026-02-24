// Wait for the DOM to be fully loaded before executing JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Sidebar functionality
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const mainContent = document.getElementById("mainContent");

  // Toggle sidebar
  sidebarToggle.addEventListener("click", function () {
    sidebar.classList.toggle("open");
    mainContent.classList.toggle("sidebar-open");
  });

  // Close sidebar when clicking outside (optional)
  document.addEventListener("click", function (event) {
    if (
      !sidebar.contains(event.target) &&
      !sidebarToggle.contains(event.target)
    ) {
      sidebar.classList.remove("open");
      mainContent.classList.remove("sidebar-open");
    }
  });

  // Sidebar button functionality (placeholders)
  const sidebarButtons = document.querySelectorAll(".sidebar-btn");
  sidebarButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const section = this.id.replace("Btn", "");
      alert(
        `Navigating to ${section} section. This would typically load or scroll to the relevant content.`,
      );
      // Close sidebar after clicking a button
      sidebar.classList.remove("open");
      mainContent.classList.remove("sidebar-open");
    });
  });

  // Initialize map if element exists
  const mapElement = document.getElementById("listingsMap");
  if (mapElement && typeof L !== "undefined") {
    initializePropertyMap();
  }

  // Array of property objects - Abuja Luxury Properties (20 total)
  const properties = [
    {
      id: "ABJ-001",
      title: "Presidential Villa-Style Mansion",
      area: "Maitama",
      price: "₦2,500,000,000",
      priceValue: 2500000000,
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 8,
      bathrooms: 10,
      sqft: "15,000",
      type: "Luxury Villa",
      lat: 9.0885,
      lng: 7.5142,
      category: "luxury",
    },
    {
      id: "ABJ-002",
      title: "Modern Hilltop Residence",
      area: "Asokoro",
      price: "₦1,800,000,000",
      priceValue: 1800000000,
      image:
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwa90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 6,
      bathrooms: 7,
      sqft: "12,000",
      type: "Hilltop Mansion",
      lat: 9.0512,
      lng: 7.5215,
      category: "luxury",
    },
    {
      id: "ABJ-003",
      title: "Diplomatic Luxury Apartment",
      area: "Wuse II",
      price: "₦850,000,000",
      priceValue: 850000000,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 5,
      bathrooms: 5,
      sqft: "8,500",
      type: "Penthouse",
      lat: 9.0815,
      lng: 7.4823,
      category: "premium",
    },
    {
      id: "ABJ-004",
      title: "Executive Townhouse",
      area: "Garki II",
      price: "₦650,000,000",
      priceValue: 650000000,
      image:
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 4,
      bathrooms: 4,
      sqft: "6,500",
      type: "Townhouse",
      lat: 9.0523,
      lng: 7.4921,
      category: "premium",
    },
    {
      id: "ABJ-005",
      title: "Contemporary Designer Home",
      area: "Guzape",
      price: "₦750,000,000",
      priceValue: 750000000,
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 5,
      bathrooms: 5,
      sqft: "7,200",
      type: "Modern Villa",
      lat: 9.0618,
      lng: 7.5027,
      category: "premium",
    },
    {
      id: "ABJ-006",
      title: "Waterfront Luxury Villa",
      area: "Jabi",
      price: "₦1,200,000,000",
      priceValue: 1200000000,
      image:
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwa90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 7,
      bathrooms: 8,
      sqft: "10,500",
      type: "Waterfront Villa",
      lat: 9.0715,
      lng: 7.4218,
      category: "luxury",
    },
    {
      id: "ABJ-007",
      title: "Skyline Penthouse",
      area: "Utako",
      price: "₦950,000,000",
      priceValue: 950000000,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 5,
      bathrooms: 5,
      sqft: "9,000",
      type: "Penthouse",
      lat: 9.0912,
      lng: 7.4415,
      category: "luxury",
    },
    {
      id: "ABJ-008",
      title: "Gated Estate Mansion",
      area: "Maitama",
      price: "₦1,500,000,000",
      priceValue: 1500000000,
      image:
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 6,
      bathrooms: 7,
      sqft: "11,000",
      type: "Estate Home",
      lat: 9.0867,
      lng: 7.5118,
      category: "luxury",
    },
    {
      id: "ABJ-009",
      title: "Luxury Duplex Apartment",
      area: "Wuse II",
      price: "₦450,000,000",
      priceValue: 450000000,
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 3,
      bathrooms: 3,
      sqft: "5,500",
      type: "Duplex",
      lat: 9.0792,
      lng: 7.4815,
      category: "premium",
    },
    {
      id: "ABJ-010",
      title: "Hillside Contemporary Villa",
      area: "Asokoro",
      price: "₦1,100,000,000",
      priceValue: 1100000000,
      image:
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwa90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 5,
      bathrooms: 6,
      sqft: "9,800",
      type: "Hillside Villa",
      lat: 9.0489,
      lng: 7.5192,
      category: "luxury",
    },
    {
      id: "ABJ-011",
      title: "Executive Garden Apartment",
      area: "Garki II",
      price: "₦380,000,000",
      priceValue: 380000000,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 3,
      bathrooms: 3,
      sqft: "4,800",
      type: "Apartment",
      lat: 9.0495,
      lng: 7.4912,
      category: "premium",
    },
    {
      id: "ABJ-012",
      title: "Modern Architectural Masterpiece",
      area: "Guzape",
      price: "₦680,000,000",
      priceValue: 680000000,
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 4,
      bathrooms: 4,
      sqft: "6,800",
      type: "Contemporary Home",
      lat: 9.0587,
      lng: 7.5015,
      category: "premium",
    },
    {
      id: "ABJ-013",
      title: "Lakefront Luxury Residence",
      area: "Jabi",
      price: "₦850,000,000",
      priceValue: 850000000,
      image:
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 4,
      bathrooms: 5,
      sqft: "8,200",
      type: "Lakefront Home",
      lat: 9.0698,
      lng: 7.4234,
      category: "luxury",
    },
    {
      id: "ABJ-014",
      title: "Business Executive Apartment",
      area: "Utako",
      price: "₦420,000,000",
      priceValue: 420000000,
      image:
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwa90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 3,
      bathrooms: 3,
      sqft: "5,200",
      type: "Executive Apartment",
      lat: 9.0889,
      lng: 7.4398,
      category: "premium",
    },
    {
      id: "ABJ-015",
      title: "Ultimate Luxury Estate",
      area: "Maitama",
      price: "₦3,200,000,000",
      priceValue: 3200000000,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 10,
      bathrooms: 12,
      sqft: "18,000",
      type: "Luxury Estate",
      lat: 9.0854,
      lng: 7.5098,
      category: "luxury",
    },
    {
      id: "ABJ-016",
      title: "Premium Garden Residence",
      area: "Maitama",
      price: "₦1,350,000,000",
      priceValue: 1350000000,
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 6,
      bathrooms: 6,
      sqft: "10,000",
      type: "Garden Villa",
      lat: 9.089,
      lng: 7.5155,
      category: "luxury",
    },
    {
      id: "ABJ-017",
      title: "Luxury Residential Complex",
      area: "Asokoro",
      price: "₦920,000,000",
      priceValue: 920000000,
      image:
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwa90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 5,
      bathrooms: 5,
      sqft: "8,800",
      type: "Residential Complex",
      lat: 9.052,
      lng: 7.521,
      category: "luxury",
    },
    {
      id: "ABJ-018",
      title: "Modern Minimalist Estate",
      area: "Guzape",
      price: "₦890,000,000",
      priceValue: 890000000,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 5,
      bathrooms: 5,
      sqft: "8,600",
      type: "Modern Estate",
      lat: 9.0625,
      lng: 7.5035,
      category: "premium",
    },
    {
      id: "ABJ-019",
      title: "Premium Waterside Villa",
      area: "Jabi",
      price: "₦1,050,000,000",
      priceValue: 1050000000,
      image:
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 6,
      bathrooms: 6,
      sqft: "9,500",
      type: "Waterside Villa",
      lat: 9.0725,
      lng: 7.4225,
      category: "luxury",
    },
    {
      id: "ABJ-020",
      title: "Exclusive Central Mansion",
      area: "Wuse II",
      price: "₦1,100,000,000",
      priceValue: 1100000000,
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bedrooms: 6,
      bathrooms: 6,
      sqft: "10,200",
      type: "Central Mansion",
      lat: 9.0825,
      lng: 7.483,
      category: "luxury",
    },
  ];

  // Get reference to the container where we'll add property cards
  const container = document.getElementById("propertiesContainer");

  // Loop through each property and create a card
  properties.forEach((property) => {
    // Create a new div element for the property card
    const card = document.createElement("div");
    card.className = "property-card"; // Apply CSS class

    // Set the HTML content for the card using template literals
    card.innerHTML = `
            ${
              property.type
                ? `<div class="property-badge">${property.type}</div>`
                : ""
            }
            <img src="${property.image}" alt="${
              property.title
            }" class="property-image">
            <div class="property-details">
                <h3 class="property-title">${property.title}</h3>
                <p class="property-price">${property.price}</p>
                <div class="property-features">
                    <span class="feature"><i class="fas fa-bed"></i> ${
                      property.bedrooms
                    } beds</span>
                    <span class="feature"><i class="fas fa-bath"></i> ${
                      property.bathrooms
                    } baths</span>
                    <span class="feature"><i class="fas fa-ruler-combined"></i> ${
                      property.sqft
                    } sqft</span>
                </div>
                <button class="view-btn">View Details</button>
            </div>
        `;

    // Add the completed card to the container
    container.appendChild(card);
  });

  // Add click event listeners to all view buttons
  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      alert(
        "Property details would be shown here!\nIn Ave Realtors Website, this would open a modal or navigate to a details page.",
      );
    });
  });

  // Reviews functionality
  // Initialize reviews array from localStorage or empty array
  let reviews = JSON.parse(localStorage.getItem("propertyReviews")) || [];

  // DOM elements
  const reviewForm = document.getElementById("reviewForm");
  const reviewerName = document.getElementById("reviewerName");
  const reviewMessage = document.getElementById("reviewMessage");
  const reviewsContainer = document.getElementById("reviewsContainer");

  // Display existing reviews
  displayReviews();

  // Handle form submission
  reviewForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Create new review object
    const newReview = {
      name: reviewerName.value.trim(),
      message: reviewMessage.value.trim(),
      date: new Date().toISOString(),
    };

    // Add to reviews array
    reviews.unshift(newReview);

    // Save to localStorage
    localStorage.setItem("propertyReviews", JSON.stringify(reviews));

    // Reset form
    reviewForm.reset();

    // Update display
    displayReviews();

    // Show success message
    alert("Thank you for your review! on Ave Realtors Properties");
  });

  // Display reviews function
  function displayReviews() {
    reviewsContainer.innerHTML = "";

    if (reviews.length === 0) {
      reviewsContainer.innerHTML =
        '<p class="no-reviews">No reviews yet. Be the first to leave a review!</p>';
      return;
    }

    reviews.forEach((review) => {
      const reviewElement = document.createElement("div");
      reviewElement.className = "review-card";

      // Format date
      const reviewDate = new Date(review.date);
      const formattedDate = reviewDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      reviewElement.innerHTML = `
                <div class="review-header">
                    <h4 class="reviewer-name">${review.name}</h4>
                    <span class="review-date">${formattedDate}</span>
                </div>
                <p class="review-message">${review.message}</p>
            `;

      reviewsContainer.appendChild(reviewElement);
    });
  }
});

// Property Map Initialization Function
function initializePropertyMap() {
  try {
    // Initialize the map centered on Abuja, Nigeria
    const map = L.map("listingsMap").setView([9.0765, 7.3986], 12);

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    // Create custom home icon function
    const createHomeIcon = (category = "premium") => {
      const categoryClass = category === "luxury" ? "luxury" : "premium";
      return L.divIcon({
        className: "home-icon",
        html: `
          <div class="home-marker ${categoryClass}" role="button" tabindex="0" aria-label="View property">
            <div class="home-roof"></div>
            <div class="home-body">
              <div class="home-door"></div>
            </div>
          </div>
        `,
        iconSize: [48, 48],
        iconAnchor: [24, 48],
      });
    };

    // Create marker cluster group
    const markerClusterGroup = L.markerClusterGroup({
      maxClusterRadius: 80,
      iconCreateFunction: function (cluster) {
        const count = cluster.getChildCount();
        const size = count > 10 ? 50 : 44;
        return L.divIcon({
          html: `<div class="cluster-marker" style="width: ${size}px; height: ${size}px;">${count}</div>`,
          className: "custom-cluster",
          iconSize: [size, size],
        });
      },
    });

    // Add markers for each property from the main properties array
    properties.forEach((property) => {
      const marker = L.marker([property.lat, property.lng], {
        icon: createHomeIcon(property.category),
        title: property.title,
      });

      // Create popup
      const popupContent = `
        <div class="property-popup">
          <div class="property-popup-image"></div>
          <div class="property-popup-content">
            <h3>${property.title}</h3>
            <div class="price">${property.price}</div>
            <span style="display: inline-block; background: #f0f9ff; color: #0369a1; padding: 6px 12px; border-radius: 20px; font-size: 13px; font-weight: 600; margin-bottom: 15px;">${property.area}</span>
            <div class="details">
              <div class="detail-item">
                <div class="detail-value">${property.bedrooms}</div>
                <div class="detail-label">Beds</div>
              </div>
              <div class="detail-item">
                <div class="detail-value">${property.bathrooms}</div>
                <div class="detail-label">Baths</div>
              </div>
              <div class="detail-item">
                <div class="detail-value">${property.sqft}</div>
                <div class="detail-label">SQFT</div>
              </div>
            </div>
            <div class="property-popup-actions">
              <a href="#" onclick="alert('View details for: ${property.title}'); return false;">View Details</a>
            </div>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, {
        closeButton: true,
        className: "property-popup",
        maxWidth: 320,
      });

      marker.on("mouseover", function () {
        this.openPopup();
      });

      marker.on("mouseout", function () {
        setTimeout(() => {
          if (!this.getPopup().isOpen()) {
            this.closePopup();
          }
        }, 100);
      });

      markerClusterGroup.addLayer(marker);
    });

    map.addLayer(markerClusterGroup);

    // Fit bounds to show all properties
    if (properties.length > 0) {
      const bounds = L.latLngBounds(properties.map((p) => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [80, 80] });
    }

    // Setup map controls
    const locateBtn = document.getElementById("locateBtn");
    const resetViewBtn = document.getElementById("resetViewBtn");
    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");

    if (locateBtn) {
      locateBtn.addEventListener("click", function () {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(function (position) {
            const userLatLng = [
              position.coords.latitude,
              position.coords.longitude,
            ];
            map.setView(userLatLng, 15);
          });
        } else {
          alert("Geolocation is not supported by your browser");
        }
      });
    }

    if (resetViewBtn) {
      resetViewBtn.addEventListener("click", function () {
        if (properties.length > 0) {
          const bounds = L.latLngBounds(properties.map((p) => [p.lat, p.lng]));
          map.fitBounds(bounds, { padding: [80, 80] });
        }
      });
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", function () {
        map.zoomIn();
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", function () {
        map.zoomOut();
      });
    }

    // Hide loading indicator
    const mapLoading = document.getElementById("mapLoading");
    if (mapLoading) {
      setTimeout(() => {
        mapLoading.style.display = "none";
      }, 800);
    }
  } catch (error) {
    console.error("Map initialization error:", error);
    const mapError = document.getElementById("mapError");
    if (mapError) {
      mapError.style.display = "flex";
    }
  }
}
