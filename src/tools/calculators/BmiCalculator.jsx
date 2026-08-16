import { useState, useMemo } from 'react'
import { Panel, Input, Readout } from '../../components/ToolUI'

export default function BmiCalculator() {
  const [height, setHeight] = useState(170) // cm
  const [weight, setWeight] = useState(65) // kg

  const { bmi, category } = useMemo(() => {
    const h = Number(height) / 100
    const w = Number(weight)
    if (!h || !w) return { bmi: null, category: '\u2014' }
    const val = w / (h * h)
    let cat = 'Healthy weight'
    if (val < 18.5) cat = 'Underweight'
    else if (val >= 25 && val < 30) cat = 'Overweight'
    else if (val >= 30) cat = 'Obesity'
    return { bmi: val.toFixed(1), category: cat }
  }, [height, weight])

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel label="Height (cm)">
          <Input type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
        </Panel>
        <Panel label="Weight (kg)">
          <Input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
        </Panel>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Readout label="BMI" value={bmi ?? '\u2014'} />
        <Readout label="Category" value={category} mono={false} />
      </div>
    </div>
  )
}
