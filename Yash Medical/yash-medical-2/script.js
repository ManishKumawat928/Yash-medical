document.getElementById('orderForm').addEventListener('submit', function(e){
  e.preventDefault();
  document.getElementById('successMsg').textContent = "✅ Your order has been placed successfully!";
  this.reset();
});
