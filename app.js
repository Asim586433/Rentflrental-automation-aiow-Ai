document.getElementById('listingForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Show AI Processing Overlay
    const overlay = document.getElementById('loadingOverlay');
    const loadingText = document.getElementById('loadingText');
    overlay.style.display = 'flex';
    
    // Simulate AI Work Steps
    const steps = [
        "Analyzing Property Address...",
        "Connecting to Zillow for Enrichment...",
        "OpenAI generating professional copy...",
        "Saving to Secure Vault...",
        "Success! Listing ready for review."
    ];

    for (let i = 0; i < steps.length; i++) {
        loadingText.textContent = steps[i];
        await new Promise(r => setTimeout(r, 1000));
    }

    // Capture Data
    const propertyData = {
        id: Date.now(),
        address: document.getElementById('address').value,
        rent: document.getElementById('rent').value,
        deposit: document.getElementById('deposit').value,
        available: document.getElementById('available').value,
        type: document.getElementById('type').value,
        bedrooms: document.getElementById('bedrooms').value,
        bathrooms: document.getElementById('bathrooms').value,
        description: document.getElementById('description').value,
        ownerName: document.getElementById('ownerName').value,
        ownerEmail: document.getElementById('ownerEmail').value,
        status: 'Pending',
        aiDescription: generateMockAIDescription(document.getElementById('address').value, document.getElementById('bedrooms').value, document.getElementById('bathrooms').value),
        sqft: 1500 + Math.floor(Math.random() * 500),
        leadCount: 0,
        dateSubmitted: new Date().toLocaleDateString()
    };

    // Save to LocalStorage
    const listings = JSON.parse(localStorage.getItem('listings') || '[]');
    listings.push(propertyData);
    localStorage.setItem('listings', JSON.stringify(listings));

    // Redirect to Admin after a short delay
    setTimeout(() => {
        window.location.href = 'admin.html';
    }, 500);
});

function generateMockAIDescription(address, beds, baths) {
    const intros = [
        "Welcome to your dream home at " + address + "!",
        "Stunning rental opportunity in a prime location!",
        "Discover comfort and luxury at this updated " + beds + "BR home."
    ];
    const bodies = [
        "This beautifully maintained property features " + baths + " bathrooms and an open-concept layout perfect for modern living.",
        "Boasting " + beds + " spacious bedrooms and high-end finishes, this home is rare find in " + address.split(',')[1].trim() + ".",
        "Enjoy the perfect blend of style and convenience with easy access to local parks, schools, and boutique shopping."
    ];
    const closings = [
        "Professional management and 24/7 support. Apply today!",
        "This listing won't last long. Schedule your private showing now.",
        "Available starting soon. Your new chapter starts here."
    ];

    return `${intros[Math.floor(Math.random() * intros.length)]} ${bodies[Math.floor(Math.random() * bodies.length)]} ${closings[Math.floor(Math.random() * closings.length)]}`;
}
