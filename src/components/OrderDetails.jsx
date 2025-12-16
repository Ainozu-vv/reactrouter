import React from 'react'
import { useParams } from 'react-router-dom';

const OrderDetails = () => {
    ///order/:orderId/user/:userId
    const { orderId, userId } = useParams();
  return (
    <div>
        <h2>Order Details</h2>
        <p>Order ID: {orderId}</p>
        <p>User ID: {userId}</p>
    </div>
  )
}

export default OrderDetails