import { useState } from 'react'

export default function DateSlider({ selectedDate, onDateChange }) {
  // 今日を中心に前後2日を生成
  const generateDates = (centerDate) => {
    const dates = []
    const center = new Date(centerDate)

    for (let i = -2; i <= 2; i++) {
      const date = new Date(center)
      date.setDate(center.getDate() + i)
      dates.push(date)
    }

    return dates
  }

  const dates = generateDates(selectedDate)

  const formatDate = (date) => {
    const month = date.getMonth() + 1
    const day = date.getDate()
    const weekdays = ['日', '月', '火', '水', '木', '金', '土']
    const weekday = weekdays[date.getDay()]

    return {
      monthDay: `${month}/${day}`,
      weekday: weekday,
      fullDate: date.toISOString().split('T')[0]
    }
  }

  const isSelected = (date) => {
    return date.toISOString().split('T')[0] === selectedDate
  }

  return (
    <div className="bg-white shadow-md py-4">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center gap-2 overflow-x-auto">
          {dates.map((date, index) => {
            const formatted = formatDate(date)
            const selected = isSelected(date)

            return (
              <button
                key={index}
                onClick={() => onDateChange(formatted.fullDate)}
                className={`flex-shrink-0 flex flex-col items-center px-4 py-3 rounded-lg transition-all ${
                  selected
                    ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                <span className="text-sm font-medium">{formatted.monthDay}</span>
                <span className={`text-xs mt-1 ${selected ? 'text-white' : 'text-gray-500'}`}>
                  ({formatted.weekday})
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
