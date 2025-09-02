import React, { useEffect, useState } from "react";
import Layout from "../../components/shared/Layout/Layout";
import API from "../../services/API";
import moment from "moment";

const Hospitals = () => {
  const [data, setData] = useState([]);
  const [sortField, setSortField] = useState("hospitalName"); // Default sort field
  const [sortOrder, setSortOrder] = useState("asc"); // Default sort order

  // Fetch hospital records
  const getDonars = async () => {
    try {
      const { data } = await API.get("/inventory/get-hospitals");
      if (data?.success) {
        setData(data?.hospitals);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDonars();
  }, []);

  // Sorting function
  const sortData = (field) => {
    const order = sortField === field && sortOrder === "asc" ? "desc" : "asc";
    setSortField(field);
    setSortOrder(order);

    const sortedData = [...data].sort((a, b) => {
      if (field === "bloodQuantity") {
        return order === "asc" ? a.bloodQuantity - b.bloodQuantity : b.bloodQuantity - a.bloodQuantity;
      }
      if (a[field] < b[field]) return order === "asc" ? -1 : 1;
      if (a[field] > b[field]) return order === "asc" ? 1 : -1;
      return 0;
    });

    setData(sortedData);
  };

  // Button click handler for sorting by blood quantity
  const handleSortByBloodQuantity = () => {
    sortData("bloodQuantity");
  };

  return (
    <Layout>
      <button onClick={handleSortByBloodQuantity} className="btn btn-primary mb-3">
        Sort by Blood Quantity
      </button>
      <table className="table">
        <thead>
          <tr>
            <th onClick={() => sortData("hospitalName")} style={{ cursor: "pointer" }}>
              Name
            </th>
            <th onClick={() => sortData("email")} style={{ cursor: "pointer" }}>
              Email
            </th>
            <th onClick={() => sortData("phone")} style={{ cursor: "pointer" }}>
              Phone
            </th>
            <th onClick={() => sortData("address")} style={{ cursor: "pointer" }}>
              Address
            </th>
            <th onClick={() => sortData("createdAt")} style={{ cursor: "pointer" }}>
              Date
            </th>
            <th onClick={() => sortData("bloodQuantity")} style={{ cursor: "pointer" }}>
              Blood Quantity
            </th>
          </tr>
        </thead>
        <tbody>
          {data?.map((record) => (
            <tr key={record._id}>
              <td>{record.hospitalName}</td>
              <td>{record.email}</td>
              <td>{record.phone}</td>
              <td>{record.address}</td>
              <td>{moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}</td>
              <td>{record.bloodQuantity}</td> {/* Display blood quantity */}
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
};

export default Hospitals;
