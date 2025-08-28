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
import MaxPeople from "../components/MaxPeople";
import { Offer } from "../components/OffersList";

interface HomeProps {
  onLogout: () => void;
  userEmail: string | null;
}

const Home: React.FC<HomeProps> = ({ onLogout, userEmail }) => {
  const [columns, setColumns] = useState<number>(3);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [peopleCount, setPeopleCount] = useState<number>(0);
  const [filteredCount, setFilteredCount] = useState<number>(0);
  const [searchResults, setSearchResults] = useState<Offer[] | undefined>(undefined);

  const navigate = useNavigate();

  // Fetch user data from Firestore
  useEffect(() => {
    async function fetchUid() {
      if (!userEmail) return;
      const usersSnapshot = await getDocs(collection(db, "users"));
      const currentUser = usersSnapshot.docs.find(
        (doc) => doc.data().email === userEmail
      );
      // Optional: do something with currentUser
    }
    fetchUid();
  }, [userEmail]);

  return (
    <div>
      {/* Search Input */}
      <SearchInput searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {searchTerm ? (
        <SearchResults searchTerm={searchTerm} />
      ) : (
        <>
          {/* Sidebar + OffersList */}
          <ParentDiv
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            searchResults={searchResults}
            maxPeopleCount={peopleCount}
            setFilteredCount={setFilteredCount}
          />

          {/* MaxPeople filter */}
          <div className="absolute top-[440px] left-[20px] z-50">
            <MaxPeople
              peopleCount={peopleCount}
              setPeopleCount={setPeopleCount}
              setFilteredCount={setFilteredCount}
            />
          </div>

          {/* Other page content */}
          <MapCal />
          <HouseTypes />
          <Squareblock setColumns={setColumns} />

          {/* BestOffer, opacity controlled by filteredCount */}
          <BestOffer
            filteredCount={filteredCount}
            columns={3}
            selectedRegion={selectedRegion}
          />
          <CommonOffers
            columns={columns}
            selectedRegion={selectedRegion}
            filteredCount={filteredCount} // <-- Ավելացնել սա
          />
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
