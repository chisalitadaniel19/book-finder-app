document.getElementById('search-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const searchInput = document.getElementById('search-input').value.trim();
    const booksContainer = document.getElementById('books-container');
    
    if (!searchInput) return;

    try {
        // Show loading state
        booksContainer.innerHTML = '';
        const loadingMessage = document.createElement('p');
        loadingMessage.textContent = 'Searching for books...';
        booksContainer.appendChild(loadingMessage);
        
        // Fetch data from Open Library API
        const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(searchInput)}`);
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        
        if (data.docs.length === 0) {
            const noResultsMessage = document.createElement('p');
            noResultsMessage.textContent = 'No books found. Try a different search term.';
            booksContainer.innerHTML = '';
            booksContainer.appendChild(noResultsMessage);
            return;
        }

        // Clear previous results
        booksContainer.innerHTML = '';

        // Display results
        data.docs.slice(0, 12).forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';

            const coverImage = document.createElement('img');
            coverImage.className = 'book-cover';
            coverImage.src = book.cover_i 
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : 'https://via.placeholder.com/200x300?text=No+Cover';
            coverImage.alt = book.title;

            const titleElement = document.createElement('h3');
            titleElement.className = 'book-title';
            titleElement.textContent = book.title;

            const authorElement = document.createElement('p');
            authorElement.className = 'book-author';
            authorElement.textContent = book.author_name ? book.author_name[0] : 'Unknown Author';

            // Add loading event for images
            coverImage.addEventListener('load', () => {
                coverImage.classList.add('loaded');
            });

            coverImage.addEventListener('error', () => {
                coverImage.src = 'https://via.placeholder.com/200x300?text=No+Cover';
            });

            // Append elements to book card
            bookCard.appendChild(coverImage);
            bookCard.appendChild(titleElement);
            bookCard.appendChild(authorElement);

            // Append book card to container
            booksContainer.appendChild(bookCard);
        });

    } catch (error) {
        console.error('Error fetching books:', error);
        booksContainer.innerHTML = '';
        const errorMessage = document.createElement('p');
        errorMessage.textContent = 'Sorry, something went wrong. Please try again later.';
        booksContainer.appendChild(errorMessage);
    }
});