"use no memo";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  type ColumnDef,
  type ColumnFiltersState,
  type Row,
  flexRender,
} from "@tanstack/react-table";
import { useState, useMemo, useEffect } from "react";
type Person = {
  name: {
    first: string;
    last: string;
  };
  info: {
    age: number;
    visits: number;
  };
};

const rawData: Person[] = [
  {
    name: { first: "Tanner", last: "Linsley" },
    info: { age: 33, visits: 100 },
  },
  { name: { first: "Kevin", last: "Vandy" }, info: { age: 27, visits: 200 } },
  { name: { first: "Sarah", last: "Johnson" }, info: { age: 29, visits: 150 } },
  { name: { first: "Michael", last: "Smith" }, info: { age: 41, visits: 320 } },
  { name: { first: "Emily", last: "Davis" }, info: { age: 24, visits: 90 } },
  { name: { first: "Daniel", last: "Brown" }, info: { age: 36, visits: 210 } },
  { name: { first: "Olivia", last: "Wilson" }, info: { age: 31, visits: 175 } },
  { name: { first: "James", last: "Taylor" }, info: { age: 45, visits: 400 } },
  {
    name: { first: "Sophia", last: "Martinez" },
    info: { age: 26, visits: 120 },
  },
  {
    name: { first: "Benjamin", last: "Anderson" },
    info: { age: 34, visits: 250 },
  },
  { name: { first: "Ava", last: "Thomas" }, info: { age: 22, visits: 80 } },
  {
    name: { first: "William", last: "Jackson" },
    info: { age: 39, visits: 300 },
  },
  { name: { first: "Mia", last: "White" }, info: { age: 28, visits: 140 } },
  {
    name: { first: "Alexander", last: "Harris" },
    info: { age: 32, visits: 190 },
  },
  {
    name: { first: "Isabella", last: "Clark" },
    info: { age: 25, visits: 110 },
  },
  { name: { first: "Matthew", last: "Lewis" }, info: { age: 37, visits: 260 } },
  {
    name: { first: "Charlotte", last: "Robinson" },
    info: { age: 30, visits: 160 },
  },
  { name: { first: "Henry", last: "Walker" }, info: { age: 42, visits: 350 } },
  { name: { first: "Amelia", last: "Hall" }, info: { age: 27, visits: 130 } },
  { name: { first: "Lucas", last: "Allen" }, info: { age: 35, visits: 220 } },
];
const baseColumns: ColumnDef<Person>[] = [
  {
    id: "sl",
    accessorFn: (_, index) => index + 1,
    header: () => <span>SL</span>,
    cell: ({ getValue }) => <i>{getValue<number>()}</i>,
  },
  {
    id: "firstName",
    accessorFn: (row) => row.name.first,
    header: ({ column }) => (
      <button onClick={() => column.toggleSorting()} className="underline">
        First Name{" "}
        {column.getIsSorted() === "asc"
          ? "⬆"
          : column.getIsSorted() === "desc"
          ? "⬇"
          : ""}
      </button>
    ),
    cell: ({ getValue }) => <i>{getValue<string>()}</i>,
  },
  {
    id: "lastName",
    accessorFn: (row) => row.name.last,
    header: ({ column }) => (
      <button onClick={() => column.toggleSorting()} className="underline">
        Last Name{" "}
        {column.getIsSorted() === "asc"
          ? "⬆"
          : column.getIsSorted() === "desc"
          ? "⬇"
          : ""}
      </button>
    ),
    cell: ({ getValue }) => (
      <button onClick={() => alert(getValue())}>{getValue<string>()}</button>
    ),
  },
  {
    id: "age",
    accessorFn: (row) => row.info.age,
    header: () => <span>Age</span>,
    cell: ({ getValue }) => <i>{getValue<number>()}</i>,
  },
  {
    id: "visits",
    accessorFn: (row) => row.info.visits,
    header: () => <span>Visits</span>,
    cell: ({ getValue }) => {
      const value = getValue<number>();
      let color = "green"; // default

      if (value >= 100 && value <= 150) {
        color = "orange";
      } else if (value > 150) {
        color = "red";
      }

      return <span style={{ color }}>{value}</span>;
    },
  },
];
const ReactTable = () => {
  // controlled filter input (string from <input />)
  const [visitsFilter, setVisitsFilter] = useState("");
  // maintain columnFilters as table expects
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  // memoize data & columns so table doesn't recompute unnecessarily
  const data = useMemo(() => rawData, []);

  const columns = useMemo(() => {
    // copy baseColumns and add a numeric filterFn for visits column
    return baseColumns.map((col) =>
      col.id === "visits"
        ? {
            ...col,
            // match string input against numeric value
            filterFn: (
              row: Row<Person>,
              columnId: string,
              filterValue: unknown
            ) => String(row.getValue(columnId)) === String(filterValue),
          }
        : col
    );
  }, []);

  // sync visitsFilter input to controlled columnFilters
  useEffect(() => {
    if (visitsFilter) {
      setColumnFilters([{ id: "visits", value: visitsFilter }]);
    } else {
      setColumnFilters([]);
    }
  }, [visitsFilter]);

  const tableInstance = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      columnFilters,
    },
    onColumnFiltersChange: setColumnFilters,
  });
  return (
    <section>
      <div className="grid grid-cols-1 lg:grid-cols-2  gap-3">
        <div>
          <div className="mb-2">
            <input
              type="number"
              placeholder="Filter by visits"
              value={visitsFilter}
              onChange={(e) => setVisitsFilter(e.target.value)}
              className="border rounded p-1"
            />
          </div>
          <div className="w-full border rounded-t-2xl overflow-hidden">
            <Table className="">
              <TableHeader>
                {tableInstance.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {tableInstance.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Button
              onClick={() => tableInstance.previousPage()}
              disabled={!tableInstance.getCanPreviousPage()}
              className="px-2 py-1 border rounded"
            >
              Prev
            </Button>
            <Button
              onClick={() => tableInstance.nextPage()}
              disabled={!tableInstance.getCanNextPage()}
              className="px-2 py-1 border rounded"
            >
              Next
            </Button>
            <span className="ml-4">
              Page {tableInstance.getState().pagination.pageIndex + 1} of{" "}
              {tableInstance.getPageCount()}
            </span>
            <select
              className="ml-4 border rounded p-1"
              value={tableInstance.getState().pagination.pageSize}
              onChange={(e) => {
                tableInstance.setPageSize(Number(e.target.value));
              }}
            >
              {[5, 10, 20].map((size) => (
                <option key={size} value={size}>
                  Show {size}
                </option>
              ))}
            </select>
          </div>
        </div>
        {/* ========================================
          📚 বিস্তারিত ডকুমেন্টেশন (বাংলায়)
          TanStack React Table - লাইন বাই লাইন ব্যাখ্যা
          ======================================== */}
        <div className="mt-8 p-6 bg-slate-50 rounded-2xl border max-h-[90vh] overflow-auto">
          <h2 className="text-2xl font-bold mb-6 text-blue-700">
            📖 TanStack React Table - সম্পূর্ণ গাইড (বাংলায়)
          </h2>

          {/* SECTION 1: Imports */}
          <div className="mb-8 p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              ১. Imports (আমদানি) - কী কী লাগবে?
            </h3>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-auto">
              {`// 🔹 "use no memo" - React Compiler কে বলছি এই ফাইল memoize করো না
"use no memo";

// 🔹 UI Components - shadcn/ui থেকে Button ও Table পার্টস
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// 🔹 TanStack Table - মূল লাইব্রেরি থেকে যা লাগবে:
import {
  useReactTable,        // 🎯 মূল hook - টেবিল তৈরি করে
  getCoreRowModel,      // 🎯 মৌলিক row model (অবশ্যই লাগবে)
  getPaginationRowModel,// 📄 পেজিনেশন সাপোর্ট
  getSortedRowModel,    // 🔽 সর্টিং সাপোর্ট
  getFilteredRowModel,  // 🔍 ফিল্টারিং সাপোর্ট
  type ColumnDef,       // 📊 কলাম ডেফিনিশন টাইপ
  type ColumnFiltersState, // 🔍 ফিল্টার স্টেট টাইপ
  type Row,             // 📝 Row টাইপ (filterFn এ লাগে)
  flexRender,           // 🎨 header/cell রেন্ডার করার ফাংশন
} from "@tanstack/react-table";

// 🔹 React Hooks
import { useState, useMemo, useEffect } from "react";`}
            </pre>
            <div className="mt-3 text-gray-700">
              <p>
                <strong>💡 মনে রাখুন:</strong>
              </p>
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>
                  <code>getCoreRowModel()</code> - সবসময় লাগবে, এটা ছাড়া টেবিল
                  কাজ করবে না
                </li>
                <li>
                  <code>getPaginationRowModel()</code> - পেজিনেশন চাইলে এটা দিন
                </li>
                <li>
                  <code>getSortedRowModel()</code> - সর্টিং চাইলে এটা দিন
                </li>
                <li>
                  <code>getFilteredRowModel()</code> - ফিল্টার চাইলে এটা দিন
                </li>
              </ul>
            </div>
          </div>

          {/* SECTION 2: Data Type */}
          <div className="mb-8 p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              ২. Data Type (ডেটার আকৃতি) - TypeScript Interface
            </h3>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-auto">
              {`// 🔹 প্রতিটি row এর ডেটা কেমন হবে সেটা বলে দিন
type Person = {
  name: {
    first: string;  // প্রথম নাম
    last: string;   // শেষ নাম
  };
  info: {
    age: number;    // বয়স
    visits: number; // কতবার ভিজিট করেছে
  };
};

// 🎯 এখানে nested object ব্যবহার করা হয়েছে
// name.first, name.last, info.age, info.visits`}
            </pre>
            <div className="mt-3 text-gray-700">
              <p>
                <strong>💡 কেন Type দরকার?</strong>
              </p>
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>TypeScript এ টাইপ দিলে autocomplete পাবেন</li>
                <li>ভুল হলে compile time এ error দেখাবে</li>
                <li>
                  Column definition এ <code>ColumnDef&lt;Person&gt;</code> লিখতে
                  পারবেন
                </li>
              </ul>
            </div>
          </div>

          {/* SECTION 3: Data Array */}
          <div className="mb-8 p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              ৩. Data Array (ডেটা অ্যারে) - টেবিলে যা দেখাবে
            </h3>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-auto">
              {`// 🔹 Component এর বাইরে রাখুন (re-render এ নতুন করে তৈরি হবে না)
const rawData: Person[] = [
  {
    name: { first: "Tanner", last: "Linsley" },
    info: { age: 33, visits: 100 },
  },
  { name: { first: "Kevin", last: "Vandy" }, info: { age: 27, visits: 200 } },
  // ... আরো ডেটা
];

// 🎯 কেন rawData নাম?
// - Component এর ভিতরে useMemo দিয়ে memoize করব
// - তাই বাইরের টাকে "raw" বলছি`}
            </pre>
          </div>

          {/* SECTION 4: Columns Definition */}
          <div className="mb-8 p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              ৪. Columns Definition (কলাম সংজ্ঞা) - ⭐ সবচেয়ে গুরুত্বপূর্ণ অংশ
            </h3>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-auto">
              {`const baseColumns: ColumnDef<Person>[] = [
  // ═══════════════════════════════════════
  // 📌 কলাম ১: Serial Number (SL)
  // ═══════════════════════════════════════
  {
    id: "sl",                    // 🔑 unique identifier
    accessorFn: (_, index) => index + 1,  // 🎯 row index + 1 = serial
    header: () => <span>SL</span>,        // 📊 header এ কী দেখাবে
    cell: ({ getValue }) => <i>{getValue<number>()}</i>, // 🖼️ cell এ কী দেখাবে
  },

  // ═══════════════════════════════════════
  // 📌 কলাম ২: First Name (Sortable)
  // ═══════════════════════════════════════
  {
    id: "firstName",
    accessorFn: (row) => row.name.first,  // 🎯 nested data access
    
    // 🔽 Sortable Header with Arrow Icons
    header: ({ column }) => (
      <button onClick={() => column.toggleSorting()} className="underline">
        First Name{" "}
        {column.getIsSorted() === "asc" ? "⬆" : 
         column.getIsSorted() === "desc" ? "⬇" : ""}
      </button>
    ),
    
    cell: ({ getValue }) => <i>{getValue<string>()}</i>,
  },

  // ═══════════════════════════════════════
  // 📌 কলাম ৩: Last Name (Sortable + Clickable)
  // ═══════════════════════════════════════
  {
    id: "lastName",
    accessorFn: (row) => row.name.last,
    header: ({ column }) => (
      <button onClick={() => column.toggleSorting()} className="underline">
        Last Name{" "}
        {column.getIsSorted() === "asc" ? "⬆" : 
         column.getIsSorted() === "desc" ? "⬇" : ""}
      </button>
    ),
    // 🖱️ Cell এ click করলে alert
    cell: ({ getValue }) => (
      <button onClick={() => alert(getValue())}>{getValue<string>()}</button>
    ),
  },

  // ═══════════════════════════════════════
  // 📌 কলাম ৪: Age (Simple)
  // ═══════════════════════════════════════
  {
    id: "age",
    accessorFn: (row) => row.info.age,
    header: () => <span>Age</span>,
    cell: ({ getValue }) => <i>{getValue<number>()}</i>,
  },

  // ═══════════════════════════════════════
  // 📌 কলাম ৫: Visits (Conditional Color)
  // ═══════════════════════════════════════
  {
    id: "visits",
    accessorFn: (row) => row.info.visits,
    header: () => <span>Visits</span>,
    cell: ({ getValue }) => {
      const value = getValue<number>();
      
      // 🎨 Conditional Styling
      let color = "green";  // default: 0-99
      if (value >= 100 && value <= 150) {
        color = "orange";   // মাঝারি: 100-150
      } else if (value > 150) {
        color = "red";      // বেশি: 150+
      }
      
      return <span style={{ color }}>{value}</span>;
    },
  },
];`}
            </pre>
            <div className="mt-3 text-gray-700">
              <p>
                <strong>💡 Column Definition এর মূল অংশগুলো:</strong>
              </p>
              <table className="w-full mt-2 border-collapse border">
                <thead>
                  <tr className="bg-blue-100">
                    <th className="border p-2">Property</th>
                    <th className="border p-2">কাজ</th>
                    <th className="border p-2">উদাহরণ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">
                      <code>id</code>
                    </td>
                    <td className="border p-2">Unique identifier</td>
                    <td className="border p-2">"firstName"</td>
                  </tr>
                  <tr>
                    <td className="border p-2">
                      <code>accessorFn</code>
                    </td>
                    <td className="border p-2">ডেটা কোথা থেকে আসবে</td>
                    <td className="border p-2">(row) =&gt; row.name.first</td>
                  </tr>
                  <tr>
                    <td className="border p-2">
                      <code>accessorKey</code>
                    </td>
                    <td className="border p-2">
                      Simple key (nested হলে "name.first")
                    </td>
                    <td className="border p-2">"name.first"</td>
                  </tr>
                  <tr>
                    <td className="border p-2">
                      <code>header</code>
                    </td>
                    <td className="border p-2">Header এ কী render হবে</td>
                    <td className="border p-2">
                      () =&gt; &lt;span&gt;Name&lt;/span&gt;
                    </td>
                  </tr>
                  <tr>
                    <td className="border p-2">
                      <code>cell</code>
                    </td>
                    <td className="border p-2">Cell এ কী render হবে</td>
                    <td className="border p-2">
                      {"({ getValue }) => <i>{getValue()}</i>"}
                    </td>
                  </tr>
                  <tr>
                    <td className="border p-2">
                      <code>filterFn</code>
                    </td>
                    <td className="border p-2">কাস্টম ফিল্টার লজিক</td>
                    <td className="border p-2">(row, id, value) =&gt; ...</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 5: Component & Hooks */}
          <div className="mb-8 p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              ৫. Component & State Management
            </h3>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-auto">
              {`const ReactTable = () => {
  // ═══════════════════════════════════════
  // 📌 STATE DECLARATIONS
  // ═══════════════════════════════════════
  
  // 🔍 Filter Input Value (user যা টাইপ করে)
  const [visitsFilter, setVisitsFilter] = useState("");
  
  // 🔍 Table এর জন্য Column Filters State
  // (TanStack Table এই format চায়)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  // ColumnFiltersState = Array<{ id: string; value: unknown }>

  // ═══════════════════════════════════════
  // 📌 MEMOIZATION - Performance এর জন্য
  // ═══════════════════════════════════════
  
  // 🚀 Data Memoize - প্রতি render এ নতুন array তৈরি হবে না
  const data = useMemo(() => rawData, []);
  
  // 🚀 Columns Memoize - visits column এ filterFn যোগ করছি
  const columns = useMemo(() => {
    return baseColumns.map((col) =>
      col.id === "visits"
        ? {
            ...col,
            // 🔍 Custom Filter Function
            // - row: বর্তমান row
            // - columnId: কোন column filter হচ্ছে
            // - filterValue: user যা input দিয়েছে
            filterFn: (row: Row<Person>, columnId: string, filterValue: unknown) =>
              String(row.getValue(columnId)) === String(filterValue),
          }
        : col
    );
  }, []);

  // ═══════════════════════════════════════
  // 📌 SYNC INPUT WITH TABLE FILTERS
  // ═══════════════════════════════════════
  
  // 🔄 Input বদলালে Table Filter Update হবে
  useEffect(() => {
    if (visitsFilter) {
      // Filter active - array তে filter object রাখো
      setColumnFilters([{ id: "visits", value: visitsFilter }]);
    } else {
      // Filter clear - empty array
      setColumnFilters([]);
    }
  }, [visitsFilter]); // visitsFilter বদলালে এই effect চলবে`}
            </pre>
            <div className="mt-3 text-gray-700">
              <p>
                <strong>💡 কেন useMemo ব্যবহার করছি?</strong>
              </p>
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>
                  প্রতি render এ নতুন array/object তৈরি হলে TanStack Table মনে
                  করে ডেটা বদলে গেছে
                </li>
                <li>এতে অপ্রয়োজনীয় recompute হয় → Performance খারাপ হয়</li>
                <li>
                  <code>useMemo</code> দিলে একই reference থাকে → Table বুঝতে
                  পারে ডেটা same
                </li>
              </ul>
            </div>
          </div>

          {/* SECTION 6: useReactTable Hook */}
          <div className="mb-8 p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              ৬. useReactTable Hook - ⭐ টেবিল তৈরির মূল অংশ
            </h3>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-auto">
              {`const tableInstance = useReactTable({
  // ═══════════════════════════════════════
  // 📊 DATA & COLUMNS (অবশ্যই লাগবে)
  // ═══════════════════════════════════════
  columns,              // কলাম ডেফিনিশন array
  data,                 // ডেটা array
  
  // ═══════════════════════════════════════
  // ⚙️ ROW MODELS (Features চালু করা)
  // ═══════════════════════════════════════
  getCoreRowModel: getCoreRowModel(),           // 🎯 অবশ্যই লাগবে
  getPaginationRowModel: getPaginationRowModel(), // 📄 Pagination
  getSortedRowModel: getSortedRowModel(),       // 🔽 Sorting
  getFilteredRowModel: getFilteredRowModel(),   // 🔍 Filtering
  
  // ═══════════════════════════════════════
  // 🎛️ CONTROLLED STATE
  // ═══════════════════════════════════════
  state: {
    columnFilters,      // বর্তমান filter state পাঠাও
  },
  
  // 📤 Filter বদলালে এই function call হবে
  onColumnFiltersChange: setColumnFilters,
});

// 🎯 tableInstance এ যা পাবেন:
// - getHeaderGroups()     → Header rows
// - getRowModel()         → Body rows  
// - previousPage()        → আগের page এ যাও
// - nextPage()            → পরের page এ যাও
// - getCanPreviousPage()  → আগে যাওয়া যাবে?
// - getCanNextPage()      → পরে যাওয়া যাবে?
// - getState()            → বর্তমান state
// - getPageCount()        → মোট page সংখ্যা
// - setPageSize()         → page size বদলাও`}
            </pre>
            <div className="mt-3 text-gray-700">
              <p>
                <strong>💡 Controlled vs Uncontrolled State:</strong>
              </p>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="bg-red-50 p-3 rounded">
                  <strong>❌ Uncontrolled (সমস্যা হতে পারে):</strong>
                  <pre className="text-xs mt-1">{`state: {
  columnFilters: visitsFilter
    ? [{ id: "visits", value: visitsFilter }]
    : [],
}`}</pre>
                  <p className="text-sm mt-1">
                    প্রতি render এ নতুন array → hang হতে পারে
                  </p>
                </div>
                <div className="bg-green-50 p-3 rounded">
                  <strong>✅ Controlled (সঠিক পদ্ধতি):</strong>
                  <pre className="text-xs mt-1">{`const [columnFilters, setColumnFilters] = useState([]);
// ...
state: { columnFilters },
onColumnFiltersChange: setColumnFilters,`}</pre>
                  <p className="text-sm mt-1">
                    Stable reference → smooth performance
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 7: Rendering */}
          <div className="mb-8 p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              ৭. Table Rendering - JSX অংশ
            </h3>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-auto">
              {`return (
  <div>
    {/* ═══════════════════════════════════════
        🔍 FILTER INPUT
    ═══════════════════════════════════════ */}
    <input
      type="number"
      placeholder="Filter by visits"
      value={visitsFilter}
      onChange={(e) => setVisitsFilter(e.target.value)}
    />

    {/* ═══════════════════════════════════════
        📊 TABLE STRUCTURE
    ═══════════════════════════════════════ */}
    <Table>
      {/* ─────────────────────────────────────
          📌 TABLE HEADER
      ───────────────────────────────────── */}
      <TableHeader>
        {tableInstance.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id}>
                {/* 🎨 flexRender দিয়ে header render */}
                {header.isPlaceholder
                  ? null
                  : flexRender(
                      header.column.columnDef.header, // header function
                      header.getContext()             // context (column info)
                    )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>

      {/* ─────────────────────────────────────
          📌 TABLE BODY
      ───────────────────────────────────── */}
      <TableBody>
        {tableInstance.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id}>
                {/* 🎨 flexRender দিয়ে cell render */}
                {flexRender(
                  cell.column.columnDef.cell, // cell function
                  cell.getContext()           // context (row data, etc.)
                )}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>

    {/* ═══════════════════════════════════════
        📄 PAGINATION CONTROLS
    ═══════════════════════════════════════ */}
    <div>
      {/* ◀️ Previous Button */}
      <Button
        onClick={() => tableInstance.previousPage()}
        disabled={!tableInstance.getCanPreviousPage()}
      >
        Prev
      </Button>

      {/* ▶️ Next Button */}
      <Button
        onClick={() => tableInstance.nextPage()}
        disabled={!tableInstance.getCanNextPage()}
      >
        Next
      </Button>

      {/* 📄 Page Info */}
      <span>
        Page {tableInstance.getState().pagination.pageIndex + 1}
        {" "}of {tableInstance.getPageCount()}
      </span>

      {/* 📏 Page Size Selector */}
      <select
        value={tableInstance.getState().pagination.pageSize}
        onChange={(e) => tableInstance.setPageSize(Number(e.target.value))}
      >
        {[5, 10, 20].map((size) => (
          <option key={size} value={size}>Show {size}</option>
        ))}
      </select>
    </div>
  </div>
);`}
            </pre>
          </div>

          {/* SECTION 8: Quick Reference */}
          <div className="mb-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold text-purple-600 mb-3">
              🚀 Quick Reference - দ্রুত দেখার জন্য
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-bold text-blue-600 mb-2">
                  📦 Must Have Imports
                </h4>
                <pre className="text-xs bg-gray-100 p-2 rounded">
                  {`import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";`}
                </pre>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-bold text-blue-600 mb-2">
                  📊 Minimal Table Setup
                </h4>
                <pre className="text-xs bg-gray-100 p-2 rounded">
                  {`const table = useReactTable({
  columns,
  data,
  getCoreRowModel: getCoreRowModel(),
});`}
                </pre>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-bold text-blue-600 mb-2">🔽 Add Sorting</h4>
                <pre className="text-xs bg-gray-100 p-2 rounded">
                  {`+ getSortedRowModel: getSortedRowModel(),

// Header এ:
onClick={() => column.toggleSorting()}`}
                </pre>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-bold text-blue-600 mb-2">
                  📄 Add Pagination
                </h4>
                <pre className="text-xs bg-gray-100 p-2 rounded">
                  {`+ getPaginationRowModel: getPaginationRowModel(),

// Controls:
table.previousPage()
table.nextPage()`}
                </pre>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-bold text-blue-600 mb-2">
                  🔍 Add Filtering
                </h4>
                <pre className="text-xs bg-gray-100 p-2 rounded">
                  {`+ getFilteredRowModel: getFilteredRowModel(),

state: { columnFilters },
onColumnFiltersChange: setColumnFilters,`}
                </pre>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-bold text-blue-600 mb-2">
                  💡 Common Mistakes
                </h4>
                <ul className="text-xs space-y-1">
                  <li>❌ getCoreRowModel() ভুলে যাওয়া</li>
                  <li>❌ flexRender না ব্যবহার করা</li>
                  <li>❌ useMemo ছাড়া data/columns পাস করা</li>
                  <li>❌ key prop ভুলে যাওয়া</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-gray-500 text-sm">
            <p>📚 TanStack Table v8 Documentation</p>
            <p>
              🔗{" "}
              <a
                href="https://tanstack.com/table/latest"
                className="text-blue-500 underline"
                target="_blank"
                rel="noreferrer"
              >
                Official Docs
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ReactTable;
