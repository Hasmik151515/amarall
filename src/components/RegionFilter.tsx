import React, { useEffect, useState } from "react";

interface Region {
  name: string;
  count?: number;
}

interface RegionFilterProps {
  selectedRegion: string | null;
  setSelectedRegion: (name: string | null) => void;
}

const RegionFilter: React.FC<RegionFilterProps> = ({ selectedRegion, setSelectedRegion }) => {
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://amaranoc4-default-rtdb.firebaseio.com/regions.json")
      .then((res) => res.json())
      .then((data) => {
        const regionsArray = data ? (Array.isArray(data) ? data : Object.values(data)) : [];
        setRegions(regionsArray);
        setLoading(false);
      })
      .catch(() => {
        setRegions([]);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading regions...</p>;

  const handleChange = (name: string) => {
    setSelectedRegion(selectedRegion === name ? null : name);
  };

  return (
    <div className="w-[278px] h-[1750px] p-5 ">
      <p className="font-medium">Region</p>
      <div className="overflow-y-scroll h-[200px] grid grid-rows-[repeat(16,30px)] mt-5">
        {regions.map((region, idx) => (
          <label key={idx} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={selectedRegion === region.name}
              onChange={() => handleChange(region.name)}
            />
            <span>{region.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default RegionFilter;
