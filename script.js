document.addEventListener('DOMContentLoaded', function() {
  const gallery = document.getElementById('instafeed');
  for (let i = 0; i < 6; i++) {
    const img = document.createElement('img');
    img.src = `https://via.placeholder.com/150?text=Design+${i+1}`;
    gallery.appendChild(img);
  }
});