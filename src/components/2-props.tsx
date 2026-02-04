import React from "react";

type PropsData = {
  children: React.ReactNode;
  nama: string;
};

const PropsPage: React.FC<PropsData> = ({ children, nama }) => {
  return (
    <div>
      <h1>
        Materi 2 - Props <span>{children}</span>
      </h1>
      <h3>Nama : {nama}</h3>
    </div>
  );
};

export default PropsPage;

export const Profile = ({
  nama,
  umur,
  alamat,
}: {
  nama: string;
  umur: number;
  alamat: string;
}) => {
  return (
    <>
      <h1>Profile</h1>
      <ul>
        <li>Nama : {nama}</li>
        <li>Umur : {umur}</li>
        <li>Alamat : {alamat}</li>
      </ul>
    </>
  );
};
