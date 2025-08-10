/* JavaScript */
window.addEventListener('DOMContentLoaded', (event) => {
  console.log('Document ready');

  function showSpotlight(post) {
    const spotlightElement = document.querySelector('.spotlight');
    spotlightElement.innerHTML = `<h1>${post.title}</h1><p>${post.content}</p><div class='comments'>${post.comments.map(comment => `<div class='comment'>${comment}</div>`).join('')}</div>`;
  }

  async function fetchSpotlight() {
    try {
      const response = await fetch('/posts');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const post = await response.json();
      showSpotlight(post);
    } catch (error) {
      console.error('Error fetching spotlight:', error);
      document.querySelector('.error').textContent = 'Failed to load spotlight content.';
    }
  }

  fetchSpotlight();

  // Example WebSocket for real-time updates
  const socket = new WebSocket('ws://your-websocket-url');
  socket.addEventListener('message', function (event) {
    console.log('Message from server ', event.data);
  });
});