import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchFromAPI } from "../utils/fetchFromAPI";
import { getApiErrorMessage } from "../utils/apiErrorMessage";
import VideoCard from "../components/VideoCard";
import Loader from "../components/Loader";
import Sidebar from "../components/Sidebar";
import ErrorState from "../components/ErrorState";

function Feed() {
  const [category, setCategory] = useState("Coding");

  const { data, error, isLoading, isError } = useQuery({
    queryKey: ["videos", category],
    queryFn: () =>
      fetchFromAPI(`search?part=snippet&q=${category}&maxResults=20&type=video`),
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) {
    return <Loader />;
  }

  if (isError || !data || !data.items) {
    return (
      <ErrorState
        title="Unable to load videos"
        message={getApiErrorMessage(error)}
      />
    );
  }

  return (
    <div style={{ display: "flex" }}>
      <Sidebar setCategory={setCategory} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          padding: "20px",
          flex: 1,
        }}
      >
        {data.items.map((video) => {
          if (!video.id?.videoId) return null;

          return <VideoCard key={video.id.videoId} video={video} />;
        })}
      </div>
    </div>
  );
}

export default Feed;
