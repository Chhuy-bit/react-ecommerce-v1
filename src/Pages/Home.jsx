import { useEffect, useState } from "react";
import Card from "../components/Card";
import axios from "axios";

function Home() {
  const [data, setData] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products?limit=8");
        console.log(res.data)
        setData(res.data)
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();

  }, []);
  return (
    <div className="font-jost">
      <div className="bg-[url('public/bg2.jpg')] bg-no-repeat bg-cover bg-center h-screen px-4 lg:px-40 flex flex-col justify-center ">
        <div>
          <p className="text-xl font-bold ">New Conllection</p>
          <h1 className="text-6xl lg:text-7xl font-bold mb-4">
            Luxury Without <br />
            Labels
          </h1>
          <p>Explore nwe-in product and best sellers</p>
          <button className="bg-primary text-white px-8 py-2 mt-4">
            View Conllection
          </button>
        </div>
      </div>
      <div className="my-20 max-w-[90%] lg:max-w-5xl mx-auto text-center">
        <h2 className="text-center text-3xl font-bold">Best Seller</h2>
        <p>Explore Our best seller products</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4 ">
          {
            data.map((item) => (
              <Card key={item.id} data={item} />
            ))
          }
        </div>
        <div className="mt-8">                                                                                                                                                                                                                                                    
          <button className="bg-transparent px-8 py-2 border border-primary hover:text-white hover:border-secondary  hover:bg-gray-400 transition-all">Explore More</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
