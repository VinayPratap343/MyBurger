function orderBurger(name, price) {
  const orderWin = window.open('', 'Order Details', 'width=400,height=400');
  orderWin.document.write(`
    <div style="text-align:center; font-family:Poppins,Arial; padding:20px;">
      <h2 style="color:#ff4d4d;">Order Details</h2>
      <p><strong>Burger:</strong> ${name}</p>
      <p><strong>Price:</strong> $${price.toFixed(2)}</p>
      <button style="background:#ff4d4d;color:white;border:none;padding:10px 20px;border-radius:8px;cursor:pointer;" onclick="confirmOrder()">Confirm Order</button>

      <script>
        function confirmOrder() {
          const msgWin = window.open('', 'Wait Message', 'width=300,height=200');
          msgWin.document.write('<h2 style="color:green; text-align:center;">✅ Please wait for your order!</h2>');
        }
      <\/script>
    </div>
  `);
}
