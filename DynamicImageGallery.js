const images = [
  "images/mars.jpg",
  "images/saturn.jpg",
  "images/earth.jpg"
];
images.forEach(url => {
  const img = document.createElement("img");
  img.src = url;
  document.body.appendChild(img);
});
