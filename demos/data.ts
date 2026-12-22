export const people: [name: string, job: string][] = [['Ada Moss', 'Grill'], ['Ben Okoro', 'Counter'], ['Cleo Park', 'Orders']]

export const week = [
  { label: '15 Dec', values: [420, 310] }, { label: '16 Dec', values: [380, 335] }, { label: '17 Dec', values: [510, 290] }, { label: '18 Dec', values: [470, 360] },
  { label: '19 Dec', values: [620, 410] }, { label: '20 Dec', values: [740, 520] }, { label: '21 Dec', values: [690, 455] },
]
export const pounds = (n: number) => `£${Math.round(n).toLocaleString('en-GB')}`
