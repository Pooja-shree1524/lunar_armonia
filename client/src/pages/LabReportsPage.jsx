import React from 'react'
import { Card } from '../components/ui'

const LabReportsPage = () => {
  const sampleReports = [
    {
      id: 1,
      name: 'Hormone Panel - March 2026',
      date: '2026-03-15',
      results: [
        { test: 'Testosterone', value: 45, unit: 'ng/dL', normal: '20-80', status: 'normal' },
        { test: 'FSH', value: 8.5, unit: 'IU/mL', normal: '3-10', status: 'high' },
        { test: 'LH', value: 25, unit: 'IU/mL', normal: '5-35', status: 'normal' },
        { test: 'Insulin', value: 18, unit: 'mU/L', normal: '2.6-24', status: 'normal' },
      ]
    }
  ]

  const statusColors = {
    normal: 'text-green-600 bg-green-50',
    low: 'text-orange-600 bg-orange-50',
    high: 'text-rose bg-blush'
  }

  return (
    <div className='py-12'>
      <div className='container max-w-4xl'>
        <h1 className='font-heading text-4xl font-bold text-text-dark mb-8'>Lab Reports</h1>

        <Card className='mb-8'>
          <h3 className='font-heading font-bold text-text-dark mb-4'>Upload New Report</h3>
          <div className='border-2 border-dashed border-border rounded-soft p-8 text-center cursor-pointer hover:bg-lavender transition-colors'>
            <p className='text-lg text-text-dark mb-2'>📄 Drag and drop your PDF here</p>
            <p className='text-sm text-text-mid'>or click to browse</p>
          </div>
        </Card>

        <div className='space-y-6'>
          {sampleReports.map(report => (
            <Card key={report.id}>
              <h3 className='font-heading font-bold text-text-dark mb-4'>{report.name}</h3>
              <p className='text-sm text-text-mid mb-6'>Uploaded: {new Date(report.date).toLocaleDateString()}</p>
              
              <table className='w-full text-sm'>
                <thead>
                  <tr className='border-b border-border'>
                    <th className='text-left py-2 text-text-dark font-bold'>Test Name</th>
                    <th className='text-right py-2 text-text-dark font-bold'>Your Value</th>
                    <th className='text-right py-2 text-text-dark font-bold'>Normal Range</th>
                    <th className='text-right py-2 text-text-dark font-bold'>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {report.results.map((result, idx) => (
                    <tr key={idx} className='border-b border-border hover:bg-cream'>
                      <td className='py-3 text-text-dark'>{result.test}</td>
                      <td className='text-right text-text-dark'>{result.value} {result.unit}</td>
                      <td className='text-right text-text-mid'>{result.normal}</td>
                      <td className={`text-right py-3 px-3 rounded-soft font-bold ${statusColors[result.status]}`}>
                        {result.status === 'normal' ? '✓ Normal' : result.status === 'low' ? '↓ Low' : '↑ High'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className='mt-6 bg-lavender rounded-soft p-4'>
                <p className='text-sm font-bold text-text-dark mb-2'>📝 Insights</p>
                <p className='text-sm text-text-dark'>Your FSH is slightly elevated, which may indicate hormonal changes. Review with your doctor.</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LabReportsPage
