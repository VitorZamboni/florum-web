import { Carousel } from "@/components/carousel";
import { ProductCart } from "@/components/product-cart";
import { ConfirmPopover } from "@/components/confirm-popover";
import { CartContext } from "@/contexts/CartContext";
import { useContext } from "react";
import './style.css'
import '@/components/layout/style.css'
import { useCartPage } from "./use-cart-page";
import { hasFreeShipping } from "@/utils/price";

export function CartPage() {
    const { cart, productsCartCount, productTotal, discount, total } = useContext(CartContext);
    const { products, handleKeepBuying, handleCompletePurchase, handleClearCart } = useCartPage();
    const title = "Você também vai gostar";

    return (
        <>
            <div className='cart'>
                <div className='cart-products card'>
                    <div className='products'>
                        {
                            cart.cartItems.length > 0 ?
                                cart.cartItems.map((item) => (
                                    <ProductCart key={item.id} {...item} />
                                ))
                            :
                                <div>
                                    Nenhum produto no carrinho
                                </div>
                        }
                        
                    </div>
                </div>

                <div className='infos '>
                    <div className="details card">
                        <div className='details-row'>
                            <span className='details-name'>Produtos ({productsCartCount})</span>
                            <span className='details-value'>R$ {productTotal.toFixed(2)}</span>
                        </div>
                        <div className='details-row'>
                            <span className='details-name'>Frete</span>
                            <span className='details-value'>{hasFreeShipping(total) ? 'Grátis' : 'Calculado na finalização'}</span>
                        </div>
                        <div className='details-row'>
                            <span className='details-name'>Descontos</span>
                            <span className='details-value'>- R$ {discount.toFixed(2)}</span>
                        </div>
                        <div className='details-row details-total'>
                            <span>Total</span>
                            <span>R$ {total.toFixed(2)}</span>
                        </div>
                    </div>

                    <div>
                        <button className='button finish' onClick={() => handleCompletePurchase()}>Finalizar Compra</button>
                        <button className='button continue' onClick={() => handleKeepBuying()}>Continuar Comprando</button>
                        {cart.cartItems.length > 0 && (
                            <ConfirmPopover message="Esvaziar o carrinho?" onConfirm={handleClearCart}>
                                <button className='button continue'>Esvaziar carrinho</button>
                            </ConfirmPopover>
                        )}
                    </div>
                </div>
            </div>


            <div className='container container-home'>
                <Carousel products={products} title={title} />
            </div>
        </>

    );
}
