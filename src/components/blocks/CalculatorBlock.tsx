import { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import type { CalculatorBlockData } from '../../types/index'
import { useModuleStore } from '../../store/moduleStore'
import { formatCurrency } from '../../lib/utils'

interface Props {
  id: string
  data: CalculatorBlockData
  preview?: boolean
}

function EMICalc() {
  const [principal, setPrincipal] = useState(500000)
  const [rate, setRate] = useState(8.5)
  const [tenure, setTenure] = useState(20)

  const monthlyRate = rate / 12 / 100
  const months = tenure * 12
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1)
  const total = emi * months
  const interest = total - principal

  const chartData = Array.from({ length: tenure }, (_, i) => {
    const yr = i + 1
    const m = yr * 12
    const paid = emi * m
    const prinPaid = principal * (Math.pow(1 + monthlyRate, m) - 1) / (Math.pow(1 + monthlyRate, months) - 1)
    return { year: `Y${yr}`, principal: Math.round(prinPaid), interest: Math.round(paid - prinPaid) }
  })

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-white">EMI Calculator</h3>
      {[
        { label: 'Loan Amount', value: principal, setValue: setPrincipal, min: 100000, max: 10000000, step: 50000, format: formatCurrency },
        { label: 'Interest Rate (%)', value: rate, setValue: setRate, min: 1, max: 20, step: 0.1, format: (v: number) => `${v}%` },
        { label: 'Tenure (years)', value: tenure, setValue: setTenure, min: 1, max: 30, step: 1, format: (v: number) => `${v} yr` },
      ].map(({ label, value, setValue, min, max, step, format }) => (
        <div key={label}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-(--text-muted)">{label}</span>
            <span className="text-indigo-400 font-medium">{format(value)}</span>
          </div>
          <input type="range" min={min} max={max} step={step} value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full accent-indigo-500" />
        </div>
      ))}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Monthly EMI', value: formatCurrency(emi) },
          { label: 'Total Interest', value: formatCurrency(interest) },
          { label: 'Total Payment', value: formatCurrency(total) },
        ].map(({ label, value }) => (
          <div key={label} className="bg-(--surface2) rounded-lg p-3 text-center">
            <div className="text-xs text-(--text-muted) mb-1">{label}</div>
            <div className="text-sm font-semibold text-white">{value}</div>
          </div>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={chartData}>
          <XAxis dataKey="year" tick={{ fontSize: 10, fill: '#71717a' }} />
          <YAxis tick={{ fontSize: 10, fill: '#71717a' }} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
          <Tooltip formatter={(v) => formatCurrency(Number(v))} contentStyle={{ background: '#1f1f23', border: '1px solid #2a2a30', borderRadius: 8, fontSize: 12 }} />
          <Area type="monotone" dataKey="principal" stackId="1" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
          <Area type="monotone" dataKey="interest" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function SIPCalc() {
  const [monthly, setMonthly] = useState(5000)
  const [rate, setRate] = useState(12)
  const [years, setYears] = useState(10)

  const months = years * 12
  const r = rate / 12 / 100
  const futureValue = monthly * ((Math.pow(1 + r, months) - 1) / r) * (1 + r)
  const invested = monthly * months
  const gains = futureValue - invested

  const chartData = Array.from({ length: years }, (_, i) => {
    const m = (i + 1) * 12
    const fv = monthly * ((Math.pow(1 + r, m) - 1) / r) * (1 + r)
    return { year: `Y${i + 1}`, invested: monthly * m, gains: Math.round(fv - monthly * m) }
  })

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-white">SIP Calculator</h3>
      {[
        { label: 'Monthly Investment', value: monthly, setValue: setMonthly, min: 500, max: 100000, step: 500, format: formatCurrency },
        { label: 'Expected Return (%)', value: rate, setValue: setRate, min: 1, max: 30, step: 0.5, format: (v: number) => `${v}%` },
        { label: 'Time Period (years)', value: years, setValue: setYears, min: 1, max: 40, step: 1, format: (v: number) => `${v} yr` },
      ].map(({ label, value, setValue, min, max, step, format }) => (
        <div key={label}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-(--text-muted)">{label}</span>
            <span className="text-indigo-400 font-medium">{format(value)}</span>
          </div>
          <input type="range" min={min} max={max} step={step} value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full accent-indigo-500" />
        </div>
      ))}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Invested', value: formatCurrency(invested) },
          { label: 'Estimated Gains', value: formatCurrency(gains) },
          { label: 'Future Value', value: formatCurrency(futureValue) },
        ].map(({ label, value }) => (
          <div key={label} className="bg-(--surface2) rounded-lg p-3 text-center">
            <div className="text-xs text-(--text-muted) mb-1">{label}</div>
            <div className="text-sm font-semibold text-white">{value}</div>
          </div>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={chartData}>
          <XAxis dataKey="year" tick={{ fontSize: 10, fill: '#71717a' }} />
          <YAxis tick={{ fontSize: 10, fill: '#71717a' }} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
          <Tooltip formatter={(v) => formatCurrency(Number(v))} contentStyle={{ background: '#1f1f23', border: '1px solid #2a2a30', borderRadius: 8, fontSize: 12 }} />
          <Area type="monotone" dataKey="invested" stackId="1" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
          <Area type="monotone" dataKey="gains" stackId="1" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function CompoundCalc() {
  const [principal, setPrincipal] = useState(100000)
  const [rate, setRate] = useState(10)
  const [years, setYears] = useState(15)

  const futureValue = principal * Math.pow(1 + rate / 100, years)
  const gains = futureValue - principal

  const chartData = Array.from({ length: years }, (_, i) => ({
    year: `Y${i + 1}`,
    value: Math.round(principal * Math.pow(1 + rate / 100, i + 1)),
  }))

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-white">Compound Interest Calculator</h3>
      {[
        { label: 'Principal Amount', value: principal, setValue: setPrincipal, min: 10000, max: 10000000, step: 10000, format: formatCurrency },
        { label: 'Annual Rate (%)', value: rate, setValue: setRate, min: 1, max: 30, step: 0.5, format: (v: number) => `${v}%` },
        { label: 'Time Period (years)', value: years, setValue: setYears, min: 1, max: 40, step: 1, format: (v: number) => `${v} yr` },
      ].map(({ label, value, setValue, min, max, step, format }) => (
        <div key={label}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-(--text-muted)">{label}</span>
            <span className="text-indigo-400 font-medium">{format(value)}</span>
          </div>
          <input type="range" min={min} max={max} step={step} value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full accent-indigo-500" />
        </div>
      ))}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Principal', value: formatCurrency(principal) },
          { label: 'Gains', value: formatCurrency(gains) },
          { label: 'Future Value', value: formatCurrency(futureValue) },
        ].map(({ label, value }) => (
          <div key={label} className="bg-(--surface2) rounded-lg p-3 text-center">
            <div className="text-xs text-(--text-muted) mb-1">{label}</div>
            <div className="text-sm font-semibold text-white">{value}</div>
          </div>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={chartData}>
          <XAxis dataKey="year" tick={{ fontSize: 10, fill: '#71717a' }} />
          <YAxis tick={{ fontSize: 10, fill: '#71717a' }} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
          <Tooltip formatter={(v) => formatCurrency(Number(v))} contentStyle={{ background: '#1f1f23', border: '1px solid #2a2a30', borderRadius: 8, fontSize: 12 }} />
          <Area type="monotone" dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

const CALC_TYPES = [
  { value: 'emi', label: 'EMI' },
  { value: 'sip', label: 'SIP' },
  { value: 'compound', label: 'Compound' },
] as const

export function CalculatorBlock({ id, data, preview }: Props) {
  const updateBlock = useModuleStore((s) => s.updateBlock)

  const CalcComponent = data.type === 'emi' ? EMICalc : data.type === 'sip' ? SIPCalc : CompoundCalc

  return (
    <div className="rounded-xl border border-(--border) bg-(--surface) p-5 space-y-4">
      {!preview && (
        <div className="flex gap-2">
          {CALC_TYPES.map((t) => (
            <button
              key={t.value}
              onClick={() => updateBlock(id, { type: t.value })}
              className={`text-xs px-3 py-1 rounded-full transition-colors ${
                data.type === t.value ? 'bg-indigo-600 text-white' : 'bg-(--surface2) text-(--text-muted) hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
      <CalcComponent />
    </div>
  )
}
