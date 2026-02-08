import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const getCart = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/api/${API_PATH}/cart`);
        setCart(response.data.data);
      } catch (error) {
        console.log(error.response);
      }
    };
    getCart();
  }, []);

  //更新購物車
  const updateCart = async (cartId, product_id, qty = 1) => {
    try {
      const data = {
        product_id: product_id,
        qty,
      };
      const response = await axios.put(
        `${BASE_URL}/api/${API_PATH}/cart/${cartId}`,
        { data },
      );

      const getCart = async () => {
        try {
          const response = await axios.get(`${BASE_URL}/api/${API_PATH}/cart`);
          setCart(response.data.data);
        } catch (error) {
          console.log(error.response);
        }
      };
      getCart();
    } catch (error) {
      console.log(error.response);
    }
  };

  //刪除購物車單一商品
  const delSingleCart = async (cartId) => {
    try {
      const response = await axios.delete(
        `${BASE_URL}/api/${API_PATH}/cart/${cartId}`,
      );

      const getCart = async () => {
        try {
          const response = await axios.get(`${BASE_URL}/api/${API_PATH}/cart`);
          setCart(response.data.data);
        } catch (error) {
          console.log(error.response);
        }
      };
      getCart();
    } catch (error) {
      console.log(error.response);
    }
  };

  return (
    <>
      <h1 className="text-center fw-bold mt-5">Cart</h1>
      {!cart?.carts || cart.carts.length === 0 ? (
        <div
          className="container d-flex flex-column justify-content-center align-items-center"
          style={{ height: "60vh" }}
        >
          <p>Your cart is currently empty.</p>
          <Link to="/product" className="btn btn-primary px-4">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="container">
          <table className="table table-hover my-5">
            <thead>
              <tr className="text-center">
                <th scope="col">商品圖片</th>
                <th scope="col">商品名稱</th>
                <th scope="col">數量</th>
                <th scope="col">單價</th>
                <th scope="col">刪除</th>
              </tr>
            </thead>
            <tbody>
              {cart?.carts?.map((cartItem) => (
                <tr className="align-middle" key={cartItem.id}>
                  {/* 圖片 */}
                  <td className="fixed" style={{ width: "120px" }}>
                    <img
                      src={cartItem.product.imageUrl}
                      alt={cartItem.product.title}
                      className="img-fluid"
                    />
                  </td>

                  {/* 商品名稱 */}
                  <td className="product-name">{cartItem.product.title}</td>

                  {/* 數量 */}
                  <td className="fixed" style={{ width: "200px" }}>
                    <div className="btn-group" role="group">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          updateCart(
                            cartItem.id,
                            cartItem.product_id,
                            Math.max(cartItem.qty - 1, 1),
                          )
                        }
                      >
                        −
                      </button>
                      <input
                        type="text"
                        className="form-control form-control-sm text-center quantity-input"
                        value={cartItem.qty}
                        onChange={(e) =>
                          updateCart(
                            cartItem.id,
                            cartItem.product_id,
                            Number(e.target.value),
                          )
                        }
                      />
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          updateCart(
                            cartItem.id,
                            cartItem.product_id,
                            cartItem.qty + 1,
                          )
                        }
                      >
                        +
                      </button>
                    </div>
                  </td>

                  {/* 單價 */}
                  <td className="fixed" style={{ width: "200px" }}>
                    NT$ {cartItem.product.price.toLocaleString()}
                  </td>

                  {/* 刪除 */}
                  <td className="fixed" style={{ width: "200px" }}>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => delSingleCart(cartItem.id)}
                    >
                      <i className="bi bi-trash3"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td className="text-end" colSpan="5">
                  總計 NT$ {(cart?.final_total || 0).toLocaleString()}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </>
  );
}

export default Cart;
