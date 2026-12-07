import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import CircularProgress from "@mui/material/CircularProgress";
import Button from "@mui/material/Button";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../constants/baseURL";
import { useAuth } from "../context/Auth/AuthContext";
import type { Order } from "../typs/Order";

const MyOrdersPage = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    const fetchOrders = async () => {
      try {
        const response = await fetch(`${BASE_URL}/user/my-orders`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) {
          const details = await response.text();
          console.error("Fetch orders failed:", response.status, details);
          setError(`Failed to fetch orders (status ${response.status})`);
          return;
        }
        const data = await response.json();
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Fetch orders error:", err);
        setError("An error occurred while fetching orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [token]);

  return (
    <Container sx={{ mt: 2 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        My Orders
      </Typography>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Typography sx={{ color: "red" }}>{error}</Typography>
      ) : orders.length === 0 ? (
        <Box>
          <Typography sx={{ mb: 2 }}>You have no orders yet.</Typography>
          <Button variant="contained" onClick={() => navigate("/")}>
            Start Shopping
          </Button>
        </Box>
      ) : (
        orders.map((order) => {
          const itemCount = order.orderItems.reduce(
            (sum, item) => sum + item.quantity,
            0
          );
          return (
            <Accordion key={order._id} sx={{ mb: 1 }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%",
                    gap: 2,
                    pr: 2,
                  }}
                >
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Delivery Address
                    </Typography>
                    <Typography variant="h6">{order.address}</Typography>
                  </Box>
                  <Box sx={{ display: "flex", gap: 4 }}>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Items
                      </Typography>
                      <Typography variant="h6">{itemCount}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Total
                      </Typography>
                      <Typography variant="h6">${order.totalPrice}</Typography>
                    </Box>
                  </Box>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                {order.orderItems.map((item, index) => (
                  <Box
                    key={index}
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
                      <Typography>{item.productTitle}</Typography>
                      <Typography variant="body2">
                        {item.quantity} x ${item.uniprice}
                      </Typography>
                    </Box>
                    <Typography>${item.quantity * item.uniprice}</Typography>
                  </Box>
                ))}
              </AccordionDetails>
            </Accordion>
          );
        })
      )}
    </Container>
  );
};

export default MyOrdersPage;
