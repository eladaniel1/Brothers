import React from 'react';

// A price or fact table that becomes stacked cards on a phone.
const DataTable = ({ table }) => (
    <div className="mt-6 min-w-0 max-w-full">
        <div className="grid gap-3 md:hidden">
            {table.rows.map((row) => (
                <article key={row[0]} className="min-w-0 border border-neutral-200 p-4">
                    <h3 className="t-h4 break-words">{row[0]}</h3>
                    {row.slice(1).map((cell, index) => (
                        <p key={table.columns[index + 1]} className="t-body mt-2">
                            <span className="font-semibold text-neutral-900">{table.columns[index + 1]}. </span>
                            {cell}
                        </p>
                    ))}
                </article>
            ))}
        </div>
        <div className="hidden max-w-full overflow-x-auto md:block">
            <table className="w-full table-auto border-collapse text-left text-sm">
                <caption className="sr-only">{table.caption}</caption>
                <thead className="bg-neutral-50">
                    <tr>
                        {table.columns.map((column) => (
                            <th key={column} scope="col" className="t-label border-b border-neutral-200 px-3 py-3">{column}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {table.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-neutral-200 align-top">
                            {row.map((cell, index) => (
                                index === 0
                                    ? <th key={cell} scope="row" className="break-words px-3 py-3 font-semibold text-neutral-900">{cell}</th>
                                    : <td key={table.columns[index]} className="break-words px-3 py-3 leading-relaxed text-neutral-700">{cell}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

export default DataTable;
