function CampusTour() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Campus Tour</h2>

      <div style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        maxWidth: "500px"
      }}>
        <h3>Room No 228</h3>

        <iframe
          width="100%"
          height="315"
          src="https://www.youtube.com/embed/ljjKmZCT454"
          title="Room no 228"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>

      </div>
    </div>
  );
}

export default CampusTour;
