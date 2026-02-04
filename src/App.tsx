import "./App.css";
import Component from "./components/1-component";
import PropsPage, { Profile } from "./components/2-props";

const userData = { nama: "Dina", umur: 22, alamat: "Jl Untung Jawa" };

function App() {
  return (
    <>
      {/* 1. Component */}
      <Component />

      {/* 2. Props */}
      <PropsPage nama="Ucup">Materi</PropsPage>
      <Profile
        nama={userData.nama}
        umur={userData.umur}
        alamat={userData.alamat}
      />
      <Profile {...userData} />
    </>
  );
}

export default App;
