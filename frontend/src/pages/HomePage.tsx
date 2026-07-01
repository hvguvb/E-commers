import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import ProductCard from "../components/ProductCard"

const HomePage = () => {
  return (
    <Container sx={{ mt: 2 }}>
      <Grid container spacing={2}>
        <Grid size={{ md: 4 }}>
          <ProductCard />
        </Grid>
        <Grid size={{ md: 4 }}>
          <ProductCard />
        </Grid>
        <Grid size={{md: 4 }}>
          <ProductCard />
        </Grid>
      </Grid>
    </Container>
  )
}

export default HomePage