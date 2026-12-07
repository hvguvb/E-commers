import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cart/CartContext";

const CartPage = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    totalAmount,
    updateItemInCart,
    removeItemFromCart,
    clearCart,
  } = useCart();

  return (
    <Container sx={{ mt: 2 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        My Cart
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
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <img
                  src={item.image}
                  alt={item.title}
                  width={80}
                  height={80}
                  style={{ objectFit: "cover" }}
                />
                <Box>
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography variant="body2">
                    {item.quantity} x ${item.unitPrice}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{ minWidth: 32 }}
                    disabled={item.quantity <= 1}
                    onClick={() =>
                      updateItemInCart(item.productId, item.quantity - 1)
                    }
                  >
                    -
                  </Button>
                  <Typography sx={{ minWidth: 24, textAlign: "center" }}>
                    {item.quantity}
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{ minWidth: 32 }}
                    onClick={() =>
                      updateItemInCart(item.productId, item.quantity + 1)
                    }
                  >
                    +
                  </Button>
                </Box>
                <Typography sx={{ minWidth: 60, textAlign: "right" }}>
                  ${item.quantity * item.unitPrice}
                </Typography>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => removeItemFromCart(item.productId)}
                >
                  Remove
                </Button>
              </Box>
            </Box>
          ))}

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mt: 2,
            }}
          >
            <Button variant="contained" color="error" onClick={clearCart}>
              Clear Cart
            </Button>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography variant="h6">Total: ${totalAmount}</Typography>
              <Button
                variant="contained"
                disabled={cartItems.length === 0}
                onClick={() => navigate("/checkout")}
              >
                Checkout
              </Button>
            </Box>
          </Box>
        </>
      )}
    </Container>
  );
};

export default CartPage;
