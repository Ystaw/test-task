import React from 'react'

export default function ChangeLog({ changes }: any) {
    if (!changes.length) {
        return (
            <p className="text-sm text-gray-400 text-center py-3">
                История изменений отсутствует
            </p>
        )
    }

    return (
        <div className="space-y-2">
            {changes.map((c: any) => (
                <div
                    key={c.id}
                    className="text-sm border p-2 rounded flex items-center justify-between"
                >
                    <div>
                        <b>
                            {c.fieldName === 'name' && 'Название'}
                            {c.fieldName === 'description' && 'Описание'}
                            {c.fieldName === 'status' && 'Статус'}
                            {!['name', 'description', 'status'].includes(c.fieldName) && c.fieldName}
                        </b>
                        : {c.oldValue} → {c.newValue}
                    </div>

                    <div className="text-xs text-gray-400 ml-4 whitespace-nowrap">
                        {new Date(c.changedAt).toLocaleString('ru-RU')}
                    </div>
                </div>
            ))}
        </div>
    )
}