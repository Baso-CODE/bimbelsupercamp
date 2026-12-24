import React, { useEffect, useState } from "react";
import Tabs from "./Tabs";
import Tab from "./Tab";
import "./Tab.css";
import { Link } from "react-router-dom";


const ListkotaLps = () => {
  const [kota, setKota] = useState([]);

  useEffect(() => {
    fetch("https://apilps.edusmart-indonesia.com/kota")
      .then((res) => res.json())
      .then((data) => {
        setKota(data.data);
      });
  }, []);

  return (
    <div className="container-all-tab-lps">
      <h2 className="title-jangkauan-daerah was-h1">Jangkauan Seluruh Indonesia</h2>
        <Tab title="WILAYAH">
          <div className="parent-list-kota-lps">
            {kota.map((item, index) => (
              <Link
                // to={`/les-privat-di-kota/${item.kota.toLowerCase()}?data=${
                //   item.id
                // }`}
                className="btn-kota"
                key={index}
                onClick={() => {
                  window.location.href = `/bimbel-privat-supercamp-utbk-snbt/${item.slug}`;
                }}
              >
                {item.kota}
              </Link>
            ))}
          </div>
        </Tab>
    </div>
  );
};

export default ListkotaLps;
