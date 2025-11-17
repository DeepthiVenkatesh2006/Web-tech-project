// File: feedback.js

document.addEventListener('DOMContentLoaded', () => {
    const feedbackForm = document.getElementById('feedback-form');
    const skipButton = document.getElementById('skip-button');
    const starRatingContainer = document.getElementById('star-rating');
    const transportChoiceContainer = document.getElementById('transport-choice');
    
    // --- State variables to hold user selection ---
    let currentRating = 0; 
    let selectedTransport = ''; 

    // --- Helper function for server-side logout ---
    const performLogout = async () => {
        try {
            const response = await fetch('/api/logout', { method: 'POST' });
            const data = await response.json();
            
            if (data.success) {
                // Final redirection to the login/root page
                window.location.href = data.redirect || '/';
            } else {
                alert(data.message || 'Logout failed. Please try again.');
            }
        } catch (error) {
            console.error('Logout failed:', error);
            alert('A network error occurred during logout.');
        }
    };

    // --- Star Rating Interactivity (Client-Side) ---
    if (starRatingContainer) {
        starRatingContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('star')) {
                const value = parseInt(e.target.dataset.value);
                currentRating = value; // Update state
                
                // Set 'selected' class for stars up to the clicked value (Gold color)
                document.querySelectorAll('.star').forEach(star => {
                    star.classList.toggle('selected', parseInt(star.dataset.value) <= value);
                });
            }
        });
    }

    // --- Transport Choice Interactivity (Client-Side) ---
    if (transportChoiceContainer) {
        transportChoiceContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.transport-btn');
            if (btn) {
                // Remove 'selected' from all other buttons
                document.querySelectorAll('.transport-btn').forEach(b => b.classList.remove('selected'));
                
                // Add 'selected' class to the clicked button (Green border)
                btn.classList.add('selected');
                selectedTransport = btn.dataset.transport; // Update state
            }
        });
    }

    // --- Submission Handler (Saves Data THEN Logs Out) ---
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const comments = document.getElementById('comments').value;

            // 1. Collect all feedback data
            const feedbackData = {
                rating: currentRating,
                transport: selectedTransport,
                comments: comments,
                timestamp: new Date().toISOString()
            };

            if (currentRating === 0 || selectedTransport === '') {
                // Add validation logic if needed
                alert('Please select a rating and transport choice before submitting.');
                return;
            }

            // 2. Send Feedback Data to the server
            try {
                const saveResponse = await fetch('/api/feedback', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(feedbackData)
                });

                const saveResult = await saveResponse.json();

                if (saveResult.success) {
                    alert('Feedback submitted successfully! Logging you out...');
                } else {
                    // Log the error but proceed with logout
                    console.error('Failed to save feedback:', saveResult.message);
                    alert('Failed to save feedback to the database. Proceeding with logout.');
                }
            } catch (error) {
                console.error('Network error during feedback submission:', error);
                alert('A network error occurred during submission. Proceeding with logout.');
            }

            // 3. Initiate Logout sequence regardless of submission success
            performLogout();
        });
    }

    // --- Skip Button Handler (Triggers immediate logout) ---
    if (skipButton) {
        skipButton.addEventListener('click', () => {
            alert('Skipping feedback. Logging you out...');
            performLogout();
        });
    }
});