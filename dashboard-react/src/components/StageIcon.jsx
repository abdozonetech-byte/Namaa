const paths = {
  overview: 'M4 5.5h6v6H4zM14 5.5h6v3h-6zM14 12.5h6v6h-6zM4 15h6v3.5H4z',
  concept: 'M12 3.5a6 6 0 0 0-3.5 10.86V17h7v-2.64A6 6 0 0 0 12 3.5zM9 20h6',
  brand: 'M12 3.5l7 4v8l-7 4-7-4v-8zM12 8v7M8.5 10l3.5-2 3.5 2',
  website: 'M4 5h16v11H4zM8 20h8M10 16v4M14 16v4',
  marketing: 'M4 17l5-5 3 3 8-8M17 7h3v3M5 5h5v5H5z',
  creative: 'M12 3l1.6 4.8h5.1l-4.1 3 1.6 4.9-4.2-3-4.2 3 1.6-4.9-4.1-3h5.1z'
};

export function StageIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name] || paths.overview} />
    </svg>
  );
}
