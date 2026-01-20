import { useSearchParams } from "react-router-dom";
import Header from "../Components/Header";

function Products() {
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");
  const price = searchParams.get("price");

  return (
    <>
    <Header />
    <div className="prod">
      <p>Category: {category}</p>
      <p>Price: {price}</p>
      </div>
    </>
  );
}

export default Products;
