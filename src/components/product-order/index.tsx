import "./style.css";
import "@/components/layout/style.css";
import type { OrderItemsResponse } from "@/commons/order";
import { useNavigate } from "react-router-dom";

interface ProductOrderProps {
    item: OrderItemsResponse;
}

export function ProductOrder({ item }: ProductOrderProps) {
    const navigate = useNavigate();

    return (
        <div className="product-order">
            <div className="image-order clickable" onClick={() => navigate(`/product/${item.product.id}`)}>
                <img src={item.product.mainImageUrl} alt={item.product.name} />
            </div>

            <div className="infos-order">
                <span className="name clickable" onClick={() => navigate(`/product/${item.product.id}`)}>
                    {item.product.name}
                </span>
                <div className="infos-product-order">
                    <span className="product-order-title">Quantidade: </span>
                    <span>{item.quantity}</span>
                </div>
                <div className="infos-product-order">
                    <span className="product-order-title">Preço por produto: </span>
                    <span>R$ {item.price.toFixed(2)}</span>
                </div>
                <div className="infos-product-order">
                    <span className="product-order-title">Preço total: </span>
                    <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
}
