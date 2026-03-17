import useFetch from '../fetch/use-fetch'
import { ref, watch, computed, Ref, isRef } from 'vue'
import { Page, PageQueryOption, PageResult } from '../types/page'

export const usePageQuery = <T = any>(url: Ref<string> | string, params?: Ref<any>, option?: PageQueryOption) => {
  const fetch = useFetch()
  const data = ref<T[]>([]) as Ref<T[]>
  const total = ref<number>(0)
  const loading = ref<boolean>(false)
  const immediate = option?.immediate ?? true
  const method = option?.method ?? 'post'
  const page = ref<Page>({
    pageNum: 1,
    pageSize: 10,
  })

  const query = () => {
    loading.value = true
    const uri = isRef(url) ? url.value : url
    if (method === 'post') {
      return fetch
        .post<PageResult<T>>(uri, { ...params?.value, ...page.value })
        .then((result) => {
          data.value = result.rows as T[]
          total.value = result.total
        })
        .finally(() => {
          option?.onQueryFinish?.()
          loading.value = false
        })
    } else {
      return fetch
        .get<PageResult<T>>(uri, { params: { ...params?.value, ...page.value } })
        .then((result) => {
          data.value = result.rows as T[]
          total.value = result.total
        })
        .finally(() => {
          option?.onQueryFinish?.()
          loading.value = false
        })
    }
  }

  const pageChange = (current: number) => {
    page.value.pageNum = current || 1
  }

  watch(
    [page.value, params],
    () => {
      if (immediate) {
        query()
      }
    },
    {
      immediate: immediate,
    }
  )

  return {
    loading: computed(() => loading.value),
    total: computed(() => total.value),
    data,
    page,
    query,
    pageChange,
  }
}

export default usePageQuery
