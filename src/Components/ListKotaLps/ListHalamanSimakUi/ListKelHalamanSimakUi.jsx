import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ListKelHalamanSimakUi = () => {
  const [kelurahan, setKelurahan] = useState([]);
  const { kecSlug } = useParams();

  useEffect(() => {
    fetch(`https://apilps.edusmart-indonesia.com/kelurahan/${kecSlug}`)
      .then((res) => res.json())
      .then((data) => {
        setKelurahan(data);
      });
  }, [kecSlug]);
  return (
    <div className="container-all-tab-lps">
      <div className="parent-list-kota-lps">
        {kelurahan.map((item, index) => (
          <Link
            className="btn-kota"
            key={index}
            to={`/guru-les-privat-simak-ui/${item.slug}`}
          >
            {item.kelurahan}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ListKelHalamanSimakUi;
