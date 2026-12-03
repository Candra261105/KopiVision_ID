import React from "react";

interface PropertiIkon {
  className?: string;
}

export function LogoKopiVision({ className = "" }: PropertiIkon) {
  return (
    <span
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}
    >
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <path d="M32 11C35 6 42 4 47 6C45 12 39 15 32 11Z" fill="var(--warna-limau)" />
        <path d="M32 11C33 7 35 5 38 3" stroke="var(--warna-hijau)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M13 28H48V42C48 50 42 55 30.5 55C19 55 13 50 13 42V28Z" fill="#6B3E26" />
        <path d="M13 31H48" stroke="#F5E6C8" strokeWidth="3" />
        <path d="M48 34H52C57 34 59 38 57 42C55 46 52 47 48 46" stroke="#6B3E26" strokeWidth="3.5" fill="none" />
        <path d="M21 21C18 18 18 15 21 12M31 21C28 18 28 15 31 12" stroke="#F5E6C8" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span
        style={{
          fontSize: "1.35rem",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          lineHeight: 1,
        }}
      >
        <span style={{ color: "var(--warna-hijau-tua)" }}>Kopi</span>
        <span style={{ color: "var(--warna-cokelat)" }}>Vision ID</span>
      </span>
    </span>
  );
}

export function IkonBeranda() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3L3 10.5V21H9.5V15H14.5V21H21V10.5L12 3Z" />
    </svg>
  );
}

export function IkonJenisBuah() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M15.5 4.2C14.1 4.2 12.9 4.9 12.2 6C11.4 4.8 10.1 4.2 8.7 4.2C6 4.2 4 6.7 4 10.1C4 14.6 7.5 20.5 10.4 20.5C11.3 20.5 11.7 20 12.2 20C12.7 20 13.1 20.5 14 20.5C16.9 20.5 20.4 14.6 20.4 10.1C20.4 6.7 18.4 4.2 15.5 4.2Z" />
      <path d="M12.5 4.2C12.8 2.6 14.1 1.5 15.8 1.5C15.8 3.2 14.3 4.5 12.5 4.2Z" />
    </svg>
  );
}

export function IkonProses() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7H20M4 12H16M4 17H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 15L20 18L17 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IkonFaseKopi() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7V12L15.5 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IkonDeteksi() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="2.2" />
      <path d="M15 15L20 20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function IkonKelompok() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="9" cy="8.5" r="3" />
      <circle cx="16.5" cy="9.5" r="2.5" />
      <path d="M3.5 19C3.5 15.7 6 13.5 9 13.5C12 13.5 14.5 15.7 14.5 19H3.5Z" />
      <path d="M15 19C15 16.6 16.4 15 18.4 15C20.4 15 21.5 16.5 21.5 19H15Z" />
    </svg>
  );
}

export function IkonTentangKami() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 11V16.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="7.8" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function IkonKacaPembesar() {
  return (
    <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="29" cy="19" r="11" stroke="var(--warna-limau)" strokeWidth="4" />
      <circle cx="29" cy="19" r="7.2" stroke="var(--warna-hijau-tua)" strokeWidth="1.5" strokeOpacity="0.35" />
      <path d="M21 27L10 38" stroke="var(--warna-limau)" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  );
}

export function IkonPetir() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M27 5L11 26H23L20 43L37 21H25L27 5Z"
        fill="var(--warna-limau)"
        stroke="var(--warna-limau)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IkonPerisai() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M24 6L9 12V23C9 32.5 15.4 40.3 24 43C32.6 40.3 39 32.5 39 23V12L24 6Z"
        stroke="var(--warna-limau)"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 24.5L22 29L31 19"
        stroke="var(--warna-limau)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IkonUnggah() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 19H18C20.2 19 22 17.3 22 15.1C22 13.1 20.5 11.4 18.5 11.2C17.8 7.9 14.9 5.5 11.5 5.5C7.6 5.5 4.5 8.6 4.5 12.5C4.5 12.7 4.5 12.9 4.5 13.1C2.9 13.7 2 15.1 2 16.7C2 18 3.2 19 6.5 19Z"
        fill="#FFFFFF"
      />
      <path
        d="M12 10.5V16.5M12 10.5L9.5 13M12 10.5L14.5 13"
        stroke="var(--warna-limau)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IkonKamera() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7.5C4 6.4 4.9 5.5 6 5.5H8.3L9.6 4H14.4L15.7 5.5H18C19.1 5.5 20 6.4 20 7.5V18C20 19.1 19.1 20 18 20H6C4.9 20 4 19.1 4 18V7.5Z"
        fill="#FFFFFF"
      />
      <circle cx="12" cy="12.8" r="3.4" fill="var(--warna-hijau-tua)" />
      <circle cx="17.2" cy="8.5" r="0.9" fill="var(--warna-hijau-tua)" />
    </svg>
  );
}

export function IlustrasiKartuAnggota() {
  return (
    <svg
      viewBox="0 0 200 200"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="langitAnggota" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BEE9FF" />
          <stop offset="68%" stopColor="#EFF9FF" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#langitAnggota)" />
      <path
        d="M72 64C72 56.5 78 51 85.5 51C88 42.5 96 36.5 105.5 36.5C116.5 36.5 125.5 44.5 127 55C133.5 55.8 138.5 61 138.5 67.5C138.5 74.5 132.8 80 125.8 80H83C76.8 80 72 73 72 64Z"
        fill="#FFFFFF"
      />
      <path
        d="M0 132C35 124 68 128 102 139C135 150 168 134 200 138V200H0V132Z"
        fill="var(--warna-limau)"
      />
      <path
        d="M0 156C40 166 72 152 110 144C146 136 174 146 200 154V200H0V156Z"
        fill="var(--warna-hijau)"
      />
    </svg>
  );
}
