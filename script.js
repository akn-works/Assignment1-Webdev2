document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. SELECTING ELEMENTS ---
    // We grab all the HTML elements we need to interact with using their IDs.
    const eventForm = document.getElementById('eventForm');
    const eventsContainer = document.getElementById('eventsContainer');
    const clearBtn = document.getElementById('clearBtn');
    const addSampleBtn = document.getElementById('addSampleBtn');
    const keyPressDisplay = document.getElementById('keyPressDisplay');

    // --- 2. FUNCTION: CREATE AN EVENT CARD ---
    // This function takes an object (data) and creates the HTML for a single card.
    function createEventCard(data) {
        // Create the main card div
        const card = document.createElement('div');
        card.classList.add('event-card'); // Matches our CSS class

        // We use Template Literals (backticks `) to insert the variables easily.
        // Notice the "delete-btn" class we added for the 'X' button.
        card.innerHTML = `
            <button class="delete-btn" title="Delete Event">×</button>
            <h3>${data.title}</h3>
            <div>
                <span class="category">${data.category}</span>
            </div>
            <p class="date">📅 ${data.date}</p>
            <p>${data.description}</p>
        `;

        // Add the delete functionality to THIS specific card's button immediately
        const deleteButton = card.querySelector('.delete-btn');
        deleteButton.addEventListener('click', () => {
            // Confirm before deleting (optional but good UX)
            if(confirm('Are you sure you want to delete this event?')) {
                card.remove(); // Removes this specific card from the DOM
                checkEmptyState(); // Check if we need to show the "No events" message
            }
        });

        // Add the new card to the container
        eventsContainer.appendChild(card);
        
        // Hide the "No events" message since we just added one
        checkEmptyState();
    }

    // --- 3. FUNCTION: HANDLE FORM SUBMISSION ---
    eventForm.addEventListener('submit', (e) => {
        e.preventDefault(); // STOP the page from reloading (default form behavior)

        // Get values from the inputs
        const title = document.getElementById('eventTitle').value;
        const date = document.getElementById('eventDate').value;
        const category = document.getElementById('eventCategory').value;
        const description = document.getElementById('eventDescription').value;

        // Validation: Ensure fields aren't empty (basic check)
        if (title.trim() === '' || date === '') {
            alert('Please fill in the title and date.');
            return;
        }

        // Call our function to create the card
        createEventCard({
            title: title,
            date: date,
            category: category,
            description: description
        });

        // Clear the form inputs so it's ready for the next event
        eventForm.reset();
    });

    // --- 4. FUNCTION: CLEAR ALL EVENTS ---
    clearBtn.addEventListener('click', () => {
        // .innerHTML = '' is a fast way to empty a container
        eventsContainer.innerHTML = '';
        checkEmptyState(); // Show the empty message again
    });

    // --- 5. FUNCTION: ADD SAMPLE EVENTS ---
    addSampleBtn.addEventListener('click', () => {
        // A list of fake data to populate quickly
        const samples = [
            { title: 'Tech Conference 2026', date: '20-02-2026', category: 'Conference', description: 'Annual tech meetup in KRMU.' },
            { title: 'JS Workshop', date: '15-03-2026', category: 'Workshop', description: 'Taking first step to JavaScript mastery.' }
        ];

        // Loop through the samples and create a card for each
        samples.forEach(sample => {
            createEventCard(sample);
        });
    });

    // --- 6. HELPER: CHECK EMPTY STATE ---
    function checkEmptyState() {
        // If the container has no children (cards), show the message
        if (eventsContainer.children.length === 0) {
            eventsContainer.innerHTML = `<p class="empty-message">No events yet. Add your first event!</p>`;
        } else {
            // If there is an "empty message" currently showing but we have events, remove it
            const emptyMsg = eventsContainer.querySelector('.empty-message');
            if (emptyMsg && eventsContainer.children.length > 1) {
                emptyMsg.remove();
            }
        }
    }

    // --- 7. DOM DEMO: KEY PRESS TRACKER ---
    // This listens for ANY key press on the entire document (webpage)
    document.addEventListener('keydown', (e) => {
        // e.key holds the name of the key pressed (e.g., "Shift", "Enter", "a")
        keyPressDisplay.textContent = e.key;
        
        // Add a temporary highlight effect (optional flair)
        keyPressDisplay.style.color = 'red';
        setTimeout(() => {
            keyPressDisplay.style.color = ''; // Reset color after 300ms
        }, 300);
    });

});