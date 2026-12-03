const paths: Record<string, React.ReactNode> = {
  physics: (
    <>
      <ellipse cx="16" cy="16" rx="13" ry="5.2" />
      <ellipse cx="16" cy="16" rx="13" ry="5.2" transform="rotate(60 16 16)" />
      <ellipse cx="16" cy="16" rx="13" ry="5.2" transform="rotate(120 16 16)" />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" />
    </>
  ),
  chemistry: (
    <>
      <path d="M12 4h8M13.5 4v8L6 25a2.5 2.5 0 0 0 2.2 3.8h15.6A2.5 2.5 0 0 0 26 25l-7.5-13V4" />
      <path d="M9.5 20h13" />
      <circle cx="14" cy="24" r="1" fill="currentColor" />
      <circle cx="18.5" cy="22.5" r="1" fill="currentColor" />
    </>
  ),
  maths: (
    <>
      <path d="M5 27V5M5 27h22" />
      <path d="M7 24c5-1 7-16 11-16s3 8 8 9" />
      <path d="M21 6h6M24 3v6" />
    </>
  ),
  botany: (
    <>
      <path d="M16 29V15" />
      <path d="M16 17C8 17 5 11 5 5c7 0 11 4 11 12Z" />
      <path d="M16 21c6 0 10-4 10-10-6 0-10 4-10 10Z" />
    </>
  ),
  zoology: (
    <>
      <path d="M16 9v16" />
      <path d="M16 13C13 6 5 5 4 9c-1 5 4 8 12 7M16 13c3-7 11-8 12-4 1 5-4 8-12 7" />
      <path d="M16 18c-4 0-8 3-7 6 1 3 5 2 7-2M16 18c4 0 8 3 7 6-1 3-5 2-7-2" />
      <path d="M14 6l2 3 2-3" />
    </>
  ),
};

export default function SubjectIcon({ id }: { id: string }) {
  return (
    <svg
      className="subject-icon"
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[id]}
    </svg>
  );
}
