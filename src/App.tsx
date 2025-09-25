import React, { useEffect, useState } from 'react';
import './App.css';
import InvoiceTable from './components/Table/Table';
import { InvoiceModel } from './Models/InvoiceModel';
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

function App() {

  const [invoices, setInvoices] = useState<InvoiceModel[]>([]);

  useEffect(() => {
    api
      .get("/api/teste")
      .then((response) => {
        console.log(response.data);
        setInvoices(response.data);
      })
      .catch((err) => {
        console.error("ops! ocorreu um erro" + err);
      });
  }, []);

  return InvoiceTable(invoices);
}

export default App;