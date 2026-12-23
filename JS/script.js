// 8 product cards: [name, image file]
const items = [["Spicy Burger", "burger"], ["French Fry", "fries"], ["Pasta", "pasta"], ["Sandwich", "sandwich"], ["Cold Drinks", "drink"], ["Combo 1", "combo1"], ["Combo 2", "combo2"], ["Combo 3", "combo3"]];
document.getElementById("products").innerHTML = items.map(([name, img]) => `
  <div class="card">
    <a href="#" class="heart">♥</a>
    <img src="IMAGES/${img === "burger" ? "BURGER" : img}.png" alt="${name}">
    <span class="stars">★★★★☆</span>
    <h3>${name}</h3>
    <p>Get a 20% Discount On First Order</p>
    <span class="price">$10.90</span>
    <div class="actions"><a href="#" class="btn">👁</a><a href="#" class="btn">🛍 Add to Cart</a></div>
  </div>`).join("");

// Show a dashed box until an image is added
document.querySelectorAll("img").forEach(img => {
  const mark = () => img.classList.add("missing");
  if (img.complete && !img.naturalWidth) mark();
  img.onerror = mark;
});
