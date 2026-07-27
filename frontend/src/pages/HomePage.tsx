import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import ProductCard from "../components/ProductCard"
import { useEffect, useState } from "react"
import type { product } from "../typs/product"
import { BASE_URL } from "../constants/baseURL"
import Box from "@mui/material/Box"

const HomePage = () => {
  const [products, setProducts] = useState<product[]>([])
  const [error, setError] = useState(false)
  useEffect(()=>{
    const fetchData = async ()=>{
      try{
        const Response = await fetch(`${BASE_URL}/product`)
      const data = await Response.json()
      setProducts(data)
    } catch{
      setError(true)
    }
    
    }
    fetchData()
  },[])

  if(error){
    return <Box>Somthing went wrong , please try again!</Box>
  }
  return (
    <Container sx={{ mt: 2 }}>
      <Grid container spacing={2}>
        {products.map((p)=>(
           <Grid  size={{ md: 4 }}>
          <ProductCard {...p} />
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default HomePage