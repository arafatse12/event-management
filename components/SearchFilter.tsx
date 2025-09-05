'use client';

import { Category } from '@/lib/types';

export default function SearchFilter({
  query, setQuery, category, setCategory
}: {
  query: string;
  setQuery: (v: string) => void;
  category: Category | 'All';
  setCategory: (v: Category | 'All') => void;
}) {
  return (
    <div className="card">
      <div className="row">
        <div style={{flex:1, minWidth:220}}>
          <div className="label">Search by title</div>
          <input
            placeholder="e.g., React Summit"
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
            aria-label="Search by title"
          />
        </div>
        <div>
          <div className="label">Category</div>
          <select
            value={category}
            onChange={(e)=>setCategory(e.target.value as any)}
            aria-label="Filter by category"
          >
            <option value="All">All</option>
            <option value="Conference">Conference</option>
            <option value="Workshop">Workshop</option>
            <option value="Meetup">Meetup</option>
          </select>
        </div>
      </div>
    </div>
  );
}
