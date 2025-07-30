import { useQuery } from '@tanstack/react-query'

type Service = {
  id: number
  name: string
  date: string
  invoice_value?: number
}

type Params = {
  id?: number
  query?: string
}

export function useService({ id, query }: Params) {
  const url = id
    ? `https://digitalmoney.digitalhouse.com/service/${id}`
    : `https://digitalmoney.digitalhouse.com/service`

  return useQuery({
    queryKey: ['service', id, query],
    queryFn: async () => {
      const headers: HeadersInit = {
        accept: 'application/json',
      }

      if (query && !id) {
        headers['Query'] = query
      }

      const res = await fetch(url, {
        method: 'GET',
        headers,
      })

      if (!res.ok) {
        throw new Error('Error fetching service data')
      }

      return res.json() as Promise<Service | Service[]>
    },
    enabled: !id || typeof id === 'number', // evita ejecuciones innecesarias
  })
}
