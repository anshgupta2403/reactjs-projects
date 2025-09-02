import { useEffect, useState } from "react"
import './styles.css'

export default function LoadMoreData(){

    const[loading, setLoading] = useState(false);
    const[products, setProducts] = useState([]);
    const[count, setCount] = useState(0);
    const disabledButton = products.length >= 100;

    async function fetchProducts(){
        try {
            setLoading(true);
            const response = await fetch (`https://dummyjson.com/products?limit=20&skip=${count * 20}`)
            const result = await response.json();

            if(result && result.products && result.products.length){
                setProducts((prevData) => [...prevData, ...result.products]);
                setLoading(false);
            }
            console.log(result);
        } catch (e) {
            console.log(e);
            setLoading(false);
        }
    }
    useEffect(() => {
        fetchProducts();
    },[count])

    if(loading){
        return <div>Loading data! Please wait</div>
    }

    return <div className="container">
        <div className="product-container">
            {
                products && products.length ? 
                products.map(item => <div key={item.id} className="product">
                    <img src={item.thumbnail} alt={item.title} />
                    <p>{item.title}</p>
                </div>)
                : null
            }
        </div>
        <div>
            <button disabled={disabledButton} className="button-container" onClick={() => setCount(count + 1)}>
                Load More Products
            </button>
            {
                disabledButton ? <p>You have reached to 100 products</p> : null
            }
        </div>
    </div>
}