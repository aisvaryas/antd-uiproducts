import React from 'react';
import { Card, Space } from 'antd';
const Pcard = ({code,price,qty}) => (
  <Space vertical size={16}>
    <Card title="Product"   style={{ width: 300 }}>
      <p> Code:{code}</p>
       <p>Price: {price}</p>
      <p>Qty: {qty}</p>
    </Card>
  </Space>
);
export default Pcard;