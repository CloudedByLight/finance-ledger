import { useState } from 'react';
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { fmtCurrency } from '../lib/format';
import { colorForCategory } from '../lib/categoryColors';

function CategoryChart({ transactions, categories }) {
  const [chartType, setChartType] = useState('bar');

  const totalsByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const data = Object.entries(totalsByCategory)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <>
      <div className="section-head">
        <h2 className="section-title">
          Spending by <em>Category</em>
        </h2>
        <div className="chart-toggle" role="group" aria-label="Chart type">
          <span className="label">View</span>
          <button
            type="button"
            className={chartType === 'pie' ? 'active' : ''}
            aria-pressed={chartType === 'pie'}
            onClick={() => setChartType('pie')}
          >
            Pie
          </button>
          <span className="sep" />
          <button
            type="button"
            className={chartType === 'bar' ? 'active' : ''}
            aria-pressed={chartType === 'bar'}
            onClick={() => setChartType('bar')}
          >
            Bar
          </button>
        </div>
      </div>

      <div className="chart-frame">
        {data.length === 0 ? (
          <p className="empty">No outlays recorded.</p>
        ) : (
          <ResponsiveContainer width="100%" height={340}>
            {chartType === 'pie' ? (
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={124}
                  innerRadius={72}
                  paddingAngle={1.5}
                  stroke="#ece5d3"
                  strokeWidth={2}
                  label={({ name, percent }) =>
                    `${name.toUpperCase()} · ${((percent ?? 0) * 100).toFixed(0)}%`
                  }
                  labelLine={{ stroke: '#15140f', strokeWidth: 0.5 }}
                >
                  {data.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={colorForCategory(entry.name, categories)}
                    />
                  ))}
                </Pie>
                <text
                  x="50%"
                  y="50%"
                  dy={-10}
                  textAnchor="middle"
                  className="donut-center-eyebrow"
                >
                  TOTAL OUTLAYS
                </text>
                <text
                  x="50%"
                  y="50%"
                  dy={18}
                  textAnchor="middle"
                  className="donut-center-amount"
                >
                  {fmtCurrency(total)}
                </text>
                <Tooltip
                  formatter={(value) => [fmtCurrency(value), '']}
                  separator=""
                  cursor={{ fill: 'rgba(21,20,15,0.04)' }}
                />
              </PieChart>
            ) : (
              <BarChart data={data} margin={{ top: 16, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="2 4" vertical={false} />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={{ stroke: '#15140f' }}
                  tickFormatter={(v) => v.toUpperCase()}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  formatter={(value) => [fmtCurrency(value), '']}
                  separator=""
                  cursor={{ fill: 'rgba(21,20,15,0.04)' }}
                />
                <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                  {data.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={colorForCategory(entry.name, categories)}
                    />
                  ))}
                </Bar>
              </BarChart>
            )}
          </ResponsiveContainer>
        )}
      </div>
    </>
  );
}

export default CategoryChart;
