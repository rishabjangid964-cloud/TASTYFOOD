// 8 product cards: [name, image file]
const items = [["Spicy Burger", "burger",149], ["French Fry", "fries",79], ["Pasta", "pasta",129], ["Sandwich", "sandwich",99], ["Cold Drinks", "drink",49], ["Combo 1", "combo1",199], ["Combo 2", "combo2",249], ["Combo 3", "combo3",299]];
document.getElementById("products").innerHTML = items.map(([name, img,price]) => `
  <div class="card">
    <a href="#" class="heart">♡</a>
    <img src="IMAGES/${img === "burger" ? "BURGER" : img}.png" alt="${name}">
    <span class="stars">★★★★☆</span>
    <h3>${name}</h3>
    <p>Get a 20% Discount On First Order</p>
    <span class="price">₹${price}</span>
    <div class="actions"><a href="#" class="btn">👁</a><a href="#" class="btn">🛍 Add to Cart</a></div>
  </div>`).join("");

// Show a dashed box until an image is added
document.querySelectorAll("img").forEach(img => {
  const mark = () => img.classList.add("missing");
  if (img.complete && !img.naturalWidth) mark();
  img.onerror = mark;
});
