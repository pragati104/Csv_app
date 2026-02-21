import { Button, DatePicker, Form, Input, Modal, Select } from "antd";
import moment from "moment";
import React, { useState } from "react";
import { CSVLink } from "react-csv";

const App = () => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [form] = Form.useForm();

  const createReacord = (values) => {
    values.date = moment(values.date).toDate();
    setData([...data, values]);
    handleClose();
  };

  const handleClose = () => {
    setOpen(false);
    form.resetFields();
  };

  return (
    <div className="bg-gray-200 min-h-screen py-12 space-y-8">
      <h1 className="text-4xl font-bold text-center">CSV Example</h1>
      <div className="bg-white rounded-lg p-4 w-9/12 mx-auto  flex items-center gap-5">
        <button
          onClick={() => setOpen(true)}
          className="bg-indigo-600 text-white font-medium px-12 py-3 rounded "
        >
          New record
        </button>
        <CSVLink data={data}>
          <button className="bg-rose-600 text-white font-medium px-12 py-3 rounded ">
            Export to CSV
          </button>
        </CSVLink>
      </div>
      <div className="bg-white rounded-lg p-4 w-9/12 mx-auto">
        <table className="w-full ">
          <thead>
            <tr className="text-left bg-rose-500 text-white">
              <th className="pl-4 py-3">Customer's Name</th>
              <th>Mobile No.</th>
              <th>Email</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr
                className="text-left bg-white border-b border-b-gray-200 text-black/50"
                key={index}
              >
                <td className="py-3">{item.customerName}</td>
                <td>{item.mobile}</td>
                <td>{item.email}</td>
                <td>{item.product}</td>
                <td>{item.amount}</td>
                <td>{item.status}</td>
                <td>{moment(item.date).format("MMM DD YYYY, hh:mm A")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal open={open} footer={null} onCancel={handleClose}>
        <Form layout="vertical" onFinish={createReacord} form={form}>
          <Form.Item
            label="Customer's Name"
            name="customerName"
            rules={[{ required: true }]}
          >
            <Input size="large" placeholder="Enter Customer's Name" />
          </Form.Item>
          <Form.Item
            label="Mobile"
            name="mobile"
            rules={[{ required: true, type: "string" }]}
          >
            <Input size="large" placeholder="Mobile No." />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input size="large" placeholder="Enter Email" />
          </Form.Item>
          <Form.Item
            label="Product"
            name="product"
            rules={[{ required: true }]}
          >
            <Input size="large" placeholder="Enter Product Name" />
          </Form.Item>
          <Form.Item label="Amount" name="amount" rules={[{ required: true }]}>
            <Input size="large" placeholder="Enter Amount" />
          </Form.Item>
          <Form.Item label="Status" name="status" rules={[{ required: true }]}>
            <Select size="large" placeholder="Status" className="w-full!">
              <Select.Option value="cold">Cold</Select.Option>
              <Select.Option value="hot">Hot</Select.Option>
              <Select.Option value="closed">Closed</Select.Option>{" "}
            </Select>
          </Form.Item>
          <Form.Item label="Date" name="date" rules={[{ required: true }]}>
            <DatePicker size="large" className="w-full!" />
          </Form.Item>
          <Form.Item>
            <Button htmlType="submit" type="primary" size="large">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default App;
