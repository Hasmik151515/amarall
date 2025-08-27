import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

import ParentDiv from "../components/parentDiv";
import MapCal from "../components/mapCal";
import HouseTypes from "../components/HouseTypes";
import Squareblock from "../components/Squareblock";
import BestOffer from "../components/BestOffer";
import CommonOffers from "../components/CommonOffers";
import Pagination from "../components/Pagination";
import Footer from "../components/footer";
import LastPart from "../components/LastPart";
import SearchResults from "../components/SearchResults";
import SearchInput from "../components/SearchInput";
import RegionFilter from "../components/RegionFilter";

interface HomeProps {
  onLogout: () => void;
  userEmail: string | null;
}

const Home: React.FC<HomeProps> = ({ onLogout, userEmail }) => {
  const [columns, setColumns] = useState<number>(3);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUid() {
      if (!userEmail) return;
      const usersSnapshot = await getDocs(collection(db, "users"));
      const currentUser = usersSnapshot.docs.find(
        (doc) => doc.data().email === userEmail
      );
    }
    fetchUid();
  }, [userEmail]);

  return (
    <div>
      <SearchInput searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {searchTerm ? (
        <SearchResults searchTerm={searchTerm} />
      ) : (
        <>
          {/* Top RegionFilter */}
          {/* <RegionFilter
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
          /> */}

          {/* ParentDiv */}
          <ParentDiv
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
          />

          {/* Content */}
          <MapCal />
          <HouseTypes />
          <Squareblock setColumns={setColumns} />

          <BestOffer columns={columns} selectedRegion={selectedRegion} />
          <CommonOffers columns={columns} selectedRegion={selectedRegion} />

          <Pagination columns={columns} />
          <Footer columns={columns} />
          <LastPart columns={columns} />
        </>
      )}

      {/* Logout button */}
      <div className="p-5">
        <button
          onClick={onLogout}
          className="absolute top-5 right-5 bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Home;
