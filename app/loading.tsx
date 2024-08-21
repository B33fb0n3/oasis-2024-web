import Preloader from "@/components/Preloader/Preloader";

export default function Loading() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100dvh",
        backgroundColor: "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        zIndex: 100000,
      }}
    >
      <h1>Loading...</h1>
    </div>
  );
}
