import { useState, useCallback, useMemo } from 'react';
import {
  Calculator,
  PlusCircle,
  Trash2,
  Info,
  BarChart3,
  Percent,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Helper: format number as currency                                  */
/* ------------------------------------------------------------------ */
function fmt(n) {
  if (n == null || isNaN(n)) return '—';
  return n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

/* ------------------------------------------------------------------ */
/*  Default rows                                                       */
/* ------------------------------------------------------------------ */
function makeDefaultAgeRows() {
  const example = {
    type: 'Revolving',
    description: 'Visa ending in 1234',
    age: 2.5,
    limit: 15000,
    owed: 3000,
  };
  const empties = Array.from({ length: 10 }, (_, i) => ({
    type: 'Revolving',
    description: '',
    age: '',
    limit: '',
    owed: '',
    label: `Revolving Account ${i + 1}`,
  }));
  return [example, ...empties];
}

function makeDefaultUtilRows() {
  const example = {
    type: 'Revolving',
    description: 'Visa ending in 1234',
    limit: 15000,
    owed: 3000,
  };
  const empties = Array.from({ length: 10 }, (_, i) => ({
    type: 'Revolving',
    description: '',
    limit: '',
    owed: '',
    label: `Revolving Account ${i + 1}`,
  }));
  return [example, ...empties];
}

/* ------------------------------------------------------------------ */
/*  CalculatorPage                                                     */
/* ------------------------------------------------------------------ */
export default function CalculatorPage() {
  /* ---- Age of Accounts state ---- */
  const [ageRows, setAgeRows] = useState(makeDefaultAgeRows);

  const updateAgeRow = useCallback((idx, field, value) => {
    setAgeRows((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: value };
      return next;
    });
  }, []);

  const addAgeRow = useCallback(() => {
    setAgeRows((prev) => [
      ...prev,
      {
        type: 'Revolving',
        description: '',
        age: '',
        limit: '',
        owed: '',
        label: `Revolving Account ${prev.length}`,
      },
    ]);
  }, []);

  const removeAgeRow = useCallback(
    (idx) => {
      if (ageRows.length <= 1) return;
      setAgeRows((prev) => prev.filter((_, i) => i !== idx));
    },
    [ageRows.length],
  );

  const averageAge = useMemo(() => {
    const filled = ageRows.filter(
      (r) => r.age !== '' && !isNaN(parseFloat(r.age)),
    );
    if (filled.length === 0) return null;
    const total = filled.reduce((s, r) => s + parseFloat(r.age), 0);
    return (total / filled.length).toFixed(2);
  }, [ageRows]);

  /* ---- Utilization state ---- */
  const [utilRows, setUtilRows] = useState(makeDefaultUtilRows);

  const updateUtilRow = useCallback((idx, field, value) => {
    setUtilRows((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: value };
      return next;
    });
  }, []);

  const addUtilRow = useCallback(() => {
    setUtilRows((prev) => [
      ...prev,
      {
        type: 'Revolving',
        description: '',
        limit: '',
        owed: '',
        label: `Revolving Account ${prev.length}`,
      },
    ]);
  }, []);

  const removeUtilRow = useCallback(
    (idx) => {
      if (utilRows.length <= 1) return;
      setUtilRows((prev) => prev.filter((_, i) => i !== idx));
    },
    [utilRows.length],
  );

  const utilCalcs = useMemo(() => {
    let totalLimit = 0;
    let totalOwed = 0;
    const ratios = utilRows.map((r) => {
      const lim = parseFloat(r.limit) || 0;
      const owe = parseFloat(r.owed) || 0;
      totalLimit += lim;
      totalOwed += owe;
      if (lim === 0) return null;
      return ((owe / lim) * 100).toFixed(1);
    });
    const overall =
      totalLimit > 0 ? ((totalOwed / totalLimit) * 100).toFixed(1) : null;
    return { ratios, overall, totalLimit, totalOwed };
  }, [utilRows]);

  /* ---- Shared input classes ---- */
  const inputCls =
    'w-full rounded border border-sand-300 bg-white px-2 py-1.5 text-sm focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500 outline-none transition';
  const selectCls =
    'w-full rounded border border-sand-300 bg-white px-2 py-1.5 text-sm focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500 outline-none transition';

  return (
    <div className="bg-sand-50 min-h-screen">
      {/* ============================================================ */}
      {/*  HERO                                                         */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-br from-ocean-800 via-ocean-700 to-ocean-900 py-20 text-white">
        <div className="absolute inset-0 bg-[url('/wave-pattern.svg')] bg-repeat opacity-5" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <Calculator className="mx-auto mb-4 h-14 w-14 text-sunset-400" />
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Tradeline Calculator
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ocean-200">
            Use our interactive calculators to understand how tradelines may
            impact your average account age and overall utilization ratio.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  INSTRUCTIONS                                                 */}
      {/* ============================================================ */}
      <section className="mx-auto max-w-4xl px-4 py-14">
        <div className="rounded-xl border border-sand-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <Info className="h-6 w-6 text-ocean-600" />
            <h2 className="text-2xl font-bold text-ocean-800">
              How to Use the Calculator
            </h2>
          </div>
          <ol className="space-y-4 text-gray-700">
            {[
              'Pull your credit report from annualcreditreport.com or log in to a credit monitoring service so you have your account details handy.',
              'In the "Average Age of Accounts" table below, enter every open account on your credit report — including the account type, a short description, the age in years, the credit limit, and the current amount owed.',
              'The calculator will automatically compute your Average Age of Accounts. You can then add a hypothetical tradeline row to see how it changes your average.',
              'Scroll down to the "Overall Utilization" table and enter or verify the same credit limit and amount owed for each account. The calculator shows each card\'s individual utilization ratio as well as your overall ratio.',
              'Experiment by adding tradeline rows with high limits and $0 balances to see how they lower your overall utilization — aim for 15% or below for the best results.',
            ].map((text, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ocean-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  AVERAGE AGE OF ACCOUNTS                                      */}
      {/* ============================================================ */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-6 flex items-center gap-3">
          <BarChart3 className="h-7 w-7 text-ocean-600" />
          <h2 className="text-2xl font-bold text-ocean-800">
            Average Age of Accounts Calculator
          </h2>
        </div>

        <div className="overflow-x-auto rounded-xl border border-sand-200 bg-white shadow-sm">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="bg-sand-400 text-left text-white">
                <th className="px-3 py-3 font-semibold">Account Type</th>
                <th className="px-3 py-3 font-semibold">Card Description</th>
                <th className="px-3 py-3 font-semibold">
                  Age of Card (Years)
                </th>
                <th className="px-3 py-3 font-semibold">Credit Limit</th>
                <th className="px-3 py-3 font-semibold">Amount Owed</th>
                <th className="w-10 px-2 py-3" />
              </tr>
            </thead>
            <tbody>
              {ageRows.map((row, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? 'bg-white' : 'bg-sand-50'}
                >
                  <td className="px-3 py-2">
                    <select
                      value={row.type}
                      onChange={(e) =>
                        updateAgeRow(idx, 'type', e.target.value)
                      }
                      className={selectCls}
                    >
                      <option>Revolving</option>
                      <option>Installment</option>
                    </select>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={row.description}
                      placeholder={row.label || 'e.g. Visa ending in 1234'}
                      onChange={(e) =>
                        updateAgeRow(idx, 'description', e.target.value)
                      }
                      className={inputCls}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      value={row.age}
                      placeholder="0"
                      onChange={(e) =>
                        updateAgeRow(idx, 'age', e.target.value)
                      }
                      className={inputCls}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min="0"
                      value={row.limit}
                      placeholder="$0"
                      onChange={(e) =>
                        updateAgeRow(idx, 'limit', e.target.value)
                      }
                      className={inputCls}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min="0"
                      value={row.owed}
                      placeholder="$0"
                      onChange={(e) =>
                        updateAgeRow(idx, 'owed', e.target.value)
                      }
                      className={inputCls}
                    />
                  </td>
                  <td className="px-2 py-2 text-center">
                    <button
                      onClick={() => removeAgeRow(idx)}
                      className="text-gray-400 hover:text-coral-500 transition"
                      title="Remove row"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}

              {/* Result row */}
              <tr className="bg-sand-200 font-bold">
                <td colSpan={2} className="px-3 py-3 text-right text-ocean-800">
                  Average Age of Accounts:
                </td>
                <td className="px-3 py-3 text-ocean-700 text-lg">
                  {averageAge !== null ? `${averageAge} yrs` : '—'}
                </td>
                <td colSpan={3} />
              </tr>
            </tbody>
          </table>
        </div>

        <button
          onClick={addAgeRow}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sunset-500 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-sunset-600 transition"
        >
          <PlusCircle className="h-4 w-4" />
          Add Row
        </button>
      </section>

      {/* ============================================================ */}
      {/*  OVERALL UTILIZATION                                          */}
      {/* ============================================================ */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="mb-6 flex items-center gap-3">
          <Percent className="h-7 w-7 text-ocean-600" />
          <h2 className="text-2xl font-bold text-ocean-800">
            Overall Utilization Calculator
          </h2>
        </div>

        <div className="overflow-x-auto rounded-xl border border-sand-200 bg-white shadow-sm">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="bg-sand-400 text-left text-white">
                <th className="px-3 py-3 font-semibold">Account Type</th>
                <th className="px-3 py-3 font-semibold">Card Description</th>
                <th className="px-3 py-3 font-semibold">Credit Limit</th>
                <th className="px-3 py-3 font-semibold">Amount Owed</th>
                <th className="px-3 py-3 font-semibold">
                  Individual Utilization
                </th>
                <th className="w-10 px-2 py-3" />
              </tr>
            </thead>
            <tbody>
              {utilRows.map((row, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? 'bg-white' : 'bg-sand-50'}
                >
                  <td className="px-3 py-2">
                    <select
                      value={row.type}
                      onChange={(e) =>
                        updateUtilRow(idx, 'type', e.target.value)
                      }
                      className={selectCls}
                    >
                      <option>Revolving</option>
                      <option>Installment</option>
                    </select>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={row.description}
                      placeholder={row.label || 'e.g. Visa ending in 1234'}
                      onChange={(e) =>
                        updateUtilRow(idx, 'description', e.target.value)
                      }
                      className={inputCls}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min="0"
                      value={row.limit}
                      placeholder="$0"
                      onChange={(e) =>
                        updateUtilRow(idx, 'limit', e.target.value)
                      }
                      className={inputCls}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min="0"
                      value={row.owed}
                      placeholder="$0"
                      onChange={(e) =>
                        updateUtilRow(idx, 'owed', e.target.value)
                      }
                      className={inputCls}
                    />
                  </td>
                  <td className="px-3 py-2 text-center font-semibold text-ocean-700">
                    {utilCalcs.ratios[idx] !== null
                      ? `${utilCalcs.ratios[idx]}%`
                      : '—'}
                  </td>
                  <td className="px-2 py-2 text-center">
                    <button
                      onClick={() => removeUtilRow(idx)}
                      className="text-gray-400 hover:text-coral-500 transition"
                      title="Remove row"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}

              {/* Result row */}
              <tr className="bg-sand-200 font-bold">
                <td colSpan={2} className="px-3 py-3 text-right text-ocean-800">
                  Overall Utilization Ratio:
                </td>
                <td className="px-3 py-3 text-ocean-700">
                  {fmt(utilCalcs.totalLimit)}
                </td>
                <td className="px-3 py-3 text-ocean-700">
                  {fmt(utilCalcs.totalOwed)}
                </td>
                <td className="px-3 py-3 text-center text-lg text-ocean-700">
                  {utilCalcs.overall !== null
                    ? `${utilCalcs.overall}%`
                    : '—'}
                </td>
                <td />
              </tr>
            </tbody>
          </table>
        </div>

        <button
          onClick={addUtilRow}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sunset-500 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-sunset-600 transition"
        >
          <PlusCircle className="h-4 w-4" />
          Add Row
        </button>
      </section>
    </div>
  );
}
