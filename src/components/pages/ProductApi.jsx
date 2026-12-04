
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function ProductApi() {

    const [res, setProduct] = useState([]);

    const getproduct = () => {
        axios.get("https://www.iamtiksha.com/apis/store/public/api/v1/products?")
            .then((response) => {
                let product = response.data.data;
                console.log(product);
                setProduct(product);
            })
            .catch((error) => {
                console.log("API Error:", error);
            });
    };

    useEffect(() => {
        getproduct();
    }, []);

    return (
        <section className="py-10">

            <h1 className="text-center font-bold text-4xl">
                Our Products
            </h1>

            <div className="max-w-[1320px] mx-auto mt-5 grid grid-cols-[20%_auto] gap-5">

                <aside>
                    {/* Categories */}
                </aside>

                <article className="grid grid-cols-3 gap-5">
                   {
                    res.length > 0 ? 
                    (
                        res.map((obj) => (
                            <ProductCard key={obj.id} data={obj} />
                        ))
                    ) 
                    : 
                    (
                        <p>Product Not Found</p>
                    )
                    }
                </article>

            </div>

        </section>
     
    );
}


function ProductCard({ data }) {

    return (
        <Link to={`/product-detail/${data.id}`}>
       
        <div className="shadow-lg border p-3">

            <img
                src={data.images?.[0]?.path}
                alt={data.name}
                className="w-full h-64 object-cover"
            />

            <div className="mt-3">

                <h3 className="font-semibold text-gray-900">
                    {data.name}
                </h3>

                <p className="text-sm text-gray-500">
                    {data.description}
                </p>

                <p className="font-bold mt-2">
                    Rs. {data.sale_price || data.regular_price}
                </p>

            </div>

        </div>
         </Link>
    );
}
