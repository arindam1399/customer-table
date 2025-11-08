import React, { useState, useMemo, useRef } from "react";

const ROW_HEIGHT = 48;
const VISIBLE_ROWS = 30;
const BUFFER_ROWS = 10;

const COLUMNS = [
  { key: "id", label: "ID" },
  { key: "avatar", label: "Avatar" },
  { key: "name", label: "Name" },
  { key: "phone", label: "Phone" },
  { key: "email", label: "Email" },
  { key: "score", label: "Score" },
  { key: "lastMessageAt", label: "Last Message" },
  { key: "addedBy", label: "Added By" }
];

export default function CustomerTable({ rows }) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("id");
  const [sortDir, setSortDir] = useState("asc");
  const [start, setStart] = useState(0);
  const ref = useRef(null);

  const filtered = useMemo(() => {
    let data = rows;
    if (search) {
      const s = search.toLowerCase();
      data = data.filter(
        (r) =>
          r.name.toLowerCase().includes(s) ||
          r.email.toLowerCase().includes(s) ||
          r.phone.includes(s)
      );
    }
    if (sortKey) {
      const dir = sortDir === "asc" ? 1 : -1;
      data = [...data].sort((a, b) => {
        const va = a[sortKey];
        const vb = b[sortKey];
        if (va < vb) return -1 * dir;
        if (va > vb) return 1 * dir;
        return 0;
      });
    }
    return data;
  }, [rows, search, sortKey, sortDir]);

  const total = filtered.length;
  const totalHeight = total * ROW_HEIGHT;
  const end = Math.min(total, start + VISIBLE_ROWS + BUFFER_ROWS);
  const offsetY = Math.max(0, start - BUFFER_ROWS) * ROW_HEIGHT;
  const slice = filtered.slice(start, end);

  const handleScroll = (e) => {
    const first = Math.floor(e.currentTarget.scrollTop / ROW_HEIGHT);
    if (first !== start) setStart(first);
  };

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <input
          type="text"
          className="form-control w-50"
          placeholder="Search name / email / phone…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn btn-outline-info">Filters ▾</button>
      </div>

      <div
        className="table-responsive border rounded bg-light text-dark"
        style={{ height: "70vh", overflowY: "auto" }}
        onScroll={handleScroll}
        ref={ref}
      >
        <table className="table table-hover table-sm align-middle mb-0">
          <thead className="table-dark sticky-top">
            <tr>
              {COLUMNS.map((c) => (
                <th
                  key={c.key}
                  onClick={() => toggleSort(c.key)}
                  style={{ cursor: "pointer" }}
                >
                  {c.label}
                  {sortKey === c.key
                    ? sortDir === "asc"
                      ? " ▲"
                      : " ▼"
                    : ""}
                </th>
              ))}
            </tr>
          </thead>
        </table>

        <div style={{ height: totalHeight }}>
          <div style={{ transform: `translateY(${offsetY}px)` }}>
            <table className="table table-hover table-sm align-middle mb-0">
              <tbody>
                {slice.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>
                      <span className="badge bg-primary rounded-circle p-2">
                        {r.avatar}
                      </span>
                    </td>
                    <td>{r.name}</td>
                    <td>{r.phone}</td>
                    <td>{r.email}</td>
                    <td>{r.score}</td>
                    <td>
                      {new Date(r.lastMessageAt).toLocaleString("en-IN")}
                    </td>
                    <td>{r.addedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
