import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cart/CartContext";

const CheckoutPage = () => {
  const { cartItems, totalAmount, checkout } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onPlaceOrder = async () => {
    if (!address.trim()) {
      setError("Please enter a delivery address");
      return;
    }
    setError("");
    setSubmitting(true);
    const success = await checkout(address.trim());
    setSubmitting(false);
    if (!success) {
      setError("Unable to place order, please try again");
      return;
    }
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <Container sx={{ mt: 2 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Order Placed
        </Typography>
        <Typography sx={{ mb: 2 }}>
          Thank you! Your order is on its way to {address.trim()}.
        </Typography>
        <Button variant="contained" onClick={() => navigate("/")}>
          Continue Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 2 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Checkout
      </Typography>

      {cartItems.length === 0 ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        <>
          {cartItems.map((item) => (
            <Box
              key={item.productId}
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: 1,
                borderColor: "divider",
                py: 1,
              }}
            >
              <Box>
                <Typography variant="h6">{item.title}</Typography>
                <Typography variant="body2">
                  {item.quantity} x ${item.unitPrice}
                </Typography>
              </Box>
              <Typography>${item.quantity * item.unitPrice}</Typography>
            </Box>
          ))}

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
            <Typography variant="h6">Total: ${totalAmount}</Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
            <TextField
              label="Delivery Address"
              name="address"
              required
              fullWidth
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              error={!!error && !address.trim()}
            />
            <Button
              variant="contained"
              onClick={onPlaceOrder}
              disabled={submitting}
            >
              Place Order
            </Button>
            {error && <Typography sx={{ color: "red" }}>{error}</Typography>}
          </Box>
        </>
      )}
    </Container>
  );
};

export default CheckoutPage;
